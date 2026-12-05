import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "invert",
  name: "Invert",
  description: "Flips every color",
  category: "color",
  body: `
      color.rgb = 1.0 - color.rgb;
    `,
} satisfies FilterDef;
