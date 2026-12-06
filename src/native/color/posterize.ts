import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "posterize",
  name: "Posterize",
  description: "Reduces color levels per channel for a flat, poster-like look",
  category: "color",
  uniforms: { uLevels: "float" },
  values: { uLevels: 4 },
  controls: {
    uLevels: {
      type: "range",
      label: "Levels",
      min: 2,
      max: 32,
      step: 1,
    },
  },
  body: `
    vec4 texColor = texture(uTexture, vUv);
    float steps = max(2.0, uLevels) - 1.0;
    vec3 posterized = floor(texColor.rgb * steps + 0.5) / steps;
    color = vec4(posterized, texColor.a);
  `,
} satisfies FilterDef;
