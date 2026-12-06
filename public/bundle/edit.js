(()=>{function s({uniforms:e={},functions:t=[],body:a}){return`#version 300 es
  precision highp float;
  in vec2 vUv;
  out vec4 fragColor;
  uniform sampler2D uTexture;
  uniform float uTime; // seconds since the renderer was created
  uniform vec2 uCrop;
  ${Object.entries(e).map(([e,t])=>`uniform ${t} ${e};`).join(`
`)}
  ${(e=>{let r=[],o=new Set,i=e=>{if(!r.includes(e)){var t,a=l[e];if(void 0===a)throw new Error(`Unknown helper function "${e}". Known: `+Object.keys(l).join(", "));if(o.has(e))throw new Error(`Helper function "${e}" depends on itself`);o.add(e);for(t of Object.keys(l))t!==e&&new RegExp(`\\b${t}\\b`).test(a)&&i(t);o.delete(e),r.push(e)}};return e.forEach(i),r})(t).map(e=>l[e]).join(`
`)}

  void main() {
    vec4 color = texture(uTexture, vUv);
    ${a}
    fragColor = color;
  }
  `}function n(e,t,a){t=e.createShader(t);if(e.shaderSource(t,a),e.compileShader(t),e.getShaderParameter(t,e.COMPILE_STATUS))return t;throw a=e.getShaderInfoLog(t),e.deleteShader(t),new Error(`Shader compile failed:
`+a)}function e(e){var t=document.getElementById(e);if(t)return t;throw new Error(`Element #${e} not found`)}var t,a,l,o,r;t=[{id:"edge-detect",name:"Edge Detect",description:"Sobel outlines",category:"analysis",functions:["luma"],uniforms:{uThickness:"float",uStrength:"float",uThreshold:"float",uKeepImage:"float",uEdgeColor:"vec3",uInvert:"bool"},values:{uThickness:1,uStrength:2,uThreshold:.2,uKeepImage:0,uEdgeColor:[1,1,1],uInvert:!1},controls:{uThickness:{type:"range",label:"Thickness",min:.5,max:4,step:.1,unit:"px"},uStrength:{type:"range",label:"Strength",min:.5,max:8,step:.1},uThreshold:{type:"range",label:"Threshold",min:0,max:1,step:.01},uKeepImage:{type:"range",label:"Keep image",min:0,max:1,step:.01},uEdgeColor:{type:"color",label:"Edge color"},uInvert:{type:"toggle",label:"Invert"}},body:`
    vec2 t = uThickness / vec2(textureSize(uTexture, 0));

    float tl = luma(texture(uTexture, vUv + vec2(-t.x, -t.y)).rgb);
    float tc = luma(texture(uTexture, vUv + vec2( 0.0, -t.y)).rgb);
    float tr = luma(texture(uTexture, vUv + vec2( t.x, -t.y)).rgb);
    float ml = luma(texture(uTexture, vUv + vec2(-t.x,  0.0)).rgb);
    float mr = luma(texture(uTexture, vUv + vec2( t.x,  0.0)).rgb);
    float bl = luma(texture(uTexture, vUv + vec2(-t.x,  t.y)).rgb);
    float bc = luma(texture(uTexture, vUv + vec2( 0.0,  t.y)).rgb);
    float br = luma(texture(uTexture, vUv + vec2( t.x,  t.y)).rgb);

    float gx = (tr + 2.0 * mr + br) - (tl + 2.0 * ml + bl);
    float gy = (bl + 2.0 * bc + br) - (tl + 2.0 * tc + tr);
    float magnitude = length(vec2(gx, gy)) * uStrength;
    float edge = smoothstep(uThreshold, uThreshold + 0.15, magnitude);

    vec3 base = color.rgb * uKeepImage;
    vec3 result = mix(base, uEdgeColor, edge);
    if (uInvert) result = 1.0 - result;
    color.rgb = result;
  `},{id:"pseudo-depth",name:"Pseudo Depth",description:"Depth map estimated from brightness and focus",category:"analysis",functions:["luma","turbo"],uniforms:{uSmooth:"float",uFocus:"float",uPosition:"float",uContrast:"float",uColormap:"bool",uInvert:"bool"},values:{uSmooth:3,uFocus:.35,uPosition:.2,uContrast:1.4,uColormap:!0,uInvert:!1},controls:{uSmooth:{type:"range",label:"Smoothing",min:1,max:12,step:.5,unit:"px"},uFocus:{type:"range",label:"Focus cue",min:0,max:1,step:.01},uPosition:{type:"range",label:"Bottom = near",min:0,max:1,step:.01},uContrast:{type:"range",label:"Contrast",min:.5,max:3,step:.05},uColormap:{type:"toggle",label:"Color map"},uInvert:{type:"toggle",label:"Invert"}},body:`
    vec2 texel = 1.0 / vec2(textureSize(uTexture, 0));
    vec2 stride = texel * uSmooth;

    // 3x3 neighbourhood brightness
    float l[9];
    float mean = 0.0;
    for (int i = 0; i < 9; i++) {
      vec2 o = vec2(float(i % 3 - 1), float(i / 3 - 1)) * stride;
      l[i] = luma(texture(uTexture, vUv + o).rgb);
      mean += l[i];
    }
    mean /= 9.0;

    // focus: how much the neighbourhood varies (sharp = high)
    float detail = 0.0;
    for (int i = 0; i < 9; i++) detail += abs(l[i] - mean);
    detail = clamp(detail / 9.0 * 12.0, 0.0, 1.0);

    vec2 screenUv = (vUv - 0.5) / uCrop + 0.5;      // 0 at the top of the visible frame

    float depth = mix(mean, detail, uFocus);
    depth = mix(depth, screenUv.y, uPosition);
    depth = clamp((depth - 0.5) * uContrast + 0.5, 0.0, 1.0);
    if (uInvert) depth = 1.0 - depth;

    color.rgb = uColormap ? turbo(depth) : vec3(depth);
  `},{id:"box-blur",name:"Box Blur",description:"A simple, fast blur",category:"blur",uniforms:{uSize:"float"},values:{uSize:3},controls:{uSize:{type:"range",label:"Size",min:0,max:20,step:.5,unit:"px"}},body:`
  if (uSize <= 0.001) {
    // if zero lol
    color = texture(uTexture, vUv);
  } else {
    vec2 texel = 1.0 / vec2(textureSize(uTexture, 0));
    vec2 stride = texel * uSize / 4.0;
    vec4 sum = vec4(0.0);
    int samples = 0;

    for (int x = -4; x <= 4; x++) {
      for (int y = -4; y <= 4; y++) {
        sum += texture(uTexture, vUv + vec2(x, y) * stride);
        samples++;
      }
    }

    color = sum / float(samples);
  }
  `},{id:"directional-blur",name:"Directional Blur",description:"Streaks in one direction",category:"blur",uniforms:{uLength:"float",uAngle:"float"},values:{uLength:30,uAngle:0},controls:{uLength:{type:"range",label:"Length",min:0,max:120,step:1,unit:"px"},uAngle:{type:"range",label:"Angle",min:0,max:180,step:1,unit:"°"}},body:`
    vec2 texel = 1.0 / vec2(textureSize(uTexture, 0));
    float a = radians(uAngle);
    vec2 line = vec2(cos(a), sin(a)) * texel * uLength;
    vec4 sum = vec4(0.0);
    for (int i = 0; i < 32; i++) {
      float t = float(i) / 31.0 - 0.5;
      sum += texture(uTexture, vUv + line * t);
    }
    color = sum / 32.0;
  `},{id:"gaussian-blur",name:"Gaussian Blur",description:"Soft, even blur",category:"blur",uniforms:{uRadius:"float"},values:{uRadius:8},controls:{uRadius:{type:"range",label:"Radius",min:0,max:40,step:.5,unit:"px"}},body:`
    vec2 texel = 1.0 / vec2(textureSize(uTexture, 0));
    vec2 stride = texel * uRadius / 4.0;
    vec4 sum = vec4(0.0);
    float total = 0.0;
    for (int x = -4; x <= 4; x++) {
      for (int y = -4; y <= 4; y++) {
        float w = exp(-float(x * x + y * y) / 8.0);
        sum += texture(uTexture, vUv + vec2(x, y) * stride) * w;
        total += w;
      }
    }
    color = sum / total;
  `},{id:"disposable-cam",name:"Disposable Cam",description:"Warm film tones with lifted shadows and edge light leak",category:"color",uniforms:{uWarmth:"float",uFade:"float",uLightLeak:"float"},values:{uWarmth:.45,uFade:.35,uLightLeak:.4},controls:{uWarmth:{type:"range",label:"Warmth",min:0,max:1,step:.02},uFade:{type:"range",label:"Shadow Fade",min:0,max:1,step:.02},uLightLeak:{type:"range",label:"Light Leak",min:0,max:1,step:.02}},body:`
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
  `},{id:"duotone",name:"Duotone",description:"Two color gradient map",category:"color",uniforms:{uShadow:"vec3",uHighlight:"vec3",uMix:"float"},values:{uShadow:[.1,.05,.3],uHighlight:[1,.6,.3],uMix:1},controls:{uShadow:{type:"color",label:"Shadows"},uHighlight:{type:"color",label:"Highlights"},uMix:{type:"range",label:"Strength",min:0,max:1,step:.01}},body:`
    float lum = dot(color.rgb, vec3(0.299, 0.587, 0.114));
    vec3 mapped = mix(uShadow, uHighlight, lum);
    color.rgb = mix(color.rgb, mapped, uMix);
  `},{id:"invert",name:"Invert",description:"Flips every color",category:"color",body:`
      color.rgb = 1.0 - color.rgb;
    `},{id:"polaroid",name:"Polaroid SX-70",description:"Creamy highlights with cool teal-tinted vintage shadows",category:"color",uniforms:{uTint:"float",uFade:"float",uVignette:"float"},values:{uTint:.55,uFade:.4,uVignette:.35},controls:{uTint:{type:"range",label:"SX-70 Tint",min:0,max:1,step:.02},uFade:{type:"range",label:"Creamy Fade",min:0,max:1,step:.02},uVignette:{type:"range",label:"Edge Falloff",min:0,max:1,step:.02}},body:`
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
  `},{id:"posterize",name:"Posterize",description:"Reduces color levels per channel for a flat, poster-like look",category:"color",uniforms:{uLevels:"float"},values:{uLevels:4},controls:{uLevels:{type:"range",label:"Levels",min:2,max:32,step:1}},body:`
    vec4 texColor = texture(uTexture, vUv);
    float steps = max(2.0, uLevels) - 1.0;
    vec3 posterized = floor(texColor.rgb * steps + 0.5) / steps;
    color = vec4(posterized, texColor.a);
  `},{id:"sepia",name:"Sepia",description:"Old photo tone",category:"color",body:`
    vec3 tone = vec3(
      dot(color.rgb, vec3(0.393, 0.769, 0.189)),
      dot(color.rgb, vec3(0.349, 0.686, 0.168)),
      dot(color.rgb, vec3(0.272, 0.534, 0.131))
    );
    color.rgb = clamp(tone, 0.0, 1.0);
  `},{id:"threshold",name:"Threshold",description:"Black and white",category:"color",uniforms:{threshold:"float",noise:"float",invert:"bool"},values:{threshold:.5,noise:0,invert:!1},controls:{threshold:{type:"range",label:"Threshold",min:0,max:1,step:.01},noise:{type:"range",label:"Noise",min:0,max:1,step:.01},invert:{type:"toggle",label:"Invert"}},body:`
      vec2 px = 1.0 / vec2(textureSize(uTexture, 0));
      float lum = dot(color.rgb, vec3(0.2126, 0.7152, 0.0722));
      float frame = mod(floor(uTime * 24.0), 1024.0);
      float n = fract(sin(dot(floor(vUv / px), vec2(123.9898, 78.233)) + frame * 37.0) * 143758.5453);
      n *= n;
      lum += (n * 2.0 - 1.0) * noise;
      int val = lum <= threshold ? 0 : 1;
      if(invert) val = 1 - val;
      color.rgb = vec3(val);
    `},{id:"data-mosh",name:"Data Mosh",description:"Broken video blocks",category:"noise",uniforms:{uBlockSize:"float",uAmount:"float",uSmear:"float",uSpeed:"float"},values:{uBlockSize:32,uAmount:.3,uSmear:.5,uSpeed:6},controls:{uBlockSize:{type:"range",label:"Block size",min:8,max:96,step:1,unit:"px"},uAmount:{type:"range",label:"Amount",min:0,max:1,step:.01},uSmear:{type:"range",label:"Smear",min:0,max:1,step:.01},uSpeed:{type:"range",label:"Speed",min:0,max:20,step:.5,unit:"/s"}},body:`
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
    `},{id:"film-grain",name:"Film Grain",description:"Animated noise",category:"noise",uniforms:{uAmount:"float",uSize:"float"},values:{uAmount:.25,uSize:1.5},controls:{uAmount:{type:"range",label:"Amount",min:0,max:1,step:.01},uSize:{type:"range",label:"Grain size",min:1,max:6,step:.1,unit:"px"}},body:`
  vec2 texSize = vec2(textureSize(uTexture, 0));
  float grainSize = max(uSize, 1.0);
  vec2 cell = floor(vUv * texSize / grainSize);

  // Step time at ~24 fps and wrap to prevent large-value precision artifacts
  float frame = mod(floor(uTime * 24.0), 1024.0);
  vec3 p3 = fract(vec3(cell.xy, frame) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  float h = fract((p3.x + p3.y) * p3.z);

  float noise = (h - 0.5) * 2.0;
  color.rgb += noise * uAmount * 0.5;
`},{id:"jpeg-artifacts",name:"JPEG Artifacts",description:"Compression blocks and ringing",category:"noise",functions:["dct8","rgbToYcbcr","ycbcrToRgb"],uniforms:{uQuality:"int",uBlockSize:"int"},values:{uQuality:8,uBlockSize:8},controls:{uQuality:{type:"range",label:"Quality",min:1,max:100,step:1},uBlockSize:{type:"range",label:"Block size",min:2,max:64,step:2,unit:"px"}},body:`
      vec2 viewSize = round(vec2(textureSize(uTexture, 0)) * uCrop);
      vec2 screenUv = (vUv - 0.5) / uCrop + 0.5;
      ivec2 pixel = ivec2(floor(screenUv * viewSize));
  
      int bs = clamp(uBlockSize, 1, 64);
      ivec2 origin = (pixel / bs) * bs;
      ivec2 local = pixel - origin;
  
      vec3 horiz[64];
      for (int y = 0; y < 8; y++) {
        vec3 row[8];
        for (int x = 0; x < 8; x++) {
          ivec2 s = origin + ivec2(floor((vec2(float(x), float(y)) + 0.5) / 8.0 * float(bs)));
          s = clamp(s, ivec2(0), ivec2(viewSize) - 1);
          vec2 suv = (vec2(s) + 0.5) / viewSize;
          row[x] = rgbToYcbcr(texture(uTexture, 0.5 + (suv - 0.5) * uCrop).rgb);
        }
        for (int u = 0; u < 8; u++) {
          vec3 sum = vec3(0.0);
          for (int x = 0; x < 8; x++) sum += row[x] * dct8[u * 8 + x];
          horiz[y * 8 + u] = sum;
        }
      }
  
      float qscale = max(1.0, 100.0 - float(uQuality));
      ivec2 pick = clamp(ivec2(vec2(local) * 8.0 / float(bs)), ivec2(0), ivec2(7));
  
      vec3 result = vec3(0.0);
      for (int v = 0; v < 8; v++) {
        vec3 rowAcc = vec3(0.0);
        for (int u = 0; u < 8; u++) {
          vec3 sum = vec3(0.0);
          for (int y = 0; y < 8; y++) sum += horiz[y * 8 + u] * dct8[v * 8 + y];
  
          float q = qscale * float(u + v + 1);
          vec3 coeff = round(sum * 128.0 / q) * (q / 128.0);
          rowAcc += coeff * dct8[u * 8 + pick.x];
        }
        result += rowAcc * dct8[v * 8 + pick.y];
      }
  
      color = vec4(clamp(ycbcrToRgb(result), 0.0, 1.0), 1.0);
    `},{id:"angel-core",name:"Angel Core",description:"Ethereal pastel highlight bloom with soft star glints",category:"stylize",uniforms:{uHalo:"float",uPastel:"float",uGlint:"float"},values:{uHalo:.55,uPastel:.4,uGlint:.5},controls:{uHalo:{type:"range",label:"Halo Glow",min:0,max:1,step:.02},uPastel:{type:"range",label:"Pastel Lift",min:0,max:1,step:.02},uGlint:{type:"range",label:"Star Glint",min:0,max:1,step:.02}},body:`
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
  `},{id:"buckshot",name:"Buckshot",description:"Buckshot roulette filter.",category:"stylize",functions:["bayer4x4"],uniforms:{uExposure:"float",uContrast:"float",uSaturation:"float",uPixelate:"bool",uPixelSize:"float",uPosterize:"bool",uLevels:"float",uDither:"float",uChroma:"float",uVignette:"float",uGrain:"float",uTint:"vec3",uTintStrength:"float"},values:{uExposure:1,uContrast:1.05,uSaturation:.9,uPixelate:!0,uPixelSize:3,uPosterize:!0,uLevels:16,uDither:.35,uChroma:.07,uVignette:1,uGrain:.2,uTint:[.95,1.03,.9],uTintStrength:.15},controls:{uExposure:{type:"range",label:"Exposure",min:.5,max:2,step:.01},uContrast:{type:"range",label:"Contrast",min:.5,max:2,step:.01},uSaturation:{type:"range",label:"Saturation",min:0,max:2,step:.01},uPixelate:{type:"toggle",label:"Pixelate"},uPixelSize:{type:"range",label:"Pixel size",min:.5,max:6,step:.1,unit:"px"},uPosterize:{type:"toggle",label:"Posterize"},uLevels:{type:"range",label:"Color levels",min:2,max:16,step:1},uDither:{type:"range",label:"Dither",min:0,max:1,step:.01},uChroma:{type:"range",label:"Aberration",min:0,max:2,step:.01},uVignette:{type:"range",label:"Vignette",min:0,max:2,step:.01},uGrain:{type:"range",label:"Grain",min:0,max:1,step:.01},uTint:{type:"color",label:"Tint"},uTintStrength:{type:"range",label:"Tint strength",min:0,max:1,step:.01}},body:`
  vec2 px = 1.0 / vec2(textureSize(uTexture, 0));
  vec2 uv = vUv;

  if (uPixelate) {
    vec2 cell = px * uPixelSize;
    uv = floor(uv / cell) * cell + cell * 0.5;
  }

  vec2 dir = uv - vec2(0.5);
  float dist = length(dir / uCrop);   
  float ca = uChroma * dist * dist;

  vec3 col;
  col.r = texture(uTexture, uv + dir * ca).r;
  col.g = texture(uTexture, uv).g;
  col.b = texture(uTexture, uv - dir * ca).b;

  col *= uExposure;
  col = mix(col, col * uTint, uTintStrength);

  if (uPosterize) {
    float threshold = bayer4x4(floor(uv / px));
    vec3 q = floor(col * uLevels + threshold * uDither);
    col = q / (uLevels - 1.0);
  }

  col = (col - 0.5) * uContrast + 0.5;
  float peak = max(col.r, max(col.g, col.b));
  col = peak <= 1e-5
    ? vec3(peak)
    : vec3(peak) - (vec3(peak) - col) * uSaturation;
  col = clamp(col, 0.0, 1.0);

  float vignette = smoothstep(0.5, 0.9, dist) * uVignette;
  col *= clamp(1.0 - vignette, 0.0, 1.0);

  float n = fract(sin(dot(floor(uv / px), vec2(12.9898, 78.233)) + uTime * 37.0) * 43758.5453);
  col += (n - 0.5) * (px.x + px.y) * 2.0 * uGrain;

  color = vec4(clamp(col, 0.0, 1.0), 1.0);
`},{id:"digi-cam",name:"2004 DigiCam",description:"Early-2000s CCD flash look with cool shadows and crisp sensor snap",category:"stylize",uniforms:{uFlash:"float",uSharpness:"float",uCoolShadows:"float"},values:{uFlash:.35,uSharpness:.6,uCoolShadows:.4},controls:{uFlash:{type:"range",label:"Flash Punch",min:0,max:1,step:.02},uSharpness:{type:"range",label:"CCD Sharpen",min:0,max:1.5,step:.05},uCoolShadows:{type:"range",label:"Cool Shadows",min:0,max:1,step:.02}},body:`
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
  `},{id:"game-boy",name:"Game Boy",description:"4-shade olive dithered handheld camera look",category:"stylize",uniforms:{uPixelSize:"float",uDither:"float",uContrast:"float"},values:{uPixelSize:4,uDither:.75,uContrast:1.25},controls:{uPixelSize:{type:"range",label:"Pixel Size",min:1,max:16,step:1,unit:"px"},uDither:{type:"range",label:"Dither",min:0,max:1,step:.02},uContrast:{type:"range",label:"Contrast",min:.6,max:2,step:.05}},body:`
    vec2 res = vec2(textureSize(uTexture, 0));
    float px = max(1.0, uPixelSize);
    vec2 cell = floor((vUv * res) / px);
    vec2 sampleUv = clamp(((cell + 0.5) * px) / res, 0.0, 1.0);

    vec4 src = texture(uTexture, sampleUv);
    float luma = dot(src.rgb, vec3(0.299, 0.587, 0.114));
    luma = clamp((luma - 0.5) * uContrast + 0.5, 0.0, 1.0);

    // 4x4 Bayer ordered dithering threshold in [0, 1)
    int x = int(mod(cell.x, 4.0));
    int y = int(mod(cell.y, 4.0));
    int idx = y * 4 + x;

    float bayer = 0.0;
    if (idx == 0) bayer = 0.0 / 16.0;
    else if (idx == 1) bayer = 8.0 / 16.0;
    else if (idx == 2) bayer = 2.0 / 16.0;
    else if (idx == 3) bayer = 10.0 / 16.0;
    else if (idx == 4) bayer = 12.0 / 16.0;
    else if (idx == 5) bayer = 4.0 / 16.0;
    else if (idx == 6) bayer = 14.0 / 16.0;
    else if (idx == 7) bayer = 6.0 / 16.0;
    else if (idx == 8) bayer = 3.0 / 16.0;
    else if (idx == 9) bayer = 11.0 / 16.0;
    else if (idx == 10) bayer = 1.0 / 16.0;
    else if (idx == 11) bayer = 9.0 / 16.0;
    else if (idx == 12) bayer = 15.0 / 16.0;
    else if (idx == 13) bayer = 7.0 / 16.0;
    else if (idx == 14) bayer = 13.0 / 16.0;
    else bayer = 5.0 / 16.0;

    float dithered = clamp(luma + (bayer - 0.5) * uDither * 0.35, 0.0, 0.9999);
    int shade = int(floor(dithered * 4.0));

    // Classic 4-level DMG palette
    vec3 p0 = vec3(15.0, 56.0, 15.0) / 255.0;
    vec3 p1 = vec3(48.0, 98.0, 48.0) / 255.0;
    vec3 p2 = vec3(139.0, 172.0, 15.0) / 255.0;
    vec3 p3 = vec3(155.0, 188.0, 15.0) / 255.0;

    vec3 outCol = p0;
    if (shade == 1) outCol = p1;
    else if (shade == 2) outCol = p2;
    else if (shade >= 3) outCol = p3;

    color = vec4(outCol, src.a);
  `},{id:"hex-pixelate",name:"Hex Pixelate",description:"Honeycomb hexagonal mosaic pixelation",category:"stylize",uniforms:{uSize:"float",uAngle:"float"},values:{uSize:20,uAngle:0},controls:{uSize:{type:"range",label:"Size",min:4,max:120,step:1,unit:"px"},uAngle:{type:"range",label:"Rotation",min:-180,max:180,step:1,unit:"deg"}},body:`
    vec2 res = vec2(textureSize(uTexture, 0));
    float scale = max(2.0, uSize);
    vec2 center = res * 0.5;
    vec2 pos = vUv * res - center;

    float rad = radians(uAngle);
    float c = cos(rad);
    float s = sin(rad);
    mat2 rot = mat2(c, -s, s, c);
    mat2 invRot = mat2(c, s, -s, c);

    vec2 p = (rot * pos) / scale;

    vec2 r = vec2(1.0, 1.7320508); // 1 : sqrt(3)
    vec2 h = r * 0.5;

    vec2 a = mod(p, r) - h;
    vec2 b = mod(p - h, r) - h;

    vec2 gv = dot(a, a) < dot(b, b) ? a : b;
    vec2 hexCenter = p - gv;

    vec2 samplePos = invRot * (hexCenter * scale) + center;
    vec2 sampleUv = clamp(samplePos / res, 0.0, 1.0);
    color = texture(uTexture, sampleUv);
  `},{id:"kuwahara",name:"Kuwahara",description:"Painterly oil paint look",category:"stylize",uniforms:{uRadius:"int",uOffset:"vec3"},values:{uRadius:4,uOffset:[0,0,0]},controls:{uRadius:{type:"range",label:"Radius",min:1,max:16,step:1,unit:"px"}},body:`
    vec2 texel = 1.0 / vec2(textureSize(uTexture, 0));

    vec3 m0 = uOffset; vec3 m1 = uOffset; vec3 m2 = uOffset; vec3 m3 = uOffset;
    vec3 s0 = uOffset; vec3 s1 = uOffset; vec3 s2 = uOffset; vec3 s3 = uOffset;
    float n0 = 0.0; float n1 = 0.0; float n2 = 0.0; float n3 = 0.0;

    for (int j = -uRadius; j <= uRadius; j++) {
      for (int i = -uRadius; i <= uRadius; i++) {
        vec2 ofs = vec2(float(i), float(j));
        vec3 c = texture(uTexture, vUv + ofs * texel).rgb;
        float w = 1.0 / (1.0 + length(ofs)); // weight_for_dist, swap for another curve
        vec3 cw = c * w;
        vec3 ccw = c * c * w;

        if (i <= 0 && j <= 0) { m0 += cw; s0 += ccw; n0 += w; }
        if (i >= 0 && j <= 0) { m1 += cw; s1 += ccw; n1 += w; }
        if (i >= 0 && j >= 0) { m2 += cw; s2 += ccw; n2 += w; }
        if (i <= 0 && j >= 0) { m3 += cw; s3 += ccw; n3 += w; }
      }
    }

    float minSigma2 = 1e20;
    vec3 best = color.rgb;

    m0 /= n0; s0 = abs(s0 / n0 - m0 * m0);
    float sigma0 = s0.r + s0.g + s0.b;
    if (sigma0 < minSigma2) { minSigma2 = sigma0; best = m0; }

    m1 /= n1; s1 = abs(s1 / n1 - m1 * m1);
    float sigma1 = s1.r + s1.g + s1.b;
    if (sigma1 < minSigma2) { minSigma2 = sigma1; best = m1; }

    m2 /= n2; s2 = abs(s2 / n2 - m2 * m2);
    float sigma2 = s2.r + s2.g + s2.b;
    if (sigma2 < minSigma2) { minSigma2 = sigma2; best = m2; }

    m3 /= n3; s3 = abs(s3 / n3 - m3 * m3);
    float sigma3 = s3.r + s3.g + s3.b;
    if (sigma3 < minSigma2) { minSigma2 = sigma3; best = m3; }

    color = vec4(best, 1.0);
  `},{id:"oil-painting",name:"Oil Painting",description:"Blotchy brush strokes",category:"stylize",functions:["luma"],uniforms:{uRadius:"int",uLevels:"int"},values:{uRadius:4,uLevels:14},controls:{uRadius:{type:"range",label:"Brush size",min:1,max:8,step:1,unit:"px"},uLevels:{type:"range",label:"Detail levels",min:4,max:24,step:1}},body:`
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
  `},{id:"pixelate",name:"Pixelate",description:"Classic square block mosaic pixelation",category:"stylize",uniforms:{uSize:"float",uAngle:"float"},values:{uSize:16,uAngle:0},controls:{uSize:{type:"range",label:"Size",min:1,max:120,step:1,unit:"px"},uAngle:{type:"range",label:"Rotation",min:-180,max:180,step:1,unit:"deg"}},body:`
    vec2 res = vec2(textureSize(uTexture, 0));
    float size = max(1.0, uSize);
    vec2 center = res * 0.5;
    vec2 pos = vUv * res - center;

    float rad = radians(uAngle);
    float c = cos(rad);
    float s = sin(rad);
    mat2 rot = mat2(c, -s, s, c);
    mat2 invRot = mat2(c, s, -s, c);

    vec2 rotPos = rot * pos;
    vec2 cell = floor(rotPos / size);
    vec2 rotCenter = (cell + 0.5) * size;

    vec2 samplePos = invRot * rotCenter + center;
    vec2 sampleUv = clamp(samplePos / res, 0.0, 1.0);
    color = texture(uTexture, sampleUv);
  `},{id:"prism-tear",name:"Prism Tear",description:"Refractive fault slices with directional shear and prism split",category:"stylize",uniforms:{uSlices:"float",uAngle:"float",uShear:"float",uDispersion:"float"},values:{uSlices:12,uAngle:28,uShear:36,uDispersion:8},controls:{uSlices:{type:"range",label:"Slices",min:3,max:40,step:1},uAngle:{type:"range",label:"Angle",min:-180,max:180,step:1,unit:"deg"},uShear:{type:"range",label:"Shear",min:0,max:120,step:1,unit:"px"},uDispersion:{type:"range",label:"Prism Split",min:0,max:30,step:.5,unit:"px"}},body:`
    vec2 res = vec2(textureSize(uTexture, 0));
    vec2 center = res * 0.5;
    vec2 p = vUv * res - center;

    float rad = radians(uAngle);
    float c = cos(rad);
    float s = sin(rad);

    // Axis perpendicular to the cut planes and tangent along the slice direction
    vec2 n = vec2(c, s);
    vec2 t = vec2(-s, c);

    float bandHeight = max(8.0, res.y / max(1.0, uSlices));
    float coordAlongNormal = dot(p, n);
    float bandIdx = floor(coordAlongNormal / bandHeight);
    float edgeDist = min(
      fract(coordAlongNormal / bandHeight),
      1.0 - fract(coordAlongNormal / bandHeight)
    ) * bandHeight;

    // Deterministic pseudo-random offset per slice band
    float h = fract(sin(bandIdx * 127.1 + 311.7) * 43758.5453123) * 2.0 - 1.0;
    float shiftPx = h * uShear;

    // Boost chromatic spread right near slice seams for a glass-edge glint
    float seamGlint = 1.0 - smoothstep(0.0, 4.0, edgeDist);
    float splitPx = uDispersion * (0.35 + 1.4 * seamGlint);

    vec2 basePos = p + t * shiftPx + center;
    vec2 rUv = clamp((basePos + t * splitPx) / res, 0.0, 1.0);
    vec2 gUv = clamp(basePos / res, 0.0, 1.0);
    vec2 bUv = clamp((basePos - t * splitPx) / res, 0.0, 1.0);

    float r = texture(uTexture, rUv).r;
    float g = texture(uTexture, gUv).g;
    float b = texture(uTexture, bUv).b;
    float a = texture(uTexture, gUv).a;

    // Subtle specular catchlight along the fracture lines
    vec3 glint = vec3(0.85, 0.92, 1.0) * seamGlint * (uDispersion > 0.0 ? 0.14 : 0.0);

    color = vec4(clamp(vec3(r, g, b) + glint, 0.0, 1.0), a);
  `},{id:"psx-horror",name:"PSX Horror",description:"Low-res dithered dark vignette",category:"stylize",functions:["hash21","bayer4x4"],uniforms:{uPixelRes:"float",uColorSteps:"int",uNoise:"float",uDither:"bool",uDitherStrength:"float",uGlow:"bool",uGlowStrength:"float",uGlowSpread:"float",uVintage:"bool",uVintageStrength:"float"},values:{uPixelRes:240,uColorSteps:16,uNoise:.1,uDither:!0,uDitherStrength:.3,uGlow:!0,uGlowStrength:.4,uGlowSpread:.005,uVintage:!0,uVintageStrength:.8},controls:{uPixelRes:{type:"range",label:"Resolution",min:64,max:512,step:1,unit:"px"},uColorSteps:{type:"range",label:"Color steps",min:2,max:64,step:1},uNoise:{type:"range",label:"Noise",min:0,max:1,step:.01},uDither:{type:"toggle",label:"Dither"},uDitherStrength:{type:"range",label:"Dither strength",min:0,max:1,step:.01},uGlow:{type:"toggle",label:"Glow"},uGlowStrength:{type:"range",label:"Glow strength",min:0,max:1,step:.01},uGlowSpread:{type:"range",label:"Glow spread",min:.001,max:.01,step:5e-4},uVintage:{type:"toggle",label:"Dark edges"},uVintageStrength:{type:"range",label:"Edge strength",min:0,max:1,step:.01}},body:`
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
    `},{id:"retro-16bit",name:"16-Bit Retro",description:"SNES/Genesis color quantization with subtle scanlines",category:"stylize",uniforms:{uPixelSize:"float",uColorDepth:"float",uScanlines:"float"},values:{uPixelSize:3,uColorDepth:16,uScanlines:.25},controls:{uPixelSize:{type:"range",label:"Pixel Size",min:1,max:12,step:1,unit:"px"},uColorDepth:{type:"range",label:"Color Levels",min:4,max:32,step:1},uScanlines:{type:"range",label:"Scanlines",min:0,max:.8,step:.02}},body:`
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
  `},{id:"triangle-pixelate",name:"Triangle Pixelate",description:"Mosaic effect made of interlocking right triangles",category:"stylize",uniforms:{uSize:"float",uAngle:"float"},values:{uSize:24,uAngle:0},controls:{uSize:{type:"range",label:"Size",min:4,max:120,step:1,unit:"px"},uAngle:{type:"range",label:"Rotation",min:-180,max:180,step:1,unit:"deg"}},body:`
    vec2 res = vec2(textureSize(uTexture, 0));
    float size = max(2.0, uSize);
    vec2 center = res * 0.5;
    vec2 pos = vUv * res - center;

    float rad = radians(uAngle);
    float c = cos(rad);
    float s = sin(rad);
    mat2 rot = mat2(c, -s, s, c);
    mat2 invRot = mat2(c, s, -s, c);

    vec2 rotPos = rot * pos;
    vec2 cell = floor(rotPos / size);
    vec2 local = fract(rotPos / size);

    bool flipDiag = mod(cell.x + cell.y, 2.0) < 0.5;
    bool upperTri = flipDiag ? (local.x + local.y < 1.0) : (local.x < local.y);

    vec2 sampleOffset;
    if (flipDiag) {
      sampleOffset = upperTri ? vec2(0.33, 0.33) : vec2(0.67, 0.67);
    } else {
      sampleOffset = upperTri ? vec2(0.33, 0.67) : vec2(0.67, 0.33);
    }

    vec2 rotSamplePos = (cell + sampleOffset) * size;
    vec2 samplePos = invRot * rotSamplePos + center;
    vec2 sampleUv = clamp(samplePos / res, 0.0, 1.0);
    color = texture(uTexture, sampleUv);
  `}],(a=new class{filters=new Map;nativeLoaded=!1;register(e){if(this.filters.has(e.id))throw new Error(`Filter "${e.id}" is already registered`);return this.filters.set(e.id,e),this}loadNative(){if(!this.nativeLoaded){this.nativeLoaded=!0;for(var e of t)this.register(e)}return this}get(e){return this.filters.get(e)}has(e){return this.filters.has(e)}list(){return[...this.filters.values()]}}).loadNative(),l={hash21:`
float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}`,luma:`
float luma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}`,turbo:`
vec3 turbo(float x) {
  const vec4 kR4 = vec4(0.13572138, 4.61539260, -42.66032258, 132.13108234);
  const vec4 kG4 = vec4(0.09140261, 2.19418839, 4.84296658, -14.18503333);
  const vec4 kB4 = vec4(0.10667330, 12.64194608, -60.58204836, 110.36276771);
  const vec2 kR2 = vec2(-152.94239396, 59.28637943);
  const vec2 kG2 = vec2(4.27729857, 2.82956604);
  const vec2 kB2 = vec2(-89.90310912, 27.34824973);
  x = clamp(x, 0.0, 1.0);
  vec4 v4 = vec4(1.0, x, x * x, x * x * x);
  vec2 v2 = v4.zw * v4.z;
  return vec3(
    dot(v4, kR4) + dot(v2, kR2),
    dot(v4, kG4) + dot(v2, kG2),
    dot(v4, kB4) + dot(v2, kB2)
  );
}`,bayer4x4:`
float bayer4x4(vec2 p) {
  int x = int(mod(p.x, 4.0));
  int y = int(mod(p.y, 4.0));
  int m[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
  return (float(m[y * 4 + x]) + 0.5) / 16.0;
}`,rgbToHsv:`
vec3 rgbToHsv(vec3 c) {
  vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  float e = 1.0e-10;
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}`,hsvToRgb:`
vec3 hsvToRgb(vec3 c) {
  vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}`,rgbToYcbcr:`
vec3 rgbToYcbcr(vec3 c) {
  float y  =  0.299000 * c.r + 0.587000 * c.g + 0.114000 * c.b;
  float cb = -0.168736 * c.r - 0.331264 * c.g + 0.500000 * c.b + 0.5;
  float cr =  0.500000 * c.r - 0.418688 * c.g - 0.081312 * c.b + 0.5;
  return vec3(y, cb, cr);
}`,ycbcrToRgb:`
vec3 ycbcrToRgb(vec3 c) {
  float cb = c.y - 0.5;
  float cr = c.z - 0.5;
  return vec3(
    c.x + 1.402000 * cr,
    c.x - 0.344136 * cb - 0.714136 * cr,
    c.x + 1.772000 * cb
  );
}`,dct8:`
const float dct8[64] = float[64](
  0.353553, 0.353553, 0.353553, 0.353553, 0.353553, 0.353553, 0.353553, 0.353553,
  0.490393, 0.415735, 0.277785, 0.0975452, -0.0975452, -0.277785, -0.415735, -0.490393,
  0.46194, 0.191342, -0.191342, -0.46194, -0.46194, -0.191342, 0.191342, 0.46194,
  0.415735, -0.0975452, -0.490393, -0.277785, 0.277785, 0.490393, 0.0975452, -0.415735,
  0.353553, -0.353553, -0.353553, 0.353553, 0.353553, -0.353553, -0.353553, 0.353553,
  0.277785, -0.490393, 0.0975452, 0.415735, -0.415735, -0.0975452, 0.490393, -0.277785,
  0.191342, -0.46194, 0.46194, -0.191342, -0.191342, 0.46194, -0.46194, 0.191342,
  0.0975452, -0.277785, 0.415735, -0.490393, 0.490393, -0.415735, 0.277785, -0.0975452
);`,adjustSaturation:`
vec3 adjustSaturation(vec3 c, float amount) {
  vec3 hsv = rgbToHsv(c);
  hsv.y *= amount;
  return hsvToRgb(hsv);
}`},o=class{constructor(e,t){this.canvas=e,this.source=t;t=e.getContext("webgl2",{preserveDrawingBuffer:!0});if(!t)throw new Error("WebGL2 is not supported");e=(this.gl=t).createBuffer();t.bindBuffer(t.ARRAY_BUFFER,e),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),this.texture=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.texture),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}canvas;source;gl;program=null;locations=new Map;types={};values=new Map;texture;frameId=0;running=!1;videoCallbackId=0;callbackVideo=null;presentedWindowStart=0;presentedWindowFrames=0;measuredSourceFps=0;lastDrawMs=0;get sourceFps(){return 1e3<performance.now()-this.lastDraw?0:this.measuredSourceFps}get drawMs(){return this.lastDrawMs}startTime=performance.now();aspect=null;measuredFps=0;frameCount=0;statsStart=performance.now();lastDraw=0;get fps(){return 1e3<performance.now()-this.lastDraw?0:this.measuredFps}setFilter(e){var t,a=this.gl,r=n(a,a.VERTEX_SHADER,`#version 300 es
in vec2 aPos;
uniform vec2 uCrop;
out vec2 vUv;
void main() {
  // y is flipped so the top of the video is the top of the canvas
  vec2 uv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  // uCrop < 1 zooms into the middle of the source (used for aspect ratios)
  vUv = 0.5 + (uv - 0.5) * uCrop;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`),o=n(a,a.FRAGMENT_SHADER,s(e)),i=a.createProgram();if(a.attachShader(i,r),a.attachShader(i,o),a.bindAttribLocation(i,0,"aPos"),a.linkProgram(i),a.deleteShader(r),a.deleteShader(o),!a.getProgramParameter(i,a.LINK_STATUS))throw new Error(`Program link failed:
`+a.getProgramInfoLog(i));this.program&&a.deleteProgram(this.program),this.program=i,this.types=e.uniforms??{},this.locations.clear(),this.values.clear();for(t of Object.keys(this.types)){var l=a.getUniformLocation(i,t);l&&this.locations.set(t,l)}}setUniform(e,t){this.values.set(e,t)}setSource(e){this.source=e}renderOnce(){this.draw()}start(){if(!this.running){this.running=!0,this.draw();let o=this.source;if(o instanceof HTMLVideoElement&&"requestVideoFrameCallback"in o){this.callbackVideo=o;let r=(e,t)=>{var a;this.running&&(a=performance.now(),this.draw(),this.lastDrawMs=performance.now()-a,this.trackPresented(t.presentedFrames,a),this.videoCallbackId=o.requestVideoFrameCallback(r))};this.videoCallbackId=o.requestVideoFrameCallback(r)}else{let e=()=>{this.draw(),this.frameId=requestAnimationFrame(e)};this.frameId=requestAnimationFrame(e)}}}trackPresented(e,t){var a;0===this.presentedWindowStart?(this.presentedWindowStart=t,this.presentedWindowFrames=e):500<=(a=t-this.presentedWindowStart)&&(this.measuredSourceFps=1e3*(e-this.presentedWindowFrames)/a,this.presentedWindowStart=t,this.presentedWindowFrames=e)}stop(){this.running=!1,cancelAnimationFrame(this.frameId),this.callbackVideo?.cancelVideoFrameCallback(this.videoCallbackId),this.callbackVideo=null}sourceSize(){var e=this.source;return e instanceof HTMLVideoElement?2<=e.readyState?[e.videoWidth,e.videoHeight]:null:e instanceof HTMLImageElement?e.complete&&0<e.naturalWidth?[e.naturalWidth,e.naturalHeight]:null:[e.width,e.height]}draw(){var{gl:l,source:s,canvas:n,program:c}=this,u=this.sourceSize();if(c&&u){let[e,t]=u,a=e,r=t,o=1,i=1;this.aspect&&(this.aspect>e/t?(r=Math.round(e/this.aspect),i=r/t):(a=Math.round(t*this.aspect),o=a/e)),n.width===a&&n.height===r||(n.width=a,n.height=r),l.viewport(0,0,a,r),l.bindTexture(l.TEXTURE_2D,this.texture),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,s),l.useProgram(c),l.uniform1i(l.getUniformLocation(c,"uTexture"),0),l.uniform2f(l.getUniformLocation(c,"uCrop"),o,i),l.uniform1f(l.getUniformLocation(c,"uTime"),(performance.now()-this.startTime)/1e3);for(var[m,v]of this.values)this.applyUniform(m,v);l.enableVertexAttribArray(0),l.vertexAttribPointer(0,2,l.FLOAT,!1,0,0),l.drawArrays(l.TRIANGLES,0,3);u=performance.now();this.lastDraw=u,this.frameCount++,500<=u-this.statsStart&&(this.measuredFps=1e3*this.frameCount/(u-this.statsStart),this.frameCount=0,this.statsStart=u)}}applyUniform(e,t){var a=this.gl,r=this.locations.get(e);if(r){var o="boolean"==typeof t?Number(t):t;switch(this.types[e]){case"float":a.uniform1f(r,o);break;case"int":case"bool":a.uniform1i(r,o);break;case"vec2":a.uniform2fv(r,o);break;case"vec3":a.uniform3fv(r,o);break;case"vec4":a.uniform4fv(r,o)}}}},r={body:""},new class{canvas=e("edit-canvas");emptyState=e("edit-empty");fileInput=e("image-input");status=e("edit-status");filterSelect=e("edit-filter");settingsPanel=e("edit-settings");settingsTitle=e("edit-settings-title");settingsList=e("edit-settings-list");resetButton=e("edit-reset");downloadJpg=e("download-jpg");downloadPng=e("download-png");filters=a.list().sort((e,t)=>e.name.localeCompare(t.name));valuesByFilter=new Map;renderer=null;currentFilter=null;currentImage=null;currentObjectUrl=null;currentFilename="image";loadSequence=0;constructor(){this.buildFilterSelect(),this.bindEvents()}buildFilterSelect(){for(var e of this.filters){var t=document.createElement("option");t.value=e.id,t.textContent=e.name,this.filterSelect.appendChild(t)}}bindEvents(){this.fileInput.addEventListener("change",()=>{var e=this.fileInput.files?.[0];e&&this.loadFile(e),this.fileInput.value=""}),this.filterSelect.addEventListener("change",()=>{var e=this.filters.find(e=>e.id===this.filterSelect.value)??null;this.selectFilter(e)}),this.resetButton.addEventListener("click",()=>{var e=this.currentFilter;e&&(this.valuesByFilter.delete(e.id),this.applyFilter(e),this.showSettings(e))}),this.downloadJpg.addEventListener("click",()=>{this.download("image/jpeg","jpg")}),this.downloadPng.addEventListener("click",()=>{this.download("image/png","png")}),window.addEventListener("pagehide",()=>{this.renderer?.stop(),this.currentObjectUrl&&URL.revokeObjectURL(this.currentObjectUrl)})}async loadFile(r){if(r.type.startsWith("image/")){let e=++this.loadSequence,t=URL.createObjectURL(r),a=new Image;a.onload=()=>{if(e!==this.loadSequence)URL.revokeObjectURL(t);else{this.currentObjectUrl&&URL.revokeObjectURL(this.currentObjectUrl),this.currentObjectUrl=t,this.currentImage=a,this.currentFilename=r.name.replace(/\.[^.]+$/,"")||"image",this.canvas.classList.remove("hidden"),this.canvas.classList.add("block"),this.emptyState.classList.add("hidden"),this.downloadJpg.disabled=!1,this.downloadPng.disabled=!1,this.status.textContent=""+a.naturalWidth+` × ${a.naturalHeight} · Image stays on this device.`;try{this.renderer?(this.renderer.setSource(a),this.applyFilter(this.currentFilter)):(this.renderer=new o(this.canvas,a),this.applyFilter(this.currentFilter),this.renderer.start())}catch(e){console.error("Could not initialize image rendering:",e),this.renderer?.stop(),this.renderer=null,this.currentImage=null,URL.revokeObjectURL(t),this.currentObjectUrl=null,this.canvas.classList.add("hidden"),this.canvas.classList.remove("block"),this.emptyState.classList.remove("hidden"),this.downloadJpg.disabled=!0,this.downloadPng.disabled=!0,this.status.textContent=e instanceof Error&&e.message.includes("WebGL2")?"WebGL 2 is unavailable. Try a browser or device that supports it.":"Could not render this image. Try another image or filter."}}},a.onerror=()=>{URL.revokeObjectURL(t),e===this.loadSequence&&(this.status.textContent="Could not open that image. Try another file.")},a.src=t}else this.status.textContent="Choose an image file to continue."}selectFilter(e){this.currentFilter=e,this.applyFilter(e),e?this.showSettings(e):(this.settingsPanel.classList.add("hidden"),this.status.textContent=this.currentImage?""+this.currentImage.naturalWidth+` × ${this.currentImage.naturalHeight} · Original image`:"Choose an image to begin. Your image stays on this device.")}applyFilter(e){if(this.renderer)try{if(this.renderer.setFilter(e??r),e){for(var[t,a]of Object.entries(this.valuesFor(e)))this.renderer.setUniform(t,a);this.status.textContent=e.name+" · Changes are previewed locally."}}catch(e){console.error("Could not apply image filter:",e),this.currentFilter=null,this.filterSelect.value="",this.renderer.setFilter(r),this.settingsPanel.classList.add("hidden"),this.status.textContent="That filter could not be applied."}}valuesFor(e){let t=this.valuesByFilter.get(e.id);return t||(t=(e=>{var t,a,r={};for([t,a]of Object.entries(e))r[t]=Array.isArray(a)?[...a]:a;return r})(e.values??{}),this.valuesByFilter.set(e.id,t)),t}showSettings(e){var t=Object.entries(e.controls??{});if(this.settingsList.replaceChildren(),this.settingsTitle.textContent=e.name,this.settingsPanel.classList.toggle("hidden",0===t.length),0!==t.length){var a,r,o=this.valuesFor(e);for([a,r]of t)this.settingsList.appendChild("range"===r.type?this.createRangeControl(e,a,r,o):"color"===r.type?this.createColorControl(e,a,r,o):this.createToggleControl(e,a,r,o))}}createRangeControl(o,i,l,s){var e=document.createElement("label"),t=(e.className="flex flex-col gap-2",document.createElement("span")),a=(t.className="flex items-center justify-between gap-3 text-sm text-neutral-300",document.createElement("span"));a.textContent=l.label;let n=document.createElement("span"),c=(n.className="text-xs text-neutral-500 tabular-nums",document.createElement("input"));c.type="range",c.min=String(l.min),c.max=String(l.max),c.step=String(l.step),c.value=String(Number(s[i]??l.min)),c.className="w-full accent-rose-500";var r=()=>{var e,t,a,r=Number(c.value);s[i]=r,n.textContent=(e=l,t=r,a=(String(e.step).split(".")[1]??"").length,""+t.toFixed(a)+(e.unit??"")),this.renderer?.setUniform(i,r),this.status.textContent=o.name+" · Changes are previewed locally."};return r(),c.addEventListener("input",r),t.append(a,n),e.append(t,c),e}createColorControl(e,t,a,r){var o=document.createElement("label"),i=(o.className="flex items-center justify-between text-sm text-neutral-300",document.createElement("span"));i.textContent=a.label;let l=document.createElement("input");l.type="color";var s=r[t];return l.value="#"+(Array.isArray(s)?s:[0,0,0]).slice(0,3).map(e=>Math.round(255*Math.min(1,Math.max(0,e))).toString(16).padStart(2,"0")).join(""),l.setAttribute("aria-label",a.label),l.addEventListener("input",()=>{e=l.value;var e=[((e=Number.parseInt(e.slice(1),16))>>16&255)/255,(e>>8&255)/255,(255&e)/255];r[t]=e,this.renderer?.setUniform(t,e)}),o.append(i,l),o}createToggleControl(e,t,a,r){var o=document.createElement("label"),i=(o.className="flex items-center justify-between text-sm text-neutral-300",document.createElement("span"));i.textContent=a.label;let l=document.createElement("input");return l.type="checkbox",l.checked=!!r[t],l.className="h-4 w-4 accent-rose-500",l.addEventListener("change",()=>{r[t]=l.checked,this.renderer?.setUniform(t,l.checked)}),o.append(i,l),o}async download(r,o){if(this.currentImage)try{let e=await new Promise((t,a)=>{this.canvas.toBlob(e=>e?t(e):a(new Error("Could not export the image")),r,.95)}),t=URL.createObjectURL(e),a=document.createElement("a");a.href=t,a.download=this.currentFilename+"-peekaboo."+o,a.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3),this.status.textContent=`Downloaded ${o.toUpperCase()} image.`}catch(e){console.error("Could not download edited image:",e),this.status.textContent="Could not export this image."}}};})()