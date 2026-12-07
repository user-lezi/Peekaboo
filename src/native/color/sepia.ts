import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "sepia",
  name: "Sepia",
  description: "Adds a warm brown tone like an old photograph.",
  category: "color",
  body: `
    vec3 tone = vec3(
      dot(color.rgb, vec3(0.393, 0.769, 0.189)),
      dot(color.rgb, vec3(0.349, 0.686, 0.168)),
      dot(color.rgb, vec3(0.272, 0.534, 0.131))
    );
    color.rgb = clamp(tone, 0.0, 1.0);
  `,
} satisfies FilterDef;
