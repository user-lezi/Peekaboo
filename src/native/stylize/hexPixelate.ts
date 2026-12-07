import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "hex-pixelate",
  name: "Hex Pixelate",
  description: "Breaks the image into colorful hexagon-shaped tiles.",
  category: "stylize",
  uniforms: { uSize: "float", uAngle: "float" },
  values: { uSize: 20, uAngle: 0 },
  controls: {
    uSize: {
      type: "range",
      label: "Size",
      min: 4,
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
    float scale = max(2.0, uSize);
    vec2 center = res * 0.5;
    vec2 pos = vUv * res - center;

    float rad = radians(uAngle);
    float c = cos(rad);
    float s = sin(rad);
    mat2 rot = mat2(c, -s, s, c);
    mat2 invRot = mat2(c, s, -s, c);

    vec2 p = (rot * pos) / scale;

    vec2 r = vec2(1.0, 1.7320508); // 1 : sqrt(3)
    vec2 h = r * 0.5;

    vec2 a = mod(p, r) - h;
    vec2 b = mod(p - h, r) - h;

    vec2 gv = dot(a, a) < dot(b, b) ? a : b;
    vec2 hexCenter = p - gv;

    vec2 samplePos = invRot * (hexCenter * scale) + center;
    vec2 sampleUv = clamp(samplePos / res, 0.0, 1.0);
    color = texture(uTexture, sampleUv);
  `,
} satisfies FilterDef;
