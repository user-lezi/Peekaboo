import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "threshold",
  name: "Threshold",
  description: "Turns the image into stark black and white.",
  category: "color",
  uniforms: {
    threshold: "float",
    noise: "float",
    invert: "bool",
  },
  values: {
    threshold: 0.5,
    noise: 0.0,
    invert: false,
  },
  controls: {
    threshold: {
      type: "range",
      label: "Threshold",
      min: 0,
      max: 1,
      step: 0.01,
    },
    noise: { type: "range", label: "Noise", min: 0, max: 1, step: 0.01 },
    invert: { type: "toggle", label: "Invert" },
  },
  body: `
      vec2 px = 1.0 / vec2(textureSize(uTexture, 0));
      float lum = dot(color.rgb, vec3(0.2126, 0.7152, 0.0722));
      float frame = mod(floor(uTime * 24.0), 1024.0);
      float n = fract(sin(dot(floor(vUv / px), vec2(123.9898, 78.233)) + frame * 37.0) * 143758.5453);
      n *= n;
      lum += (n * 2.0 - 1.0) * noise;
      int val = lum <= threshold ? 0 : 1;
      if(invert) val = 1 - val;
      color.rgb = vec3(val);
    `,
} satisfies FilterDef;
