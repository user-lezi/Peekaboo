import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "gaussian-blur",
  name: "Gaussian Blur",
  description: "Applies a smooth, soft blur.",
  category: "blur",
  uniforms: { uRadius: "float" },
  values: { uRadius: 8 },
  controls: {
    uRadius: {
      type: "range",
      label: "Radius",
      min: 0,
      max: 40,
      step: 0.5,
      unit: "px",
    },
  },
  body: `
    vec2 texel = 1.0 / vec2(textureSize(uTexture, 0));
    vec2 stride = texel * uRadius / 4.0;
    vec4 sum = vec4(0.0);
    float total = 0.0;
    for (int x = -4; x <= 4; x++) {
      for (int y = -4; y <= 4; y++) {
        float w = exp(-float(x * x + y * y) / 8.0);
        sum += texture(uTexture, vUv + vec2(x, y) * stride) * w;
        total += w;
      }
    }
    color = sum / total;
  `,
} satisfies FilterDef;
