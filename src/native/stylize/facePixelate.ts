import { FaceApiAnalyzer } from "@core/analyzers/FaceApiAnalyzer";
import {
  FACE_SELECT_GLSL,
  FACE_UNIFORMS,
  FACE_VALUES,
} from "@core/analyzers/FaceApiAnalyzer";
import type { FilterDef } from "@core/FilterRegistry";

export default {
  id: "face-pixelate",
  name: "Face Pixelate",
  description: "Chunky, face-sized pixels with clean edges",
  category: "stylize",
  analyzer: FaceApiAnalyzer,
  uniforms: { ...FACE_UNIFORMS, uBlocks: "int" },
  values: { ...FACE_VALUES, uBlocks: 12 },
  controls: {
    uBlocks: {
      type: "range",
      label: "Blocks across face",
      min: 5,
      max: 28,
      step: 1,
    },
  },
  body: `
    ${FACE_SELECT_GLSL}
    if (insideFace) {
      vec2 resolution = vec2(textureSize(uTexture, 0));
      vec2 facePixels = max((faceBounds.zw - faceBounds.xy) * resolution, vec2(1.0));
      float blockSize = max(2.0, facePixels.x / float(uBlocks));
      vec2 localPixels = (vUv - faceBounds.xy) * resolution;
      vec2 sampleUv = faceBounds.xy +
        (floor(localPixels / blockSize) + 0.5) * blockSize / resolution;
      color.rgb = texture(uTexture, clamp(sampleUv, faceBounds.xy, faceBounds.zw)).rgb;
    }
  `,
} satisfies FilterDef;
