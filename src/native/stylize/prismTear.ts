import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "prism-tear",
  name: "Prism Tear",
  description: "Refractive fault slices with directional shear and prism split",
  category: "stylize",
  uniforms: {
    uSlices: "float",
    uAngle: "float",
    uShear: "float",
    uDispersion: "float",
  },
  values: {
    uSlices: 12,
    uAngle: 28,
    uShear: 36,
    uDispersion: 8,
  },
  controls: {
    uSlices: {
      type: "range",
      label: "Slices",
      min: 3,
      max: 40,
      step: 1,
    },
    uAngle: {
      type: "range",
      label: "Angle",
      min: -180,
      max: 180,
      step: 1,
      unit: "deg",
    },
    uShear: {
      type: "range",
      label: "Shear",
      min: 0,
      max: 120,
      step: 1,
      unit: "px",
    },
    uDispersion: {
      type: "range",
      label: "Prism Split",
      min: 0,
      max: 30,
      step: 0.5,
      unit: "px",
    },
  },
  body: `
    vec2 res = vec2(textureSize(uTexture, 0));
    vec2 center = res * 0.5;
    vec2 p = vUv * res - center;

    float rad = radians(uAngle);
    float c = cos(rad);
    float s = sin(rad);

    // Axis perpendicular to the cut planes and tangent along the slice direction
    vec2 n = vec2(c, s);
    vec2 t = vec2(-s, c);

    float bandHeight = max(8.0, res.y / max(1.0, uSlices));
    float coordAlongNormal = dot(p, n);
    float bandIdx = floor(coordAlongNormal / bandHeight);
    float edgeDist = min(
      fract(coordAlongNormal / bandHeight),
      1.0 - fract(coordAlongNormal / bandHeight)
    ) * bandHeight;

    // Deterministic pseudo-random offset per slice band
    float h = fract(sin(bandIdx * 127.1 + 311.7) * 43758.5453123) * 2.0 - 1.0;
    float shiftPx = h * uShear;

    // Boost chromatic spread right near slice seams for a glass-edge glint
    float seamGlint = 1.0 - smoothstep(0.0, 4.0, edgeDist);
    float splitPx = uDispersion * (0.35 + 1.4 * seamGlint);

    vec2 basePos = p + t * shiftPx + center;
    vec2 rUv = clamp((basePos + t * splitPx) / res, 0.0, 1.0);
    vec2 gUv = clamp(basePos / res, 0.0, 1.0);
    vec2 bUv = clamp((basePos - t * splitPx) / res, 0.0, 1.0);

    float r = texture(uTexture, rUv).r;
    float g = texture(uTexture, gUv).g;
    float b = texture(uTexture, bUv).b;
    float a = texture(uTexture, gUv).a;

    // Subtle specular catchlight along the fracture lines
    vec3 glint = vec3(0.85, 0.92, 1.0) * seamGlint * (uDispersion > 0.0 ? 0.14 : 0.0);

    color = vec4(clamp(vec3(r, g, b) + glint, 0.0, 1.0), a);
  `,
} satisfies FilterDef;
