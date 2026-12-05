import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "psx-horror",
  name: "PSX Horror",
  description: "Low-res dithered dark vignette",
  category: "stylize",
  functions: ["hash21", "bayer4x4"],
  uniforms: {
    uPixelRes: "float",
    uColorSteps: "int",
    uNoise: "float",
    uDither: "bool",
    uDitherStrength: "float",
    uGlow: "bool",
    uGlowStrength: "float",
    uGlowSpread: "float",
    uVintage: "bool",
    uVintageStrength: "float",
  },
  values: {
    uPixelRes: 240,
    uColorSteps: 16,
    uNoise: 0.1,
    uDither: true,
    uDitherStrength: 0.3,
    uGlow: true,
    uGlowStrength: 0.4,
    uGlowSpread: 0.005,
    uVintage: true,
    uVintageStrength: 0.8,
  },
  controls: {
    uPixelRes: {
      type: "range",
      label: "Resolution",
      min: 64,
      max: 512,
      step: 1,
      unit: "px",
    },
    uColorSteps: {
      type: "range",
      label: "Color steps",
      min: 2,
      max: 64,
      step: 1,
    },
    uNoise: { type: "range", label: "Noise", min: 0, max: 1, step: 0.01 },
    uDither: { type: "toggle", label: "Dither" },
    uDitherStrength: {
      type: "range",
      label: "Dither strength",
      min: 0,
      max: 1,
      step: 0.01,
    },
    uGlow: { type: "toggle", label: "Glow" },
    uGlowStrength: {
      type: "range",
      label: "Glow strength",
      min: 0,
      max: 1,
      step: 0.01,
    },
    uGlowSpread: {
      type: "range",
      label: "Glow spread",
      min: 0.001,
      max: 0.01,
      step: 0.0005,
    },
    uVintage: { type: "toggle", label: "Dark edges" },
    uVintageStrength: {
      type: "range",
      label: "Edge strength",
      min: 0,
      max: 1,
      step: 0.01,
    },
  },
  body: `
      vec2 uv = (vUv - 0.5) / uCrop + 0.5;
  
      vec2 snapped = floor(uv * uPixelRes) / uPixelRes;
      vec3 c = texture(uTexture, 0.5 + (snapped - 0.5) * uCrop).rgb;
  
      if (uGlow) {
        vec3 glow = vec3(0.0);
        for (int x = -1; x <= 1; x++) {
          for (int y = -1; y <= 1; y++) {
            vec2 ofs = vec2(float(x), float(y)) * uGlowSpread;
            glow += texture(uTexture, vUv + ofs * uCrop).rgb;
          }
        }
        c += glow / 9.0 * uGlowStrength;
      }
  
      float steps = float(uColorSteps);
      c = floor(c * steps + 0.5) / steps;
  
      c += (hash21(uv + uTime) - 0.5) * uNoise;
  
      if (uDither) {
        // the original matrix is index / 16, the shared helper is (index + 0.5) / 16
        float threshold = bayer4x4(gl_FragCoord.xy) - 0.5 / 16.0;
        c += uDitherStrength * (threshold - 0.5);
      }
  
      if (uVintage) {
        float edge = smoothstep(0.4, 0.8, distance(uv, vec2(0.5)));
        c = mix(c, vec3(0.0), edge * uVintageStrength);
      }
  
      color.rgb = clamp(c, 0.0, 1.0);
    `,
} satisfies FilterDef;
