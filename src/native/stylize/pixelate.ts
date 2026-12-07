import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "pixelate",
  name: "Pixelate",
  description: "Breaks the image into square pixel blocks.",
  category: "stylize",
  uniforms: { uSize: "float", uAngle: "float" },
  values: { uSize: 16, uAngle: 0 },
  controls: {
    uSize: {
      type: "range",
      label: "Size",
      min: 1,
      max: 120,
      step: 1,
      unit: "px",
    },
    uAngle: {
      type: "range",
      label: "Rotation",
      min: -180,
      max: 180,
      step: 1,
      unit: "deg",
    },
  },
  body: `
    vec2 res = vec2(textureSize(uTexture, 0));
    float size = max(1.0, uSize);
    vec2 center = res * 0.5;
    vec2 pos = vUv * res - center;

    float rad = radians(uAngle);
    float c = cos(rad);
    float s = sin(rad);
    mat2 rot = mat2(c, -s, s, c);
    mat2 invRot = mat2(c, s, -s, c);

    vec2 rotPos = rot * pos;
    vec2 cell = floor(rotPos / size);
    vec2 rotCenter = (cell + 0.5) * size;

    vec2 samplePos = invRot * rotCenter + center;
    vec2 sampleUv = clamp(samplePos / res, 0.0, 1.0);
    color = texture(uTexture, sampleUv);
  `,
} satisfies FilterDef;
