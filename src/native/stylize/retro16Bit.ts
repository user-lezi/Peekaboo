import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "retro-16bit",
  name: "16-Bit Retro",
  description: "Gives your image chunky pixels and a retro game color palette.",
  category: "stylize",
  uniforms: {
    uPixelSize: "float",
    uColorDepth: "float",
    uScanlines: "float",
  },
  values: {
    uPixelSize: 3,
    uColorDepth: 16,
    uScanlines: 0.25,
  },
  controls: {
    uPixelSize: {
      type: "range",
      label: "Pixel Size",
      min: 1,
      max: 12,
      step: 1,
      unit: "px",
    },
    uColorDepth: {
      type: "range",
      label: "Color Levels",
      min: 4,
      max: 32,
      step: 1,
    },
    uScanlines: {
      type: "range",
      label: "Scanlines",
      min: 0,
      max: 0.8,
      step: 0.02,
    },
  },
  body: `
    vec2 res = vec2(textureSize(uTexture, 0));
    float px = max(1.0, uPixelSize);
    vec2 fragPx = vUv * res;
    vec2 cell = floor(fragPx / px);
    vec2 sampleUv = clamp(((cell + 0.5) * px) / res, 0.0, 1.0);

    vec4 src = texture(uTexture, sampleUv);
    float steps = max(2.0, uColorDepth) - 1.0;
    vec3 col = floor(src.rgb * steps + 0.5) / steps;

    float scan = sin((fragPx.y / px) * 3.14159265);
    col *= 1.0 - uScanlines * (0.5 - 0.5 * scan);

    color = vec4(clamp(col, 0.0, 1.0), src.a);
  `,
} satisfies FilterDef;
