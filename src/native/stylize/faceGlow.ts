import { FaceApiAnalyzer } from "@core/analyzers/FaceApiAnalyzer";
import {
  FACE_SELECT_GLSL,
  FACE_UNIFORMS,
  FACE_VALUES,
} from "@core/analyzers/FaceApiAnalyzer";
import type { FilterDef } from "@core/FilterRegistry";

export default {
  id: "face-glow",
  name: "Face Glow",
  description: "Adds a bright neon outline around detected faces.",
  category: "stylize",
  analyzer: FaceApiAnalyzer,
  uniforms: { ...FACE_UNIFORMS, uGlow: "float" },
  values: { ...FACE_VALUES, uGlow: 0.8 },
  controls: {
    uGlow: {
      type: "range",
      label: "Glow",
      min: 0.2,
      max: 1,
      step: 0.05,
    },
  },
  body: `
    ${FACE_SELECT_GLSL}
    if (insideFace) {
      vec2 resolution = vec2(textureSize(uTexture, 0));
      vec2 edge = min(vUv - faceBounds.xy, faceBounds.zw - vUv) * resolution;
      float distanceToEdge = min(edge.x, edge.y);
      float frame = 1.0 - smoothstep(1.0, 5.0, distanceToEdge);
      float halo = exp(-max(distanceToEdge - 3.0, 0.0) * 0.12) * (1.0 - frame);
      color.rgb = mix(color.rgb, vec3(0.1, 0.95, 1.0), frame * uGlow);
      color.rgb += vec3(0.03, 0.22, 0.3) * halo * uGlow;
    }
  `,
} satisfies FilterDef;
