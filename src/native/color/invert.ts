import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "invert",
  name: "Invert",
  description: "Reverses the colors for a photo-negative look.",
  category: "color",
  body: `
      color.rgb = 1.0 - color.rgb;
    `,
} satisfies FilterDef;
