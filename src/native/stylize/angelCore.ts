import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "angel-core",
  name: "Angel Core",
  description: "Soft pastel colors, a gentle glow, and tiny sparkles.",
  category: "stylize",
  uniforms: {
    uHalo: "float",
    uPastel: "float",
    uGlint: "float",
  },
  values: {
    uHalo: 0.55,
    uPastel: 0.4,
    uGlint: 0.5,
  },
  controls: {
    uHalo: {
      type: "range",
      label: "Halo Glow",
      min: 0,
      max: 1,
      step: 0.02,
    },
    uPastel: {
      type: "range",
      label: "Pastel Lift",
      min: 0,
      max: 1,
      step: 0.02,
    },
    uGlint: {
      type: "range",
      label: "Star Glint",
      min: 0,
      max: 1,
      step: 0.02,
    },
  },
  body: `
    vec2 texel = 1.0 / max(vec2(textureSize(uTexture, 0)), vec2(1.0));
    vec4 base = texture(uTexture, vUv);

    // Highlight bloom + 4-point cross star rays
    vec3 bloom = vec3(0.0);
    vec3 star = vec3(0.0);
    for (int i = -4; i <= 4; i++) {
      float fi = float(i);
      float w = exp(-abs(fi) * 0.45);
      vec3 sx = texture(uTexture, clamp(vUv + vec2(fi * 3.0 * texel.x, 0.0), 0.0, 1.0)).rgb;
      vec3 sy = texture(uTexture, clamp(vUv + vec2(0.0, fi * 3.0 * texel.y), 0.0, 1.0)).rgb;
      vec3 d1 = texture(uTexture, clamp(vUv + vec2(fi, fi) * 2.0 * texel, 0.0, 1.0)).rgb;
      vec3 d2 = texture(uTexture, clamp(vUv + vec2(fi, -fi) * 2.0 * texel, 0.0, 1.0)).rgb;

      bloom += (d1 + d2) * 0.5 * w;
      star += max(vec3(0.0), sx - 0.65) * w + max(vec3(0.0), sy - 0.65) * w;
    }
    bloom /= 4.5;

    // Airy pastel shadow lift and iridescent tint
    vec3 col = mix(base.rgb, 1.0 - (1.0 - base.rgb) * (1.0 - bloom * 0.65), uHalo);
    col = mix(col, pow(col, vec3(0.82)) * vec3(1.03, 0.99, 1.05) + vec3(0.04, 0.035, 0.05), uPastel);
    col += star * 0.16 * uGlint * vec3(1.0, 0.96, 1.04);

    color = vec4(clamp(col, 0.0, 1.0), base.a);
  `,
} satisfies FilterDef;
