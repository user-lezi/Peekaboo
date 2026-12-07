import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "oil-painting",
  name: "Oil Painting",
  description: "Turns your photo into a painting with visible brush strokes.",
  category: "stylize",
  functions: ["luma"],
  uniforms: { uRadius: "int", uLevels: "int" },
  values: { uRadius: 4, uLevels: 14 },
  controls: {
    uRadius: {
      type: "range",
      label: "Brush size",
      min: 1,
      max: 8,
      step: 1,
      unit: "px",
    },
    uLevels: {
      type: "range",
      label: "Detail levels",
      min: 4,
      max: 24,
      step: 1,
    },
  },
  body: `
    vec2 texel = 1.0 / vec2(textureSize(uTexture, 0));
    float levels = float(uLevels);

    float count[24];
    vec3 sum[24];
    for (int i = 0; i < 24; i++) {
      count[i] = 0.0;
      sum[i] = vec3(0.0);
    }

    for (int dy = -uRadius; dy <= uRadius; dy++) {
      for (int dx = -uRadius; dx <= uRadius; dx++) {
        if (dx * dx + dy * dy > uRadius * uRadius) continue; // round brush

        vec3 c = texture(uTexture, vUv + vec2(float(dx), float(dy)) * texel).rgb;
        int bin = int(min(luma(c) * levels, levels - 1.0));
        count[bin] += 1.0;
        sum[bin] += c;
      }
    }

    // paint with the busiest brightness group
    float bestCount = 0.0;
    vec3 painted = color.rgb;
    for (int i = 0; i < 24; i++) {
      if (count[i] > bestCount) {
        bestCount = count[i];
        painted = sum[i] / count[i];
      }
    }
    color.rgb = painted;
  `,
} satisfies FilterDef;
