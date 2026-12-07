import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "duotone",
  name: "Duotone",
  description:
    "Recolors the shadows and highlights with two colors you choose.",
  category: "color",
  uniforms: { uShadow: "vec3", uHighlight: "vec3", uMix: "float" },
  values: {
    uShadow: [0.1, 0.05, 0.3],
    uHighlight: [1.0, 0.6, 0.3],
    uMix: 1,
  },
  controls: {
    uShadow: { type: "color", label: "Shadows" },
    uHighlight: { type: "color", label: "Highlights" },
    uMix: { type: "range", label: "Strength", min: 0, max: 1, step: 0.01 },
  },
  body: `
    float lum = dot(color.rgb, vec3(0.299, 0.587, 0.114));
    vec3 mapped = mix(uShadow, uHighlight, lum);
    color.rgb = mix(color.rgb, mapped, uMix);
  `,
} satisfies FilterDef;
