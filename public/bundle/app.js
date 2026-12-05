"use strict";(()=>{var g=class{stream=null;requestId=0;videoEl;constructor(e){this.videoEl=e}async start(e){this.stop();let t=++this.requestId,r=null;try{if(r=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720},frameRate:{ideal:60},...e?{deviceId:{exact:e}}:{facingMode:"user"}},audio:!1}),t!==this.requestId){this.stopTracks(r);return}this.stream=r,this.videoEl.srcObject=r,await this.videoEl.play(),t!==this.requestId&&this.stopStream(r)}catch(i){if(t!==this.requestId){r&&this.stopTracks(r);return}if(this.stop(),i instanceof DOMException){if(i.name==="NotAllowedError"||i.name==="PermissionDeniedError")throw new Error("Camera permission denied");if(i.name==="NotFoundError"||i.name==="DevicesNotFoundError"||i.name==="NotReadableError")throw new Error("No camera found")}throw i}}stop(){this.requestId++,this.stopStream(this.stream)}stopStream(e){if(!e){this.videoEl.srcObject=null;return}this.stopTracks(e),this.stream===e&&(this.stream=null),this.videoEl.srcObject===e&&(this.videoEl.srcObject=null)}stopTracks(e){for(let t of e.getTracks())t.stop()}get isActive(){return this.stream!==null&&this.stream.active}get settings(){return this.stream?.getVideoTracks()[0]?.getSettings()??null}get videoElement(){return this.videoEl}};var re={hash21:`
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
}`},v=re;function ie(o){let e=[],t=new Set,r=i=>{if(e.includes(i))return;let a=v[i];if(a===void 0)throw new Error(`Unknown helper function "${i}". Known: ${Object.keys(v).join(", ")}`);if(t.has(i))throw new Error(`Helper function "${i}" depends on itself`);t.add(i);for(let s of Object.keys(v))s!==i&&new RegExp(`\\b${s}\\b`).test(a)&&r(s);t.delete(i),e.push(i)};return o.forEach(r),e}function T({uniforms:o={},functions:e=[],body:t}){let r=Object.entries(o).map(([a,s])=>`uniform ${s} ${a};`).join(`
`),i=ie(e).map(a=>v[a]).join(`
`);return`#version 300 es
  precision highp float;
  in vec2 vUv;
  out vec4 fragColor;
  uniform sampler2D uTexture;
  uniform float uTime; // seconds since the renderer was created
  uniform vec2 uCrop;
  ${r}
  ${i}

  void main() {
    vec4 color = texture(uTexture, vUv);
    ${t}
    fragColor = color;
  }
  `}var ae=`#version 300 es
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
`;function k(o,e,t){let r=o.createShader(e);if(o.shaderSource(r,t),o.compileShader(r),!o.getShaderParameter(r,o.COMPILE_STATUS)){let i=o.getShaderInfoLog(r);throw o.deleteShader(r),new Error(`Shader compile failed:
${i}`)}return r}var f=class{constructor(e,t){this.canvas=e;this.source=t;let r=e.getContext("webgl2",{preserveDrawingBuffer:!0});if(!r)throw new Error("WebGL2 is not supported");this.gl=r;let i=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,i),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW),this.texture=r.createTexture(),r.bindTexture(r.TEXTURE_2D,this.texture),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}canvas;source;gl;program=null;locations=new Map;types={};values=new Map;texture;frameId=0;running=!1;videoCallbackId=0;callbackVideo=null;presentedWindowStart=0;presentedWindowFrames=0;measuredSourceFps=0;lastDrawMs=0;get sourceFps(){return performance.now()-this.lastDraw>1e3?0:this.measuredSourceFps}get drawMs(){return this.lastDrawMs}startTime=performance.now();aspect=null;measuredFps=0;frameCount=0;statsStart=performance.now();lastDraw=0;get fps(){return performance.now()-this.lastDraw>1e3?0:this.measuredFps}setFilter(e){let t=this.gl,r=k(t,t.VERTEX_SHADER,ae),i=k(t,t.FRAGMENT_SHADER,T(e)),a=t.createProgram();if(t.attachShader(a,r),t.attachShader(a,i),t.bindAttribLocation(a,0,"aPos"),t.linkProgram(a),t.deleteShader(r),t.deleteShader(i),!t.getProgramParameter(a,t.LINK_STATUS))throw new Error(`Program link failed:
${t.getProgramInfoLog(a)}`);this.program&&t.deleteProgram(this.program),this.program=a,this.types=e.uniforms??{},this.locations.clear(),this.values.clear();for(let s of Object.keys(this.types)){let n=t.getUniformLocation(a,s);n&&this.locations.set(s,n)}}setUniform(e,t){this.values.set(e,t)}setSource(e){this.source=e}renderOnce(){this.draw()}start(){if(this.running)return;this.running=!0,this.draw();let e=this.source;if(e instanceof HTMLVideoElement&&"requestVideoFrameCallback"in e){this.callbackVideo=e;let t=(r,i)=>{if(!this.running)return;let a=performance.now();this.draw(),this.lastDrawMs=performance.now()-a,this.trackPresented(i.presentedFrames,a),this.videoCallbackId=e.requestVideoFrameCallback(t)};this.videoCallbackId=e.requestVideoFrameCallback(t)}else{let t=()=>{this.draw(),this.frameId=requestAnimationFrame(t)};this.frameId=requestAnimationFrame(t)}}trackPresented(e,t){if(this.presentedWindowStart===0){this.presentedWindowStart=t,this.presentedWindowFrames=e;return}let r=t-this.presentedWindowStart;r>=500&&(this.measuredSourceFps=(e-this.presentedWindowFrames)*1e3/r,this.presentedWindowStart=t,this.presentedWindowFrames=e)}stop(){this.running=!1,cancelAnimationFrame(this.frameId),this.callbackVideo?.cancelVideoFrameCallback(this.videoCallbackId),this.callbackVideo=null}sourceSize(){let e=this.source;return e instanceof HTMLVideoElement?e.readyState>=2?[e.videoWidth,e.videoHeight]:null:e instanceof HTMLImageElement?e.complete&&e.naturalWidth>0?[e.naturalWidth,e.naturalHeight]:null:[e.width,e.height]}draw(){let{gl:e,source:t,canvas:r,program:i}=this,a=this.sourceSize();if(!i||!a)return;let[s,n]=a,l=s,c=n,d=1,m=1;this.aspect&&(this.aspect>s/n?(c=Math.round(s/this.aspect),m=c/n):(l=Math.round(n*this.aspect),d=l/s)),(r.width!==l||r.height!==c)&&(r.width=l,r.height=c),e.viewport(0,0,l,c),e.bindTexture(e.TEXTURE_2D,this.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.useProgram(i),e.uniform1i(e.getUniformLocation(i,"uTexture"),0),e.uniform2f(e.getUniformLocation(i,"uCrop"),d,m),e.uniform1f(e.getUniformLocation(i,"uTime"),(performance.now()-this.startTime)/1e3);for(let[ee,te]of this.values)this.applyUniform(ee,te);e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.drawArrays(e.TRIANGLES,0,3);let h=performance.now();this.lastDraw=h,this.frameCount++,h-this.statsStart>=500&&(this.measuredFps=this.frameCount*1e3/(h-this.statsStart),this.frameCount=0,this.statsStart=h)}applyUniform(e,t){let r=this.gl,i=this.locations.get(e);if(!i)return;let a=typeof t=="boolean"?Number(t):t;switch(this.types[e]){case"float":r.uniform1f(i,a);break;case"int":case"bool":r.uniform1i(i,a);break;case"vec2":r.uniform2fv(i,a);break;case"vec3":r.uniform3fv(i,a);break;case"vec4":r.uniform4fv(i,a);break}}};var se={body:""},y=class{constructor(e,t){this.video=e;this.canvas=t}video;canvas;renderer=null;active=null;running=!1;aspect=null;get fps(){return this.renderer?.fps??0}get sourceFps(){return this.renderer?.sourceFps??0}get drawMs(){return this.renderer?.drawMs??0}get currentFilter(){return this.active}setFilter(e){this.active=e;try{this.apply()}catch(t){throw this.active=null,this.apply(),t}}setUniform(e,t){this.renderer?.setUniform(e,t)}setAspect(e){this.aspect=e,this.renderer&&(this.renderer.aspect=e)}start(){if(!this.running){this.renderer??=new f(this.canvas,this.video),this.renderer.aspect=this.aspect;try{this.apply()}catch(e){console.error(e),this.active=null,this.apply()}this.renderer.start(),this.running=!0}}stop(){this.renderer?.stop(),this.running=!1}apply(){if(this.renderer){this.renderer.setFilter(this.active??se);for(let[e,t]of Object.entries(this.active?.values??{}))this.renderer.setUniform(e,t)}}};var R={id:"invert",name:"Invert",description:"Flips every color",category:"color",body:`
      color.rgb = 1.0 - color.rgb;
    `};var M={id:"sepia",name:"Sepia",description:"Old photo tone",category:"color",body:`
    vec3 tone = vec3(
      dot(color.rgb, vec3(0.393, 0.769, 0.189)),
      dot(color.rgb, vec3(0.349, 0.686, 0.168)),
      dot(color.rgb, vec3(0.272, 0.534, 0.131))
    );
    color.rgb = clamp(tone, 0.0, 1.0);
  `};var D={id:"data-mosh",name:"Data Mosh",description:"Broken video blocks",category:"noise",uniforms:{uBlockSize:"float",uAmount:"float",uSmear:"float",uSpeed:"float"},values:{uBlockSize:32,uAmount:.3,uSmear:.5,uSpeed:6},controls:{uBlockSize:{type:"range",label:"Block size",min:8,max:96,step:1,unit:"px"},uAmount:{type:"range",label:"Amount",min:0,max:1,step:.01},uSmear:{type:"range",label:"Smear",min:0,max:1,step:.01},uSpeed:{type:"range",label:"Speed",min:0,max:20,step:.5,unit:"/s"}},body:`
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
    `};var A={id:"film-grain",name:"Film Grain",description:"Animated noise",category:"noise",uniforms:{uAmount:"float",uSize:"float"},values:{uAmount:.25,uSize:1.5},controls:{uAmount:{type:"range",label:"Amount",min:0,max:1,step:.01},uSize:{type:"range",label:"Grain size",min:1,max:6,step:.1,unit:"px"}},body:`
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
`};var P={id:"directional-blur",name:"Directional Blur",description:"Streaks in one direction",category:"blur",uniforms:{uLength:"float",uAngle:"float"},values:{uLength:30,uAngle:0},controls:{uLength:{type:"range",label:"Length",min:0,max:120,step:1,unit:"px"},uAngle:{type:"range",label:"Angle",min:0,max:180,step:1,unit:"\xB0"}},body:`
    vec2 texel = 1.0 / vec2(textureSize(uTexture, 0));
    float a = radians(uAngle);
    vec2 line = vec2(cos(a), sin(a)) * texel * uLength;
    vec4 sum = vec4(0.0);
    for (int i = 0; i < 32; i++) {
      float t = float(i) / 31.0 - 0.5;
      sum += texture(uTexture, vUv + line * t);
    }
    color = sum / 32.0;
  `};var I={id:"gaussian-blur",name:"Gaussian Blur",description:"Soft, even blur",category:"blur",uniforms:{uRadius:"float"},values:{uRadius:8},controls:{uRadius:{type:"range",label:"Radius",min:0,max:40,step:.5,unit:"px"}},body:`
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
  `};var U={id:"duotone",name:"Duotone",description:"Two color gradient map",category:"color",uniforms:{uShadow:"vec3",uHighlight:"vec3",uMix:"float"},values:{uShadow:[.1,.05,.3],uHighlight:[1,.6,.3],uMix:1},controls:{uShadow:{type:"color",label:"Shadows"},uHighlight:{type:"color",label:"Highlights"},uMix:{type:"range",label:"Strength",min:0,max:1,step:.01}},body:`
    float lum = dot(color.rgb, vec3(0.299, 0.587, 0.114));
    vec3 mapped = mix(uShadow, uHighlight, lum);
    color.rgb = mix(color.rgb, mapped, uMix);
  `};var H={id:"kuwahara",name:"Kuwahara",description:"Painterly oil paint look",category:"stylize",uniforms:{uRadius:"int",uOffset:"vec3"},values:{uRadius:4,uOffset:[0,0,0]},controls:{uRadius:{type:"range",label:"Radius",min:1,max:16,step:1,unit:"px"}},body:`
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
  `};var B={id:"buckshot",name:"Buckshot",description:"Buckshot roulette filter.",category:"stylize",functions:["bayer4x4"],uniforms:{uExposure:"float",uContrast:"float",uSaturation:"float",uPixelate:"bool",uPixelSize:"float",uPosterize:"bool",uLevels:"float",uDither:"float",uChroma:"float",uVignette:"float",uGrain:"float",uTint:"vec3",uTintStrength:"float"},values:{uExposure:1,uContrast:1.05,uSaturation:.9,uPixelate:!0,uPixelSize:3,uPosterize:!0,uLevels:16,uDither:.35,uChroma:.07,uVignette:1,uGrain:.2,uTint:[.95,1.03,.9],uTintStrength:.15},controls:{uExposure:{type:"range",label:"Exposure",min:.5,max:2,step:.01},uContrast:{type:"range",label:"Contrast",min:.5,max:2,step:.01},uSaturation:{type:"range",label:"Saturation",min:0,max:2,step:.01},uPixelate:{type:"toggle",label:"Pixelate"},uPixelSize:{type:"range",label:"Pixel size",min:.5,max:6,step:.1,unit:"px"},uPosterize:{type:"toggle",label:"Posterize"},uLevels:{type:"range",label:"Color levels",min:2,max:16,step:1},uDither:{type:"range",label:"Dither",min:0,max:1,step:.01},uChroma:{type:"range",label:"Aberration",min:0,max:2,step:.01},uVignette:{type:"range",label:"Vignette",min:0,max:2,step:.01},uGrain:{type:"range",label:"Grain",min:0,max:1,step:.01},uTint:{type:"color",label:"Tint"},uTintStrength:{type:"range",label:"Tint strength",min:0,max:1,step:.01}},body:`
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
`};var z={id:"psx-horror",name:"PSX Horror",description:"Low-res dithered dark vignette",category:"stylize",functions:["hash21","bayer4x4"],uniforms:{uPixelRes:"float",uColorSteps:"int",uNoise:"float",uDither:"bool",uDitherStrength:"float",uGlow:"bool",uGlowStrength:"float",uGlowSpread:"float",uVintage:"bool",uVintageStrength:"float"},values:{uPixelRes:240,uColorSteps:16,uNoise:.1,uDither:!0,uDitherStrength:.3,uGlow:!0,uGlowStrength:.4,uGlowSpread:.005,uVintage:!0,uVintageStrength:.8},controls:{uPixelRes:{type:"range",label:"Resolution",min:64,max:512,step:1,unit:"px"},uColorSteps:{type:"range",label:"Color steps",min:2,max:64,step:1},uNoise:{type:"range",label:"Noise",min:0,max:1,step:.01},uDither:{type:"toggle",label:"Dither"},uDitherStrength:{type:"range",label:"Dither strength",min:0,max:1,step:.01},uGlow:{type:"toggle",label:"Glow"},uGlowStrength:{type:"range",label:"Glow strength",min:0,max:1,step:.01},uGlowSpread:{type:"range",label:"Glow spread",min:.001,max:.01,step:5e-4},uVintage:{type:"toggle",label:"Dark edges"},uVintageStrength:{type:"range",label:"Edge strength",min:0,max:1,step:.01}},body:`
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
    `};var G={id:"jpeg-artifacts",name:"JPEG Artifacts",description:"Compression blocks and ringing",category:"noise",functions:["dct8","rgbToYcbcr","ycbcrToRgb"],uniforms:{uQuality:"int",uBlockSize:"int"},values:{uQuality:8,uBlockSize:8},controls:{uQuality:{type:"range",label:"Quality",min:1,max:100,step:1},uBlockSize:{type:"range",label:"Block size",min:2,max:64,step:2,unit:"px"}},body:`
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
    `};var V={id:"threshold",name:"Threshold",description:"Black and white",category:"color",uniforms:{threshold:"float",noise:"float"},values:{threshold:.5,noise:0},controls:{threshold:{type:"range",label:"Threshold",min:0,max:1,step:.01},noise:{type:"range",label:"Noise",min:0,max:1,step:.01}},body:`
      vec2 px = 1.0 / vec2(textureSize(uTexture, 0));
      float lum = dot(color.rgb, vec3(0.2126, 0.7152, 0.0722));
      float frame = mod(floor(uTime * 24.0), 1024.0);
      float n = fract(sin(dot(floor(vUv / px), vec2(123.9898, 78.233)) + frame * 37.0) * 143758.5453);
      n *= n;
      lum += (n * 2.0 - 1.0) * noise;
      int val = lum <= threshold ? 0 : 1;
      color.rgb = vec3(val);
    `};var N={id:"oil-painting",name:"Oil Painting",description:"Blotchy brush strokes",category:"stylize",functions:["luma"],uniforms:{uRadius:"int",uLevels:"int"},values:{uRadius:4,uLevels:14},controls:{uRadius:{type:"range",label:"Brush size",min:1,max:8,step:1,unit:"px"},uLevels:{type:"range",label:"Detail levels",min:4,max:24,step:1}},body:`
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
  `};var O={id:"edge-detect",name:"Edge Detect",description:"Sobel outlines",category:"analysis",functions:["luma"],uniforms:{uThickness:"float",uStrength:"float",uThreshold:"float",uKeepImage:"float",uEdgeColor:"vec3",uInvert:"bool"},values:{uThickness:1,uStrength:2,uThreshold:.2,uKeepImage:0,uEdgeColor:[1,1,1],uInvert:!1},controls:{uThickness:{type:"range",label:"Thickness",min:.5,max:4,step:.1,unit:"px"},uStrength:{type:"range",label:"Strength",min:.5,max:8,step:.1},uThreshold:{type:"range",label:"Threshold",min:0,max:1,step:.01},uKeepImage:{type:"range",label:"Keep image",min:0,max:1,step:.01},uEdgeColor:{type:"color",label:"Edge color"},uInvert:{type:"toggle",label:"Invert"}},body:`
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
  `};var j={id:"pseudo-depth",name:"Pseudo Depth",description:"Depth map estimated from brightness and focus",category:"analysis",functions:["luma","turbo"],uniforms:{uSmooth:"float",uFocus:"float",uPosition:"float",uContrast:"float",uColormap:"bool",uInvert:"bool"},values:{uSmooth:3,uFocus:.35,uPosition:.2,uContrast:1.4,uColormap:!0,uInvert:!1},controls:{uSmooth:{type:"range",label:"Smoothing",min:1,max:12,step:.5,unit:"px"},uFocus:{type:"range",label:"Focus cue",min:0,max:1,step:.01},uPosition:{type:"range",label:"Bottom = near",min:0,max:1,step:.01},uContrast:{type:"range",label:"Contrast",min:.5,max:3,step:.05},uColormap:{type:"toggle",label:"Color map"},uInvert:{type:"toggle",label:"Invert"}},body:`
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
  `};var _=[O,j,B,H,N,z,R,V,M,U,D,A,G,P,I];var p=["stylize","analysis","blur","noise","color"],S=class{filters=new Map;nativeLoaded=!1;register(e){if(this.filters.has(e.id))throw new Error(`Filter "${e.id}" is already registered`);return this.filters.set(e.id,e),this}loadNative(){if(this.nativeLoaded)return this;this.nativeLoaded=!0;for(let e of _)this.register(e);return this}get(e){return this.filters.get(e)}has(e){return this.filters.has(e)}list(){return[...this.filters.values()]}},b=new S;b.loadNative();var x=160;function oe(o){return new Promise((e,t)=>{let r=new Image;r.onload=()=>e(r),r.onerror=()=>t(new Error(`Could not load ${o}`)),r.src=o})}function ne(o){let e=document.createElement("canvas");e.width=x,e.height=x;let t=Math.min(o.naturalWidth,o.naturalHeight),r=(o.naturalWidth-t)/2,i=(o.naturalHeight-t)/2;return e.getContext("2d").drawImage(o,r,i,t,t,0,0,x,x),e}async function q(o,e){let t=new Map;if(e.length===0)return t;let r=new Map,i=document.createElement("canvas"),a=null;for(let s of o){let n=e[Math.floor(Math.random()*e.length)];try{let l=r.get(n);l||(l=ne(await oe(n)),r.set(n,l)),a?a.setSource(l):a=new f(i,l),a.setFilter(s);for(let[c,d]of Object.entries(s.values??{}))a.setUniform(c,d);a.renderOnce(),t.set(s.id,i.toDataURL("image/jpeg",.85))}catch(l){console.warn(`Preview for "${s.id}" failed:`,l)}}return i.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),t}var L="peekaboo_gallery";function C(){try{let o=localStorage.getItem(L);return o?JSON.parse(o):[]}catch{return[]}}function $(o){try{let e=JSON.stringify(o);return new Blob([e]).size>20*1024*1024?!1:(localStorage.setItem(L,e),!0)}catch{return!1}}function le(o,e){let t=C();t.length>=50&&t.splice(0,t.length-50+1);let r={id:`${Date.now()}-${Math.random().toString(36).slice(2,7)}`,dataUrl:o,timestamp:Date.now(),filterId:e};return t.push(r),$(t)?r:null}function w(){return C()}function W(o){let e=C().filter(t=>t.id!==o);$(e)}function K(){localStorage.removeItem(L)}function X(o,e){try{let t=o.toDataURL("image/jpeg",.9);return le(t,e)}catch{return null}}var ce=["img/cat.jpg"],E=[{id:"1:1",label:"1:1",ratio:1},{id:"full",label:"Full",ratio:null},{id:"4:3",label:"4:3",ratio:4/3},{id:"3:4",label:"3:4",ratio:3/4},{id:"16:9",label:"16:9",ratio:16/9},{id:"9:16",label:"9:16",ratio:9/16}],Y={stylize:"Stylize",analysis:"Analysis",blur:"Blur",noise:"Noise",color:"Color"},ue='<svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';function de(o){return[...o].sort((e,t)=>p.indexOf(e.category)-p.indexOf(t.category)||e.name.localeCompare(t.name))}function pe(o){let e={};for(let[t,r]of Object.entries(o))e[t]=Array.isArray(r)?[...r]:r;return e}function me(o){return"#"+o.slice(0,3).map(e=>Math.round(Math.min(1,Math.max(0,e))*255).toString(16).padStart(2,"0")).join("")}function he(o){let e=parseInt(o.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}function Q(o,e){let t=(String(o.step).split(".")[1]??"").length;return`${e.toFixed(t)}${o.unit??""}`}var Z="peekaboo:format";function fe(){try{return localStorage.getItem(Z)==="png"?"png":"jpg"}catch{return"jpg"}}function ge(o,e){return new Promise((t,r)=>{let i=new Image;i.onload=()=>{let a=document.createElement("canvas");a.width=i.naturalWidth,a.height=i.naturalHeight,a.getContext("2d").drawImage(i,0,0),a.toBlob(s=>s?t(s):r(new Error("Could not convert image")),e,.95)},i.onerror=()=>r(new Error("Could not read image")),i.src=o})}function u(o){let e=document.getElementById(o);if(!e)throw new Error(`Element #${o} not found`);return e}function J(o){return new Date(o).toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}var F=class{canvas=u("preview-canvas");captureBtn=u("capture-btn");clearFilterBtn=u("clear-filter-btn");galleryBtn=u("gallery-btn");galleryModal=u("gallery-modal");galleryGrid=u("gallery-grid");galleryClose=u("gallery-close");galleryClear=u("gallery-clear");galleryEmpty=u("gallery-empty");galleryCount=u("gallery-count");cameraOverlay=u("camera-overlay");overlayLoading=u("overlay-loading");overlayError=u("overlay-error");cameraStatus=u("camera-status");retryBtn=u("retry-btn");captureFlash=u("capture-flash");fullscreenBtn=u("fullscreen-btn");cameraSelect=u("camera-select");cameraSelectStatus=u("camera-select-status");fullscreenHint=u("fullscreen-hint");aspectList=u("aspect-list");formatList=u("download-format");statsEl=u("stats");searchInput=u("filter-search");searchHint=u("search-hint");filterEmpty=u("filter-empty");categoryBtn=u("category-btn");categoryLabel=u("category-label");categoryPanel=u("category-panel");categoryList=u("category-list");categorySelectAll=u("category-select-all");settingsPanel=u("settings-panel");settingsList=u("settings-list");settingsTitle=u("settings-title");settingsReset=u("settings-reset");video;webcam;pipeline;filters=de(b.list());visibleFilters=this.filters;selectedCategories=new Set(p);categoryRows=new Map;filterValues=new Map;settingsFilter=null;filterButtons=new Map;previewImages=new Map;aspectButtons=new Map;aspectId="full";cameraStartSequence=0;hintTimer=0;statsTimer=0;format=fe();formatButtons=new Map;constructor(){this.video=document.createElement("video"),this.video.playsInline=!0,this.video.muted=!0,this.webcam=new g(this.video),this.pipeline=new y(this.video,this.canvas),this.buildFilterPanel(),this.buildCategoryPanel(),this.refreshFilterList(),this.buildAspectPanel(),this.buildFormatPanel(),this.bindEvents(),this.updateGalleryCount(),this.applyAspect(),this.loadPreviews()}async init(){await this.startCamera()}async startCamera(e){let t=++this.cameraStartSequence;this.showLoading();try{if(this.pipeline.start(),await this.webcam.start(e),t!==this.cameraStartSequence)return;this.hideOverlay(),this.captureBtn.disabled=!1,await this.refreshCameraList(t)}catch(r){if(t!==this.cameraStartSequence)return;this.pipeline.stop(),this.webcam.stop();let i=r instanceof Error?r.message:"Could not access camera";this.showError(i)}}async refreshCameraList(e){try{let t=await navigator.mediaDevices.enumerateDevices();if(e!==this.cameraStartSequence)return;let r=t.filter(a=>a.kind==="videoinput"),i=this.webcam.settings?.deviceId??"";this.cameraSelect.replaceChildren();for(let[a,s]of r.entries()){let n=document.createElement("option");n.value=s.deviceId,n.textContent=s.label||`Camera ${a+1}`,this.cameraSelect.appendChild(n)}i&&r.some(a=>a.deviceId===i)&&(this.cameraSelect.value=i),this.cameraSelect.disabled=r.length<2,this.cameraSelectStatus.textContent=r.length===0?"No cameras found":""}catch(t){if(e!==this.cameraStartSequence)return;console.error("Could not list cameras:",t),this.cameraSelect.disabled=!0,this.cameraSelectStatus.textContent="Could not list cameras"}}showLoading(){this.cameraOverlay.classList.remove("hidden"),this.overlayLoading.classList.remove("hidden"),this.overlayError.classList.add("hidden"),this.overlayError.classList.remove("flex"),this.captureBtn.disabled=!0}showError(e){this.cameraStatus.textContent=e,this.cameraOverlay.classList.remove("hidden"),this.overlayLoading.classList.add("hidden"),this.overlayError.classList.remove("hidden"),this.overlayError.classList.add("flex")}hideOverlay(){this.cameraOverlay.classList.add("hidden")}buildFilterPanel(){let e=u("filter-list");for(let t of this.filters)e.appendChild(this.createFilterButton(t))}createFilterButton(e){let t=document.createElement("button");t.dataset.filterId=e.id,t.className=["text-left px-3 py-2.5 rounded-lg border transition-colors","border-neutral-800 hover:border-neutral-700 hover:bg-neutral-800/50","focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"].join(" "),t.innerHTML=`
      <img alt="" class="block w-full aspect-square object-cover rounded-md bg-neutral-800 mb-2 opacity-0 transition-opacity duration-300" />
      <span class="block text-sm text-neutral-200 leading-snug">${e.name}</span>
      <span class="block text-xs text-neutral-500 leading-snug mt-0.5">${e.description}</span>
    `;let r=t.querySelector("img");return r&&this.previewImages.set(e.id,r),t.addEventListener("click",()=>{this.selectFilter(e),t.blur()}),this.filterButtons.set(e.id,t),t}selectFilter(e){if(this.pipeline.currentFilter?.id===e.id){this.clearFilter();return}this.applyFilter(e)}applyFilter(e){try{this.pipeline.setFilter(e)}catch(t){console.error(`Filter "${e.id}" failed:`,t),this.highlightFilter(null),this.hideSettings();return}this.highlightFilter(e.id),this.pushValues(e),this.showSettings(e),this.hint(e.name)}stepFilter(e){let t=this.visibleFilters;if(t.length===0)return;let r=t.findIndex(a=>a.id===this.pipeline.currentFilter?.id),i;r===-1?i=e===1?0:t.length-1:i=(r+e+t.length)%t.length,this.applyFilter(t[i])}clearFilter(){this.pipeline.setFilter(null),this.highlightFilter(null),this.hideSettings(),this.hint("No filter")}highlightFilter(e){for(let[t,r]of this.filterButtons){let i=t===e;r.classList.toggle("border-rose-600",i),r.classList.toggle("bg-rose-950/30",i),r.classList.toggle("border-neutral-800",!i),i&&r.scrollIntoView({block:"nearest"})}}valuesFor(e){let t=this.filterValues.get(e.id);return t||(t=pe(e.values??{}),this.filterValues.set(e.id,t)),t}pushValues(e){for(let[t,r]of Object.entries(this.valuesFor(e)))this.pipeline.setUniform(t,r)}hideSettings(){this.settingsFilter=null,this.settingsPanel.classList.add("hidden"),this.settingsList.innerHTML=""}showSettings(e){let t=Object.entries(e.controls??{});if(t.length===0){this.hideSettings();return}this.settingsFilter=e,this.settingsTitle.textContent=e.name,this.settingsList.innerHTML="";let r=this.valuesFor(e);for(let[i,a]of t){let s;a.type==="range"?s=this.createRangeRow(i,a,r):a.type==="color"?s=this.createColorRow(i,a,r):s=this.createToggleRow(i,a,r),this.settingsList.appendChild(s)}this.settingsPanel.classList.remove("hidden")}createRangeRow(e,t,r){let i=document.createElement("div");i.className="flex flex-col gap-1.5";let a=document.createElement("div");a.className="flex items-baseline justify-between";let s=document.createElement("span");s.className="text-sm text-neutral-300",s.textContent=t.label;let n=document.createElement("span");n.className="text-xs text-neutral-500 tabular-nums",a.append(s,n);let l=Number(r[e]??t.min);n.textContent=Q(t,l);let c=document.createElement("input");c.type="range",c.min=String(t.min),c.max=String(t.max),c.step=String(t.step),c.value=String(l),c.className="peek-range",c.setAttribute("aria-label",t.label);let d=()=>{let m=t.max-t.min||1,h=(Number(c.value)-t.min)/m*100;c.style.setProperty("--fill",`${h}%`)};return d(),c.addEventListener("input",()=>{let m=Number(c.value);r[e]=m,this.pipeline.setUniform(e,m),n.textContent=Q(t,m),d()}),c.addEventListener("pointerup",()=>c.blur()),i.append(a,c),i}createColorRow(e,t,r){let i=document.createElement("div");i.className="flex items-center justify-between";let a=document.createElement("span");a.className="text-sm text-neutral-300",a.textContent=t.label;let s=r[e],n=document.createElement("input");return n.type="color",n.value=me(Array.isArray(s)?s:[0,0,0]),n.className="peek-swatch",n.setAttribute("aria-label",t.label),n.addEventListener("input",()=>{let l=he(n.value);r[e]=l,this.pipeline.setUniform(e,l)}),n.addEventListener("change",()=>n.blur()),i.append(a,n),i}createToggleRow(e,t,r){let i=document.createElement("div");i.className="flex items-center justify-between";let a=document.createElement("span");a.className="text-sm text-neutral-300",a.textContent=t.label;let s=document.createElement("button");return s.type="button",s.className="peek-switch",s.setAttribute("role","switch"),s.setAttribute("aria-label",t.label),s.setAttribute("aria-checked",String(!!r[e])),s.addEventListener("click",n=>{let l=s.getAttribute("aria-checked")!=="true";s.setAttribute("aria-checked",String(l)),r[e]=l,this.pipeline.setUniform(e,l),n.detail>0&&s.blur()}),i.append(a,s),i}resetSettings(){let e=this.settingsFilter;e&&(this.filterValues.delete(e.id),this.pushValues(e),this.showSettings(e))}matchScore(e,t){let r=e.name.toLowerCase(),i=e.description.toLowerCase(),a=r.split(/[^a-z0-9]+/),s=i.split(/[^a-z0-9]+/),n=0;for(let l of t){let c=0;if(r.startsWith(l)?c=100:a.some(d=>d.startsWith(l))?c=60:r.includes(l)?c=30:s.some(d=>d.startsWith(l))?c=15:i.includes(l)&&(c=5),c===0)return 0;n+=c}return n}refreshFilterList(){let e=this.searchInput.value.toLowerCase().split(/\s+/).filter(Boolean),t=e.length>0,r=new Map,i=[];for(let a of this.filters){let s=t?this.matchScore(a,e):1;if(s===0){this.filterButtons.get(a.id)?.classList.add("hidden");continue}r.set(a.category,(r.get(a.category)??0)+1);let n=this.selectedCategories.has(a.category);this.filterButtons.get(a.id)?.classList.toggle("hidden",!n),n&&i.push({filter:a,score:s})}t&&i.sort((a,s)=>s.score-a.score),this.visibleFilters=i.map(a=>a.filter),i.forEach(({filter:a},s)=>{let n=this.filterButtons.get(a.id);n&&(n.style.order=t?String(s):"")}),this.filterEmpty.classList.toggle("hidden",i.length>0),this.updateCategoryPanel(r)}buildCategoryPanel(){for(let e of p){let t=document.createElement("button");t.type="button",t.setAttribute("role","checkbox"),t.className=["w-full flex items-center gap-3 py-2 text-left rounded-md","focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500","disabled:cursor-default"].join(" ");let r=document.createElement("span");r.className="flex items-center justify-center w-6 h-6 rounded-md bg-neutral-800 text-neutral-100 shrink-0 transition-colors";let i=document.createElement("span");i.className="flex items-baseline gap-1.5";let a=document.createElement("span");a.className="text-sm",a.textContent=Y[e];let s=document.createElement("span");s.className="text-xs text-neutral-500",i.append(a,s),t.append(r,i),t.addEventListener("click",()=>{this.selectedCategories.has(e)?this.selectedCategories.delete(e):this.selectedCategories.add(e),this.refreshFilterList()}),this.categoryRows.set(e,{button:t,box:r,label:a,count:s}),this.categoryList.appendChild(t)}}updateCategoryPanel(e){let t=0,r=0;for(let[s,n]of this.categoryRows){let l=e.get(s)??0,c=l===0,d=!c&&this.selectedCategories.has(s);n.button.disabled=c,n.button.setAttribute("aria-checked",String(d)),n.button.classList.toggle("opacity-40",c),n.label.classList.toggle("text-neutral-200",!c),n.label.classList.toggle("text-neutral-500",c),n.count.textContent=`(${l})`,n.box.innerHTML=d?ue:"",c||(t++,d&&r++)}let i=t>0&&r===t;this.categorySelectAll.textContent=i?"Clear all":"Select all",this.categorySelectAll.disabled=t===0;let a=p.filter(s=>this.selectedCategories.has(s));this.categoryLabel.textContent=a.length===p.length?"All categories":a.length===0?"No categories":a.map(s=>Y[s]).join(", ")}toggleAllCategories(){let e=p.every(t=>this.selectedCategories.has(t));this.selectedCategories=new Set(e?[]:p),this.refreshFilterList()}get isCategoryPanelOpen(){return!this.categoryPanel.classList.contains("hidden")}setCategoryPanel(e){if(this.categoryPanel.classList.toggle("hidden",!e),this.categoryBtn.setAttribute("aria-expanded",String(e)),e)([...this.categoryRows.values()].find(r=>!r.button.disabled)?.button??this.categorySelectAll).focus();else{let t=document.activeElement;t&&this.categoryPanel.parentElement?.contains(t)&&t.blur()}}focusSearch(){this.searchInput.focus(),this.searchInput.select()}async loadPreviews(){try{let e=await q(b.list(),ce);for(let[t,r]of e){let i=this.previewImages.get(t);i&&(i.src=r,i.classList.remove("opacity-0"))}}catch(e){console.warn("Could not build filter previews:",e)}}buildAspectPanel(){for(let e of E){let t=document.createElement("button");t.type="button",t.textContent=e.label,t.className=["text-xs text-neutral-300 px-3 py-1.5 rounded-lg border transition-colors","hover:bg-neutral-800/50","focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"].join(" "),t.addEventListener("click",()=>{this.aspectId=e.id,this.applyAspect(),t.blur()}),this.aspectButtons.set(e.id,t),this.aspectList.appendChild(t)}}applyAspect(){let e=E.find(t=>t.id===this.aspectId)??E[0];this.pipeline.setAspect(e.ratio??screen.width/screen.height);for(let[t,r]of this.aspectButtons){let i=t===e.id;r.classList.toggle("border-rose-600",i),r.classList.toggle("bg-rose-950/30",i),r.classList.toggle("border-neutral-800",!i)}}buildFormatPanel(){for(let e of["jpg","png"]){let t=document.createElement("button");t.type="button",t.textContent=e.toUpperCase(),t.className=["text-xs text-neutral-300 px-2.5 py-1 rounded-md border transition-colors","hover:bg-neutral-800/50","focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"].join(" "),t.addEventListener("click",()=>{this.format=e;try{localStorage.setItem(Z,e)}catch{}this.highlightFormat()}),this.formatButtons.set(e,t),this.formatList.appendChild(t)}this.highlightFormat()}highlightFormat(){for(let[e,t]of this.formatButtons){let r=e===this.format;t.classList.toggle("border-rose-600",r),t.classList.toggle("bg-rose-950/30",r),t.classList.toggle("border-neutral-800",!r)}}async downloadCapture(e){let t=this.format==="png"?"image/png":"image/jpeg",r=e.dataUrl,i=null;try{e.dataUrl.startsWith(`data:${t}`)||(i=URL.createObjectURL(await ge(e.dataUrl,t)),r=i)}catch(s){console.error(s);return}let a=document.createElement("a");if(a.href=r,a.download=`peekaboo-${e.id}.${this.format}`,document.body.appendChild(a),a.click(),a.remove(),i){let s=i;setTimeout(()=>URL.revokeObjectURL(s),1e4)}}toggleStats(){let e=this.statsEl.classList.contains("hidden");this.statsEl.classList.toggle("hidden",!e),window.clearInterval(this.statsTimer),e&&(this.updateStats(),this.statsTimer=window.setInterval(()=>this.updateStats(),500))}updateStats(){let e=E.find(i=>i.id===this.aspectId),t=this.webcam.settings,r=t?`${t.width??"?"}\xD7${t.height??"?"} @ ${Math.round(t.frameRate??0)||"?"}`:"-";this.statsEl.textContent=[`FPS     ${Math.round(this.pipeline.fps)}`,`Camera  ${r}`,`Frames  ${Math.round(this.pipeline.sourceFps)||"-"} in / ${Math.round(this.pipeline.fps)} drawn`,`Draw    ${this.pipeline.drawMs.toFixed(1)}ms`,`Size    ${this.canvas.width}\xD7${this.canvas.height}`,`Ratio   ${e?.label??"-"}`,`Filter  ${this.pipeline.currentFilter?.name??"none"}`].join(`
`)}get isFullLayout(){return document.body.classList.contains("booth-full")}toggleFullLayout(){this.isFullLayout?this.exitFullLayout():this.enterFullLayout()}enterFullLayout(){document.body.classList.add("booth-full"),document.documentElement.requestFullscreen?.()?.catch(()=>{}),this.hint("Esc to exit \xB7 Space to capture \xB7 \u2190 \u2192 filters")}exitFullLayout(){document.body.classList.remove("booth-full"),document.fullscreenElement&&document.exitFullscreen()}toggleMirror(){let e=this.canvas.classList.toggle("mirrored");this.hint(e?"Mirror on":"Mirror off")}hint(e){this.isFullLayout&&(this.fullscreenHint.textContent=e,this.fullscreenHint.classList.remove("hidden"),window.clearTimeout(this.hintTimer),this.hintTimer=window.setTimeout(()=>this.fullscreenHint.classList.add("hidden"),2500))}onKey(e){if(e.ctrlKey||e.metaKey||e.altKey)return;let t=e.target;if(t?.closest("input, textarea, select, [contenteditable]"))return;let r=!this.galleryModal.classList.contains("hidden");if(e.key==="Escape"){this.isCategoryPanelOpen?this.setCategoryPanel(!1):r?this.closeGallery():this.isFullLayout&&this.exitFullLayout();return}if(!r&&!t?.closest("#category-panel, #settings-panel"))switch(e.key){case"/":if(this.isFullLayout)break;e.preventDefault(),this.focusSearch();break;case" ":e.preventDefault(),!e.repeat&&!this.captureBtn.disabled&&this.capture();break;case"ArrowLeft":case"ArrowUp":e.preventDefault(),this.stepFilter(-1);break;case"ArrowRight":case"ArrowDown":e.preventDefault(),this.stepFilter(1);break;case"f":case"F":e.repeat||this.toggleFullLayout();break;case"m":case"M":e.repeat||this.toggleMirror();break;case"n":case"N":e.repeat||this.toggleStats();break}}async capture(){if(!X(this.canvas,this.pipeline.currentFilter?.id??null)){this.cameraStatus.textContent="Storage full \u2014 delete some captures first";return}this.flashCapture(),this.updateGalleryCount(),this.hint("Saved to gallery")}flashCapture(){this.captureFlash.classList.remove("hidden"),this.captureFlash.style.opacity="0.7",requestAnimationFrame(()=>{this.captureFlash.style.transition="opacity 300ms ease",this.captureFlash.style.opacity="0",setTimeout(()=>{this.captureFlash.classList.add("hidden"),this.captureFlash.style.transition="",this.captureFlash.style.opacity=""},300)})}updateGalleryCount(){let e=w().length;e>0?(this.galleryCount.textContent=String(e),this.galleryCount.classList.remove("hidden")):this.galleryCount.classList.add("hidden")}openGallery(){this.galleryModal.classList.remove("hidden"),this.renderGallery(),document.body.style.overflow="hidden"}closeGallery(){this.galleryModal.classList.add("hidden"),document.body.style.overflow=""}renderGallery(){let e=w().slice().reverse();if(this.galleryGrid.innerHTML="",e.length===0)this.galleryEmpty.classList.remove("hidden"),this.galleryEmpty.classList.add("flex"),this.galleryClear.disabled=!0;else{this.galleryEmpty.classList.add("hidden"),this.galleryEmpty.classList.remove("flex"),this.galleryClear.disabled=!1;for(let t of e)this.galleryGrid.appendChild(this.createCaptureTile(t))}}createCaptureTile(e){let t=document.createElement("div");t.className="relative group rounded-lg overflow-hidden bg-neutral-900 aspect-video";let r=document.createElement("img");r.src=e.dataUrl,r.alt=J(e.timestamp),r.className="w-full h-full object-cover",r.loading="lazy";let i=document.createElement("div");i.className=["gallery-tile-overlay absolute inset-0 bg-neutral-950/70 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100","transition-opacity flex flex-col items-end justify-between p-2"].join(" ");let a=document.createElement("span");a.className="text-xs text-neutral-300 w-full text-left leading-snug",a.textContent=J(e.timestamp);let s=document.createElement("div");s.className="flex gap-1";let n=document.createElement("button");n.type="button",n.addEventListener("click",()=>{this.downloadCapture(e)}),n.className="p-1.5 rounded-md bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors",n.setAttribute("aria-label","Download photo"),n.innerHTML='<svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>';let l=document.createElement("button");return l.type="button",l.className="p-1.5 rounded-md bg-neutral-800 hover:bg-rose-700 text-neutral-300 hover:text-white transition-colors",l.setAttribute("aria-label","Delete photo"),l.innerHTML='<svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',l.addEventListener("click",()=>{W(e.id),t.remove(),this.updateGalleryCount(),w().length===0&&(this.galleryEmpty.classList.remove("hidden"),this.galleryEmpty.classList.add("flex"),this.galleryClear.disabled=!0)}),s.appendChild(n),s.appendChild(l),i.appendChild(a),i.appendChild(s),t.appendChild(r),t.appendChild(i),t}bindEvents(){this.captureBtn.addEventListener("click",()=>{this.capture()}),this.clearFilterBtn.addEventListener("click",()=>this.clearFilter()),this.settingsReset.addEventListener("click",()=>{this.resetSettings(),this.settingsReset.blur()}),this.searchInput.addEventListener("input",()=>this.refreshFilterList()),this.searchInput.addEventListener("focus",()=>this.searchHint.classList.add("hidden")),this.searchInput.addEventListener("blur",()=>this.searchHint.classList.toggle("hidden",this.searchInput.value!=="")),this.searchInput.addEventListener("keydown",e=>{if(e.key==="Escape")e.stopPropagation(),this.searchInput.value?(this.searchInput.value="",this.refreshFilterList()):this.searchInput.blur();else if(e.key==="Enter"){let t=this.visibleFilters[0];t&&this.applyFilter(t),this.searchInput.blur()}}),this.categoryBtn.addEventListener("click",()=>this.setCategoryPanel(!this.isCategoryPanelOpen)),this.categorySelectAll.addEventListener("click",()=>this.toggleAllCategories()),document.addEventListener("pointerdown",e=>{if(!this.isCategoryPanelOpen)return;let t=e.target;!this.categoryPanel.contains(t)&&!this.categoryBtn.contains(t)&&this.setCategoryPanel(!1)}),this.galleryBtn.addEventListener("click",()=>this.openGallery()),this.galleryClose.addEventListener("click",()=>this.closeGallery()),this.galleryClear.addEventListener("click",()=>{confirm("Delete all captures?")&&(K(),this.updateGalleryCount(),this.renderGallery())}),this.retryBtn.addEventListener("click",()=>{this.startCamera()}),this.cameraSelect.addEventListener("change",()=>{let e=this.cameraSelect.value;e&&this.startCamera(e)}),document.addEventListener("keydown",e=>this.onKey(e)),document.addEventListener("keyup",e=>{e.key===" "&&!e.target?.closest("input, textarea, select, #category-panel, #settings-panel")&&e.preventDefault()}),this.fullscreenBtn.addEventListener("click",()=>this.toggleFullLayout()),document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||document.body.classList.remove("booth-full")}),window.addEventListener("resize",()=>{this.aspectId==="full"&&this.applyAspect()}),this.galleryModal.addEventListener("click",e=>{e.target===this.galleryModal&&this.closeGallery()})}},ve=new F;ve.init();})();
