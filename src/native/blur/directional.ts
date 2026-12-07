import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "directional-blur",
  name: "Directional Blur",
  description: "Smears the image in one direction.",
  category: "blur",
  uniforms: { uLength: "float", uAngle: "float" },
  values: { uLength: 30, uAngle: 0 },
  controls: {
    uLength: {
      type: "range",
      label: "Length",
      min: 0,
      max: 120,
      step: 1,
      unit: "px",
    },
    uAngle: {
      type: "range",
      label: "Angle",
      min: 0,
      max: 180,
      step: 1,
      unit: "°",
    },
  },
  body: `
    vec2 texel = 1.0 / vec2(textureSize(uTexture, 0));
    float a = radians(uAngle);
    vec2 line = vec2(cos(a), sin(a)) * texel * uLength;
    vec4 sum = vec4(0.0);
    for (int i = 0; i < 32; i++) {
      float t = float(i) / 31.0 - 0.5;
      sum += texture(uTexture, vUv + line * t);
    }
    color = sum / 32.0;
  `,
} satisfies FilterDef;
