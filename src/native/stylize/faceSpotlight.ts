import { FaceApiAnalyzer } from "@core/analyzers/FaceApiAnalyzer";
import {
  FACE_SELECT_GLSL,
  FACE_UNIFORMS,
  FACE_VALUES,
} from "@core/analyzers/FaceApiAnalyzer";
import type { FilterDef } from "@core/FilterRegistry";

export default {
  id: "face-spotlight",
  name: "Portrait Spotlight",
  description: "Keep detected faces bright and gently dim the background",
  category: "stylize",
  analyzer: FaceApiAnalyzer,
  uniforms: { ...FACE_UNIFORMS, uDim: "float" },
  values: { ...FACE_VALUES, uDim: 0.48 },
  controls: {
    uDim: {
      type: "range",
      label: "Background dim",
      min: 0.15,
      max: 0.8,
      step: 0.05,
    },
  },
  body: `
    ${FACE_SELECT_GLSL}
    color.rgb *= insideFace ? 1.06 : uDim;
  `,
} satisfies FilterDef;
