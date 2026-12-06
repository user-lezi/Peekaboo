import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "polaroid",
  name: "Polaroid SX-70",
  description: "Creamy highlights with cool teal-tinted vintage shadows",
  category: "color",
  uniforms: {
    uTint: "float",
    uFade: "float",
    uVignette: "float",
  },
  values: {
    uTint: 0.55,
    uFade: 0.4,
    uVignette: 0.35,
  },
  controls: {
    uTint: {
      type: "range",
      label: "SX-70 Tint",
      min: 0,
      max: 1,
      step: 0.02,
    },
    uFade: {
      type: "range",
      label: "Creamy Fade",
      min: 0,
      max: 1,
      step: 0.02,
    },
    uVignette: {
      type: "range",
      label: "Edge Falloff",
      min: 0,
      max: 1,
      step: 0.02,
    },
  },
  body: `
    vec4 src = texture(uTexture, vUv);
    vec3 col = src.rgb;
    float luma = dot(col, vec3(0.299, 0.587, 0.114));

    // Cool cyan-teal shadows & warm cream highlights
    vec3 shadowTint = vec3(0.88, 1.02, 1.05);
    vec3 highTint = vec3(1.06, 1.02, 0.90);
    vec3 graded = col * mix(shadowTint, highTint, smoothstep(0.15, 0.85, luma));
    col = mix(col, graded, uTint);

    // Soft analog S-curve + lifted black point
    col = mix(col, smoothstep(0.0, 1.0, col) * 0.9 + 0.055, uFade);

    // Subtle instant-film corner falloff
    vec2 d = vUv - 0.5;
    float vig = 1.0 - dot(d, d) * 1.4 * uVignette;
    col *= clamp(vig, 0.4, 1.0);

    color = vec4(clamp(col, 0.0, 1.0), src.a);
  `,
} satisfies FilterDef;
