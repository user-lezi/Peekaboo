import { FilterRenderer } from "@core/FilterRenderer";
import type {
  Filter,
  FilterAnalysis,
  UniformValue,
} from "@core/FilterRenderer";
import type { FilterDef } from "@core/FilterRegistry";

// shown when no filter is selected: just draws the video as is
const PASSTHROUGH: Filter = { body: "" };

export class RenderPipeline {
  private renderer: FilterRenderer | null = null;
  private active: FilterDef | null = null;
  private running = false;
  private aspect: number | null = null;
  private analysisHandler: ((analysis: FilterAnalysis | null) => void) | null =
    null;

  constructor(
    private readonly video: HTMLVideoElement,
    private readonly canvas: HTMLCanvasElement,
  ) {}

  get fps(): number {
    return this.renderer?.fps ?? 0;
  }

  /** frames/s the camera delivers to the video element (0 = unknown) */
  get sourceFps(): number {
    return this.renderer?.sourceFps ?? 0;
  }

  /** CPU ms spent on the last frame's draw call */
  get drawMs(): number {
    return this.renderer?.drawMs ?? 0;
  }

  get currentFilter(): FilterDef | null {
    return this.active;
  }

  /** Pass null to go back to the plain video. Throws if the shader fails to compile. */
  setFilter(filter: FilterDef | null): void {
    this.active = filter;
    try {
      this.apply();
    } catch (err) {
      this.active = null;
      this.apply();
      throw err;
    }
  }

  /** Live tweak of a uniform of the current filter (used by the settings panel). */
  setUniform(name: string, value: UniformValue): void {
    this.renderer?.setUniform(name, value);
  }

  setAnalysisHandler(
    handler: ((analysis: FilterAnalysis | null) => void) | null,
  ): void {
    this.analysisHandler = handler;
    this.renderer?.setAnalyzerUpdateHandler(handler);
  }

  /** width / height of the output; null keeps the camera's own ratio */
  setAspect(aspect: number | null): void {
    this.aspect = aspect;
    if (this.renderer) this.renderer.aspect = aspect;
  }

  start(): void {
    if (this.running) return;

    // created here (not in the constructor) so a missing WebGL2 shows up as a camera/start error
    this.renderer ??= new FilterRenderer(this.canvas, this.video);
    this.renderer.setAnalyzerUpdateHandler(this.analysisHandler);
    this.renderer.aspect = this.aspect;

    try {
      this.apply();
    } catch (err) {
      console.error(err);
      this.active = null;
      this.apply();
    }

    this.renderer.start();
    this.running = true;
  }

  stop(): void {
    this.renderer?.stop();
    this.running = false;
  }

  private apply(): void {
    if (!this.renderer) return;

    this.renderer.setFilter(this.active ?? PASSTHROUGH);
    for (const [name, value] of Object.entries(this.active?.values ?? {})) {
      this.renderer.setUniform(name, value);
    }
  }
}
