import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "buckshot",
  name: "Buckshot",
  description: "Buckshot roulette filter.",
  category: "stylize",
  functions: ["bayer4x4"],
  uniforms: {
    uExposure: "float",
    uContrast: "float",
    uSaturation: "float",
    uPixelate: "bool",
    uPixelSize: "float",
    uPosterize: "bool",
    uLevels: "float",
    uDither: "float",
    uChroma: "float",
    uVignette: "float",
    uGrain: "float",
    uTint: "vec3",
    uTintStrength: "float",
  },
  values: {
    uExposure: 1.0,
    uContrast: 1.05,
    uSaturation: 0.9,
    uPixelate: true,
    uPixelSize: 3.0,
    uPosterize: true,
    uLevels: 16,
    uDither: 0.35,
    uChroma: 0.07,
    uVignette: 1.0,
    uGrain: 0.2,
    uTint: [0.95, 1.03, 0.9],
    uTintStrength: 0.15,
  },
  controls: {
    uExposure: {
      type: "range",
      label: "Exposure",
      min: 0.5,
      max: 2,
      step: 0.01,
    },
    uContrast: {
      type: "range",
      label: "Contrast",
      min: 0.5,
      max: 2,
      step: 0.01,
    },
    uSaturation: {
      type: "range",
      label: "Saturation",
      min: 0,
      max: 2,
      step: 0.01,
    },
    uPixelate: { type: "toggle", label: "Pixelate" },
    uPixelSize: {
      type: "range",
      label: "Pixel size",
      min: 0.5,
      max: 6,
      step: 0.1,
      unit: "px",
    },
    uPosterize: { type: "toggle", label: "Posterize" },
    uLevels: { type: "range", label: "Color levels", min: 2, max: 16, step: 1 },
    uDither: { type: "range", label: "Dither", min: 0, max: 1, step: 0.01 },
    uChroma: { type: "range", label: "Aberration", min: 0, max: 2, step: 0.01 },
    uVignette: { type: "range", label: "Vignette", min: 0, max: 2, step: 0.01 },
    uGrain: { type: "range", label: "Grain", min: 0, max: 1, step: 0.01 },
    uTint: { type: "color", label: "Tint" },
    uTintStrength: {
      type: "range",
      label: "Tint strength",
      min: 0,
      max: 1,
      step: 0.01,
    },
  },
  body: `
  vec2 px = 1.0 / vec2(textureSize(uTexture, 0));
  vec2 uv = vUv;

  if (uPixelate) {
    vec2 cell = px * uPixelSize;
    uv = floor(uv / cell) * cell + cell * 0.5;
  }

  vec2 dir = uv - vec2(0.5);
  float dist = length(dir / uCrop);   
  float ca = uChroma * dist * dist;

  vec3 col;
  col.r = texture(uTexture, uv + dir * ca).r;
  col.g = texture(uTexture, uv).g;
  col.b = texture(uTexture, uv - dir * ca).b;

  col *= uExposure;
  col = mix(col, col * uTint, uTintStrength);

  if (uPosterize) {
    float threshold = bayer4x4(floor(uv / px));
    vec3 q = floor(col * uLevels + threshold * uDither);
    col = q / (uLevels - 1.0);
  }

  col = (col - 0.5) * uContrast + 0.5;
  float peak = max(col.r, max(col.g, col.b));
  col = peak <= 1e-5
    ? vec3(peak)
    : vec3(peak) - (vec3(peak) - col) * uSaturation;
  col = clamp(col, 0.0, 1.0);

  float vignette = smoothstep(0.5, 0.9, dist) * uVignette;
  col *= clamp(1.0 - vignette, 0.0, 1.0);

  float n = fract(sin(dot(floor(uv / px), vec2(12.9898, 78.233)) + uTime * 37.0) * 43758.5453);
  col += (n - 0.5) * (px.x + px.y) * 2.0 * uGrain;

  color = vec4(clamp(col, 0.0, 1.0), 1.0);
`,
} satisfies FilterDef;
