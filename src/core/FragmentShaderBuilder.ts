import type { Filter } from "@core/FilterRenderer";

/**
 * Shared GLSL helpers. A filter asks for the ones it needs with
 * `functions: ["bayer4x4"]` and they are written before main().
 *
 * - A helper can call other helpers, those are pulled in automatically
 *   (and placed first, GLSL needs a function declared before it is used).
 * - Each helper is only added once, however many times it is requested.
 */
export const HelperFunctions = {
  hash21: `
float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}`,

  luma: `
float luma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}`,

  // Google's Turbo colormap (polynomial approximation), x in 0..1
  turbo: `
vec3 turbo(float x) {
  const vec4 kR4 = vec4(0.13572138, 4.61539260, -42.66032258, 132.13108234);
  const vec4 kG4 = vec4(0.09140261, 2.19418839, 4.84296658, -14.18503333);
  const vec4 kB4 = vec4(0.10667330, 12.64194608, -60.58204836, 110.36276771);
  const vec2 kR2 = vec2(-152.94239396, 59.28637943);
  const vec2 kG2 = vec2(4.27729857, 2.82956604);
  const vec2 kB2 = vec2(-89.90310912, 27.34824973);
  x = clamp(x, 0.0, 1.0);
  vec4 v4 = vec4(1.0, x, x * x, x * x * x);
  vec2 v2 = v4.zw * v4.z;
  return vec3(
    dot(v4, kR4) + dot(v2, kR2),
    dot(v4, kG4) + dot(v2, kG2),
    dot(v4, kB4) + dot(v2, kB2)
  );
}`,

  // 4x4 ordered dither threshold in 0..1, p = pixel coordinates
  bayer4x4: `
float bayer4x4(vec2 p) {
  int x = int(mod(p.x, 4.0));
  int y = int(mod(p.y, 4.0));
  int m[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
  return (float(m[y * 4 + x]) + 0.5) / 16.0;
}`,

  rgbToHsv: `
vec3 rgbToHsv(vec3 c) {
  vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  float e = 1.0e-10;
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}`,

  hsvToRgb: `
vec3 hsvToRgb(vec3 c) {
  vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}`,

  rgbToYcbcr: `
vec3 rgbToYcbcr(vec3 c) {
  float y  =  0.299000 * c.r + 0.587000 * c.g + 0.114000 * c.b;
  float cb = -0.168736 * c.r - 0.331264 * c.g + 0.500000 * c.b + 0.5;
  float cr =  0.500000 * c.r - 0.418688 * c.g - 0.081312 * c.b + 0.5;
  return vec3(y, cb, cr);
}`,

  ycbcrToRgb: `
vec3 ycbcrToRgb(vec3 c) {
  float cb = c.y - 0.5;
  float cr = c.z - 0.5;
  return vec3(
    c.x + 1.402000 * cr,
    c.x - 0.344136 * cb - 0.714136 * cr,
    c.x + 1.772000 * cb
  );
}`,

  // Not a function: a global constant. Helpers can be any GLSL that goes before main().
  // Orthonormal 8x8 DCT-II basis, row u = frequency, column x = sample: dct8[u * 8 + x]
  dct8: `
const float dct8[64] = float[64](
  0.353553, 0.353553, 0.353553, 0.353553, 0.353553, 0.353553, 0.353553, 0.353553,
  0.490393, 0.415735, 0.277785, 0.0975452, -0.0975452, -0.277785, -0.415735, -0.490393,
  0.46194, 0.191342, -0.191342, -0.46194, -0.46194, -0.191342, 0.191342, 0.46194,
  0.415735, -0.0975452, -0.490393, -0.277785, 0.277785, 0.490393, 0.0975452, -0.415735,
  0.353553, -0.353553, -0.353553, 0.353553, 0.353553, -0.353553, -0.353553, 0.353553,
  0.277785, -0.490393, 0.0975452, 0.415735, -0.415735, -0.0975452, 0.490393, -0.277785,
  0.191342, -0.46194, 0.46194, -0.191342, -0.191342, 0.46194, -0.46194, 0.191342,
  0.0975452, -0.277785, 0.415735, -0.490393, 0.490393, -0.415735, 0.277785, -0.0975452
);`,

  // scales HSV saturation, uses the two helpers above (included automatically)
  adjustSaturation: `
vec3 adjustSaturation(vec3 c, float amount) {
  vec3 hsv = rgbToHsv(c);
  hsv.y *= amount;
  return hsvToRgb(hsv);
}`,
} as const satisfies Record<string, string>;

export type HelperName = keyof typeof HelperFunctions;

const library: Record<string, string> = HelperFunctions;

/** the requested helpers plus everything they call, dependencies first */
function resolveHelpers(requested: readonly string[]): string[] {
  const ordered: string[] = [];
  const visiting = new Set<string>();

  const visit = (name: string) => {
    if (ordered.includes(name)) return;
    const code = library[name];
    if (code === undefined) {
      throw new Error(
        `Unknown helper function "${name}". Known: ${Object.keys(library).join(", ")}`,
      );
    }
    if (visiting.has(name)) {
      throw new Error(`Helper function "${name}" depends on itself`);
    }

    visiting.add(name);
    for (const other of Object.keys(library)) {
      if (other !== name && new RegExp(`\\b${other}\\b`).test(code))
        visit(other);
    }
    visiting.delete(name);
    ordered.push(name);
  };

  requested.forEach(visit);
  return ordered;
}

export function FragmentShaderBuilder({
  uniforms = {},
  functions = [],
  body,
}: Filter) {
  const uniformLines = Object.entries(uniforms)
    .map(([name, type]) => `uniform ${type} ${name};`)
    .join("\n");

  const helperLines = resolveHelpers(functions)
    .map((name) => library[name])
    .join("\n");

  return `#version 300 es
  precision highp float;
  in vec2 vUv;
  out vec4 fragColor;
  uniform sampler2D uTexture;
  uniform float uTime; // seconds since the renderer was created
  uniform vec2 uCrop;
  ${uniformLines}
  ${helperLines}

  void main() {
    vec4 color = texture(uTexture, vUv);
    ${body}
    fragColor = color;
  }
  `;
}
