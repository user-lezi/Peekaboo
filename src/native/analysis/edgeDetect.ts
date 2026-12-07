import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "edge-detect",
  name: "Edge Detect",
  description: "Highlights the outlines and edges in your image.",
  category: "analysis",
  functions: ["luma"],
  uniforms: {
    uThickness: "float",
    uStrength: "float",
    uThreshold: "float",
    uKeepImage: "float",
    uEdgeColor: "vec3",
    uInvert: "bool",
  },
  values: {
    uThickness: 1,
    uStrength: 2,
    uThreshold: 0.2,
    uKeepImage: 0,
    uEdgeColor: [1, 1, 1],
    uInvert: false,
  },
  controls: {
    uThickness: {
      type: "range",
      label: "Thickness",
      min: 0.5,
      max: 4,
      step: 0.1,
      unit: "px",
    },
    uStrength: {
      type: "range",
      label: "Strength",
      min: 0.5,
      max: 8,
      step: 0.1,
    },
    uThreshold: {
      type: "range",
      label: "Threshold",
      min: 0,
      max: 1,
      step: 0.01,
    },
    uKeepImage: {
      type: "range",
      label: "Keep image",
      min: 0,
      max: 1,
      step: 0.01,
    },
    uEdgeColor: { type: "color", label: "Edge color" },
    uInvert: { type: "toggle", label: "Invert" },
  },
  body: `
    vec2 t = uThickness / vec2(textureSize(uTexture, 0));

    float tl = luma(texture(uTexture, vUv + vec2(-t.x, -t.y)).rgb);
    float tc = luma(texture(uTexture, vUv + vec2( 0.0, -t.y)).rgb);
    float tr = luma(texture(uTexture, vUv + vec2( t.x, -t.y)).rgb);
    float ml = luma(texture(uTexture, vUv + vec2(-t.x,  0.0)).rgb);
    float mr = luma(texture(uTexture, vUv + vec2( t.x,  0.0)).rgb);
    float bl = luma(texture(uTexture, vUv + vec2(-t.x,  t.y)).rgb);
    float bc = luma(texture(uTexture, vUv + vec2( 0.0,  t.y)).rgb);
    float br = luma(texture(uTexture, vUv + vec2( t.x,  t.y)).rgb);

    float gx = (tr + 2.0 * mr + br) - (tl + 2.0 * ml + bl);
    float gy = (bl + 2.0 * bc + br) - (tl + 2.0 * tc + tr);
    float magnitude = length(vec2(gx, gy)) * uStrength;
    float edge = smoothstep(uThreshold, uThreshold + 0.15, magnitude);

    vec3 base = color.rgb * uKeepImage;
    vec3 result = mix(base, uEdgeColor, edge);
    if (uInvert) result = 1.0 - result;
    color.rgb = result;
  `,
} satisfies FilterDef;
