import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "film-grain",
  name: "Film Grain",
  description: "Adds moving film grain to your image.",
  category: "noise",
  uniforms: { uAmount: "float", uSize: "float" },
  values: { uAmount: 0.25, uSize: 1.5 },
  controls: {
    uAmount: { type: "range", label: "Amount", min: 0, max: 1, step: 0.01 },
    uSize: {
      type: "range",
      label: "Grain size",
      min: 1,
      max: 6,
      step: 0.1,
      unit: "px",
    },
  },
  body: `
  vec2 texSize = vec2(textureSize(uTexture, 0));
  float grainSize = max(uSize, 1.0);
  vec2 cell = floor(vUv * texSize / grainSize);

  // Step time at ~24 fps and wrap to prevent large-value precision artifacts
  float frame = mod(floor(uTime * 24.0), 1024.0);
  vec3 p3 = fract(vec3(cell.xy, frame) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  float h = fract((p3.x + p3.y) * p3.z);

  float noise = (h - 0.5) * 2.0;
  color.rgb += noise * uAmount * 0.5;
`,
} satisfies FilterDef;
