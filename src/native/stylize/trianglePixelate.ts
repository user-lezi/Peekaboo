import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "triangle-pixelate",
  name: "Triangle Pixelate",
  description: "Breaks the image into a mosaic of triangle-shaped tiles.",
  category: "stylize",
  uniforms: { uSize: "float", uAngle: "float" },
  values: { uSize: 24, uAngle: 0 },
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
    float size = max(2.0, uSize);
    vec2 center = res * 0.5;
    vec2 pos = vUv * res - center;

    float rad = radians(uAngle);
    float c = cos(rad);
    float s = sin(rad);
    mat2 rot = mat2(c, -s, s, c);
    mat2 invRot = mat2(c, s, -s, c);

    vec2 rotPos = rot * pos;
    vec2 cell = floor(rotPos / size);
    vec2 local = fract(rotPos / size);

    bool flipDiag = mod(cell.x + cell.y, 2.0) < 0.5;
    bool upperTri = flipDiag ? (local.x + local.y < 1.0) : (local.x < local.y);

    vec2 sampleOffset;
    if (flipDiag) {
      sampleOffset = upperTri ? vec2(0.33, 0.33) : vec2(0.67, 0.67);
    } else {
      sampleOffset = upperTri ? vec2(0.33, 0.67) : vec2(0.67, 0.33);
    }

    vec2 rotSamplePos = (cell + sampleOffset) * size;
    vec2 samplePos = invRot * rotSamplePos + center;
    vec2 sampleUv = clamp(samplePos / res, 0.0, 1.0);
    color = texture(uTexture, sampleUv);
  `,
} satisfies FilterDef;
