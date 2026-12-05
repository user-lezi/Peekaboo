"use strict";(()=>{var b={id:"invert",name:"Invert",description:"Flips every color",category:"color",body:`
      color.rgb = 1.0 - color.rgb;
    `};var y={id:"sepia",name:"Sepia",description:"Old photo tone",category:"color",body:`
    vec3 tone = vec3(
      dot(color.rgb, vec3(0.393, 0.769, 0.189)),
      dot(color.rgb, vec3(0.349, 0.686, 0.168)),
      dot(color.rgb, vec3(0.272, 0.534, 0.131))
    );
    color.rgb = clamp(tone, 0.0, 1.0);
  `};var S={id:"data-mosh",name:"Data Mosh",description:"Broken video blocks",category:"noise",uniforms:{uBlockSize:"float",uAmount:"float",uSmear:"float",uSpeed:"float"},values:{uBlockSize:32,uAmount:.3,uSmear:.5,uSpeed:6},controls:{uBlockSize:{type:"range",label:"Block size",min:8,max:96,step:1,unit:"px"},uAmount:{type:"range",label:"Amount",min:0,max:1,step:.01},uSmear:{type:"range",label:"Smear",min:0,max:1,step:.01},uSpeed:{type:"range",label:"Speed",min:0,max:20,step:.5,unit:"/s"}},body:`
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
    `};var w={id:"film-grain",name:"Film Grain",description:"Animated noise",category:"noise",uniforms:{uAmount:"float",uSize:"float"},values:{uAmount:.25,uSize:1.5},controls:{uAmount:{type:"range",label:"Amount",min:0,max:1,step:.01},uSize:{type:"range",label:"Grain size",min:1,max:6,step:.1,unit:"px"}},body:`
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
`};var T={id:"directional-blur",name:"Directional Blur",description:"Streaks in one direction",category:"blur",uniforms:{uLength:"float",uAngle:"float"},values:{uLength:30,uAngle:0},controls:{uLength:{type:"range",label:"Length",min:0,max:120,step:1,unit:"px"},uAngle:{type:"range",label:"Angle",min:0,max:180,step:1,unit:"\xB0"}},body:`
    vec2 texel = 1.0 / vec2(textureSize(uTexture, 0));
    float a = radians(uAngle);
    vec2 line = vec2(cos(a), sin(a)) * texel * uLength;
    vec4 sum = vec4(0.0);
    for (int i = 0; i < 32; i++) {
      float t = float(i) / 31.0 - 0.5;
      sum += texture(uTexture, vUv + line * t);
    }
    color = sum / 32.0;
  `};var F={id:"gaussian-blur",name:"Gaussian Blur",description:"Soft, even blur",category:"blur",uniforms:{uRadius:"float"},values:{uRadius:8},controls:{uRadius:{type:"range",label:"Radius",min:0,max:40,step:.5,unit:"px"}},body:`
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
  `};var C={id:"duotone",name:"Duotone",description:"Two color gradient map",category:"color",uniforms:{uShadow:"vec3",uHighlight:"vec3",uMix:"float"},values:{uShadow:[.1,.05,.3],uHighlight:[1,.6,.3],uMix:1},controls:{uShadow:{type:"color",label:"Shadows"},uHighlight:{type:"color",label:"Highlights"},uMix:{type:"range",label:"Strength",min:0,max:1,step:.01}},body:`
    float lum = dot(color.rgb, vec3(0.299, 0.587, 0.114));
    vec3 mapped = mix(uShadow, uHighlight, lum);
    color.rgb = mix(color.rgb, mapped, uMix);
  `};var E={id:"kuwahara",name:"Kuwahara",description:"Painterly oil paint look",category:"stylize",uniforms:{uRadius:"int",uOffset:"vec3"},values:{uRadius:4,uOffset:[0,0,0]},controls:{uRadius:{type:"range",label:"Radius",min:1,max:16,step:1,unit:"px"}},body:`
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
  `};var R={id:"buckshot",name:"Buckshot",description:"Buckshot roulette filter.",category:"stylize",functions:["bayer4x4"],uniforms:{uExposure:"float",uContrast:"float",uSaturation:"float",uPixelate:"bool",uPixelSize:"float",uPosterize:"bool",uLevels:"float",uDither:"float",uChroma:"float",uVignette:"float",uGrain:"float",uTint:"vec3",uTintStrength:"float"},values:{uExposure:1,uContrast:1.05,uSaturation:.9,uPixelate:!0,uPixelSize:3,uPosterize:!0,uLevels:16,uDither:.35,uChroma:.07,uVignette:1,uGrain:.2,uTint:[.95,1.03,.9],uTintStrength:.15},controls:{uExposure:{type:"range",label:"Exposure",min:.5,max:2,step:.01},uContrast:{type:"range",label:"Contrast",min:.5,max:2,step:.01},uSaturation:{type:"range",label:"Saturation",min:0,max:2,step:.01},uPixelate:{type:"toggle",label:"Pixelate"},uPixelSize:{type:"range",label:"Pixel size",min:.5,max:6,step:.1,unit:"px"},uPosterize:{type:"toggle",label:"Posterize"},uLevels:{type:"range",label:"Color levels",min:2,max:16,step:1},uDither:{type:"range",label:"Dither",min:0,max:1,step:.01},uChroma:{type:"range",label:"Aberration",min:0,max:2,step:.01},uVignette:{type:"range",label:"Vignette",min:0,max:2,step:.01},uGrain:{type:"range",label:"Grain",min:0,max:1,step:.01},uTint:{type:"color",label:"Tint"},uTintStrength:{type:"range",label:"Tint strength",min:0,max:1,step:.01}},body:`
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
`};var L={id:"psx-horror",name:"PSX Horror",description:"Low-res dithered dark vignette",category:"stylize",functions:["hash21","bayer4x4"],uniforms:{uPixelRes:"float",uColorSteps:"int",uNoise:"float",uDither:"bool",uDitherStrength:"float",uGlow:"bool",uGlowStrength:"float",uGlowSpread:"float",uVintage:"bool",uVintageStrength:"float"},values:{uPixelRes:240,uColorSteps:16,uNoise:.1,uDither:!0,uDitherStrength:.3,uGlow:!0,uGlowStrength:.4,uGlowSpread:.005,uVintage:!0,uVintageStrength:.8},controls:{uPixelRes:{type:"range",label:"Resolution",min:64,max:512,step:1,unit:"px"},uColorSteps:{type:"range",label:"Color steps",min:2,max:64,step:1},uNoise:{type:"range",label:"Noise",min:0,max:1,step:.01},uDither:{type:"toggle",label:"Dither"},uDitherStrength:{type:"range",label:"Dither strength",min:0,max:1,step:.01},uGlow:{type:"toggle",label:"Glow"},uGlowStrength:{type:"range",label:"Glow strength",min:0,max:1,step:.01},uGlowSpread:{type:"range",label:"Glow spread",min:.001,max:.01,step:5e-4},uVintage:{type:"toggle",label:"Dark edges"},uVintageStrength:{type:"range",label:"Edge strength",min:0,max:1,step:.01}},body:`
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
    `};var U={id:"jpeg-artifacts",name:"JPEG Artifacts",description:"Compression blocks and ringing",category:"noise",functions:["dct8","rgbToYcbcr","ycbcrToRgb"],uniforms:{uQuality:"int",uBlockSize:"int"},values:{uQuality:8,uBlockSize:8},controls:{uQuality:{type:"range",label:"Quality",min:1,max:100,step:1},uBlockSize:{type:"range",label:"Block size",min:2,max:64,step:2,unit:"px"}},body:`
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
    `};var k={id:"threshold",name:"Threshold",description:"Black and white",category:"color",uniforms:{threshold:"float",noise:"float"},values:{threshold:.5,noise:0},controls:{threshold:{type:"range",label:"Threshold",min:0,max:1,step:.01},noise:{type:"range",label:"Noise",min:0,max:1,step:.01}},body:`
      vec2 px = 1.0 / vec2(textureSize(uTexture, 0));
      float lum = dot(color.rgb, vec3(0.2126, 0.7152, 0.0722));
      float frame = mod(floor(uTime * 24.0), 1024.0);
      float n = fract(sin(dot(floor(vUv / px), vec2(123.9898, 78.233)) + frame * 37.0) * 143758.5453);
      n *= n;
      lum += (n * 2.0 - 1.0) * noise;
      int val = lum <= threshold ? 0 : 1;
      color.rgb = vec3(val);
    `};var D={id:"oil-painting",name:"Oil Painting",description:"Blotchy brush strokes",category:"stylize",functions:["luma"],uniforms:{uRadius:"int",uLevels:"int"},values:{uRadius:4,uLevels:14},controls:{uRadius:{type:"range",label:"Brush size",min:1,max:8,step:1,unit:"px"},uLevels:{type:"range",label:"Detail levels",min:4,max:24,step:1}},body:`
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
  `};var z={id:"edge-detect",name:"Edge Detect",description:"Sobel outlines",category:"analysis",functions:["luma"],uniforms:{uThickness:"float",uStrength:"float",uThreshold:"float",uKeepImage:"float",uEdgeColor:"vec3",uInvert:"bool"},values:{uThickness:1,uStrength:2,uThreshold:.2,uKeepImage:0,uEdgeColor:[1,1,1],uInvert:!1},controls:{uThickness:{type:"range",label:"Thickness",min:.5,max:4,step:.1,unit:"px"},uStrength:{type:"range",label:"Strength",min:.5,max:8,step:.1},uThreshold:{type:"range",label:"Threshold",min:0,max:1,step:.01},uKeepImage:{type:"range",label:"Keep image",min:0,max:1,step:.01},uEdgeColor:{type:"color",label:"Edge color"},uInvert:{type:"toggle",label:"Invert"}},body:`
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
  `};var P={id:"pseudo-depth",name:"Pseudo Depth",description:"Depth map estimated from brightness and focus",category:"analysis",functions:["luma","turbo"],uniforms:{uSmooth:"float",uFocus:"float",uPosition:"float",uContrast:"float",uColormap:"bool",uInvert:"bool"},values:{uSmooth:3,uFocus:.35,uPosition:.2,uContrast:1.4,uColormap:!0,uInvert:!1},controls:{uSmooth:{type:"range",label:"Smoothing",min:1,max:12,step:.5,unit:"px"},uFocus:{type:"range",label:"Focus cue",min:0,max:1,step:.01},uPosition:{type:"range",label:"Bottom = near",min:0,max:1,step:.01},uContrast:{type:"range",label:"Contrast",min:.5,max:3,step:.05},uColormap:{type:"toggle",label:"Color map"},uInvert:{type:"toggle",label:"Invert"}},body:`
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
  `};var A=[z,P,R,E,D,L,b,k,y,C,S,w,U,T,F];var h=class{filters=new Map;nativeLoaded=!1;register(e){if(this.filters.has(e.id))throw new Error(`Filter "${e.id}" is already registered`);return this.filters.set(e.id,e),this}loadNative(){if(this.nativeLoaded)return this;this.nativeLoaded=!0;for(let e of A)this.register(e);return this}get(e){return this.filters.get(e)}has(e){return this.filters.has(e)}list(){return[...this.filters.values()]}},x=new h;x.loadNative();var j={hash21:`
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
}`},f=j;function M(n){let e=[],r=new Set,t=i=>{if(e.includes(i))return;let o=f[i];if(o===void 0)throw new Error(`Unknown helper function "${i}". Known: ${Object.keys(f).join(", ")}`);if(r.has(i))throw new Error(`Helper function "${i}" depends on itself`);r.add(i);for(let s of Object.keys(f))s!==i&&new RegExp(`\\b${s}\\b`).test(o)&&t(s);r.delete(i),e.push(i)};return n.forEach(t),e}function I({uniforms:n={},functions:e=[],body:r}){let t=Object.entries(n).map(([o,s])=>`uniform ${s} ${o};`).join(`
`),i=M(e).map(o=>f[o]).join(`
`);return`#version 300 es
  precision highp float;
  in vec2 vUv;
  out vec4 fragColor;
  uniform sampler2D uTexture;
  uniform float uTime; // seconds since the renderer was created
  uniform vec2 uCrop;
  ${t}
  ${i}

  void main() {
    vec4 color = texture(uTexture, vUv);
    ${r}
    fragColor = color;
  }
  `}var O=`#version 300 es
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
`;function G(n,e,r){let t=n.createShader(e);if(n.shaderSource(t,r),n.compileShader(t),!n.getShaderParameter(t,n.COMPILE_STATUS)){let i=n.getShaderInfoLog(t);throw n.deleteShader(t),new Error(`Shader compile failed:
${i}`)}return t}var v=class{constructor(e,r){this.canvas=e;this.source=r;let t=e.getContext("webgl2",{preserveDrawingBuffer:!0});if(!t)throw new Error("WebGL2 is not supported");this.gl=t;let i=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),this.texture=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.texture),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}canvas;source;gl;program=null;locations=new Map;types={};values=new Map;texture;frameId=0;running=!1;videoCallbackId=0;callbackVideo=null;presentedWindowStart=0;presentedWindowFrames=0;measuredSourceFps=0;lastDrawMs=0;get sourceFps(){return performance.now()-this.lastDraw>1e3?0:this.measuredSourceFps}get drawMs(){return this.lastDrawMs}startTime=performance.now();aspect=null;measuredFps=0;frameCount=0;statsStart=performance.now();lastDraw=0;get fps(){return performance.now()-this.lastDraw>1e3?0:this.measuredFps}setFilter(e){let r=this.gl,t=G(r,r.VERTEX_SHADER,O),i=G(r,r.FRAGMENT_SHADER,I(e)),o=r.createProgram();if(r.attachShader(o,t),r.attachShader(o,i),r.bindAttribLocation(o,0,"aPos"),r.linkProgram(o),r.deleteShader(t),r.deleteShader(i),!r.getProgramParameter(o,r.LINK_STATUS))throw new Error(`Program link failed:
${r.getProgramInfoLog(o)}`);this.program&&r.deleteProgram(this.program),this.program=o,this.types=e.uniforms??{},this.locations.clear(),this.values.clear();for(let s of Object.keys(this.types)){let a=r.getUniformLocation(o,s);a&&this.locations.set(s,a)}}setUniform(e,r){this.values.set(e,r)}setSource(e){this.source=e}renderOnce(){this.draw()}start(){if(this.running)return;this.running=!0,this.draw();let e=this.source;if(e instanceof HTMLVideoElement&&"requestVideoFrameCallback"in e){this.callbackVideo=e;let r=(t,i)=>{if(!this.running)return;let o=performance.now();this.draw(),this.lastDrawMs=performance.now()-o,this.trackPresented(i.presentedFrames,o),this.videoCallbackId=e.requestVideoFrameCallback(r)};this.videoCallbackId=e.requestVideoFrameCallback(r)}else{let r=()=>{this.draw(),this.frameId=requestAnimationFrame(r)};this.frameId=requestAnimationFrame(r)}}trackPresented(e,r){if(this.presentedWindowStart===0){this.presentedWindowStart=r,this.presentedWindowFrames=e;return}let t=r-this.presentedWindowStart;t>=500&&(this.measuredSourceFps=(e-this.presentedWindowFrames)*1e3/t,this.presentedWindowStart=r,this.presentedWindowFrames=e)}stop(){this.running=!1,cancelAnimationFrame(this.frameId),this.callbackVideo?.cancelVideoFrameCallback(this.videoCallbackId),this.callbackVideo=null}sourceSize(){let e=this.source;return e instanceof HTMLVideoElement?e.readyState>=2?[e.videoWidth,e.videoHeight]:null:e instanceof HTMLImageElement?e.complete&&e.naturalWidth>0?[e.naturalWidth,e.naturalHeight]:null:[e.width,e.height]}draw(){let{gl:e,source:r,canvas:t,program:i}=this,o=this.sourceSize();if(!i||!o)return;let[s,a]=o,u=s,l=a,d=1,m=1;this.aspect&&(this.aspect>s/a?(l=Math.round(s/this.aspect),m=l/a):(u=Math.round(a*this.aspect),d=u/s)),(t.width!==u||t.height!==l)&&(t.width=u,t.height=l),e.viewport(0,0,u,l),e.bindTexture(e.TEXTURE_2D,this.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,r),e.useProgram(i),e.uniform1i(e.getUniformLocation(i,"uTexture"),0),e.uniform2f(e.getUniformLocation(i,"uCrop"),d,m),e.uniform1f(e.getUniformLocation(i,"uTime"),(performance.now()-this.startTime)/1e3);for(let[B,V]of this.values)this.applyUniform(B,V);e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.drawArrays(e.TRIANGLES,0,3);let p=performance.now();this.lastDraw=p,this.frameCount++,p-this.statsStart>=500&&(this.measuredFps=this.frameCount*1e3/(p-this.statsStart),this.frameCount=0,this.statsStart=p)}applyUniform(e,r){let t=this.gl,i=this.locations.get(e);if(!i)return;let o=typeof r=="boolean"?Number(r):r;switch(this.types[e]){case"float":t.uniform1f(i,o);break;case"int":case"bool":t.uniform1i(i,o);break;case"vec2":t.uniform2fv(i,o);break;case"vec3":t.uniform3fv(i,o);break;case"vec4":t.uniform4fv(i,o);break}}};var H={body:""};function c(n){let e=document.getElementById(n);if(!e)throw new Error(`Element #${n} not found`);return e}function _(n){let e={};for(let[r,t]of Object.entries(n))e[r]=Array.isArray(t)?[...t]:t;return e}function N(n){return"#"+n.slice(0,3).map(e=>Math.round(Math.min(1,Math.max(0,e))*255).toString(16).padStart(2,"0")).join("")}function W(n){let e=Number.parseInt(n.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}function q(n,e){let r=(String(n.step).split(".")[1]??"").length;return`${e.toFixed(r)}${n.unit??""}`}var g=class{canvas=c("edit-canvas");emptyState=c("edit-empty");fileInput=c("image-input");status=c("edit-status");filterSelect=c("edit-filter");settingsPanel=c("edit-settings");settingsTitle=c("edit-settings-title");settingsList=c("edit-settings-list");resetButton=c("edit-reset");downloadJpg=c("download-jpg");downloadPng=c("download-png");filters=x.list().sort((e,r)=>e.name.localeCompare(r.name));valuesByFilter=new Map;renderer=null;currentFilter=null;currentImage=null;currentObjectUrl=null;currentFilename="image";loadSequence=0;constructor(){this.buildFilterSelect(),this.bindEvents()}buildFilterSelect(){for(let e of this.filters){let r=document.createElement("option");r.value=e.id,r.textContent=e.name,this.filterSelect.appendChild(r)}}bindEvents(){this.fileInput.addEventListener("change",()=>{let e=this.fileInput.files?.[0];e&&this.loadFile(e),this.fileInput.value=""}),this.filterSelect.addEventListener("change",()=>{let e=this.filters.find(r=>r.id===this.filterSelect.value)??null;this.selectFilter(e)}),this.resetButton.addEventListener("click",()=>{let e=this.currentFilter;e&&(this.valuesByFilter.delete(e.id),this.applyFilter(e),this.showSettings(e))}),this.downloadJpg.addEventListener("click",()=>{this.download("image/jpeg","jpg")}),this.downloadPng.addEventListener("click",()=>{this.download("image/png","png")}),window.addEventListener("pagehide",()=>{this.renderer?.stop(),this.currentObjectUrl&&URL.revokeObjectURL(this.currentObjectUrl)})}async loadFile(e){if(!e.type.startsWith("image/")){this.status.textContent="Choose an image file to continue.";return}let r=++this.loadSequence,t=URL.createObjectURL(e),i=new Image;i.onload=()=>{if(r!==this.loadSequence){URL.revokeObjectURL(t);return}this.currentObjectUrl&&URL.revokeObjectURL(this.currentObjectUrl),this.currentObjectUrl=t,this.currentImage=i,this.currentFilename=e.name.replace(/\.[^.]+$/,"")||"image",this.canvas.classList.remove("hidden"),this.canvas.classList.add("block"),this.emptyState.classList.add("hidden"),this.downloadJpg.disabled=!1,this.downloadPng.disabled=!1,this.status.textContent=`${i.naturalWidth} \xD7 ${i.naturalHeight} \xB7 Image stays on this device.`;try{this.renderer?(this.renderer.setSource(i),this.applyFilter(this.currentFilter)):(this.renderer=new v(this.canvas,i),this.applyFilter(this.currentFilter),this.renderer.start())}catch(o){console.error("Could not initialize image rendering:",o),this.renderer?.stop(),this.renderer=null,this.currentImage=null,URL.revokeObjectURL(t),this.currentObjectUrl=null,this.canvas.classList.add("hidden"),this.canvas.classList.remove("block"),this.emptyState.classList.remove("hidden"),this.downloadJpg.disabled=!0,this.downloadPng.disabled=!0,this.status.textContent=o instanceof Error&&o.message.includes("WebGL2")?"WebGL 2 is unavailable. Try a browser or device that supports it.":"Could not render this image. Try another image or filter."}},i.onerror=()=>{URL.revokeObjectURL(t),r===this.loadSequence&&(this.status.textContent="Could not open that image. Try another file.")},i.src=t}selectFilter(e){this.currentFilter=e,this.applyFilter(e),e?this.showSettings(e):(this.settingsPanel.classList.add("hidden"),this.status.textContent=this.currentImage?`${this.currentImage.naturalWidth} \xD7 ${this.currentImage.naturalHeight} \xB7 Original image`:"Choose an image to begin. Your image stays on this device.")}applyFilter(e){if(this.renderer)try{if(this.renderer.setFilter(e??H),e){for(let[r,t]of Object.entries(this.valuesFor(e)))this.renderer.setUniform(r,t);this.status.textContent=`${e.name} \xB7 Changes are previewed locally.`}}catch(r){console.error("Could not apply image filter:",r),this.currentFilter=null,this.filterSelect.value="",this.renderer.setFilter(H),this.settingsPanel.classList.add("hidden"),this.status.textContent="That filter could not be applied."}}valuesFor(e){let r=this.valuesByFilter.get(e.id);return r||(r=_(e.values??{}),this.valuesByFilter.set(e.id,r)),r}showSettings(e){let r=Object.entries(e.controls??{});if(this.settingsList.replaceChildren(),this.settingsTitle.textContent=e.name,this.settingsPanel.classList.toggle("hidden",r.length===0),r.length===0)return;let t=this.valuesFor(e);for(let[i,o]of r)this.settingsList.appendChild(o.type==="range"?this.createRangeControl(e,i,o,t):o.type==="color"?this.createColorControl(e,i,o,t):this.createToggleControl(e,i,o,t))}createRangeControl(e,r,t,i){let o=document.createElement("label");o.className="flex flex-col gap-2";let s=document.createElement("span");s.className="flex items-center justify-between gap-3 text-sm text-neutral-300";let a=document.createElement("span");a.textContent=t.label;let u=document.createElement("span");u.className="text-xs text-neutral-500 tabular-nums";let l=document.createElement("input");l.type="range",l.min=String(t.min),l.max=String(t.max),l.step=String(t.step),l.value=String(Number(i[r]??t.min)),l.className="w-full accent-rose-500";let d=()=>{let m=Number(l.value);i[r]=m,u.textContent=q(t,m),this.renderer?.setUniform(r,m),this.status.textContent=`${e.name} \xB7 Changes are previewed locally.`};return d(),l.addEventListener("input",d),s.append(a,u),o.append(s,l),o}createColorControl(e,r,t,i){let o=document.createElement("label");o.className="flex items-center justify-between text-sm text-neutral-300";let s=document.createElement("span");s.textContent=t.label;let a=document.createElement("input");a.type="color";let u=i[r];return a.value=N(Array.isArray(u)?u:[0,0,0]),a.setAttribute("aria-label",t.label),a.addEventListener("input",()=>{let l=W(a.value);i[r]=l,this.renderer?.setUniform(r,l)}),o.append(s,a),o}createToggleControl(e,r,t,i){let o=document.createElement("label");o.className="flex items-center justify-between text-sm text-neutral-300";let s=document.createElement("span");s.textContent=t.label;let a=document.createElement("input");return a.type="checkbox",a.checked=!!i[r],a.className="h-4 w-4 accent-rose-500",a.addEventListener("change",()=>{i[r]=a.checked,this.renderer?.setUniform(r,a.checked)}),o.append(s,a),o}async download(e,r){if(this.currentImage)try{let t=await new Promise((s,a)=>{this.canvas.toBlob(u=>u?s(u):a(new Error("Could not export the image")),e,.95)}),i=URL.createObjectURL(t),o=document.createElement("a");o.href=i,o.download=`${this.currentFilename}-peekaboo.${r}`,o.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3),this.status.textContent=`Downloaded ${r.toUpperCase()} image.`}catch(t){console.error("Could not download edited image:",t),this.status.textContent="Could not export this image."}}};new g;})();
