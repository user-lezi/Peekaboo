import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "pseudo-depth",
  name: "Pseudo Depth",
  description: "Creates a depth-style map from image brightness.",
  category: "analysis",
  functions: ["luma", "turbo"],
  uniforms: {
    uSmooth: "float",
    uFocus: "float",
    uPosition: "float",
    uContrast: "float",
    uColormap: "bool",
    uInvert: "bool",
  },
  values: {
    uSmooth: 3,
    uFocus: 0.35,
    uPosition: 0.2,
    uContrast: 1.4,
    uColormap: true,
    uInvert: false,
  },
  controls: {
    uSmooth: {
      type: "range",
      label: "Smoothing",
      min: 1,
      max: 12,
      step: 0.5,
      unit: "px",
    },
    uFocus: { type: "range", label: "Focus cue", min: 0, max: 1, step: 0.01 },
    uPosition: {
      type: "range",
      label: "Bottom = near",
      min: 0,
      max: 1,
      step: 0.01,
    },
    uContrast: {
      type: "range",
      label: "Contrast",
      min: 0.5,
      max: 3,
      step: 0.05,
    },
    uColormap: { type: "toggle", label: "Color map" },
    uInvert: { type: "toggle", label: "Invert" },
  },
  body: `
    vec2 texel = 1.0 / vec2(textureSize(uTexture, 0));
    vec2 stride = texel * uSmooth;

    // 3x3 neighbourhood brightness
    float l[9];
    float mean = 0.0;
    for (int i = 0; i < 9; i++) {
      vec2 o = vec2(float(i % 3 - 1), float(i / 3 - 1)) * stride;
      l[i] = luma(texture(uTexture, vUv + o).rgb);
      mean += l[i];
    }
    mean /= 9.0;

    // focus: how much the neighbourhood varies (sharp = high)
    float detail = 0.0;
    for (int i = 0; i < 9; i++) detail += abs(l[i] - mean);
    detail = clamp(detail / 9.0 * 12.0, 0.0, 1.0);

    vec2 screenUv = (vUv - 0.5) / uCrop + 0.5;      // 0 at the top of the visible frame

    float depth = mix(mean, detail, uFocus);
    depth = mix(depth, screenUv.y, uPosition);
    depth = clamp((depth - 0.5) * uContrast + 0.5, 0.0, 1.0);
    if (uInvert) depth = 1.0 - depth;

    color.rgb = uColormap ? turbo(depth) : vec3(depth);
  `,
} satisfies FilterDef;
