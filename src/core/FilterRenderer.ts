import { FragmentShaderBuilder } from "@core/FragmentShaderBuilder";
import type { HelperName } from "@core/FragmentShaderBuilder";

export type UniformType = "float" | "int" | "bool" | "vec2" | "vec3" | "vec4";
export type UniformValue = number | boolean | number[];
export type FilterSource =
  HTMLVideoElement | HTMLImageElement | HTMLCanvasElement;

export interface FilterAnalysisFace {
  bounds: [number, number, number, number];
  confidence: number;
  approximateAge?: number;
  expressionGuess?: {
    label: string;
    confidence: number;
  };
}

export interface FilterAnalysis {
  faces: FilterAnalysisFace[];
}

export interface FilterAnalyzer {
  start(
    source: FilterSource,
    setUniform: (name: string, value: UniformValue) => void,
    onError: (error: unknown) => void,
    onUpdate?: (analysis: FilterAnalysis) => void,
  ): () => void;
}

export type FilterAnalyzerConstructor = new () => FilterAnalyzer;

export interface Filter {
  uniforms?: Record<string, UniformType>;
  /** shared helpers from HelperFunctions that get added before main() */
  functions?: HelperName[];
  analyzer?: FilterAnalyzerConstructor;
  body: string;
}

const VERTEX_SHADER = `#version 300 es
in vec2 aPos;
uniform vec2 uCrop;
out vec2 vUv;
void main() {
  // y is flipped so the top of the video is the top of the canvas
  vec2 uv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  // uCrop < 1 zooms into the middle of the source (used for aspect ratios)
  vUv = 0.5 + (uv - 0.5) * uCrop;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`Shader compile failed:\n${log}`);
  }
  return shader;
}

export class FilterRenderer {
  private gl: WebGL2RenderingContext;
  private program: WebGLProgram | null = null;
  private locations = new Map<string, WebGLUniformLocation>();
  private types: Record<string, UniformType> = {};
  private values = new Map<string, UniformValue>();
  private texture: WebGLTexture;
  private frameId = 0;
  private running = false;
  private videoCallbackId = 0;
  private callbackVideo: HTMLVideoElement | null = null;
  private analyzerConstructor: FilterAnalyzerConstructor | undefined;
  private analyzerCleanup: (() => void) | null = null;
  private analyzerUpdateHandler:
    ((analysis: FilterAnalysis | null) => void) | null = null;

  // diagnostics: how many frames the camera really delivers vs how many we draw
  private presentedWindowStart = 0;
  private presentedWindowFrames = 0;
  private measuredSourceFps = 0;
  private lastDrawMs = 0;

  /** frames per second the video element received (0 = unknown) */
  get sourceFps(): number {
    return performance.now() - this.lastDraw > 1000
      ? 0
      : this.measuredSourceFps;
  }

  /** CPU time of the last draw call in ms (texture upload + draw submit) */
  get drawMs(): number {
    return this.lastDrawMs;
  }
  private readonly startTime = performance.now();

  /** width / height of the output, null keeps the source ratio */
  aspect: number | null = null;

  private measuredFps = 0;
  private frameCount = 0;
  private statsStart = performance.now();
  private lastDraw = 0;

  /** frames actually drawn per second (0 if nothing was drawn for a second) */
  get fps(): number {
    return performance.now() - this.lastDraw > 1000 ? 0 : this.measuredFps;
  }

  constructor(
    private canvas: HTMLCanvasElement,
    private source: FilterSource,
  ) {
    const gl = canvas.getContext("webgl2", { preserveDrawingBuffer: true });
    if (!gl) throw new Error("WebGL2 is not supported");
    this.gl = gl;

    // one big triangle that covers the whole screen
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );

    this.texture = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  setFilter(filter: Filter) {
    const gl = this.gl;
    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragment = compile(
      gl,
      gl.FRAGMENT_SHADER,
      FragmentShaderBuilder(filter),
    );

    const program = gl.createProgram()!;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.bindAttribLocation(program, 0, "aPos");
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(`Program link failed:\n${gl.getProgramInfoLog(program)}`);
    }

    if (this.program) gl.deleteProgram(this.program);
    this.program = program;
    this.types = filter.uniforms ?? {};
    this.locations.clear();
    this.values.clear();
    this.analyzerConstructor = filter.analyzer;
    if (this.running) this.startAnalyzer();

    for (const name of Object.keys(this.types)) {
      const location = gl.getUniformLocation(program, name);
      if (location) this.locations.set(name, location);
    }
  }

  setUniform(name: string, value: UniformValue) {
    this.values.set(name, value);
  }

  setSource(source: FilterSource) {
    this.source = source;
    if (this.running) this.startAnalyzer();
  }

  setAnalyzerUpdateHandler(
    handler: ((analysis: FilterAnalysis | null) => void) | null,
  ) {
    this.analyzerUpdateHandler = handler;
  }

  /** draws a single frame (used for still image previews) */
  renderOnce() {
    this.draw();
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.draw(); // first frame right away
    this.startAnalyzer();

    const source = this.source;
    if (
      source instanceof HTMLVideoElement &&
      "requestVideoFrameCallback" in source
    ) {
      // One draw per *camera* frame. requestAnimationFrame runs at the display
      // refresh rate (60/120/144 Hz), so it redrew the same camera frame many
      // times: the fps readout showed the monitor, and heavy shaders ran for nothing.
      this.callbackVideo = source;
      const onFrame = (_now: number, metadata: VideoFrameCallbackMetadata) => {
        if (!this.running) return;
        const start = performance.now();
        this.draw();
        this.lastDrawMs = performance.now() - start;
        this.trackPresented(metadata.presentedFrames, start);
        this.videoCallbackId = source.requestVideoFrameCallback(onFrame);
      };
      this.videoCallbackId = source.requestVideoFrameCallback(onFrame);
    } else {
      const loop = () => {
        this.draw();
        this.frameId = requestAnimationFrame(loop);
      };
      this.frameId = requestAnimationFrame(loop);
    }
  }

  private trackPresented(frames: number, now: number) {
    if (this.presentedWindowStart === 0) {
      this.presentedWindowStart = now;
      this.presentedWindowFrames = frames;
      return;
    }
    const elapsed = now - this.presentedWindowStart;
    if (elapsed >= 500) {
      this.measuredSourceFps =
        ((frames - this.presentedWindowFrames) * 1000) / elapsed;
      this.presentedWindowStart = now;
      this.presentedWindowFrames = frames;
    }
  }

  stop() {
    this.running = false;
    this.stopAnalyzer();
    cancelAnimationFrame(this.frameId);
    this.callbackVideo?.cancelVideoFrameCallback(this.videoCallbackId);
    this.callbackVideo = null;
  }

  private startAnalyzer() {
    this.stopAnalyzer();
    if (!this.analyzerConstructor) return;

    const analyzer = new this.analyzerConstructor();
    this.analyzerUpdateHandler?.({ faces: [] });
    this.analyzerCleanup = analyzer.start(
      this.source,
      (name, value) => this.setUniform(name, value),
      (error) => console.error("Filter analyzer failed:", error),
      (analysis) => this.analyzerUpdateHandler?.(analysis),
    );
  }

  private stopAnalyzer() {
    this.analyzerCleanup?.();
    this.analyzerCleanup = null;
    this.analyzerUpdateHandler?.(null);
  }

  private sourceSize(): [number, number] | null {
    const source = this.source;
    if (source instanceof HTMLVideoElement) {
      return source.readyState >= 2
        ? [source.videoWidth, source.videoHeight]
        : null;
    }
    if (source instanceof HTMLImageElement) {
      return source.complete && source.naturalWidth > 0
        ? [source.naturalWidth, source.naturalHeight]
        : null;
    }
    return [source.width, source.height];
  }

  private draw() {
    const { gl, source, canvas, program } = this;
    const size = this.sourceSize();
    if (!program || !size) return;
    const [srcWidth, srcHeight] = size;

    // center-crop the source to the wanted aspect ratio
    let width = srcWidth;
    let height = srcHeight;
    let cropX = 1;
    let cropY = 1;
    if (this.aspect) {
      if (this.aspect > srcWidth / srcHeight) {
        height = Math.round(srcWidth / this.aspect);
        cropY = height / srcHeight;
      } else {
        width = Math.round(srcHeight * this.aspect);
        cropX = width / srcWidth;
      }
    }

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);

    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);

    gl.useProgram(program);
    gl.uniform1i(gl.getUniformLocation(program, "uTexture"), 0);
    gl.uniform2f(gl.getUniformLocation(program, "uCrop"), cropX, cropY);
    gl.uniform1f(
      gl.getUniformLocation(program, "uTime"),
      (performance.now() - this.startTime) / 1000,
    );
    for (const [name, value] of this.values) this.applyUniform(name, value);

    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    const now = performance.now();
    this.lastDraw = now;
    this.frameCount++;
    if (now - this.statsStart >= 500) {
      this.measuredFps = (this.frameCount * 1000) / (now - this.statsStart);
      this.frameCount = 0;
      this.statsStart = now;
    }
  }

  private applyUniform(name: string, value: UniformValue) {
    const gl = this.gl;
    const location = this.locations.get(name);
    if (!location) return;

    const v = typeof value === "boolean" ? Number(value) : value;
    switch (this.types[name]) {
      case "float":
        gl.uniform1f(location, v as number);
        break;
      case "int":
      case "bool":
        gl.uniform1i(location, v as number);
        break;
      case "vec2":
        gl.uniform2fv(location, v as number[]);
        break;
      case "vec3":
        gl.uniform3fv(location, v as number[]);
        break;
      case "vec4":
        gl.uniform4fv(location, v as number[]);
        break;
    }
  }
}

/* Example

const renderer = new FilterRenderer(canvas, video);

renderer.setFilter({
  uniforms: { uIntensity: "float" },
  body: `
    vec3 inverted = 1.0 - color.rgb;
    color.rgb = mix(color.rgb, inverted, uIntensity);
  `,
});
renderer.setUniform("uIntensity", 1.0);
renderer.start();

*/
