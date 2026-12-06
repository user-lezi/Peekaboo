(()=>{function o({uniforms:e={},functions:t=[],body:a}){return`#version 300 es
  precision highp float;
  in vec2 vUv;
  out vec4 fragColor;
  uniform sampler2D uTexture;
  uniform float uTime; // seconds since the renderer was created
  uniform vec2 uCrop;
  ${Object.entries(e).map(([e,t])=>`uniform ${t} ${e};`).join(`
`)}
  ${(e=>{let r=[],i=new Set,s=e=>{if(!r.includes(e)){var t,a=l[e];if(void 0===a)throw new Error(`Unknown helper function "${e}". Known: `+Object.keys(l).join(", "));if(i.has(e))throw new Error(`Helper function "${e}" depends on itself`);i.add(e);for(t of Object.keys(l))t!==e&&new RegExp(`\\b${t}\\b`).test(a)&&s(t);i.delete(e),r.push(e)}};return e.forEach(s),r})(t).map(e=>l[e]).join(`
`)}

  void main() {
    vec4 color = texture(uTexture, vUv);
    ${a}
    fragColor = color;
  }
  `}function n(e,t,a){t=e.createShader(t);if(e.shaderSource(t,a),e.compileShader(t),e.getShaderParameter(t,e.COMPILE_STATUS))return t;throw a=e.getShaderInfoLog(t),e.deleteShader(t),new Error(`Shader compile failed:
`+a)}async function r(e,i){var s,l,o,n,c,u=new Map;if(0!==i.length){let t=new Map,a=document.createElement("canvas"),r=null;for(var d of e){var h=i[Math.floor(Math.random()*i.length)];try{let e=t.get(h);e||(e=(s=await(r=>new Promise((e,t)=>{let a=new Image;a.onload=()=>e(a),a.onerror=()=>t(new Error("Could not load "+r)),a.src=r}))(h),c=n=o=l=void 0,(l=document.createElement("canvas")).width=f,l.height=f,o=Math.min(s.naturalWidth,s.naturalHeight),n=(s.naturalWidth-o)/2,c=(s.naturalHeight-o)/2,l.getContext("2d").drawImage(s,n,c,o,o,0,0,f,f),l),t.set(h,e)),r?r.setSource(e):r=new v(a,e),r.setFilter(d);for(var[m,p]of Object.entries(d.values??{}))r.setUniform(m,p);r.renderOnce(),u.set(d.id,a.toDataURL("image/jpeg",.85))}catch(e){console.warn(`Preview for "${d.id}" failed:`,e)}}a.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext()}return u}function c(){try{var e=localStorage.getItem(x);return e?JSON.parse(e):[]}catch{return[]}}function u(e){try{var t=JSON.stringify(e);return!(20971520<new Blob([t]).size)&&(localStorage.setItem(x,t),1)}catch{}}function e(e,t){try{var a=e.toDataURL("image/jpeg",.9);return r=a,i=t,50<=(s=c()).length&&s.splice(0,s.length-50+1),r={id:Date.now()+"-"+Math.random().toString(36).slice(2,7),dataUrl:r,timestamp:Date.now(),filterId:i},s.push(r),u(s)?r:null}catch{}var r,i,s}function d(e,t){var a=(String(e.step).split(".")[1]??"").length;return""+t.toFixed(a)+(e.unit??"")}function a(e){var t=document.getElementById(e);if(t)return t;throw new Error(`Element #${e} not found`)}function h(e){return new Date(e).toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}var t,l,v,i,s,m,p,g,f,x,b,y,w,S;t=class{stream=null;requestId=0;videoEl;constructor(e){this.videoEl=e}async start(e){this.stop();let t=++this.requestId,a=null;try{(a=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720},frameRate:{ideal:60},...e?{deviceId:{exact:e}}:{facingMode:"user"}},audio:!1}),t!==this.requestId)?this.stopTracks(a):(this.stream=a,this.videoEl.srcObject=a,await this.videoEl.play(),t!==this.requestId&&this.stopStream(a))}catch(e){if(t===this.requestId){if(this.stop(),e instanceof DOMException){if("NotAllowedError"===e.name||"PermissionDeniedError"===e.name)throw new Error("Camera permission denied");if("NotFoundError"===e.name||"DevicesNotFoundError"===e.name||"NotReadableError"===e.name)throw new Error("No camera found")}throw e}a&&this.stopTracks(a)}}stop(){this.requestId++,this.stopStream(this.stream)}stopStream(e){(!e||(this.stopTracks(e),this.stream===e&&(this.stream=null),this.videoEl.srcObject===e))&&(this.videoEl.srcObject=null)}stopTracks(e){for(var t of e.getTracks())t.stop()}get isActive(){return null!==this.stream&&this.stream.active}get settings(){return this.stream?.getVideoTracks()[0]?.getSettings()??null}get videoElement(){return this.videoEl}},v=class{constructor(e,t){this.canvas=e,this.source=t;t=e.getContext("webgl2",{preserveDrawingBuffer:!0});if(!t)throw new Error("WebGL2 is not supported");e=(this.gl=t).createBuffer();t.bindBuffer(t.ARRAY_BUFFER,e),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),this.texture=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.texture),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}canvas;source;gl;program=null;locations=new Map;types={};values=new Map;texture;frameId=0;running=!1;videoCallbackId=0;callbackVideo=null;presentedWindowStart=0;presentedWindowFrames=0;measuredSourceFps=0;lastDrawMs=0;get sourceFps(){return 1e3<performance.now()-this.lastDraw?0:this.measuredSourceFps}get drawMs(){return this.lastDrawMs}startTime=performance.now();aspect=null;measuredFps=0;frameCount=0;statsStart=performance.now();lastDraw=0;get fps(){return 1e3<performance.now()-this.lastDraw?0:this.measuredFps}setFilter(e){var t,a=this.gl,r=n(a,a.VERTEX_SHADER,`#version 300 es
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
`),i=n(a,a.FRAGMENT_SHADER,o(e)),s=a.createProgram();if(a.attachShader(s,r),a.attachShader(s,i),a.bindAttribLocation(s,0,"aPos"),a.linkProgram(s),a.deleteShader(r),a.deleteShader(i),!a.getProgramParameter(s,a.LINK_STATUS))throw new Error(`Program link failed:
`+a.getProgramInfoLog(s));this.program&&a.deleteProgram(this.program),this.program=s,this.types=e.uniforms??{},this.locations.clear(),this.values.clear();for(t of Object.keys(this.types)){var l=a.getUniformLocation(s,t);l&&this.locations.set(t,l)}}setUniform(e,t){this.values.set(e,t)}setSource(e){this.source=e}renderOnce(){this.draw()}start(){if(!this.running){this.running=!0,this.draw();let i=this.source;if(i instanceof HTMLVideoElement&&"requestVideoFrameCallback"in i){this.callbackVideo=i;let r=(e,t)=>{var a;this.running&&(a=performance.now(),this.draw(),this.lastDrawMs=performance.now()-a,this.trackPresented(t.presentedFrames,a),this.videoCallbackId=i.requestVideoFrameCallback(r))};this.videoCallbackId=i.requestVideoFrameCallback(r)}else{let e=()=>{this.draw(),this.frameId=requestAnimationFrame(e)};this.frameId=requestAnimationFrame(e)}}}trackPresented(e,t){var a;0===this.presentedWindowStart?(this.presentedWindowStart=t,this.presentedWindowFrames=e):500<=(a=t-this.presentedWindowStart)&&(this.measuredSourceFps=1e3*(e-this.presentedWindowFrames)/a,this.presentedWindowStart=t,this.presentedWindowFrames=e)}stop(){this.running=!1,cancelAnimationFrame(this.frameId),this.callbackVideo?.cancelVideoFrameCallback(this.videoCallbackId),this.callbackVideo=null}sourceSize(){var e=this.source;return e instanceof HTMLVideoElement?2<=e.readyState?[e.videoWidth,e.videoHeight]:null:e instanceof HTMLImageElement?e.complete&&0<e.naturalWidth?[e.naturalWidth,e.naturalHeight]:null:[e.width,e.height]}draw(){var{gl:l,source:o,canvas:n,program:c}=this,u=this.sourceSize();if(c&&u){let[e,t]=u,a=e,r=t,i=1,s=1;this.aspect&&(this.aspect>e/t?(r=Math.round(e/this.aspect),s=r/t):(a=Math.round(t*this.aspect),i=a/e)),n.width===a&&n.height===r||(n.width=a,n.height=r),l.viewport(0,0,a,r),l.bindTexture(l.TEXTURE_2D,this.texture),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),l.useProgram(c),l.uniform1i(l.getUniformLocation(c,"uTexture"),0),l.uniform2f(l.getUniformLocation(c,"uCrop"),i,s),l.uniform1f(l.getUniformLocation(c,"uTime"),(performance.now()-this.startTime)/1e3);for(var[d,h]of this.values)this.applyUniform(d,h);l.enableVertexAttribArray(0),l.vertexAttribPointer(0,2,l.FLOAT,!1,0,0),l.drawArrays(l.TRIANGLES,0,3);u=performance.now();this.lastDraw=u,this.frameCount++,500<=u-this.statsStart&&(this.measuredFps=1e3*this.frameCount/(u-this.statsStart),this.frameCount=0,this.statsStart=u)}}applyUniform(e,t){var a=this.gl,r=this.locations.get(e);if(r){var i="boolean"==typeof t?Number(t):t;switch(this.types[e]){case"float":a.uniform1f(r,i);break;case"int":case"bool":a.uniform1i(r,i);break;case"vec2":a.uniform2fv(r,i);break;case"vec3":a.uniform3fv(r,i);break;case"vec4":a.uniform4fv(r,i)}}}},s=class{constructor(e,t){this.video=e,this.canvas=t}video;canvas;renderer=null;active=null;running=!1;aspect=null;get fps(){return this.renderer?.fps??0}get sourceFps(){return this.renderer?.sourceFps??0}get drawMs(){return this.renderer?.drawMs??0}get currentFilter(){return this.active}setFilter(e){this.active=e;try{this.apply()}catch(e){throw this.active=null,this.apply(),e}}setUniform(e,t){this.renderer?.setUniform(e,t)}setAspect(e){this.aspect=e,this.renderer&&(this.renderer.aspect=e)}start(){if(!this.running){this.renderer??=new v(this.canvas,this.video),this.renderer.aspect=this.aspect;try{this.apply()}catch(e){console.error(e),this.active=null,this.apply()}this.renderer.start(),this.running=!0}}stop(){this.renderer?.stop(),this.running=!1}apply(){if(this.renderer){this.renderer.setFilter(this.active??i);for(var[e,t]of Object.entries(this.active?.values??{}))this.renderer.setUniform(e,t)}}},m=[{id:"edge-detect",name:"Edge Detect",description:"Sobel outlines",category:"analysis",functions:["luma"],uniforms:{uThickness:"float",uStrength:"float",uThreshold:"float",uKeepImage:"float",uEdgeColor:"vec3",uInvert:"bool"},values:{uThickness:1,uStrength:2,uThreshold:.2,uKeepImage:0,uEdgeColor:[1,1,1],uInvert:!(i={body:""})},controls:{uThickness:{type:"range",label:"Thickness",min:.5,max:4,step:.1,unit:"px"},uStrength:{type:"range",label:"Strength",min:.5,max:8,step:.1},uThreshold:{type:"range",label:"Threshold",min:0,max:1,step:.01},uKeepImage:{type:"range",label:"Keep image",min:0,max:1,step:.01},uEdgeColor:{type:"color",label:"Edge color"},uInvert:{type:"toggle",label:"Invert"}},body:`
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
  `},{id:"pseudo-depth",name:"Pseudo Depth",description:"Depth map estimated from brightness and focus",category:"analysis",functions:["luma","turbo"],uniforms:{uSmooth:"float",uFocus:"float",uPosition:"float",uContrast:"float",uColormap:"bool",uInvert:"bool"},values:{uSmooth:3,uFocus:.35,uPosition:.2,uContrast:1.4,uColormap:!0,uInvert:!(l={hash21:`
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
}`})},controls:{uSmooth:{type:"range",label:"Smoothing",min:1,max:12,step:.5,unit:"px"},uFocus:{type:"range",label:"Focus cue",min:0,max:1,step:.01},uPosition:{type:"range",label:"Bottom = near",min:0,max:1,step:.01},uContrast:{type:"range",label:"Contrast",min:.5,max:3,step:.05},uColormap:{type:"toggle",label:"Color map"},uInvert:{type:"toggle",label:"Invert"}},body:`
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
  `}],p=["stylize","analysis","blur","noise","color"],(g=new class{filters=new Map;nativeLoaded=!1;register(e){if(this.filters.has(e.id))throw new Error(`Filter "${e.id}" is already registered`);return this.filters.set(e.id,e),this}loadNative(){if(!this.nativeLoaded){this.nativeLoaded=!0;for(var e of m)this.register(e)}return this}get(e){return this.filters.get(e)}has(e){return this.filters.has(e)}list(){return[...this.filters.values()]}}).loadNative(),f=160,x="peekaboo_gallery",b=["img/cat.jpg"],y=[{id:"1:1",label:"1:1",ratio:1},{id:"full",label:"Full",ratio:null},{id:"4:3",label:"4:3",ratio:4/3},{id:"3:4",label:"3:4",ratio:.75},{id:"16:9",label:"16:9",ratio:16/9},{id:"9:16",label:"9:16",ratio:9/16}],w={stylize:"Stylize",analysis:"Analysis",blur:"Blur",noise:"Noise",color:"Color"},S="peekaboo:format",(new class{canvas=a("preview-canvas");captureBtn=a("capture-btn");clearFilterBtn=a("clear-filter-btn");galleryBtn=a("gallery-btn");galleryModal=a("gallery-modal");galleryGrid=a("gallery-grid");galleryClose=a("gallery-close");galleryClear=a("gallery-clear");galleryEmpty=a("gallery-empty");galleryCount=a("gallery-count");cameraOverlay=a("camera-overlay");overlayLoading=a("overlay-loading");overlayError=a("overlay-error");cameraStatus=a("camera-status");retryBtn=a("retry-btn");captureFlash=a("capture-flash");fullscreenBtn=a("fullscreen-btn");cameraSelect=a("camera-select");cameraSelectStatus=a("camera-select-status");fullscreenHint=a("fullscreen-hint");aspectList=a("aspect-list");formatList=a("download-format");statsEl=a("stats");searchInput=a("filter-search");searchHint=a("search-hint");filterEmpty=a("filter-empty");categoryBtn=a("category-btn");categoryLabel=a("category-label");categoryPanel=a("category-panel");categoryList=a("category-list");categorySelectAll=a("category-select-all");settingsPanel=a("settings-panel");settingsList=a("settings-list");settingsTitle=a("settings-title");settingsReset=a("settings-reset");video;webcam;pipeline;filters=(e=>[...e].sort((e,t)=>p.indexOf(e.category)-p.indexOf(t.category)||e.name.localeCompare(t.name)))(g.list());visibleFilters=this.filters;selectedCategories=new Set(p);categoryRows=new Map;filterValues=new Map;settingsFilter=null;filterButtons=new Map;previewImages=new Map;aspectButtons=new Map;aspectId="full";cameraStartSequence=0;hintTimer=0;statsTimer=0;format=(()=>{try{return"png"===localStorage.getItem(S)?"png":"jpg"}catch{return"jpg"}})();formatButtons=new Map;constructor(){this.video=document.createElement("video"),this.video.playsInline=!0,this.video.muted=!0,this.webcam=new t(this.video),this.pipeline=new s(this.video,this.canvas),this.buildFilterPanel(),this.buildCategoryPanel(),this.refreshFilterList(),this.buildAspectPanel(),this.buildFormatPanel(),this.bindEvents(),this.updateGalleryCount(),this.applyAspect(),this.loadPreviews()}async init(){await this.startCamera()}async startCamera(t){var a=++this.cameraStartSequence;this.showLoading();try{this.pipeline.start(),await this.webcam.start(t),a===this.cameraStartSequence&&(this.hideOverlay(),this.captureBtn.disabled=!1,await this.refreshCameraList(a))}catch(e){a===this.cameraStartSequence&&(this.pipeline.stop(),this.webcam.stop(),t=e instanceof Error?e.message:"Could not access camera",this.showError(t))}}async refreshCameraList(t){try{var a=await navigator.mediaDevices.enumerateDevices();if(t===this.cameraStartSequence){let e=a.filter(e=>"videoinput"===e.kind),t=this.webcam.settings?.deviceId??"";this.cameraSelect.replaceChildren();for(var[r,i]of e.entries()){var s=document.createElement("option");s.value=i.deviceId,s.textContent=i.label||"Camera "+(r+1),this.cameraSelect.appendChild(s)}t&&e.some(e=>e.deviceId===t)&&(this.cameraSelect.value=t),this.cameraSelect.disabled=e.length<2,this.cameraSelectStatus.textContent=0===e.length?"No cameras found":""}}catch(e){t===this.cameraStartSequence&&(console.error("Could not list cameras:",e),this.cameraSelect.disabled=!0,this.cameraSelectStatus.textContent="Could not list cameras")}}showLoading(){this.cameraOverlay.classList.remove("hidden"),this.overlayLoading.classList.remove("hidden"),this.overlayError.classList.add("hidden"),this.overlayError.classList.remove("flex"),this.captureBtn.disabled=!0}showError(e){this.cameraStatus.textContent=e,this.cameraOverlay.classList.remove("hidden"),this.overlayLoading.classList.add("hidden"),this.overlayError.classList.remove("hidden"),this.overlayError.classList.add("flex")}hideOverlay(){this.cameraOverlay.classList.add("hidden")}buildFilterPanel(){var e,t=a("filter-list");for(e of this.filters)t.appendChild(this.createFilterButton(e))}createFilterButton(e){let t=document.createElement("button");t.dataset.filterId=e.id,t.className=["text-left px-3 py-2.5 rounded-lg border transition-colors","border-neutral-800 hover:border-neutral-700 hover:bg-neutral-800/50","focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"].join(" "),t.innerHTML=`
      <img alt="" class="block w-full aspect-square object-cover rounded-md bg-neutral-800 mb-2 opacity-0 transition-opacity duration-300" />
      <span class="block text-sm text-neutral-200 leading-snug">${e.name}</span>
      <span class="block text-xs text-neutral-500 leading-snug mt-0.5">${e.description}</span>
    `;var a=t.querySelector("img");return a&&this.previewImages.set(e.id,a),t.addEventListener("click",()=>{this.selectFilter(e),t.blur()}),this.filterButtons.set(e.id,t),t}selectFilter(e){this.pipeline.currentFilter?.id===e.id?this.clearFilter():this.applyFilter(e)}applyFilter(t){try{this.pipeline.setFilter(t)}catch(e){return console.error(`Filter "${t.id}" failed:`,e),this.highlightFilter(null),void this.hideSettings()}this.highlightFilter(t.id),this.pushValues(t),this.showSettings(t),this.hint(t.name)}stepFilter(a){var r=this.visibleFilters;if(0!==r.length){let e=r.findIndex(e=>e.id===this.pipeline.currentFilter?.id),t;t=-1===e?1===a?0:r.length-1:(e+a+r.length)%r.length,this.applyFilter(r[t])}}clearFilter(){this.pipeline.setFilter(null),this.highlightFilter(null),this.hideSettings(),this.hint("No filter")}highlightFilter(e){for(var[t,a]of this.filterButtons){t=t===e;a.classList.toggle("border-rose-600",t),a.classList.toggle("bg-rose-950/30",t),a.classList.toggle("border-neutral-800",!t),t&&a.scrollIntoView({block:"nearest"})}}valuesFor(e){let t=this.filterValues.get(e.id);return t||(t=(e=>{var t,a,r={};for([t,a]of Object.entries(e))r[t]=Array.isArray(a)?[...a]:a;return r})(e.values??{}),this.filterValues.set(e.id,t)),t}pushValues(e){for(var[t,a]of Object.entries(this.valuesFor(e)))this.pipeline.setUniform(t,a)}hideSettings(){this.settingsFilter=null,this.settingsPanel.classList.add("hidden"),this.settingsList.innerHTML=""}showSettings(e){var t=Object.entries(e.controls??{});if(0===t.length)this.hideSettings();else{this.settingsFilter=e,this.settingsTitle.textContent=e.name,this.settingsList.innerHTML="";var a,r,i=this.valuesFor(e);for([a,r]of t){let e;e="range"===r.type?this.createRangeRow(a,r,i):"color"===r.type?this.createColorRow(a,r,i):this.createToggleRow(a,r,i),this.settingsList.appendChild(e)}this.settingsPanel.classList.remove("hidden")}}createRangeRow(t,a,r){var e=document.createElement("div"),i=(e.className="flex flex-col gap-1.5",document.createElement("div")),s=(i.className="flex items-baseline justify-between",document.createElement("span"));s.className="text-sm text-neutral-300",s.textContent=a.label;let l=document.createElement("span");l.className="text-xs text-neutral-500 tabular-nums",i.append(s,l);s=Number(r[t]??a.min);l.textContent=d(a,s);let o=document.createElement("input"),n=(o.type="range",o.min=String(a.min),o.max=String(a.max),o.step=String(a.step),o.value=String(s),o.className="peek-range",o.setAttribute("aria-label",a.label),()=>{var e=a.max-a.min||1,e=(Number(o.value)-a.min)/e*100;o.style.setProperty("--fill",e+"%")});return n(),o.addEventListener("input",()=>{var e=Number(o.value);r[t]=e,this.pipeline.setUniform(t,e),l.textContent=d(a,e),n()}),o.addEventListener("pointerup",()=>o.blur()),e.append(i,o),e}createColorRow(t,e,a){var r=document.createElement("div"),i=(r.className="flex items-center justify-between",document.createElement("span"));i.className="text-sm text-neutral-300",i.textContent=e.label;let s=a[t],l=document.createElement("input");return l.type="color",l.value="#"+(Array.isArray(s)?s:[0,0,0]).slice(0,3).map(e=>Math.round(255*Math.min(1,Math.max(0,e))).toString(16).padStart(2,"0")).join(""),l.className="peek-swatch",l.setAttribute("aria-label",e.label),l.addEventListener("input",()=>{e=l.value;var e=[((e=parseInt(e.slice(1),16))>>16&255)/255,(e>>8&255)/255,(255&e)/255];a[t]=e,this.pipeline.setUniform(t,e)}),l.addEventListener("change",()=>l.blur()),r.append(i,l),r}createToggleRow(a,e,r){var t=document.createElement("div"),i=(t.className="flex items-center justify-between",document.createElement("span"));i.className="text-sm text-neutral-300",i.textContent=e.label;let s=document.createElement("button");return s.type="button",s.className="peek-switch",s.setAttribute("role","switch"),s.setAttribute("aria-label",e.label),s.setAttribute("aria-checked",String(!!r[a])),s.addEventListener("click",e=>{var t="true"!==s.getAttribute("aria-checked");s.setAttribute("aria-checked",String(t)),r[a]=t,this.pipeline.setUniform(a,t),0<e.detail&&s.blur()}),t.append(i,s),t}resetSettings(){var e=this.settingsFilter;e&&(this.filterValues.delete(e.id),this.pushValues(e),this.showSettings(e))}matchScore(e,a){let r=e.name.toLowerCase(),i=e.description.toLowerCase(),s=r.split(/[^a-z0-9]+/),l=i.split(/[^a-z0-9]+/),o=0;for(let t of a){let e=0;if(r.startsWith(t)?e=100:s.some(e=>e.startsWith(t))?e=60:r.includes(t)?e=30:l.some(e=>e.startsWith(t))?e=15:i.includes(t)&&(e=5),0===e)return 0;o+=e}return o}refreshFilterList(){let e=this.searchInput.value.toLowerCase().split(/\s+/).filter(Boolean),a=0<e.length,t=new Map,r=[];for(var i of this.filters){var s,l=a?this.matchScore(i,e):1;0===l?this.filterButtons.get(i.id)?.classList.add("hidden"):(t.set(i.category,(t.get(i.category)??0)+1),s=this.selectedCategories.has(i.category),this.filterButtons.get(i.id)?.classList.toggle("hidden",!s),s&&r.push({filter:i,score:l}))}a&&r.sort((e,t)=>t.score-e.score),this.visibleFilters=r.map(e=>e.filter),r.forEach(({filter:e},t)=>{e=this.filterButtons.get(e.id);e&&(e.style.order=a?String(t):"")}),this.filterEmpty.classList.toggle("hidden",0<r.length),this.updateCategoryPanel(t)}buildCategoryPanel(){for(let e of p){var t=document.createElement("button"),a=(t.type="button",t.setAttribute("role","checkbox"),t.className=["w-full flex items-center gap-3 py-2 text-left rounded-md","focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500","disabled:cursor-default"].join(" "),document.createElement("span")),r=(a.className="flex items-center justify-center w-6 h-6 rounded-md bg-neutral-800 text-neutral-100 shrink-0 transition-colors",document.createElement("span")),i=(r.className="flex items-baseline gap-1.5",document.createElement("span")),s=(i.className="text-sm",i.textContent=w[e],document.createElement("span"));s.className="text-xs text-neutral-500",r.append(i,s),t.append(a,r),t.addEventListener("click",()=>{this.selectedCategories.has(e)?this.selectedCategories.delete(e):this.selectedCategories.add(e),this.refreshFilterList()}),this.categoryRows.set(e,{button:t,box:a,label:i,count:s}),this.categoryList.appendChild(t)}}updateCategoryPanel(e){let t=0,a=0;for(var[r,i]of this.categoryRows){var s=e.get(r)??0,l=0===s,r=!l&&this.selectedCategories.has(r);i.button.disabled=l,i.button.setAttribute("aria-checked",String(r)),i.button.classList.toggle("opacity-40",l),i.label.classList.toggle("text-neutral-200",!l),i.label.classList.toggle("text-neutral-500",l),i.count.textContent=`(${s})`,i.box.innerHTML=r?'<svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>':"",l||(t++,r&&a++)}var o=0<t&&a===t,o=(this.categorySelectAll.textContent=o?"Clear all":"Select all",this.categorySelectAll.disabled=0===t,p.filter(e=>this.selectedCategories.has(e)));this.categoryLabel.textContent=o.length===p.length?"All categories":0===o.length?"No categories":o.map(e=>w[e]).join(", ")}toggleAllCategories(){var e=p.every(e=>this.selectedCategories.has(e));this.selectedCategories=new Set(e?[]:p),this.refreshFilterList()}get isCategoryPanelOpen(){return!this.categoryPanel.classList.contains("hidden")}setCategoryPanel(e){this.categoryPanel.classList.toggle("hidden",!e),this.categoryBtn.setAttribute("aria-expanded",String(e)),e?([...this.categoryRows.values()].find(e=>!e.button.disabled)?.button??this.categorySelectAll).focus():(e=document.activeElement)&&this.categoryPanel.parentElement?.contains(e)&&e.blur()}focusSearch(){this.searchInput.focus(),this.searchInput.select()}async loadPreviews(){try{var e,t;for([e,t]of await r(g.list(),b)){var a=this.previewImages.get(e);a&&(a.src=t,a.classList.remove("opacity-0"))}}catch(e){console.warn("Could not build filter previews:",e)}}buildAspectPanel(){for(let t of y){let e=document.createElement("button");e.type="button",e.textContent=t.label,e.className=["text-xs text-neutral-300 px-3 py-1.5 rounded-lg border transition-colors","hover:bg-neutral-800/50","focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"].join(" "),e.addEventListener("click",()=>{this.aspectId=t.id,this.applyAspect(),e.blur()}),this.aspectButtons.set(t.id,e),this.aspectList.appendChild(e)}}applyAspect(){var e,t,a=y.find(e=>e.id===this.aspectId)??y[0];this.pipeline.setAspect(a.ratio??screen.width/screen.height);for([e,t]of this.aspectButtons){var r=e===a.id;t.classList.toggle("border-rose-600",r),t.classList.toggle("bg-rose-950/30",r),t.classList.toggle("border-neutral-800",!r)}}buildFormatPanel(){for(let e of["jpg","png"]){var t=document.createElement("button");t.type="button",t.textContent=e.toUpperCase(),t.className=["text-xs text-neutral-300 px-2.5 py-1 rounded-md border transition-colors","hover:bg-neutral-800/50","focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"].join(" "),t.addEventListener("click",()=>{this.format=e;try{localStorage.setItem(S,e)}catch{}this.highlightFormat()}),this.formatButtons.set(e,t),this.formatList.appendChild(t)}this.highlightFormat()}highlightFormat(){for(var[e,t]of this.formatButtons){e=e===this.format;t.classList.toggle("border-rose-600",e),t.classList.toggle("bg-rose-950/30",e),t.classList.toggle("border-neutral-800",!e)}}async downloadCapture(e){let t="png"===this.format?"image/png":"image/jpeg",a=e.dataUrl,r=null;try{e.dataUrl.startsWith("data:"+t)||(r=URL.createObjectURL((i=e.dataUrl,s=t,await new Promise((t,a)=>{let r=new Image;r.onload=()=>{var e=document.createElement("canvas");e.width=r.naturalWidth,e.height=r.naturalHeight,e.getContext("2d").drawImage(r,0,0),e.toBlob(e=>e?t(e):a(new Error("Could not convert image")),s,.95)},r.onerror=()=>a(new Error("Could not read image")),r.src=i}))),a=r)}catch(e){return void console.error(e)}var i,s,l=document.createElement("a");if(l.href=a,l.download=`peekaboo-${e.id}.`+this.format,document.body.appendChild(l),l.click(),l.remove(),r){let e=r;setTimeout(()=>URL.revokeObjectURL(e),1e4)}}toggleStats(){var e=this.statsEl.classList.contains("hidden");this.statsEl.classList.toggle("hidden",!e),window.clearInterval(this.statsTimer),e&&(this.updateStats(),this.statsTimer=window.setInterval(()=>this.updateStats(),500))}updateStats(){var e=y.find(e=>e.id===this.aspectId),t=this.webcam.settings,t=t?`${t.width??"?"}×${t.height??"?"} @ `+(Math.round(t.frameRate??0)||"?"):"-";this.statsEl.textContent=["FPS     "+Math.round(this.pipeline.fps),"Camera  "+t,`Frames  ${Math.round(this.pipeline.sourceFps)||"-"} in / ${Math.round(this.pipeline.fps)} drawn`,`Draw    ${this.pipeline.drawMs.toFixed(1)}ms`,`Size    ${this.canvas.width}×`+this.canvas.height,"Ratio   "+(e?.label??"-"),"Filter  "+(this.pipeline.currentFilter?.name??"none")].join(`
`)}get isFullLayout(){return document.body.classList.contains("booth-full")}toggleFullLayout(){this.isFullLayout?this.exitFullLayout():this.enterFullLayout()}enterFullLayout(){document.body.classList.add("booth-full"),document.documentElement.requestFullscreen?.()?.catch(()=>{}),this.hint("Esc to exit · Space to capture · ← → filters")}exitFullLayout(){document.body.classList.remove("booth-full"),document.fullscreenElement&&document.exitFullscreen()}toggleMirror(){var e=this.canvas.classList.toggle("mirrored");this.hint(e?"Mirror on":"Mirror off")}hint(e){this.isFullLayout&&(this.fullscreenHint.textContent=e,this.fullscreenHint.classList.remove("hidden"),window.clearTimeout(this.hintTimer),this.hintTimer=window.setTimeout(()=>this.fullscreenHint.classList.add("hidden"),2500))}onKey(e){if(!(e.ctrlKey||e.metaKey||e.altKey)){var t=e.target;if(!t?.closest("input, textarea, select, [contenteditable]")){var a=!this.galleryModal.classList.contains("hidden");if("Escape"===e.key)this.isCategoryPanelOpen?this.setCategoryPanel(!1):a?this.closeGallery():this.isFullLayout&&this.exitFullLayout();else if(!a&&!t?.closest("#category-panel, #settings-panel"))switch(e.key){case"/":this.isFullLayout||(e.preventDefault(),this.focusSearch());break;case" ":e.preventDefault(),e.repeat||this.captureBtn.disabled||this.capture();break;case"ArrowLeft":case"ArrowUp":e.preventDefault(),this.stepFilter(-1);break;case"ArrowRight":case"ArrowDown":e.preventDefault(),this.stepFilter(1);break;case"f":case"F":e.repeat||this.toggleFullLayout();break;case"m":case"M":e.repeat||this.toggleMirror();break;case"n":case"N":e.repeat||this.toggleStats()}}}}async capture(){e(this.canvas,this.pipeline.currentFilter?.id??null)?(this.flashCapture(),this.updateGalleryCount(),this.hint("Saved to gallery")):this.cameraStatus.textContent="Storage full — delete some captures first"}flashCapture(){this.captureFlash.classList.remove("hidden"),this.captureFlash.style.opacity="0.7",requestAnimationFrame(()=>{this.captureFlash.style.transition="opacity 300ms ease",this.captureFlash.style.opacity="0",setTimeout(()=>{this.captureFlash.classList.add("hidden"),this.captureFlash.style.transition="",this.captureFlash.style.opacity=""},300)})}updateGalleryCount(){var e=c().length;0<e?(this.galleryCount.textContent=String(e),this.galleryCount.classList.remove("hidden")):this.galleryCount.classList.add("hidden")}openGallery(){this.galleryModal.classList.remove("hidden"),this.renderGallery(),document.body.style.overflow="hidden"}closeGallery(){this.galleryModal.classList.add("hidden"),document.body.style.overflow=""}renderGallery(){var e=c().slice().reverse();if(this.galleryGrid.innerHTML="",0===e.length)this.galleryEmpty.classList.remove("hidden"),this.galleryEmpty.classList.add("flex"),this.galleryClear.disabled=!0;else{this.galleryEmpty.classList.add("hidden"),this.galleryEmpty.classList.remove("flex"),this.galleryClear.disabled=!1;for(var t of e)this.galleryGrid.appendChild(this.createCaptureTile(t))}}createCaptureTile(e){let a=document.createElement("div");a.className="relative group rounded-lg overflow-hidden bg-neutral-900 aspect-video";var t=document.createElement("img"),r=(t.src=e.dataUrl,t.alt=h(e.timestamp),t.className="w-full h-full object-cover",t.loading="lazy",document.createElement("div")),i=(r.className=["gallery-tile-overlay absolute inset-0 bg-neutral-950/70 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100","transition-opacity flex flex-col items-end justify-between p-2"].join(" "),document.createElement("span")),s=(i.className="text-xs text-neutral-300 w-full text-left leading-snug",i.textContent=h(e.timestamp),document.createElement("div")),l=(s.className="flex gap-1",document.createElement("button")),o=(l.type="button",l.addEventListener("click",()=>{this.downloadCapture(e)}),l.className="p-1.5 rounded-md bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors",l.setAttribute("aria-label","Download photo"),l.innerHTML='<svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',document.createElement("button"));return o.type="button",o.className="p-1.5 rounded-md bg-neutral-800 hover:bg-rose-700 text-neutral-300 hover:text-white transition-colors",o.setAttribute("aria-label","Delete photo"),o.innerHTML='<svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',o.addEventListener("click",()=>{var t;t=e.id,u(c().filter(e=>e.id!==t)),a.remove(),this.updateGalleryCount(),0===c().length&&(this.galleryEmpty.classList.remove("hidden"),this.galleryEmpty.classList.add("flex"),this.galleryClear.disabled=!0)}),s.appendChild(l),s.appendChild(o),r.appendChild(i),r.appendChild(s),a.appendChild(t),a.appendChild(r),a}bindEvents(){this.captureBtn.addEventListener("click",()=>{this.capture()}),this.clearFilterBtn.addEventListener("click",()=>this.clearFilter()),this.settingsReset.addEventListener("click",()=>{this.resetSettings(),this.settingsReset.blur()}),this.searchInput.addEventListener("input",()=>this.refreshFilterList()),this.searchInput.addEventListener("focus",()=>this.searchHint.classList.add("hidden")),this.searchInput.addEventListener("blur",()=>this.searchHint.classList.toggle("hidden",""!==this.searchInput.value)),this.searchInput.addEventListener("keydown",e=>{"Escape"===e.key?(e.stopPropagation(),this.searchInput.value?(this.searchInput.value="",this.refreshFilterList()):this.searchInput.blur()):"Enter"===e.key&&((e=this.visibleFilters[0])&&this.applyFilter(e),this.searchInput.blur())}),this.categoryBtn.addEventListener("click",()=>this.setCategoryPanel(!this.isCategoryPanelOpen)),this.categorySelectAll.addEventListener("click",()=>this.toggleAllCategories()),document.addEventListener("pointerdown",e=>{this.isCategoryPanelOpen&&(e=e.target,this.categoryPanel.contains(e)||this.categoryBtn.contains(e)||this.setCategoryPanel(!1))}),this.galleryBtn.addEventListener("click",()=>this.openGallery()),this.galleryClose.addEventListener("click",()=>this.closeGallery()),this.galleryClear.addEventListener("click",()=>{confirm("Delete all captures?")&&(localStorage.removeItem(x),this.updateGalleryCount(),this.renderGallery())}),this.retryBtn.addEventListener("click",()=>{this.startCamera()}),this.cameraSelect.addEventListener("change",()=>{var e=this.cameraSelect.value;e&&this.startCamera(e)}),document.addEventListener("keydown",e=>this.onKey(e)),document.addEventListener("keyup",e=>{" "!==e.key||e.target?.closest("input, textarea, select, #category-panel, #settings-panel")||e.preventDefault()}),this.fullscreenBtn.addEventListener("click",()=>this.toggleFullLayout()),document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||document.body.classList.remove("booth-full")}),window.addEventListener("resize",()=>{"full"===this.aspectId&&this.applyAspect()}),this.galleryModal.addEventListener("click",e=>{e.target===this.galleryModal&&this.closeGallery()})}}).init();})()