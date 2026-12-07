import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "disposable-cam",
  name: "Disposable Cam",
  description:
    "Adds warm film colors, faded shadows, and light around the edges.",
  category: "color",
  uniforms: {
    uWarmth: "float",
    uFade: "float",
    uLightLeak: "float",
  },
  values: {
    uWarmth: 0.45,
    uFade: 0.35,
    uLightLeak: 0.4,
  },
  controls: {
    uWarmth: {
      type: "range",
      label: "Warmth",
      min: 0,
      max: 1,
      step: 0.02,
    },
    uFade: {
      type: "range",
      label: "Shadow Fade",
      min: 0,
      max: 1,
      step: 0.02,
    },
    uLightLeak: {
      type: "range",
      label: "Light Leak",
      min: 0,
      max: 1,
      step: 0.02,
    },
  },
  body: `
    vec4 src = texture(uTexture, vUv);
    vec3 col = src.rgb;

    // Lifted magenta-amber blacks & golden highlights
    col = mix(col, col * vec3(1.06, 1.01, 0.90) + vec3(0.03, 0.015, 0.02), uWarmth);
    col = col * (1.0 - 0.14 * uFade) + vec3(0.06, 0.055, 0.065) * uFade;

    // Warm orange-red light leak along the left/bottom border
    float leakMask = smoothstep(0.45, 0.0, vUv.x) * (0.6 + 0.4 * smoothstep(0.7, 0.0, vUv.y));
    vec3 leakColor = vec3(1.0, 0.42, 0.12) * leakMask * uLightLeak * 0.55;
    col = 1.0 - (1.0 - clamp(col, 0.0, 1.0)) * (1.0 - leakColor);

    color = vec4(clamp(col, 0.0, 1.0), src.a);
  `,
} satisfies FilterDef;
