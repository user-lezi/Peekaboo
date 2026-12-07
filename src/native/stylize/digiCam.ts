// stylize/digiCam.ts
import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "digi-cam",
  name: "2004 DigiCam",
  description:
    "A bright flash look with cool shadows, like an early digital camera.",
  category: "stylize",
  uniforms: {
    uFlash: "float",
    uSharpness: "float",
    uCoolShadows: "float",
  },
  values: {
    uFlash: 0.35,
    uSharpness: 0.6,
    uCoolShadows: 0.4,
  },
  controls: {
    uFlash: {
      type: "range",
      label: "Flash Punch",
      min: 0,
      max: 1,
      step: 0.02,
    },
    uSharpness: {
      type: "range",
      label: "CCD Sharpen",
      min: 0,
      max: 1.5,
      step: 0.05,
    },
    uCoolShadows: {
      type: "range",
      label: "Cool Shadows",
      min: 0,
      max: 1,
      step: 0.02,
    },
  },
  body: `
    vec2 res = vec2(textureSize(uTexture, 0));
    vec2 texel = 1.0 / max(res, vec2(1.0));

    vec4 base = texture(uTexture, vUv);
    vec3 col = base.rgb;

    // 4-neighbor high-pass edge crispness characteristic of early digicam sensors
    vec3 n = texture(uTexture, clamp(vUv + vec2(0.0, texel.y), 0.0, 1.0)).rgb;
    vec3 s = texture(uTexture, clamp(vUv - vec2(0.0, texel.y), 0.0, 1.0)).rgb;
    vec3 e = texture(uTexture, clamp(vUv + vec2(texel.x, 0.0), 0.0, 1.0)).rgb;
    vec3 w = texture(uTexture, clamp(vUv - vec2(texel.x, 0.0), 0.0, 1.0)).rgb;
    vec3 blur4 = (n + s + e + w) * 0.25;
    col += (col - blur4) * uSharpness;

    // Contrast + direct-flash highlight lift/clipping
    col = (col - 0.5) * (1.0 + 0.35 * uFlash) + 0.5;
    col += smoothstep(0.55, 0.98, dot(col, vec3(0.299, 0.587, 0.114))) * (0.28 * uFlash);

    // Push shadows slightly cool cyan-blue like auto-WB under harsh flash
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    float shadowMask = 1.0 - smoothstep(0.05, 0.65, luma);
    vec3 coolTint = vec3(-0.06, 0.02, 0.10) * uCoolShadows * shadowMask;
    col += coolTint;

    // Slight saturation boost for compact CCD punch
    vec3 gray = vec3(luma);
    col = mix(gray, col, 1.0 + 0.22 * uFlash);

    color = vec4(clamp(col, 0.0, 1.0), base.a);
  `,
} satisfies FilterDef;
