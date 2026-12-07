import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "box-blur",
  name: "Box Blur",
  description: "Softens the image with a basic blur.",
  category: "blur",
  uniforms: { uSize: "float" },
  values: { uSize: 3 },
  controls: {
    uSize: {
      type: "range",
      label: "Size",
      min: 0,
      max: 20,
      step: 0.5,
      unit: "px",
    },
  },
  body: `
  if (uSize <= 0.001) {
    // if zero lol
    color = texture(uTexture, vUv);
  } else {
    vec2 texel = 1.0 / vec2(textureSize(uTexture, 0));
    vec2 stride = texel * uSize / 4.0;
    vec4 sum = vec4(0.0);
    int samples = 0;

    for (int x = -4; x <= 4; x++) {
      for (int y = -4; y <= 4; y++) {
        sum += texture(uTexture, vUv + vec2(x, y) * stride);
        samples++;
      }
    }

    color = sum / float(samples);
  }
  `,
} satisfies FilterDef;
