import { FilterDef } from "@core/FilterRegistry";

export default {
  id: "data-mosh",
  name: "Data Mosh",
  description: "Adds glitchy blocks and smears, like corrupted video.",
  category: "noise",
  uniforms: {
    uBlockSize: "float",
    uAmount: "float",
    uSmear: "float",
    uSpeed: "float",
  },
  values: { uBlockSize: 32, uAmount: 0.3, uSmear: 0.5, uSpeed: 6 },
  controls: {
    uBlockSize: {
      type: "range",
      label: "Block size",
      min: 8,
      max: 96,
      step: 1,
      unit: "px",
    },
    uAmount: { type: "range", label: "Amount", min: 0, max: 1, step: 0.01 },
    uSmear: { type: "range", label: "Smear", min: 0, max: 1, step: 0.01 },
    uSpeed: {
      type: "range",
      label: "Speed",
      min: 0,
      max: 20,
      step: 0.5,
      unit: "/s",
    },
  },
  body: `
      vec2 size = vec2(textureSize(uTexture, 0));
      vec2 block = uBlockSize / size;                 
      vec2 cell = floor(vUv / block);                
      float tick = floor(uTime * uSpeed);             
  
      vec2 seed = cell + tick * 1.7;
      float r1 = fract(sin(dot(seed, vec2(127.1, 311.7))) * 43758.5453);
      float r2 = fract(sin(dot(seed, vec2(269.5, 183.3))) * 43758.5453);
      float r3 = fract(sin(dot(seed, vec2(419.2, 371.9))) * 43758.5453);
  
      float hit = step(r1, uAmount);                 
      vec2 mv = (vec2(r2, r3) - 0.5) * block * 4.0;  
      vec2 fine = block * 0.25;
      vec2 coarse = (floor(vUv / fine) + 0.5) * fine; 
      vec2 uv = mix(vUv, coarse, hit) + mv * hit;
  
      float drag = hit * uSmear * 24.0 / size.x;
      vec4 sum = vec4(0.0);
      for (int i = 0; i < 8; i++) {
        sum += texture(uTexture, uv - vec2(float(i) * drag, 0.0));
      }
      color = sum / 8.0;
    `,
} satisfies FilterDef;
