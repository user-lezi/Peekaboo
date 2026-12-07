import { FaceInsightsAnalyzer } from "@core/analyzers/FaceApiAnalyzer";
import {
  FACE_SELECT_GLSL,
  FACE_UNIFORMS,
  FACE_VALUES,
} from "@core/analyzers/FaceApiAnalyzer";
import type { FilterDef } from "@core/FilterRegistry";

export default {
  id: "face-detect",
  name: "Face Detect",
  description:
    "Show face boxes with local, approximate age and expression guesses",
  category: "analysis",
  analyzer: FaceInsightsAnalyzer,
  uniforms: FACE_UNIFORMS,
  values: FACE_VALUES,
  body: `
    ${FACE_SELECT_GLSL}
    if (insideFace) {
      vec2 resolution = vec2(textureSize(uTexture, 0));
      vec2 edge = min(vUv - faceBounds.xy, faceBounds.zw - vUv) * resolution;
      float line = 1.0 - smoothstep(1.0, 2.8, min(edge.x, edge.y));
      color.rgb = mix(color.rgb, vec3(0.15, 1.0, 0.72), line);
    }
  `,
} satisfies FilterDef;
