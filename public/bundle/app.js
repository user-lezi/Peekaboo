(()=>{q=function(t){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+t+'" is not supported')};var m=typeof require<"u"?require:typeof Proxy<"u"?new Proxy(q,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):q,M=(q=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}})(()=>{}),O=q(()=>{}),B=q(()=>{}),L=class{stream=null;requestId=0;videoEl;constructor(t){this.videoEl=t}async start(t){this.stop();let e=++this.requestId,r=null;try{(r=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720},frameRate:{ideal:60},...t?{deviceId:{exact:t}}:{facingMode:"user"}},audio:!1}),e!==this.requestId)?this.stopTracks(r):(this.stream=r,this.videoEl.srcObject=r,await this.videoEl.play(),e!==this.requestId&&this.stopStream(r))}catch(t){if(e===this.requestId){if(this.stop(),t instanceof DOMException){if("NotAllowedError"===t.name||"PermissionDeniedError"===t.name)throw new Error("Camera permission denied");if("NotFoundError"===t.name||"DevicesNotFoundError"===t.name||"NotReadableError"===t.name)throw new Error("No camera found")}throw t}r&&this.stopTracks(r)}}stop(){this.requestId++,this.stopStream(this.stream)}stopStream(t){(!t||(this.stopTracks(t),this.stream===t&&(this.stream=null),this.videoEl.srcObject===t))&&(this.videoEl.srcObject=null)}stopTracks(t){for(var e of t.getTracks())e.stop()}get isActive(){return null!==this.stream&&this.stream.active}get settings(){return this.stream?.getVideoTracks()[0]?.getSettings()??null}get videoElement(){return this.videoEl}},z={hash21:`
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
}`};function W({uniforms:t={},functions:e=[],body:r}){return`#version 300 es
  precision highp float;
  in vec2 vUv;
  out vec4 fragColor;
  uniform sampler2D uTexture;
  uniform float uTime; // seconds since the renderer was created
  uniform vec2 uCrop;
  ${Object.entries(t).map(([t,e])=>`uniform ${e} ${t};`).join(`
`)}
  ${(t=>{let n=[],o=new Set,i=t=>{if(!n.includes(t)){var e,r=z[t];if(void 0===r)throw new Error(`Unknown helper function "${t}". Known: `+Object.keys(z).join(", "));if(o.has(t))throw new Error(`Helper function "${t}" depends on itself`);o.add(t);for(e of Object.keys(z))e!==t&&new RegExp(`\\b${e}\\b`).test(r)&&i(e);o.delete(t),n.push(t)}};return t.forEach(i),n})(e).map(t=>z[t]).join(`
`)}

  void main() {
    vec4 color = texture(uTexture, vUv);
    ${r}
    fragColor = color;
  }
  `}function U(t,e,r){e=t.createShader(e);if(t.shaderSource(e,r),t.compileShader(e),t.getShaderParameter(e,t.COMPILE_STATUS))return e;throw r=t.getShaderInfoLog(e),t.deleteShader(e),new Error(`Shader compile failed:
`+r)}var V=class{constructor(t,e){this.canvas=t,this.source=e;e=t.getContext("webgl2",{preserveDrawingBuffer:!0});if(!e)throw new Error("WebGL2 is not supported");t=(this.gl=e).createBuffer();e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),this.texture=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.texture),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}canvas;source;gl;program=null;locations=new Map;types={};values=new Map;texture;frameId=0;running=!1;videoCallbackId=0;callbackVideo=null;analyzerConstructor;analyzerCleanup=null;analyzerUpdateHandler=null;presentedWindowStart=0;presentedWindowFrames=0;measuredSourceFps=0;lastDrawMs=0;get sourceFps(){return 1e3<performance.now()-this.lastDraw?0:this.measuredSourceFps}get drawMs(){return this.lastDrawMs}startTime=performance.now();aspect=null;measuredFps=0;frameCount=0;statsStart=performance.now();lastDraw=0;get fps(){return 1e3<performance.now()-this.lastDraw?0:this.measuredFps}setFilter(t){var e,r=this.gl,n=U(r,r.VERTEX_SHADER,`#version 300 es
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
`),o=U(r,r.FRAGMENT_SHADER,W(t)),i=r.createProgram();if(r.attachShader(i,n),r.attachShader(i,o),r.bindAttribLocation(i,0,"aPos"),r.linkProgram(i),r.deleteShader(n),r.deleteShader(o),!r.getProgramParameter(i,r.LINK_STATUS))throw new Error(`Program link failed:
`+r.getProgramInfoLog(i));this.program&&r.deleteProgram(this.program),this.program=i,this.types=t.uniforms??{},this.locations.clear(),this.values.clear(),this.analyzerConstructor=t.analyzer,this.running&&this.startAnalyzer();for(e of Object.keys(this.types)){var a=r.getUniformLocation(i,e);a&&this.locations.set(e,a)}}setUniform(t,e){this.values.set(t,e)}setSource(t){this.source=t,this.running&&this.startAnalyzer()}setAnalyzerUpdateHandler(t){this.analyzerUpdateHandler=t}renderOnce(){this.draw()}start(){if(!this.running){this.running=!0,this.draw(),this.startAnalyzer();let o=this.source;if(o instanceof HTMLVideoElement&&"requestVideoFrameCallback"in o){this.callbackVideo=o;let n=(t,e)=>{var r;this.running&&(r=performance.now(),this.draw(),this.lastDrawMs=performance.now()-r,this.trackPresented(e.presentedFrames,r),this.videoCallbackId=o.requestVideoFrameCallback(n))};this.videoCallbackId=o.requestVideoFrameCallback(n)}else{let t=()=>{this.draw(),this.frameId=requestAnimationFrame(t)};this.frameId=requestAnimationFrame(t)}}}trackPresented(t,e){var r;0===this.presentedWindowStart?(this.presentedWindowStart=e,this.presentedWindowFrames=t):500<=(r=e-this.presentedWindowStart)&&(this.measuredSourceFps=1e3*(t-this.presentedWindowFrames)/r,this.presentedWindowStart=e,this.presentedWindowFrames=t)}stop(){this.running=!1,this.stopAnalyzer(),cancelAnimationFrame(this.frameId),this.callbackVideo?.cancelVideoFrameCallback(this.videoCallbackId),this.callbackVideo=null}startAnalyzer(){var t;this.stopAnalyzer(),this.analyzerConstructor&&(t=new this.analyzerConstructor,this.analyzerUpdateHandler?.({faces:[]}),this.analyzerCleanup=t.start(this.source,(t,e)=>this.setUniform(t,e),t=>console.error("Filter analyzer failed:",t),t=>this.analyzerUpdateHandler?.(t)))}stopAnalyzer(){this.analyzerCleanup?.(),this.analyzerCleanup=null,this.analyzerUpdateHandler?.(null)}sourceSize(){var t=this.source;return t instanceof HTMLVideoElement?2<=t.readyState?[t.videoWidth,t.videoHeight]:null:t instanceof HTMLImageElement?t.complete&&0<t.naturalWidth?[t.naturalWidth,t.naturalHeight]:null:[t.width,t.height]}draw(){var{gl:a,source:s,canvas:u,program:c}=this,l=this.sourceSize();if(c&&l){let[t,e]=l,r=t,n=e,o=1,i=1;this.aspect&&(this.aspect>t/e?(n=Math.round(t/this.aspect),i=n/e):(r=Math.round(e*this.aspect),o=r/t)),u.width===r&&u.height===n||(u.width=r,u.height=n),a.viewport(0,0,r,n),a.bindTexture(a.TEXTURE_2D,this.texture),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,s),a.useProgram(c),a.uniform1i(a.getUniformLocation(c,"uTexture"),0),a.uniform2f(a.getUniformLocation(c,"uCrop"),o,i),a.uniform1f(a.getUniformLocation(c,"uTime"),(performance.now()-this.startTime)/1e3);for(var[h,p]of this.values)this.applyUniform(h,p);a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0),a.drawArrays(a.TRIANGLES,0,3);l=performance.now();this.lastDraw=l,this.frameCount++,500<=l-this.statsStart&&(this.measuredFps=1e3*this.frameCount/(l-this.statsStart),this.frameCount=0,this.statsStart=l)}}applyUniform(t,e){var r=this.gl,n=this.locations.get(t);if(n){var o="boolean"==typeof e?Number(e):e;switch(this.types[t]){case"float":r.uniform1f(n,o);break;case"int":case"bool":r.uniform1i(n,o);break;case"vec2":r.uniform2fv(n,o);break;case"vec3":r.uniform3fv(n,o);break;case"vec4":r.uniform4fv(n,o)}}}},G={body:""},H=class{constructor(t,e){this.video=t,this.canvas=e}video;canvas;renderer=null;active=null;running=!1;aspect=null;analysisHandler=null;get fps(){return this.renderer?.fps??0}get sourceFps(){return this.renderer?.sourceFps??0}get drawMs(){return this.renderer?.drawMs??0}get currentFilter(){return this.active}setFilter(t){this.active=t;try{this.apply()}catch(t){throw this.active=null,this.apply(),t}}setUniform(t,e){this.renderer?.setUniform(t,e)}setAnalysisHandler(t){this.analysisHandler=t,this.renderer?.setAnalyzerUpdateHandler(t)}setAspect(t){this.aspect=t,this.renderer&&(this.renderer.aspect=t)}start(){if(!this.running){this.renderer??=new V(this.canvas,this.video),this.renderer.setAnalyzerUpdateHandler(this.analysisHandler),this.renderer.aspect=this.aspect;try{this.apply()}catch(t){console.error(t),this.active=null,this.apply()}this.renderer.start(),this.running=!0}}stop(){this.renderer?.stop(),this.running=!1}apply(){if(this.renderer){this.renderer.setFilter(this.active??G);for(var[t,e]of Object.entries(this.active?.values??{}))this.renderer.setUniform(t,e)}}},q={id:"edge-detect",name:"Edge Detect",description:"Highlights the outlines and edges in your image.",category:"analysis",functions:["luma"],uniforms:{uThickness:"float",uStrength:"float",uThreshold:"float",uKeepImage:"float",uEdgeColor:"vec3",uInvert:"bool"},values:{uThickness:1,uStrength:2,uThreshold:.2,uKeepImage:0,uEdgeColor:[1,1,1],uInvert:!1},controls:{uThickness:{type:"range",label:"Thickness",min:.5,max:4,step:.1,unit:"px"},uStrength:{type:"range",label:"Strength",min:.5,max:8,step:.1},uThreshold:{type:"range",label:"Threshold",min:0,max:1,step:.01},uKeepImage:{type:"range",label:"Keep image",min:0,max:1,step:.01},uEdgeColor:{type:"color",label:"Edge color"},uInvert:{type:"toggle",label:"Invert"}},body:`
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
  `},j=function(t,e){return(j=Object.setPrototypeOf||({__proto__:[]}instanceof Array?function(t,e){t.__proto__=e}:function(t,e){for(var r in e)e.hasOwnProperty(r)&&(t[r]=e[r])}))(t,e)};function K(t,e){function r(){this.constructor=t}j(t,e),t.prototype=null===e?Object.create(e):(r.prototype=e.prototype,new r)}function y(i,a,s,u){return new(s=s||Promise)(function(t,e){function r(t){try{o(u.next(t))}catch(t){e(t)}}function n(t){try{o(u.throw(t))}catch(t){e(t)}}function o(e){e.done?t(e.value):new s(function(t){t(e.value)}).then(r,n)}o((u=u.apply(i,a||[])).next())})}function w(n,o){var i,a,s,u={label:0,sent:function(){if(1&s[0])throw s[1];return s[1]},trys:[],ops:[]},t={next:e(0),throw:e(1),return:e(2)};return"function"==typeof Symbol&&(t[Symbol.iterator]=function(){return this}),t;function e(r){return function(t){var e=[r,t];if(i)throw new TypeError("Generator is already executing.");for(;u;)try{if(i=1,a&&(s=2&e[0]?a.return:e[0]?a.throw||((s=a.return)&&s.call(a),0):a.next)&&!(s=s.call(a,e[1])).done)return s;switch(a=0,(e=s?[2&e[0],s.value]:e)[0]){case 0:case 1:s=e;break;case 4:return u.label++,{value:e[1],done:!1};case 5:u.label++,a=e[1],e=[0];continue;case 7:e=u.ops.pop(),u.trys.pop();continue;default:if(!(s=0<(s=u.trys).length&&s[s.length-1])&&(6===e[0]||2===e[0])){u=0;continue}if(3===e[0]&&(!s||e[1]>s[0]&&e[1]<s[3]))u.label=e[1];else if(6===e[0]&&u.label<s[1])u.label=s[1],s=e;else{if(!(s&&u.label<s[2])){s[2]&&u.ops.pop(),u.trys.pop();continue}u.label=s[2],u.ops.push(e)}}e=o.call(n,u)}catch(t){e=[6,t],a=0}finally{i=s=0}if(5&e[0])throw e[1];return{value:e[0]?e[1]:void 0,done:!0}}}}$.prototype.setPlatform=function(t,e){null!=this.platform&&console.warn("Platform "+this.platformName+" has already been set. Overwriting the platform with "+e+"."),this.platformName=t,this.platform=e},$.prototype.registerFlag=function(t,e,r){this.flagRegistry[t]={evaluationFn:e,setHook:r},null!=this.urlFlags[t]&&(e=this.urlFlags[t],console.warn("Setting feature override from URL "+t+": "+e+"."),this.set(t,e))},$.prototype.get=function(t){return t in this.flags||(this.flags[t]=this.evaluateFlag(t)),this.flags[t]},$.prototype.getNumber=function(t){return this.get(t)},$.prototype.getBool=function(t){return this.get(t)},$.prototype.getFlags=function(){return this.flags},Object.defineProperty($.prototype,"features",{get:function(){return this.flags},enumerable:!0,configurable:!0}),$.prototype.set=function(t,e){if(null==this.flagRegistry[t])throw new Error("Cannot set flag "+t+" as it has not been registered.");this.flags[t]=e,null!=this.flagRegistry[t].setHook&&this.flagRegistry[t].setHook(e)},$.prototype.evaluateFlag=function(t){if(null==this.flagRegistry[t])throw new Error("Cannot evaluate flag '"+t+"': no evaluation function found.");return this.flagRegistry[t].evaluationFn()},$.prototype.setFlags=function(t){this.flags=Object.assign({},t)},$.prototype.reset=function(){this.flags={},this.urlFlags={},this.populateURLFlags()},$.prototype.populateURLFlags=function(){var o,t,r=this;void 0!==this.global&&void 0!==this.global.location&&void 0!==this.global.location.search&&(t=this.global.location.search,o={},t.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,function(t){for(var e,r=[],n=1;n<arguments.length;n++)r[n-1]=arguments[n];return e=r[1],o[decodeURIComponent(r[0])]=decodeURIComponent(e||""),r.join("=")}),"tfjsflags"in(t=o))&&t.tfjsflags.split(",").forEach(function(t){var t=t.split(":"),e=t[0];r.urlFlags[e]=((t,e)=>{if("true"===(e=e.toLowerCase())||"false"===e)return"true"===e;if(""+ +e===e)return+e;throw new Error("Could not parse value flag value "+e+" for flag "+t+".")})(e,t[1])})};var X=$;function $(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.populateURLFlags()}var x=null,Q=new Map,J=new Map;function Z(t,e){return Q.get(rt(t,e))}function tt(t){for(var e=Q.entries(),r=[];;){var n=e.next(),o=n.done,n=n.value;if(o)break;o=n[0],n=n[1];o.split("_")[0]===t&&r.push(n)}return r}function et(t){var e=t.kernelName,r=t.backendName,n=rt(e,r);if(Q.has(n))throw new Error("The kernel '"+e+"' for backend '"+r+"' is already registered");Q.set(n,t)}function rt(t,e){return e+"_"+t}function nt(t){for(var e,r,n=t.length;0<n;)r=Math.random()*n|0,e=t[--n],t[n]=t[r],t[r]=e}function ot(t,e,r){return Math.max(t,Math.min(e,r))}function it(t){return t%2==0?t:t+1}function at(t){for(var e=0,r=0;r<t.length;r++)e+=t[r];return e}function k(t,e){if(!t)throw new Error("string"==typeof e?e:e())}function b(t,e,r){void 0===r&&(r=""),k(lt(t,e),function(){return r+" Shapes "+t+" and "+e+" must match"})}function ut(t){k(null!=t,function(){return"The input to the tensor constructor must be a non-null value."})}function ct(t,e,r){if(void 0===r&&(r=!1),null==(e=void 0===e?[]:e)&&(e=[]),Array.isArray(t)||St(t)&&!r)for(var n=0;n<t.length;++n)ct(t[n],e,r);else e.push(t);return e}function F(t){if(0===t.length)return 1;for(var e=t[0],r=1;r<t.length;r++)e*=t[r];return e}function lt(t,e){if(t!==e){if(null==t||null==e||t.length!==e.length)return!1;for(var r=0;r<t.length;r++)if(t[r]!==e[r])return!1}return!0}function ht(t){return t%1==0}function pt(t){return null!=Math.tanh?Math.tanh(t):t===1/0?1:t===-1/0?-1:((t=Math.exp(2*t))-1)/(t+1)}function dt(t){var e=Math.ceil(Math.sqrt(t));return[e,Math.ceil(t/e)]}function ft(t,e){return e<=t.length?t:t+" ".repeat(e-t.length)}function vt(i,a,s){return void 0===a&&(a=function(t){return 0}),new Promise(function(e,r){var n=0,o=function(){var t;i()?e():(t=a(++n),null!=s&&s<=n?r():setTimeout(o,t))};o()})}function mt(t,e){for(var r=1,n=-1,o=0;o<t.length;++o)if(0<=t[o])r*=t[o];else if(-1===t[o]){if(-1!==n)throw Error("Shapes can only have 1 implicit size. Found -1 at dim "+n+" and dim "+o);n=o}else if(t[o]<0)throw Error("Shapes can not be < 0. Found "+t[o]+" at dim "+o);if(-1===n){if(0<e&&e!==r)throw Error("Size("+e+") must match the product of shape "+t);return t}if(0===r)throw Error("Cannot infer the missing size in ["+t+"] when there are 0 elements");if(e%r!=0)throw Error("The implicit shape can't be a fractional number. Got "+e+" / "+r);var i=t.slice();return i[n]=e/r,i}function gt(t,e){var r=e.length;return k((t=null==t?e.map(function(t,e){return e}):[].concat(t)).every(function(t){return-r<=t&&t<r}),function(){return"All values in axis param must be in range [-"+r+", "+r+") but got axis "+t}),k(t.every(ht),function(){return"All values in axis param must be integers but got axis "+t}),t.map(function(t){return t<0?r+t:t})}function yt(t,e){for(var r=[],n=[],o=null!=e&&Array.isArray(e)&&0===e.length,i=null==e||o?null:gt(e,t).sort(),a=0,s=0;s<t.length;++s){if(null!=i){if(i[a]===s&&1!==t[s])throw new Error("Can't squeeze axis "+s+" since its dim '"+t[s]+"' is not 1");(null==i[a]||i[a]>s)&&1===t[s]&&(r.push(t[s]),n.push(s)),i[a]<=s&&a++}1!==t[s]&&(r.push(t[s]),n.push(s))}return{newShape:r,keptDims:n}}function xt(t,e){var r=null;if(null==t||"float32"===t)r=new Float32Array(e);else if("int32"===t)r=new Int32Array(e);else{if("bool"!==t)throw new Error("Unknown data type "+t);r=new Uint8Array(e)}return r}function bt(t,e){var r=null;if(null==t||"float32"===t)r=new Float32Array(e);else if("int32"===t)r=new Int32Array(e);else if("bool"===t)r=new Uint8Array(e);else{if("string"!==t)throw new Error("Unknown data type "+t);r=new Array(e)}return r}function wt(t,e){for(var r=0;r<t.length;r++){var n=t[r];if(isNaN(n)||!isFinite(n))throw Error("A tensor of type "+e+" being uploaded contains "+n+".")}}function Ct(t){return"bool"===t||"complex64"===t||"float32"===t||"int32"===t||"string"===t}function Et(t,e){return!("complex64"===e||"float32"===e&&"complex64"!==t||"int32"===e&&"float32"!==t&&"complex64"!==t||"bool"===e&&"bool"===t)}function St(t){return t instanceof Float32Array||t instanceof Int32Array||t instanceof Uint8Array}function _t(t){if("float32"===t||"int32"===t)return 4;if("complex64"===t)return 8;if("bool"===t)return 1;throw new Error("Unknown dtype "+t)}function It(t){var e;return null==t?0:(e=0,t.forEach(function(t){return e+=t.length}),e)}function Rt(t){return"string"==typeof t||t instanceof String}function kt(t){return"boolean"==typeof t}function Tt(t){return"number"==typeof t}function At(t){return Array.isArray(t)?At(t[0]):t instanceof Float32Array?"float32":t instanceof Int32Array||t instanceof Uint8Array?"int32":Tt(t)?"float32":Rt(t)?"string":kt(t)?"bool":"float32"}function Dt(t){return!!(t&&t.constructor&&t.call&&t.apply)}function Ft(t,e){for(var r=e;r<t;++r)if(t%r==0)return r;return t}function Nt(t){var e=t.length;if(e<2)return[];var r=new Array(e-1);r[e-2]=t[e-1];for(var n=e-3;0<=n;--n)r[n]=r[n+1]*t[n+1];return r}function Pt(t,e,r){if("string"===e)throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(t)&&(t=ct(t)),r&&wt(t,e),r=e,(n=t)instanceof Float32Array&&"float32"===r||n instanceof Int32Array&&"int32"===r||n instanceof Uint8Array&&"bool"===r)return t;var n;if(null==e||"float32"===e||"complex64"===e)return new Float32Array(t);if("int32"===e)return new Int32Array(t);if("bool"!==e)throw new Error("Unknown data type "+e);for(var o=new Uint8Array(t.length),i=0;i<o.length;++i)0!==Math.round(t[i])&&(o[i]=1);return o}function Mt(t,e){if(0===t.length)return e[0];var r=t.reduce(function(t,e){return t*e});if(0===r)return[];if(r!==e.length)throw new Error("["+t+"] does not match the input size.");return function t(e,r,n){var o=new Array;if(1===r.length)for(var i=r[0],a=0;a<i;a++)o[a]=n[e+a];else for(var i=r[0],s=r.slice(1),u=s.reduce(function(t,e){return t*e}),a=0;a<i;a++)o[a]=t(e+a*u,s,n);return o}(0,t,e)}function Ot(t,e){for(var r=Bt(t,e),n=0;n<r.length;n++)r[n]=1;return r}function Bt(t,e){if(null==e||"float32"===e||"complex64"===e)return new Float32Array(t);if("int32"===e)return new Int32Array(t);if("bool"===e)return new Uint8Array(t);throw new Error("Unknown data type "+e)}function Lt(){return x.platform.now()}function zt(e){e.forEach(function(t){k(Number.isInteger(t)&&0<=t,function(){return"Tensor must have a shape comprised of positive integers but got shape ["+e+"]."})})}function Wt(t,e){return x.platform.encode(t,e=(e=void 0===e?"utf-8":e)||"utf-8")}function Ut(t,e){return x.platform.decode(t,e=(e=void 0===e?"utf-8":e)||"utf-8")}function Vt(t,e,r){if(0===e)return 0;if(1===e)return t[0];for(var n=t[t.length-1],o=0;o<t.length-1;++o)n+=r[o]*t[o];return n}function Gt(t,e,r){if(0===e)return[];if(1===e)return[t];for(var n=new Array(e),o=0;o<n.length-1;++o)n[o]=Math.floor(t/r[o]),t-=n[o]*r[o];return n[n.length-1]=t,n}Object.freeze({shuffle:nt,clamp:ot,nearestLargerEven:it,sum:at,randUniform:function(t,e){var r=Math.random();return e*r+(1-r)*t},distSquared:function(t,e){for(var r=0,n=0;n<t.length;n++){var o=Number(t[n])-Number(e[n]);r+=o*o}return r},assert:k,assertShapesMatch:b,assertNonNull:ut,flatten:ct,sizeFromShape:F,isScalarShape:function(t){return 0===t.length},arraysEqual:lt,isInt:ht,tanh:pt,sizeToSquarishShape:dt,createShuffledIndices:function(t){for(var e=new Uint32Array(t),r=0;r<t;++r)e[r]=r;return nt(e),e},rightPad:ft,repeatedTry:vt,inferFromImplicitShape:mt,parseAxisParam:gt,squeezeShape:yt,getTypedArrayFromDType:xt,getArrayFromDType:bt,checkConversionForErrors:wt,isValidDtype:Ct,hasEncodingLoss:Et,isTypedArray:St,bytesPerElement:_t,bytesFromStringArray:It,isString:Rt,isBoolean:kt,isNumber:Tt,inferDtype:At,isFunction:Dt,nearestDivisor:Ft,computeStrides:Nt,toTypedArray:Pt,toNestedArray:Mt,makeOnesTypedArray:Ot,makeZerosTypedArray:Bt,now:Lt,assertNonNegativeIntegerDimensions:zt,fetch:function(t,e){return x.platform.fetch(t,e)},encodeString:Wt,decodeString:Ut,locToIndex:Vt,indexToLoc:Gt}),Xt.prototype.profileKernel=function(o,i,t){var e,a=this,s=this.backendTimer.time(function(){e=t()});return e.forEach(function(n){n.data().then(function(r){((t,e,r)=>{if("float32"===e)for(var n=0;n<t.length;n++){var o=t[n];if(isNaN(o)||!isFinite(o))return console.warn("Found "+o+" in the result of '"+r+"'")}})(r,n.dtype,o),s.then(function(t){var e="";null!=t.getExtraProfileInfo&&(e=t.getExtraProfileInfo()),a.logger.logKernelProfile(o,n,r,t.kernelMs,i,e)})})}),e};var Ht=Xt,qt=(Kt.prototype.logKernelProfile=function(t,e,r,n,o,i){var a,n="number"==typeof n?ft(n+"ms",9):n.error,t=ft(t,25),s=e.rank,u=e.size,c=ft(e.shape.toString(),14),l="";for(a in o){var h=o[a].shape||e.shape,p=h.length;l+=a+": "+p+"D "+(0<p?h:"")+" "}console.log("%c"+t+"\t%c"+n+"\t%c"+s+"D "+c+"\t%c"+u+"\t%c"+l+"\t%c"+i,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")},Kt),jt=7;function Kt(){}function Xt(t,e){this.backendTimer=t,null==(this.logger=e)&&(this.logger=new qt)}function $t(t,e,r,n){var o=Nt(e),i=((t,e,r,n)=>{var o=F(e),i=n[n.length-1],a=new Array(i).fill(0),n=e.length,s="complex64"===r?Jt(t):t;if(1<n)for(var u=0;u<o/i;u++)for(var c=u*i,l=0;l<i;l++)a[l]=Math.max(a[l],Yt(s[c+l],0,r).length);return a})(t,e,r,o),a=e.length,t=function t(e,r,n,o,i,a){void 0===a&&(a=!0);var s,u,c="complex64"===n?2:1,l=r[0],h=r.length;if(0===h)return"complex64"===n?[Yt(Jt(e)[0],0,n)]:"bool"===n?[Qt(e[0])]:[e[0].toString()];if(1===h)return 20<l?(s=Array.from(e.slice(0,3*c)),u=Array.from(e.slice((l-3)*c,l*c)),"complex64"===n&&(s=Jt(s),u=Jt(u)),["["+s.map(function(t,e){return Yt(t,i[e],n)}).join(", ")+", ..., "+u.map(function(t,e){return Yt(t,i[l-3+e],n)}).join(", ")+"]"]):["["+("complex64"===n?Jt(e):Array.from(e)).map(function(t,e){return Yt(t,i[e],n)}).join(", ")+"]"];var p=r.slice(1),d=o.slice(1),f=o[0]*c,v=[];if(20<l){for(var m=0;m<3;m++){var g=(y=m*f)+f;v.push.apply(v,t(e.slice(y,g),p,n,d,i,!1))}for(v.push("..."),m=l-3;m<l;m++)g=(y=m*f)+f,v.push.apply(v,t(e.slice(y,g),p,n,d,i,m===l-1))}else for(m=0;m<l;m++){var y,g=(y=m*f)+f;v.push.apply(v,t(e.slice(y,g),p,n,d,i,m===l-1))}var x=2===h?",":"";for(v[0]="["+v[0]+x,m=1;m<v.length-1;m++)v[m]=" "+v[m]+x;for(var b=`,
`,m=2;m<h;m++)b+=`
`;return v[v.length-1]=" "+v[v.length-1]+"]"+(a?"":b),v}(t,e,r,o,i),o=["Tensor"];return n&&(o.push("  dtype: "+r),o.push("  rank: "+a),o.push("  shape: ["+e+"]"),o.push("  values:")),o.push(t.map(function(t){return"    "+t}).join(`
`)),o.join(`
`)}function Yt(t,e,r){return ft(Array.isArray(t)?parseFloat(t[0].toFixed(jt))+" + "+parseFloat(t[1].toFixed(jt))+"j":Rt(t)?"'"+t+"'":"bool"===r?Qt(t):parseFloat(t.toFixed(jt)).toString(),e)}function Qt(t){return 0===t?"false":"true"}function Jt(t){for(var e=[],r=0;r<t.length;r+=2)e.push([t[r],t[r+1]]);return e}ne.prototype.set=function(t){for(var e=this,r=[],n=1;n<arguments.length;n++)r[n-1]=arguments[n];k((r=0===r.length?[0]:r).length===this.rank,function(){return"The number of provided coordinates ("+r.length+") must match the rank ("+e.rank+")"});var o=this.locToIndex(r);this.values[o]=t},ne.prototype.get=function(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];for(var r=0,n=0,o=t=0===t.length?[0]:t;n<o.length;n++){var i=o[n];if(i<0||i>=this.shape[r])throw i="Requested out of range element at "+t+".   Buffer shape="+this.shape,new Error(i);r++}for(var a=t[t.length-1],s=0;s<t.length-1;++s)a+=this.strides[s]*t[s];return this.values[a]},ne.prototype.locToIndex=function(t){if(0===this.rank)return 0;if(1===this.rank)return t[0];for(var e=t[t.length-1],r=0;r<t.length-1;++r)e+=this.strides[r]*t[r];return e},ne.prototype.indexToLoc=function(t){if(0===this.rank)return[];if(1===this.rank)return[t];for(var e=new Array(this.shape.length),r=0;r<e.length-1;++r)e[r]=Math.floor(t/this.strides[r]),t-=e[r]*this.strides[r];return e[e.length-1]=t,e},Object.defineProperty(ne.prototype,"rank",{get:function(){return this.shape.length},enumerable:!0,configurable:!0}),ne.prototype.toTensor=function(){return te().makeTensor(this.values,this.shape,this.dtype)};var Zt=ne,te=null,u=null,ee=null,re=(r.prototype.flatten=function(){return this.throwIfDisposed(),this.as1D()},r.prototype.asScalar=function(){return this.throwIfDisposed(),k(1===this.size,function(){return"The array must have only 1 element."}),this.reshape([])},r.prototype.as1D=function(){return this.throwIfDisposed(),this.reshape([this.size])},r.prototype.as2D=function(t,e){return this.throwIfDisposed(),this.reshape([t,e])},r.prototype.as3D=function(t,e,r){return this.throwIfDisposed(),this.reshape([t,e,r])},r.prototype.as4D=function(t,e,r,n){return this.throwIfDisposed(),this.reshape([t,e,r,n])},r.prototype.as5D=function(t,e,r,n,o){return this.throwIfDisposed(),this.reshape([t,e,r,n,o])},r.prototype.asType=function(t){return this.throwIfDisposed(),u.cast(this,t)},Object.defineProperty(r.prototype,"rank",{get:function(){return this.shape.length},enumerable:!0,configurable:!0}),r.prototype.buffer=function(){return y(this,void 0,void 0,function(){var e;return w(this,function(t){switch(t.label){case 0:return[4,this.data()];case 1:return e=t.sent(),[2,u.buffer(this.shape,this.dtype,e)]}})})},r.prototype.bufferSync=function(){return u.buffer(this.shape,this.dtype,this.dataSync())},r.prototype.array=function(){return y(this,void 0,void 0,function(){var e;return w(this,function(t){switch(t.label){case 0:return[4,this.data()];case 1:return e=t.sent(),[2,Mt(this.shape,e)]}})})},r.prototype.arraySync=function(){return Mt(this.shape,this.dataSync())},r.prototype.data=function(){return y(this,void 0,void 0,function(){var e,r;return w(this,function(t){switch(t.label){case 0:return this.throwIfDisposed(),e=te().read(this.dataId),"string"!==this.dtype?[3,2]:[4,e];case 1:r=t.sent();try{return[2,r.map(function(t){return Ut(t)})]}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}t.label=2;case 2:return[2,e]}})})},r.prototype.dataSync=function(){this.throwIfDisposed();var t=te().readSync(this.dataId);if("string"===this.dtype)try{return t.map(function(t){return Ut(t)})}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t},r.prototype.bytes=function(){return y(this,void 0,void 0,function(){var e;return w(this,function(t){switch(t.label){case 0:return this.throwIfDisposed(),[4,te().read(this.dataId)];case 1:return e=t.sent(),"string"===this.dtype?[2,e]:[2,new Uint8Array(e.buffer)]}})})},r.prototype.dispose=function(){this.isDisposed||(te().disposeTensor(this),this.isDisposedInternal=!0)},Object.defineProperty(r.prototype,"isDisposed",{get:function(){return this.isDisposedInternal},enumerable:!0,configurable:!0}),r.prototype.throwIfDisposed=function(){if(this.isDisposed)throw new Error("Tensor is disposed.")},r.prototype.toFloat=function(){return this.asType("float32")},r.prototype.toInt=function(){return this.asType("int32")},r.prototype.toBool=function(){return this.asType("bool")},r.prototype.print=function(t){return u.print(this,t=void 0===t?!1:t)},r.prototype.reshape=function(t){return this.throwIfDisposed(),u.reshape(this,t)},r.prototype.reshapeAs=function(t){return this.throwIfDisposed(),this.reshape(t.shape)},r.prototype.expandDims=function(t){return u.expandDims(this,t=void 0===t?0:t)},r.prototype.cumsum=function(t,e,r){return u.cumsum(this,t=void 0===t?0:t,e=void 0===e?!1:e,r=void 0===r?!1:r)},r.prototype.squeeze=function(t){return this.throwIfDisposed(),u.squeeze(this,t)},r.prototype.clone=function(){return this.throwIfDisposed(),u.clone(this)},r.prototype.oneHot=function(t,e,r){return this.throwIfDisposed(),u.oneHot(this,t,e,r)},r.prototype.toString=function(t){return void 0===t&&(t=!1),$t(this.dataSync(),this.shape,this.dtype,t)},r.prototype.tile=function(t){return this.throwIfDisposed(),u.tile(this,t)},r.prototype.gather=function(t,e){return void 0===e&&(e=0),this.throwIfDisposed(),u.gather(this,t,e)},r.prototype.matMul=function(t,e,r){return void 0===e&&(e=!1),void 0===r&&(r=!1),this.throwIfDisposed(),u.matMul(this,t,e,r)},r.prototype.dot=function(t){return this.throwIfDisposed(),u.dot(this,t)},r.prototype.norm=function(t,e,r){return void 0===t&&(t="euclidean"),void 0===e&&(e=null),void 0===r&&(r=!1),this.throwIfDisposed(),u.norm(this,t,e,r)},r.prototype.slice=function(t,e){return this.throwIfDisposed(),u.slice(this,t,e)},r.prototype.reverse=function(t){return this.throwIfDisposed(),u.reverse(this,t)},r.prototype.concat=function(t,e){return void 0===e&&(e=0),this.throwIfDisposed(),u.concat([this].concat(t=t instanceof r?[t]:t),e)},r.prototype.split=function(t,e){return void 0===e&&(e=0),this.throwIfDisposed(),u.split(this,t,e)},r.prototype.stack=function(t,e){return u.stack([this,t],e=void 0===e?0:e)},r.prototype.unstack=function(t){return u.unstack(this,t=void 0===t?0:t)},r.prototype.pad=function(t,e){return u.pad(this,t,e=void 0===e?0:e)},r.prototype.batchNormalization=function(t,e,r,n,o){return void 0===r&&(r=.001),ee("tf.batchNormalization() is going away. Use tf.batchNorm() instead, and note the positional argument change of scale, offset, and varianceEpsilon"),this.batchNorm(t,e,o,n,r)},r.prototype.batchNorm=function(t,e,r,n,o){return void 0===o&&(o=.001),this.throwIfDisposed(),u.batchNorm(this,t,e,r,n,o)},r.prototype.all=function(t,e){return void 0===t&&(t=null),void 0===e&&(e=!1),this.throwIfDisposed(),u.all(this,t,e)},r.prototype.any=function(t,e){return void 0===t&&(t=null),void 0===e&&(e=!1),this.throwIfDisposed(),u.any(this,t,e)},r.prototype.logSumExp=function(t,e){return void 0===t&&(t=null),void 0===e&&(e=!1),this.throwIfDisposed(),u.logSumExp(this,t,e)},r.prototype.sum=function(t,e){return void 0===t&&(t=null),void 0===e&&(e=!1),this.throwIfDisposed(),u.sum(this,t,e)},r.prototype.prod=function(t,e){return void 0===t&&(t=null),void 0===e&&(e=!1),this.throwIfDisposed(),u.prod(this,t,e)},r.prototype.mean=function(t,e){return void 0===t&&(t=null),void 0===e&&(e=!1),this.throwIfDisposed(),u.mean(this,t,e)},r.prototype.min=function(t,e){return void 0===t&&(t=null),void 0===e&&(e=!1),this.throwIfDisposed(),u.min(this,t,e)},r.prototype.max=function(t,e){return void 0===t&&(t=null),void 0===e&&(e=!1),this.throwIfDisposed(),u.max(this,t,e)},r.prototype.argMin=function(t){return void 0===t&&(t=null),this.throwIfDisposed(),u.argMin(this,t)},r.prototype.argMax=function(t){return void 0===t&&(t=null),this.throwIfDisposed(),u.argMax(this,t)},r.prototype.cast=function(t){return this.throwIfDisposed(),u.cast(this,t)},r.prototype.add=function(t){return this.throwIfDisposed(),u.add(this,t)},r.prototype.addStrict=function(t){return this.throwIfDisposed(),u.addStrict(this,t)},r.prototype.atan2=function(t){return this.throwIfDisposed(),u.atan2(this,t)},r.prototype.sub=function(t){return this.throwIfDisposed(),u.sub(this,t)},r.prototype.subStrict=function(t){return this.throwIfDisposed(),u.subStrict(this,t)},r.prototype.pow=function(t){return this.throwIfDisposed(),u.pow(this,t)},r.prototype.powStrict=function(t){return this.throwIfDisposed(),u.powStrict(this,t)},r.prototype.mul=function(t){return this.throwIfDisposed(),u.mul(this,t)},r.prototype.mulStrict=function(t){return this.throwIfDisposed(),u.mulStrict(this,t)},r.prototype.div=function(t){return this.throwIfDisposed(),u.div(this,t)},r.prototype.divNoNan=function(t){return this.throwIfDisposed(),u.divNoNan(this,t)},r.prototype.floorDiv=function(t){return this.throwIfDisposed(),u.floorDiv(this,t)},r.prototype.divStrict=function(t){return this.throwIfDisposed(),u.divStrict(this,t)},r.prototype.minimum=function(t){return this.throwIfDisposed(),u.minimum(this,t)},r.prototype.minimumStrict=function(t){return this.throwIfDisposed(),u.minimumStrict(this,t)},r.prototype.maximum=function(t){return this.throwIfDisposed(),u.maximum(this,t)},r.prototype.maximumStrict=function(t){return this.throwIfDisposed(),u.maximumStrict(this,t)},r.prototype.mod=function(t){return this.throwIfDisposed(),u.mod(this,t)},r.prototype.modStrict=function(t){return this.throwIfDisposed(),u.modStrict(this,t)},r.prototype.squaredDifferenceStrict=function(t){return this.throwIfDisposed(),u.squaredDifferenceStrict(this,t)},r.prototype.transpose=function(t){return this.throwIfDisposed(),u.transpose(this,t)},r.prototype.notEqual=function(t){return this.throwIfDisposed(),u.notEqual(this,t)},r.prototype.notEqualStrict=function(t){return this.throwIfDisposed(),u.notEqualStrict(this,t)},r.prototype.less=function(t){return this.throwIfDisposed(),u.less(this,t)},r.prototype.lessStrict=function(t){return this.throwIfDisposed(),u.lessStrict(this,t)},r.prototype.equal=function(t){return this.throwIfDisposed(),u.equal(this,t)},r.prototype.equalStrict=function(t){return this.throwIfDisposed(),u.equalStrict(this,t)},r.prototype.lessEqual=function(t){return this.throwIfDisposed(),u.lessEqual(this,t)},r.prototype.lessEqualStrict=function(t){return this.throwIfDisposed(),u.lessEqualStrict(this,t)},r.prototype.greater=function(t){return this.throwIfDisposed(),u.greater(this,t)},r.prototype.greaterStrict=function(t){return this.throwIfDisposed(),u.greaterStrict(this,t)},r.prototype.greaterEqual=function(t){return this.throwIfDisposed(),u.greaterEqual(this,t)},r.prototype.greaterEqualStrict=function(t){return this.throwIfDisposed(),u.greaterEqualStrict(this,t)},r.prototype.logicalAnd=function(t){return this.throwIfDisposed(),u.logicalAnd(this,t)},r.prototype.logicalOr=function(t){return this.throwIfDisposed(),u.logicalOr(this,t)},r.prototype.logicalNot=function(){return this.throwIfDisposed(),u.logicalNot(this)},r.prototype.logicalXor=function(t){return this.throwIfDisposed(),u.logicalXor(this,t)},r.prototype.where=function(t,e){return this.throwIfDisposed(),u.where(t,this,e)},r.prototype.neg=function(){return this.throwIfDisposed(),u.neg(this)},r.prototype.ceil=function(){return this.throwIfDisposed(),u.ceil(this)},r.prototype.floor=function(){return this.throwIfDisposed(),u.floor(this)},r.prototype.sign=function(){return this.throwIfDisposed(),u.sign(this)},r.prototype.isNaN=function(){return this.throwIfDisposed(),u.isNaN(this)},r.prototype.isInf=function(){return this.throwIfDisposed(),u.isInf(this)},r.prototype.isFinite=function(){return this.throwIfDisposed(),u.isFinite(this)},r.prototype.exp=function(){return this.throwIfDisposed(),u.exp(this)},r.prototype.expm1=function(){return this.throwIfDisposed(),u.expm1(this)},r.prototype.log=function(){return this.throwIfDisposed(),u.log(this)},r.prototype.log1p=function(){return this.throwIfDisposed(),u.log1p(this)},r.prototype.sqrt=function(){return this.throwIfDisposed(),u.sqrt(this)},r.prototype.rsqrt=function(){return this.throwIfDisposed(),u.rsqrt(this)},r.prototype.square=function(){return this.throwIfDisposed(),u.square(this)},r.prototype.reciprocal=function(){return this.throwIfDisposed(),u.reciprocal(this)},r.prototype.abs=function(){return this.throwIfDisposed(),u.abs(this)},r.prototype.clipByValue=function(t,e){return this.throwIfDisposed(),u.clipByValue(this,t,e)},r.prototype.relu=function(){return this.throwIfDisposed(),u.relu(this)},r.prototype.relu6=function(){return this.throwIfDisposed(),u.relu6(this)},r.prototype.elu=function(){return this.throwIfDisposed(),u.elu(this)},r.prototype.selu=function(){return this.throwIfDisposed(),u.selu(this)},r.prototype.leakyRelu=function(t){return void 0===t&&(t=.2),this.throwIfDisposed(),u.leakyRelu(this,t)},r.prototype.prelu=function(t){return this.throwIfDisposed(),u.prelu(this,t)},r.prototype.sigmoid=function(){return this.throwIfDisposed(),u.sigmoid(this)},r.prototype.logSigmoid=function(){return this.throwIfDisposed(),u.logSigmoid(this)},r.prototype.softplus=function(){return this.throwIfDisposed(),u.softplus(this)},r.prototype.zerosLike=function(){return this.throwIfDisposed(),u.zerosLike(this)},r.prototype.onesLike=function(){return this.throwIfDisposed(),u.onesLike(this)},r.prototype.sin=function(){return this.throwIfDisposed(),u.sin(this)},r.prototype.cos=function(){return this.throwIfDisposed(),u.cos(this)},r.prototype.tan=function(){return this.throwIfDisposed(),u.tan(this)},r.prototype.asin=function(){return this.throwIfDisposed(),u.asin(this)},r.prototype.acos=function(){return this.throwIfDisposed(),u.acos(this)},r.prototype.atan=function(){return this.throwIfDisposed(),u.atan(this)},r.prototype.sinh=function(){return this.throwIfDisposed(),u.sinh(this)},r.prototype.cosh=function(){return this.throwIfDisposed(),u.cosh(this)},r.prototype.tanh=function(){return this.throwIfDisposed(),u.tanh(this)},r.prototype.asinh=function(){return this.throwIfDisposed(),u.asinh(this)},r.prototype.acosh=function(){return this.throwIfDisposed(),u.acosh(this)},r.prototype.atanh=function(){return this.throwIfDisposed(),u.atanh(this)},r.prototype.erf=function(){return this.throwIfDisposed(),u.erf(this)},r.prototype.round=function(){return this.throwIfDisposed(),u.round(this)},r.prototype.step=function(t){return void 0===t&&(t=0),this.throwIfDisposed(),u.step(this,t)},r.prototype.softmax=function(t){return void 0===t&&(t=-1),this.throwIfDisposed(),u.softmax(this,t)},r.prototype.logSoftmax=function(t){return void 0===t&&(t=-1),this.throwIfDisposed(),u.logSoftmax(this,t)},r.prototype.resizeBilinear=function(t,e){return void 0===e&&(e=!1),this.throwIfDisposed(),u.image.resizeBilinear(this,t,e)},r.prototype.resizeNearestNeighbor=function(t,e){return void 0===e&&(e=!1),this.throwIfDisposed(),u.image.resizeNearestNeighbor(this,t,e)},r.prototype.conv1d=function(t,e,r,n,o,i){return void 0===n&&(n="NWC"),void 0===o&&(o=1),this.throwIfDisposed(),u.conv1d(this,t,e,r,n,o,i)},r.prototype.conv2d=function(t,e,r,n,o,i){return void 0===n&&(n="NHWC"),void 0===o&&(o=[1,1]),this.throwIfDisposed(),u.conv2d(this,t,e,r,n,o,i)},r.prototype.conv2dTranspose=function(t,e,r,n,o){return this.throwIfDisposed(),u.conv2dTranspose(this,t,e,r,n,o)},r.prototype.depthwiseConv2D=function(t,e,r,n,o,i){return void 0===n&&(n="NHWC"),void 0===o&&(o=[1,1]),this.throwIfDisposed(),u.depthwiseConv2d(this,t,e,r,n,o,i)},r.prototype.separableConv2d=function(t,e,r,n,o,i){return void 0===o&&(o=[1,1]),void 0===i&&(i="NHWC"),this.throwIfDisposed(),u.separableConv2d(this,t,e,r,n,o,i)},r.prototype.avgPool=function(t,e,r,n){return this.throwIfDisposed(),u.avgPool(this,t,e,r,n)},r.prototype.maxPool=function(t,e,r,n){return this.throwIfDisposed(),u.maxPool(this,t,e,r,n)},r.prototype.localResponseNormalization=function(t,e,r,n){return u.localResponseNormalization(this,t=void 0===t?5:t,e=void 0===e?1:e,r=void 0===r?1:r,n=void 0===n?.5:n)},r.prototype.pool=function(t,e,r,n,o){return this.throwIfDisposed(),u.pool(this,t,e,r,n,o)},r.prototype.variable=function(t,e,r){return void 0===t&&(t=!0),this.throwIfDisposed(),te().makeVariable(this,t,e,r)},r.prototype.unsortedSegmentSum=function(t,e){return this.throwIfDisposed(),u.unsortedSegmentSum(this,t,e)},r.prototype.batchToSpaceND=function(t,e){return this.throwIfDisposed(),u.batchToSpaceND(this,t,e)},r.prototype.spaceToBatchND=function(t,e){return this.throwIfDisposed(),u.spaceToBatchND(this,t,e)},r.prototype.topk=function(t,e){return void 0===t&&(t=1),void 0===e&&(e=!0),this.throwIfDisposed(),u.topk(this,t,e)},r.prototype.stridedSlice=function(t,e,r,n,o,i,a,s){return void 0===n&&(n=0),void 0===o&&(o=0),void 0===i&&(i=0),void 0===a&&(a=0),void 0===s&&(s=0),this.throwIfDisposed(),u.stridedSlice(this,t,e,r,n,o,i,a,s)},r.prototype.depthToSpace=function(t,e){return this.throwIfDisposed(),u.depthToSpace(this,t,e)},r.prototype.fft=function(){return this.throwIfDisposed(),u.spectral.fft(this)},r.prototype.ifft=function(){return this.throwIfDisposed(),u.spectral.ifft(this)},r.prototype.rfft=function(){return this.throwIfDisposed(),u.spectral.rfft(this)},r.prototype.irfft=function(){return this.throwIfDisposed(),u.spectral.irfft(this)},r);function r(t,e,r,n){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=e||"float32",this.size=F(t),this.strides=Nt(t),this.dataId=r,this.id=n,this.rankType=this.rank<5?this.rank.toString():"higher"}function ne(t,e,r){var n,o=this;if(this.dtype=e,this.shape=t.slice(),this.size=F(t),null!=r&&k((n=r.length)===this.size,function(){return"Length of values '"+n+"' does not match the size inferred by the shape '"+o.size+"'."}),"complex64"===e)throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=r||bt(e,this.size),this.strides=Nt(t)}Object.defineProperty(re,Symbol.hasInstance,{value:function(t){return!!t&&null!=t.dataId&&null!=t.shape&&null!=t.dtype}}),K(ae,oe=re),ae.prototype.assign=function(t){if(t.dtype!==this.dtype)throw new Error("dtype of the new value ("+t.dtype+") and previous value ("+this.dtype+") must match");if(!lt(t.shape,this.shape))throw new Error("shape of the new value ("+t.shape+") and previous value ("+this.shape+") must match");te().disposeTensor(this),this.dataId=t.dataId,te().incRef(this,null)},ae.prototype.dispose=function(){te().disposeVariable(this),this.isDisposedInternal=!0};var oe,ie=ae;function ae(t,e,r,n){t=oe.call(this,t.shape,t.dtype,t.dataId,n)||this;return t.trainable=e,t.name=r,t}Object.defineProperty(ie,Symbol.hasInstance,{value:function(t){return t instanceof re&&null!=t.assign&&t.assign instanceof Function}}),(me=tn=tn||{}).float32="float32",me.int32="int32",me.bool="int32",me.complex64="complex64",(me=yr=yr||{}).float32="float32",me.int32="int32",me.bool="bool",me.complex64="complex64",(me=Zr=Zr||{}).float32="float32",me.int32="float32",me.bool="float32",(Yr=$r=$r||{}).float32=me.complex64="complex64",Yr.int32="complex64",Yr.bool="complex64",Yr.complex64="complex64";var se={float32:Zr,int32:tn,bool:yr,complex64:$r};function ue(t,e){if("string"!==t&&"string"!==e)return se[t][e];if("string"===t&&"string"===e)return"string";throw new Error("Can not upcast "+t+" with "+e)}function ce(t){return ue(t,"int32")}function C(t,e){var r;return t.dtype===e.dtype?[t,e]:(r=ue(t.dtype,e.dtype),[t.cast(r),e.cast(r)])}function le(t,e){k(t.dtype===e.dtype,function(){return"The dtypes of the first("+t.dtype+") and second("+e.dtype+") input must match"})}function he(t){var e=[];return function t(e,r,n){if(null!=e){if(e instanceof re)return r.push(e);if(o=e,Array.isArray(o)||"object"==typeof o){var o,i,a=e;for(i in a){var s=a[i];n.has(s)||(n.add(s),t(s,r,n))}}}}(t,e,new Set),e}Object.freeze({makeTypesMatch:C,assertTypesMatch:le,isTensorInList:function(e,t){return t.some(function(t){return t.id===e.id})},getTensorsInContainer:he}),ge.prototype.dispose=function(){for(var t in this.registeredVariables)this.registeredVariables[t].dispose()};var pe,de,fe,ve=ge,me=(t.prototype.ready=function(){return y(this,void 0,void 0,function(){var e,r,n;return w(this,function(t){switch(t.label){case 0:if(null!=this.pendingBackendInit)return[2,this.pendingBackendInit.then(function(){})];if(null!=this.backendInstance)return[2];e=this.getSortedBackends(),r=0,t.label=1;case 1:return r<e.length?(n=e[r],[4,this.initializeBackend(n).success]):[3,5];case 2:return t.sent()?[4,this.setBackend(n)]:[3,4];case 3:return t.sent(),[2];case 4:return r++,[3,1];case 5:throw new Error("Could not initialize any backends, all backend initializations failed.")}})})},Object.defineProperty(t.prototype,"backend",{get:function(){if(null!=this.pendingBackendInit)throw new Error("Backend '"+this.backendName+"' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods");if(null==this.backendInstance){var t=this.initializeBackendsAndReturnBest(),e=t.name;if(t.asyncInit)throw new Error("The highest priority backend '"+e+"' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods");this.setBackend(e)}return this.backendInstance},enumerable:!0,configurable:!0}),t.prototype.backendNames=function(){return Object.keys(this.registryFactory)},t.prototype.findBackend=function(t){return t in this.registry||t in this.registryFactory&&!this.initializeBackend(t).asyncInit?this.registry[t]:null},t.prototype.findBackendFactory=function(t){return t in this.registryFactory?this.registryFactory[t].factory:null},t.prototype.registerBackend=function(t,e,r){return void 0===r&&(r=1),t in this.registryFactory?(console.warn(t+" backend was already registered. Reusing existing backend factory."),!1):(this.registryFactory[t]={factory:e,priority:r},!0)},t.prototype.setBackend=function(o){return y(this,void 0,void 0,function(){var e,r,n;return w(this,function(t){switch(t.label){case 0:if(null==this.registryFactory[o])throw new Error("Backend name '"+o+"' not found in registry");return this.backendName=o,null!=this.registry[o]?[3,4]:(this.backendInstance=null,e=this.initializeBackend(o),r=e.success,e.asyncInit?[4,r]:[3,2]);case 1:return n=t.sent(),[3,3];case 2:n=r,t.label=3;case 3:if(!n)return[2,!1];t.label=4;case 4:return this.backendInstance=this.registry[o],this.setupRegisteredKernels(),this.profiler=new Ht(this.backendInstance),[2,!0]}})})},t.prototype.setupRegisteredKernels=function(){var e=this;tt(this.backendName).forEach(function(t){null!=t.setupFunc&&t.setupFunc(e.backendInstance)})},t.prototype.disposeRegisteredKernels=function(e){var r=this;tt(e).forEach(function(t){null!=t.disposeFunc&&t.disposeFunc(r.registry[e])})},t.prototype.initializeBackend=function(e){var r=this,t=this.registryFactory[e];if(null==t)throw new Error("Cannot initialize backend "+e+", no registration found.");try{var n,o,i=t.factory();return Promise.resolve(i)===i?(n=++this.pendingBackendInitId,o=i.then(function(t){return!(n<r.pendingBackendInitId||(r.registry[e]=t,r.pendingBackendInit=null))}).catch(function(t){return!(n<r.pendingBackendInitId||(r.pendingBackendInit=null,console.warn("Initialization of backend "+e+" failed"),console.warn(t.stack||t.message),1))}),{success:this.pendingBackendInit=o,asyncInit:!0}):(this.registry[e]=i,{success:!0,asyncInit:!1})}catch(t){return console.warn("Initialization of backend "+e+" failed"),console.warn(t.stack||t.message),{success:!1,asyncInit:!1}}},t.prototype.removeBackend=function(t){if(!(t in this.registryFactory))throw new Error(t+" backend not found in registry");this.backendName===t&&null!=this.pendingBackendInit&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)},t.prototype.getSortedBackends=function(){var r=this;if(0===Object.keys(this.registryFactory).length)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort(function(t,e){return r.registryFactory[e].priority-r.registryFactory[t].priority})},t.prototype.initializeBackendsAndReturnBest=function(){for(var t=this.getSortedBackends(),e=0;e<t.length;e++){var r=t[e],n=this.initializeBackend(r),o=n.success,n=n.asyncInit;if(n||o)return{name:r,asyncInit:n}}throw new Error("Could not initialize any backends, all backend initializations failed.")},t.prototype.moveData=function(t,e){var r=this.state.tensorInfo.get(e),n=r.backend,o=this.readSync(e);n.disposeData(e),(r.backend=t).move(e,o,r.shape,r.dtype),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++},t.prototype.tidy=function(t,e){var r,n=this,o=null;if(null==e){if("function"!=typeof t)throw new Error("Please provide a function to tidy()");e=t}else{if("string"!=typeof t&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if("function"!=typeof e)throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");o=t}return this.scopedRun(function(){return n.startScope(o)},function(){return n.endScope(r)},function(){return(r=e())instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),r})},t.prototype.scopedRun=function(t,e,r){t();try{var n=r();return e(),n}catch(t){throw e(),t}},t.prototype.nextTensorId=function(){return t.nextTensorId++},t.prototype.nextVariableId=function(){return t.nextVariableId++},t.prototype.clone=function(t){var e=this.makeTensorFromDataId(t.dataId,t.shape,t.dtype);return this.addTapeNode(this.state.activeScope.name,{x:t},[e],function(t){return{x:function(){return t.toFloat()}}},[]),e},t.prototype.runKernel=function(t,e,r,n,o){return this.runKernelFunc(null,e,null,t,r,n,o)},t.prototype.shouldCheckForMemLeaks=function(){return this.ENV.getBool("IS_TEST")},t.prototype.checkKernelForMemLeak=function(t,e,r){var n=this.backend.numDataIds(),o=0,r=(r.forEach(function(t){o+="complex64"===t.dtype?3:1}),this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]),n=n-e-o-r;if(0<n)throw new Error("Backend '"+this.backendName+"' has an internal memory leak ("+n+" data ids) after running '"+t+"'")},t.prototype.runKernelFunc=function(r,n,t,o,i,a,s){var e,u=this,c=(void 0===a&&(a=[]),void 0===s&&(s=[]),[]),l=this.isTapeOn();null==o&&(o=null!=this.state.activeScope?this.state.activeScope.name:"");function h(t){l&&(c=t.map(function(t){return u.keep(u.clone(t))}))}var p=this.state.numBytes,d=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);var f,v=Z(o,this.backendName),m=null!=v?function(){var t=u.backend.numDataIds(),e=(f=v.kernelFunc({inputs:n,attrs:i,backend:u.backend}),Array.isArray(f)?f:[f]),t=(u.shouldCheckForMemLeaks()&&u.checkKernelForMemLeak(o,t,e),e.map(function(t){var e=t.dataId;return u.makeTensorFromDataId(e,t.shape,t.dtype)})),e=t.filter(function(t,e){return s[e]});return h((a||[]).slice().concat(e)),t}:function(){var t=u.backend.numDataIds(),e=(f=u.tidy(function(){return r(u.backend,h)}),Array.isArray(f)?f:[f]);return u.shouldCheckForMemLeaks()&&u.checkKernelForMemLeak(o,t,e),e};return this.scopedRun(function(){return u.state.kernelDepth++},function(){return u.state.kernelDepth--},function(){e=u.ENV.getBool("DEBUG")?u.profiler.profileKernel(o,n,function(){return m()}):m()}),l&&this.addTapeNode(o,n,e,t,c),this.state.profiling&&this.state.activeProfile.kernels.push({name:o,bytesAdded:this.state.numBytes-p,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-d,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(n).map(function(t){return n[t].shape}),outputShapes:e.map(function(t){return t.shape})}),Array.isArray(f)?e:e[0]},t.prototype.makeTensor=function(t,e,r,n){if(null==t)throw new Error("Values passed to engine.makeTensor() are null");n=n||this.backend;var o=t,t=("string"===(r=r||"float32")&&Rt(t[0])&&(o=t.map(function(t){return Wt(t)})),n.write(o,e,r)),e=new re(e,r,t,this.nextTensorId());return this.incRef(e,n),"string"===r&&(n=this.state.tensorInfo.get(t),r=It(o),this.state.numBytes+=r-n.bytes,n.bytes=r),e},t.prototype.makeTensorFromDataId=function(t,e,r,n){e=new re(e,r=r||"float32",t,this.nextTensorId());return this.incRef(e,n),e},t.prototype.makeVariable=function(t,e,r,n){void 0===e&&(e=!0),r=r||this.nextVariableId().toString(),null!=n&&n!==t.dtype&&(t=t.asType(n));n=new ie(t,e,r,this.nextTensorId());if(null!=this.state.registeredVariables[n.name])throw new Error("Variable with name "+n.name+" was already registered");return this.state.registeredVariables[n.name]=n,this.incRef(n,this.backend),n},t.prototype.incRef=function(t,e){var r=this.state.tensorInfo.has(t.dataId)?this.state.tensorInfo.get(t.dataId).refCount:0;this.state.numTensors++,"string"===t.dtype&&this.state.numStringTensors++,0===r&&(this.state.numDataBuffers++,r=0,"complex64"!==t.dtype&&"string"!==t.dtype&&(r=t.size*_t(t.dtype)),this.state.tensorInfo.set(t.dataId,{backend:e||this.backend,dtype:t.dtype,shape:t.shape,bytes:r,refCount:0}),this.state.numBytes+=r),this.state.tensorInfo.get(t.dataId).refCount++,t instanceof ie||this.track(t)},t.prototype.disposeTensor=function(t){var e;this.state.tensorInfo.has(t.dataId)&&(this.state.numTensors--,"string"===t.dtype&&this.state.numStringTensors--,(e=this.state.tensorInfo.get(t.dataId)).refCount<=1?("complex64"!==t.dtype&&(this.state.numBytes-=e.bytes),this.state.numDataBuffers--,e.backend.disposeData(t.dataId),this.state.tensorInfo.delete(t.dataId)):this.state.tensorInfo.get(t.dataId).refCount--)},t.prototype.disposeVariables=function(){for(var t in this.state.registeredVariables){t=this.state.registeredVariables[t];this.disposeVariable(t)}},t.prototype.disposeVariable=function(t){this.disposeTensor(t),null!=this.state.registeredVariables[t.name]&&delete this.state.registeredVariables[t.name]},t.prototype.memory=function(){var t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,0<this.state.numStringTensors&&(t.unreliable=!0,null==t.reasons&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t},t.prototype.profile=function(n){return y(this,void 0,void 0,function(){var e,r;return w(this,function(t){return this.state.profiling=!0,e=this.state.numBytes,r=this.state.numTensors,this.state.activeProfile.kernels=[],this.state.activeProfile.result=n(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max.apply(Math,this.state.activeProfile.kernels.map(function(t){return t.totalBytesSnapshot})),this.state.activeProfile.newBytes=this.state.numBytes-e,this.state.activeProfile.newTensors=this.state.numTensors-r,[2,this.state.activeProfile]})})},t.prototype.isTapeOn=function(){return 0<this.state.gradientDepth&&0===this.state.kernelDepth},t.prototype.addTapeNode=function(t,e,n,r,o){var i=this,e={id:this.state.nextTapeNodeId++,kernelName:t,inputs:e,outputs:n,saved:o},t=J.get(t);null!=(r=null!=t?t.gradFunc:r)&&(e.gradient=function(t){return t=t.map(function(t,e){var r;return null==t?(r=Bt((e=n[e]).size,e.dtype),i.makeTensor(r,e.shape,e.dtype)):t}),r(1<t.length?t:t[0],o)}),this.state.activeTape.push(e)},t.prototype.keep=function(t){return t.kept=!0,t},t.prototype.startTape=function(){0===this.state.gradientDepth&&(this.state.activeTape=[]),this.state.gradientDepth++},t.prototype.endTape=function(){this.state.gradientDepth--},t.prototype.startScope=function(t){var e={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(e.name=t),this.state.scopeStack.push(e),this.state.activeScope=e},t.prototype.endScope=function(t){for(var e=this,t=he(t),r=new Set(t.map(function(t){return t.id})),n=0;n<this.state.activeScope.track.length;n++){var o=this.state.activeScope.track[n];o.kept||r.has(o.id)||o.dispose()}var i=this.state.scopeStack.pop();this.state.activeScope=0===this.state.scopeStack.length?null:this.state.scopeStack[this.state.scopeStack.length-1],t.forEach(function(t){t.kept||t.scopeId!==i.id||e.track(t)})},t.prototype.gradients=function(t,i,u,e){var c=this;if(void 0===e&&(e=!1),k(0<i.length,function(){return"gradients() received an empty list of xs."}),null!=u&&"float32"!==u.dtype)throw new Error("dy must have 'float32' dtype, but has '"+u.dtype+"'");var l=this.scopedRun(function(){return c.startTape()},function(){return c.endTape()},function(){return c.tidy("forward",t)}),h=(k(l instanceof re,function(){return"The result y returned by f() must be a tensor."}),((t,e,r)=>{for(var n={},o={},i=0;i<e.length;i++)n[e[i].id]=!0;for(i=0;i<t.length;i++){var a=(d=t[i]).inputs;for(p in a){for(var s=a[p],u=!1,c=0;c<e.length;c++)if(n[s.id]){d.outputs.forEach(function(t){return n[t.id]=!0}),o[d.id]=u=!0;break}if(u)break}}for(var l={},h=(l[r.id]=!0,{}),i=t.length-1;0<=i;i--)for(a=(d=t[i]).inputs,c=0;c<d.outputs.length;c++)if(l[d.outputs[c].id]){for(var p in a)l[a[p].id]=!0,h[d.id]=!0;break}var d,f=[];for(i=0;i<t.length;i++)if(o[(d=t[i]).id]&&h[d.id]){var v={};for(p in d.inputs){var m=d.inputs[p];n[m.id]&&(v[p]=m)}var g=Object.assign({},d);g.inputs=v,g.outputs=d.outputs,f.push(g)}return f})(this.state.activeTape,i,l));if(!e&&0===h.length&&0<i.length)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",function(){for(var t,e={},a=(e[l.id]=u??(o=Ot(F(t=l.shape),"float32"),E.makeTensor(o,t,"float32")),e),s=h,r=function(t){var o=s[t],e=[];if(o.outputs.forEach(function(t){t=a[t.id];e.push(null!=t?t:null)}),null==o.gradient)throw new Error("Cannot compute gradient: gradient function not found for "+o.kernelName+".");function r(t){if(!(t in i))throw new Error("Cannot backprop through input "+t+". Available gradients found: "+Object.keys(i)+".");var e=c.tidy(function(){return i[t]()});if("float32"!==e.dtype)throw new Error("Error in gradient for op "+o.kernelName+". The gradient of input "+t+" must have 'float32' dtype, but has '"+e.dtype+"'");var r,n=o.inputs[t];if(!lt(e.shape,n.shape))throw new Error("Error in gradient for op "+o.kernelName+". The gradient of input '"+t+"' has shape '"+e.shape+"', which does not match the shape of the input '"+n.shape+"'");null==a[n.id]?a[n.id]=e:(r=a[n.id],a[n.id]=r.add(e),r.dispose())}var n,i=o.gradient(e);for(n in o.inputs)r(n)},n=s.length-1;0<=n;n--)r(n);var o=i.map(function(t){return e[t.id]});return 0===c.state.gradientDepth&&(c.state.activeTape.forEach(function(t){for(var e=0,r=t.saved;e<r.length;e++)r[e].dispose()}),c.state.activeTape=null),{value:l,grads:o}})},t.prototype.customGrad=function(i){var e=this;return k(Dt(i),function(){return"The f passed in customGrad(f) must be a function."}),function(){for(var n,o=[],t=0;t<arguments.length;t++)o[t]=arguments[t];k(o.every(function(t){return t instanceof re}),function(){return"The args passed in customGrad(f)(x1, x2,...) must all be tensors"});var r={};return o.forEach(function(t,e){r[e]=t}),e.runKernelFunc(function(t,e){return k((n=i.apply(void 0,o.concat([e]))).value instanceof re,function(){return"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"}),k(Dt(n.gradFunc),function(){return"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."}),n.value},r,function(t,e){var t=n.gradFunc(t,e),e=Array.isArray(t)?t:[t],r=(k(e.length===o.length,function(){return"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."}),k(e.every(function(t){return t instanceof re}),function(){return"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors."}),{});return e.forEach(function(t,e){r[e]=function(){return t}}),r})}},t.prototype.readSync=function(t){return this.state.tensorInfo.get(t).backend.readSync(t)},t.prototype.read=function(t){return this.state.tensorInfo.get(t).backend.read(t)},t.prototype.time=function(n){return y(this,void 0,void 0,function(){var e,r;return w(this,function(t){switch(t.label){case 0:return e=Lt(),[4,this.backend.time(n)];case 1:return(r=t.sent()).wallMs=Lt()-e,[2,r]}})})},t.prototype.track=function(t){return null!=this.state.activeScope&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t},Object.defineProperty(t.prototype,"registeredVariables",{get:function(){return this.state.registeredVariables},enumerable:!0,configurable:!0}),t.prototype.reset=function(){for(var t in this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new ve,this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null},t.nextTensorId=0,t.nextVariableId=0,t),E=(null==(fe=(()=>{if(null==pe){var t=void 0;if(typeof window<"u")t=window;else if(typeof global<"u")t=global;else if(typeof process<"u")t=process;else{if("u"<typeof self)throw new Error("Could not find a global object");t=self}pe=t}return pe})())._tfengine&&(de=new X(fe),fe._tfengine=new me(de)),de=fe._tfengine.ENV,x=de,te=function(){return fe._tfengine},fe._tfengine);function t(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new ve}function ge(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null}}function ye(){return typeof window<"u"&&null!=window.document||typeof WorkerGlobalScope<"u"}var xe=x;xe.registerFlag("DEBUG",function(){return!1},function(t){t&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")}),xe.registerFlag("IS_BROWSER",ye),xe.registerFlag("IS_NODE",function(){return typeof process<"u"&&void 0!==process.versions&&void 0!==process.versions.node}),xe.registerFlag("IS_CHROME",function(){return typeof navigator<"u"&&null!=navigator&&null!=navigator.userAgent&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor)}),xe.registerFlag("PROD",function(){return!1}),xe.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",function(){return xe.getBool("DEBUG")}),xe.registerFlag("DEPRECATION_WARNINGS_ENABLED",function(){return!0}),xe.registerFlag("IS_TEST",function(){return!1});var be,we,Ce,Ee={},Se={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function _e(t,e){Ee[t]=e}function Ie(t){t in Ee||(Ee[t]=(e=>{if(1!==e&&2!==e)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");var t=(()=>{if(typeof OffscreenCanvas<"u"&&2===e)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")})();return t.addEventListener("webglcontextlost",function(t){t.preventDefault(),delete Ee[e]},!1),1===e?t.getContext("webgl",Se)||t.getContext("experimental-webgl",Se):t.getContext("webgl2",Se)})(t));var e=Ee[t];return e.isContextLost()?(delete Ee[t],Ie(t)):(e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.BLEND),e.disable(e.DITHER),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SAMPLE_COVERAGE),e.enable(e.SCISSOR_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),Ee[t])}function Re(t){t=F(t);return dt(Math.ceil(t/4))}function ke(t,e){return[Math.max(1,Math.ceil(e/2)),Math.max(1,Math.ceil(t/2))]}function Te(t,e){var r,n,o,i,a,s,u,c,l=t,l=(2===x.getNumber("WEBGL_VERSION")?(r=l.R32F,n=l.R16F,o=l.RGBA16F,i=l.RGBA32F,a=l.RED,s=4,u=1,c=l.HALF_FLOAT,l):(r=t.RGBA,i=l.RGBA,a=o=n=t.RGBA,u=s=4,c=null!=e?e.HALF_FLOAT_OES:null,t)).FLOAT;return{internalFormatFloat:r,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:o,internalFormatPackedFloat:i,textureFormatFloat:a,downloadTextureFormat:t.RGBA,downloadUnpackNumChannels:s,defaultNumChannels:u,textureTypeHalfFloat:c,textureTypeFloat:l}}function l(t,e,r){r=r();if(e&&(t=(e=t).getError())!==e.NO_ERROR)throw new Error("WebGL Error: "+De(e,t));return r}function Ae(t){return!!(x.getBool("WEBGL_RENDER_FLOAT32_ENABLED")||0===t||5.96e-8<Math.abs(t)&&Math.abs(t)<65504)}function De(t,e){switch(e){case t.NO_ERROR:return"NO_ERROR";case t.INVALID_ENUM:return"INVALID_ENUM";case t.INVALID_VALUE:return"INVALID_VALUE";case t.INVALID_OPERATION:return"INVALID_OPERATION";case t.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case t.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case t.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return"Unknown error code "+e}}function Fe(t,e,r){return er(t,e,function(){return t.getExtension(r)},'Extension "'+r+'" not supported on this browser.')}function Ne(t,e,r){var n=er(t,e,function(){return t.createShader(t.VERTEX_SHADER)},"Unable to create vertex WebGLShader.");if(l(t,e,function(){return t.shaderSource(n,r)}),l(t,e,function(){return t.compileShader(n)}),!1===t.getShaderParameter(n,t.COMPILE_STATUS))throw console.log(t.getShaderInfoLog(n)),new Error("Failed to compile vertex shader.");return n}function Pe(t,e,r){var n=er(t,e,function(){return t.createShader(t.FRAGMENT_SHADER)},"Unable to create fragment WebGLShader.");if(l(t,e,function(){return t.shaderSource(n,r)}),l(t,e,function(){return t.compileShader(n)}),!1===t.getShaderParameter(n,t.COMPILE_STATUS))throw((t,e)=>{if(null==(r=Be.exec(e)))return console.log("Couldn't parse line number in error: "+e),console.log(t);for(var r=+r[1],n=(t=t.split(`
`)).length.toString().length+2,o=t.map(function(t,e){return ft((e+1).toString(),n)+t}),i=0,a=0;a<o.length;a++)i=Math.max(o[a].length,i);var t=o.slice(0,r-1),s=o.slice(r-1,r),r=o.slice(r);console.log(t.join(`
`)),console.log(e.split(`
`)[0]),console.log("%c "+ft(s[0],i),"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(r.join(`
`))})(r,t.getShaderInfoLog(n)),new Error("Failed to compile fragment shader.");return n}(Yr=be=be||{})[Yr.DENSE=0]="DENSE",Yr[Yr.SHARED_BATCH=1]="SHARED_BATCH",(Zr=we=we||{})[Zr.RENDER=0]="RENDER",Zr[Zr.UPLOAD=1]="UPLOAD",Zr[Zr.PIXELS=2]="PIXELS",Zr[Zr.DOWNLOAD=3]="DOWNLOAD",(tn=Ce=Ce||{})[tn.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",tn[tn.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",tn[tn.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",tn[tn.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",tn[tn.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16";var Me,Oe,Be=/ERROR: [0-9]+:([0-9]+):/g;function Le(t,e){return er(t,e,function(){return t.createProgram()},"Unable to create WebGLProgram.")}function ze(t,e,r){if(l(t,e,function(){return t.linkProgram(r)}),!1===t.getProgramParameter(r,t.LINK_STATUS))throw console.log(t.getProgramInfoLog(r)),new Error("Failed to link vertex and fragment shaders.")}function We(t,e,r){if(l(t,e,function(){return t.validateProgram(r)}),!1===t.getProgramParameter(r,t.VALIDATE_STATUS))throw console.log(t.getProgramInfoLog(r)),new Error("Shader program validation failed.")}function Ue(t,e,r){var n=er(t,e,function(){return t.createBuffer()},"Unable to create WebGLBuffer");return l(t,e,function(){return t.bindBuffer(t.ARRAY_BUFFER,n)}),l(t,e,function(){return t.bufferData(t.ARRAY_BUFFER,r,t.STATIC_DRAW)}),n}function Ve(t,e,r){var n=er(t,e,function(){return t.createBuffer()},"Unable to create WebGLBuffer");return l(t,e,function(){return t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n)}),l(t,e,function(){return t.bufferData(t.ELEMENT_ARRAY_BUFFER,r,t.STATIC_DRAW)}),n}function Ge(t,e){return er(t,e,function(){return t.createTexture()},"Unable to create WebGLTexture.")}function He(t,e){var r,n=x.getNumber("WEBGL_MAX_TEXTURE_SIZE");if(t<=0||e<=0)throw r="["+t+"x"+e+"]",new Error("Requested texture size "+r+" is invalid.");if(n<t||n<e)throw r="["+t+"x"+e+"]",new Error("Requested texture size "+r+" greater than WebGL maximum on this browser / GPU ["+n+"x"+n+"].")}function qe(t,e){return er(t,e,function(){return t.createFramebuffer()},"Unable to create WebGLFramebuffer.")}function je(t,e,r,n,o,i,a,s){var u=t.getAttribLocation(r,n);return-1!==u&&(l(t,e,function(){return t.bindBuffer(t.ARRAY_BUFFER,o)}),l(t,e,function(){return t.vertexAttribPointer(u,i,t.FLOAT,!1,a,s)}),l(t,e,function(){return t.enableVertexAttribArray(u)}),!0)}function Ke(t,e,r,n){rr(t,n),l(t,e,function(){return t.activeTexture(t.TEXTURE0+n)}),l(t,e,function(){return t.bindTexture(t.TEXTURE_2D,r)})}function Xe(t,e,r,n){return er(t,e,function(){return t.getUniformLocation(r,n)},'uniform "'+n+'" not present in program.')}function $e(t,e,r){return t.getUniformLocation(e,r)}function Ye(t,e,r,n,o,i){l(t,e,function(){return Ke(t,e,n,i)}),l(t,e,function(){return t.uniform1i(o,i)})}function Qe(t,e,r,n){l(t,e,function(){return t.bindFramebuffer(t.FRAMEBUFFER,n)}),l(t,e,function(){return t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0)})}function Je(t,e,r){l(t,e,function(){return t.bindFramebuffer(t.FRAMEBUFFER,r)}),l(t,e,function(){return t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,null,0)})}function Ze(t){var e=t.checkFramebufferStatus(t.FRAMEBUFFER);if(e!==t.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+tr(t,e))}function tr(t,e){switch(e){case t.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case t.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case t.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case t.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return"unknown error "+e}}function er(t,e,r,n){t=l(t,e,function(){return r()});if(null==t)throw new Error(n);return t}function rr(t,e){var r=t.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,e=e+t.TEXTURE0;if(e<t.TEXTURE0||r<e)throw new Error("textureUnit must be in [gl.TEXTURE0, gl.TEXTURE"+r+"].")}function nr(t,e){return F(t.slice(0,t.length-(e=void 0===e?2:e)))}function or(t){if(0===t.length)throw Error("Cannot get rows and columns of an empty shape array.");return[1<t.length?t[t.length-2]:1,t[t.length-1]]}function ir(t){var e=[1,1,1];return e=0===t.length||1===t.length&&1===t[0]?e:[nr(t)].concat(or(t))}function ar(r,t){void 0===t&&(t=!1);var e,n,o=x.getNumber("WEBGL_MAX_TEXTURE_SIZE"),i=(2!==(r=t&&(o*=2,1===(r=r.map(function(t,e){return e>=r.length-2?it(r[e]):r[e]})).length)?[2,r[0]]:r).length&&(i=yt(r),r=i.newShape),F(r));return r.length<=1&&i<=o?[1,i]:2===r.length&&r[0]<=o&&r[1]<=o?r:3===r.length&&r[0]*r[1]<=o&&r[2]<=o?[r[0]*r[1],r[2]]:3===r.length&&r[0]<=o&&r[1]*r[2]<=o?[r[0],r[1]*r[2]]:4===r.length&&r[0]*r[1]*r[2]<=o&&r[3]<=o?[r[0]*r[1]*r[2],r[3]]:4===r.length&&r[0]<=o&&r[1]*r[2]*r[3]<=o?[r[0],r[1]*r[2]*r[3]]:t?(o=nr(r),n=t=2,r.length&&(t=(e=or(r))[0],n=e[1]),dt(i=o*(t/2)*(n/2)).map(function(t){return 2*t})):dt(i)}function sr(t){return t%2==0}function ur(t,e){if(lt(t=t.slice(-2),e=e.slice(-2))||!t.length||!e.length||0===t[0]||0===t[1]||0===e[0]||0===e[1])return!0;if(t.length!==e.length){var r=t.slice(-1)[0],n=e.slice(-1)[0];if(r===n||sr(r)&&sr(n)&&(1===t[0]||1===e[0]))return!0}return t[1]===e[1]&&sr(t[0])&&sr(e[0])}function cr(t){return null==Me&&(t=Ie(t),Me=t.getParameter(t.MAX_TEXTURE_SIZE)),Me}function lr(t){return null==Oe&&(t=Ie(t),Oe=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)),Math.min(16,Oe)}function hr(t){var e;return 0===t?0:pr(e=Ie(t),"EXT_disjoint_timer_query_webgl2")&&2===t?2:pr(e,"EXT_disjoint_timer_query")?1:0}function pr(t,e){return null!=t.getExtension(e)}function dr(t){try{if(null!=Ie(t))return!0}catch{}return!1}function fr(t){if(0===t)return!1;var e=Ie(t);if(1===t){if(!pr(e,"OES_texture_float"))return!1}else if(!pr(e,"EXT_color_buffer_float"))return!1;return mr(e)}function vr(t){var e,r,n,o;return 0!==t&&(e=Ie(t),1!==t?pr(e,"EXT_color_buffer_float")?mr(e):!!pr(e,"EXT_color_buffer_half_float")&&(t=e.getExtension("EXT_color_buffer_half_float"),t=Te(r=e,t),n=r.createTexture(),r.bindTexture(r.TEXTURE_2D,n),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatHalfFloat,1,1,0,t.textureFormatFloat,t.textureTypeHalfFloat,null),t=r.createFramebuffer(),r.bindFramebuffer(r.FRAMEBUFFER,t),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,n,0),o=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE,r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(n),r.deleteFramebuffer(t),o):!!pr(e,"OES_texture_float")&&!!pr(e,"WEBGL_color_buffer_float")&&mr(e))}function mr(t){var e=Te(t),r=t.createTexture(),e=(t.bindTexture(t.TEXTURE_2D,r),t.texImage2D(t.TEXTURE_2D,0,e.internalFormatFloat,1,1,0,e.textureFormatFloat,e.textureTypeFloat,null),t.createFramebuffer()),n=(t.bindFramebuffer(t.FRAMEBUFFER,e),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0),t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE);return t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteTexture(r),t.deleteFramebuffer(e),n}function gr(t){return 2===t&&null!=Ie(t).fenceSync}var yr=Object.freeze({callAndCheck:l,canBeRepresented:Ae,getWebGLErrorMessage:De,getExtensionOrThrow:Fe,createVertexShader:Ne,createFragmentShader:Pe,createProgram:Le,linkProgram:ze,validateProgram:We,createStaticVertexBuffer:Ue,createStaticIndexBuffer:Ve,getNumChannels:function(){return 2===x.getNumber("WEBGL_VERSION")?1:4},createTexture:Ge,validateTextureSize:He,createFramebuffer:qe,bindVertexBufferToProgramAttribute:je,bindTextureUnit:Ke,unbindTextureUnit:function(t,e,r){rr(t,r),l(t,e,function(){return t.activeTexture(t.TEXTURE0+r)}),l(t,e,function(){return t.bindTexture(t.TEXTURE_2D,null)})},getProgramUniformLocationOrThrow:Xe,getProgramUniformLocation:$e,bindTextureToProgramUniformSampler:Ye,bindCanvasToFramebuffer:function(t,e){l(t,e,function(){return t.bindFramebuffer(t.FRAMEBUFFER,null)}),l(t,e,function(){return t.viewport(0,0,t.canvas.width,t.canvas.height)}),l(t,e,function(){return t.scissor(0,0,t.canvas.width,t.canvas.height)})},bindColorTextureToFramebuffer:Qe,unbindColorTextureFromFramebuffer:Je,validateFramebuffer:Ze,getFramebufferErrorMessage:tr,getBatchDim:nr,getRowsCols:or,getShapeAs3D:ir,getTextureShapeFromLogicalShape:ar,isReshapeFree:ur,getWebGLMaxTextureSize:cr,resetMaxTextureSize:function(){Me=null},resetMaxTexturesInShader:function(){Oe=null},getMaxTexturesInShader:lr,getWebGLDisjointQueryTimerVersion:hr,hasExtension:pr,isWebGLVersionEnabled:dr,isCapableOfRenderingToFloatTexture:fr,isDownloadFloatTextureEnabled:vr,isWebGLFenceEnabled:gr}),e=x;function xr(t){x.getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(t+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}function R(t,e){return E.tidy(t,e)}function br(t){he(t).forEach(function(t){return t.dispose()})}function wr(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];x.getBool("IS_TEST")||console.warn.apply(console,t)}function Cr(t,e){var r=t;if(St(t))return"string"===e?[]:[t.length];if(!Array.isArray(t))return[];for(var n=[];Array.isArray(r)||St(r)&&"string"!==e;)n.push(r.length),r=r[0];return Array.isArray(t)&&x.getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&function t(e,r,n){if(n=n||[],!Array.isArray(e)&&!St(e))return k(0===r.length,function(){return"Element arr["+n.join("][")+"] is a primitive, but should be an array/TypedArray of "+r[0]+" elements"});k(0<r.length,function(){return"Element arr["+n.join("][")+"] should be a primitive, but is an array of "+e.length+" elements"}),k(e.length===r[0],function(){return"Element arr["+n.join("][")+"] should have "+r[0]+" elements, but has "+e.length+" elements"});for(var o=r.slice(1),i=0;i<e.length;++i)t(e[i],o,n.concat(i))}(t,n,[]),n}function Er(t,e,r,n){if(null!=t&&("numeric"!==t&&t!==e||"numeric"===t&&"string"===e))throw new Error("Argument '"+r+"' passed to '"+n+"' must be "+t+" tensor, but got "+e+" tensor")}function S(t,e,r,n){if(void 0===n&&(n="numeric"),t instanceof re)return Er(n,t.dtype,e,r),t;var o=At(t);if(Er(n,o="string"!==o&&0<=["bool","int32","float32"].indexOf(n)?n:o,e,r),null==t||!St(t)&&!Array.isArray(t)&&"number"!=typeof t&&"boolean"!=typeof t&&"string"!=typeof t)throw n=null==t?"null":t.constructor.name,new Error("Argument '"+e+"' passed to '"+r+"' must be a Tensor or TensorLike, but got '"+n+"'");e=Cr(t,o),St(t)||Array.isArray(t)||(t=[t]),r="string"!==o?Pt(t,o,x.getBool("DEBUG")):ct(t,[],!0);return E.makeTensor(r,e,o)}function Sr(t,r,n,e){if(void 0===e&&(e="numeric"),Array.isArray(t))return t.map(function(t,e){return S(t,r+"["+e+"]",n)},e);throw new Error("Argument "+r+" passed to "+n+" must be a `Tensor[]` or `TensorLike[]`")}function _r(t,e){for(var r=0;r<t.length;++r)if(t[t.length-r-1]!==e-1-r)return!1;return!0}function Ir(t,e,r){for(var n=t.length+e.length,o=[],i=0,a=0,s=0;s<n;s++)-1===r.indexOf(s)?o.push(t[i++]):o.push(e[a++]);return o}function Rr(e,t){for(var r=[],n=e.length,o=0;o<n;o++)-1===t.indexOf(o)&&r.push(e[o]);return[r,t.map(function(t){return e[t]})]}function kr(t,e){return Ir(t,e.map(function(t){return 1}),e)}function Tr(t,e,r){k(_r(e,r),function(){return t+" supports only inner-most axes for now. Got axes "+e+" and rank-"+r+" input."})}function Ar(t,e){if(_r(t,e))return null;for(var r=[],n=0;n<e;++n)-1===t.indexOf(n)&&r.push(n);return t.forEach(function(t){return r.push(t)}),r}function Dr(t){return t.map(function(t,e){return[e,t]}).sort(function(t,e){return t[1]-e[1]}).map(function(t){return t[0]})}function Fr(t,e){for(var r=[],n=e-t;n<e;++n)r.push(n);return r}function Nr(t,n){var o=t[0].length,i=(t.forEach(function(t,e){k(t.length===o,function(){return"Error in concat"+o+"D: rank of tensors["+e+"] must be the same as the rank of the rest ("+o+")"})}),k(0<=n&&n<o,function(){return"Error in concat"+o+"D: axis must be between 0 and "+(o-1)+"."}),t[0]);t.forEach(function(t,e){for(var r=0;r<o;r++)k(r===n||t[r]===i[r],function(){return"Error in concat"+o+"D: Shape of tensors["+e+"] ("+t+") does not match the shape of the rest ("+i+") along the non-concatenated axis "+e+"."})})}function Pr(t,e){for(var r=t[0].slice(),n=1;n<t.length;n++)r[e]+=t[n][e];return r}function n(t){var e=Object.keys(t);if(1!==e.length)throw new Error("Please provide an object with a single key (operation name) mapping to a function. Got an object with "+e.length+" keys.");function r(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];E.startScope(n);try{var r=o.apply(void 0,t);return r instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),E.endScope(r),r}catch(t){throw E.endScope(null),t}}var n=e[0],o=t[n];n.endsWith("_")&&(n=n.substring(0,n.length-1));return Object.defineProperty(r,"name",{value:n,configurable:!0}),r}e.registerFlag("HAS_WEBGL",function(){return 0<e.getNumber("WEBGL_VERSION")}),e.registerFlag("WEBGL_VERSION",function(){return dr(2)?2:dr(1)?1:0}),e.registerFlag("WEBGL_BUFFER_SUPPORTED",function(){return 2===e.get("WEBGL_VERSION")}),e.registerFlag("WEBGL_CPU_FORWARD",function(){return!0}),e.registerFlag("WEBGL_FORCE_F16_TEXTURES",function(){return!1}),e.registerFlag("WEBGL_PACK",function(){return e.getBool("HAS_WEBGL")}),e.registerFlag("WEBGL_PACK_NORMALIZATION",function(){return e.getBool("WEBGL_PACK")}),e.registerFlag("WEBGL_PACK_CLIP",function(){return e.getBool("WEBGL_PACK")}),e.registerFlag("WEBGL_PACK_DEPTHWISECONV",function(){return!1}),e.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",function(){return e.getBool("WEBGL_PACK")}),e.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",function(){return e.getBool("WEBGL_PACK")}),e.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",function(){return e.getBool("WEBGL_PACK")}),e.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",function(){return e.getBool("WEBGL_PACK")}),e.registerFlag("WEBGL_PACK_REDUCE",function(){return e.getBool("WEBGL_PACK")}),e.registerFlag("WEBGL_LAZILY_UNPACK",function(){return e.getBool("WEBGL_PACK")}),e.registerFlag("WEBGL_CONV_IM2COL",function(){return e.getBool("WEBGL_PACK")}),e.registerFlag("WEBGL_MAX_TEXTURE_SIZE",function(){return cr(e.getNumber("WEBGL_VERSION"))}),e.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",function(){return lr(e.getNumber("WEBGL_VERSION"))}),e.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",function(){var t=e.getNumber("WEBGL_VERSION");return 0===t?0:hr(t)}),e.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",function(){return 0<e.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")&&(t=navigator.userAgent||navigator.vendor||window.opera,!(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(t)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(t.substr(0,4))));var t}),e.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",function(){return fr(e.getNumber("WEBGL_VERSION"))}),e.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",function(){return!e.getBool("WEBGL_FORCE_F16_TEXTURES")&&e.getBool("WEBGL_RENDER_FLOAT32_CAPABLE")}),e.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",function(){return vr(e.getNumber("WEBGL_VERSION"))}),e.registerFlag("WEBGL_FENCE_API_ENABLED",function(){return gr(e.getNumber("WEBGL_VERSION"))}),e.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",function(){return e.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0});var ee=xr,Mr=n({complex_:function(t,e){var r=S(t,"real","complex"),n=S(e,"imag","complex");return b(r.shape,n.shape,"real and imag shapes, "+r.shape+" and "+n.shape+", must match in call to tf.complex()."),E.runKernelFunc(function(t){return t.complex(r,n)},{$real:r,$imag:n})}}),Or=n({real_:function(t){var e=S(t,"input","real");return E.runKernelFunc(function(t){return t.real(e)},{$input:e})}}),Br=n({imag_:function(t){var e=S(t,"input","imag");return E.runKernelFunc(function(t){return t.imag(e)},{$input:e})}});function Lr(t,e,r){return zr(t,e,Cr(t,r),r)}function zr(t,e,r,n){if("complex64"===(n=null==n?At(t):n))throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(!St(t)&&!Array.isArray(t)&&"number"!=typeof t&&"boolean"!=typeof t&&"string"!=typeof t)throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(null!=e){zt(e);var o=F(e),i=F(r);k(o===i,function(){return"Based on the provided shape, ["+e+"], the tensor should have "+o+" values but has "+i});for(var a=0;a<r.length;++a){var s=a!==r.length-1||r[a]!==F(e.slice(a));k(r[a]===e[a]||!s,function(){return"Error creating a new Tensor. Inferred shape ("+r+") does not match the provided shape ("+e+"). "})}}return St(t)||Array.isArray(t)||(t=[t]),e=e||r,t="string"!==n?Pt(t,n,x.getBool("DEBUG")):ct(t,[],!0),E.makeTensor(t,e,n)}function T(t,e){if((St(t)&&"string"!==e||Array.isArray(t))&&"complex64"!==e)throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if("string"!==e||!St(t)||t instanceof Uint8Array)return zr(t,[],[],e);throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.")}function Wr(t,e){ut(t);var r=Cr(t,e);if(1!==r.length)throw new Error("tensor1d() requires values to be a flat/TypedArray");return zr(t,null,r,e)}function Ur(t,e,r){if(ut(t),null!=e&&2!==e.length)throw new Error("tensor2d() requires shape to have two numbers");var n=Cr(t,r);if(2!==n.length&&1!==n.length)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(1===n.length&&null==e)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return zr(t,e,n,r)}function Vr(t,e,r){if(ut(t),null!=e&&3!==e.length)throw new Error("tensor3d() requires shape to have three numbers");var n=Cr(t,r);if(3!==n.length&&1!==n.length)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(1===n.length&&null==e)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return zr(t,e,n,r)}function Gr(t,e,r){if(ut(t),null!=e&&4!==e.length)throw new Error("tensor4d() requires shape to have four numbers");var n=Cr(t,r);if(4!==n.length&&1!==n.length)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(1===n.length&&null==e)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return zr(t,e,n,r)}function Hr(t,e){var r,n;return"complex64"===(e=void 0===e?"float32":e)?(n=Hr(t,"float32"),r=g(t,"float32"),Mr(n,r)):(n=Ot(F(t),e),E.makeTensor(n,t,e))}function g(t,e){var r,n;return"complex64"===(e=void 0===e?"float32":e)?(n=g(t,"float32"),r=g(t,"float32"),Mr(n,r)):(n=Bt(F(t),e),E.makeTensor(n,t,e))}function qr(e,r,n){return E.runKernelFunc(function(t){return t.fill(e,r,n)},{})}function jr(t,e,r,n){if(void 0===n&&(n="float32"),0===(r=void 0===r?1:r))throw new Error("Cannot have a step of zero");if(t===e||t<e&&r<0||e<t&&1<r)return g([0],n);var o=Bt(Math.abs(Math.ceil((e-t)/r)),n);e<t&&1===r&&(r=-1),o[0]=t;for(var i=1;i<o.length;i++)o[i]=o[i-1]+r;return Wr(o,n)}var Kr=n({onesLike_:function(t){var e,r=S(t,"x","onesLike");return"complex64"===r.dtype?(t=Kr(Or(r)),e=h(Br(r)),Mr(t,e)):E.runKernelFunc(function(t){return t.onesLike(r)},{$x:r},function(t,e){return{$x:function(){return h(t)}}})}}),h=n({zerosLike_:function(t){var e=S(t,"x","zerosLike");return E.runKernelFunc(function(t){return t.zerosLike(e)},{$x:e},function(t,e){return{$x:function(){return h(t)}}})}}),Xr=n({concat_:function(t,r){void 0===r&&(r=0),k(1<=t.length,function(){return"Pass at least one tensor to concat"});var n,e,o=Sr(t,"tensors","concat"),t=("complex64"===o[0].dtype&&o.forEach(function(t){if("complex64"!==t.dtype)throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype `+t.dtype+". ")}),r=gt(r,o[0].shape)[0],Pr(o.map(function(t){return t.shape}),r));return 0===F(t)?Lr([],t):1===(o=o.filter(function(t){return 0<t.size})).length?o[0]:(Nr(n=o.map(function(t){return t.shape}),r),t=o,e={axis:r},E.runKernelFunc(function(t){return t.concat(o,r)},t,function(t){var e=n.map(function(t){return t[r]});return Qr(t,e,r).map(function(t){return function(){return t}})},"Concat",e))}}),$r=n({concat1d_:function(t){return Xr(t,0)}}),X=n({concat2d_:function(t,e){return Xr(t,e)}}),me=n({concat3d_:function(t,e){return Xr(t,e)}}),Yr=n({concat4d_:function(t,e){return Xr(t,e)}}),Qr=n({split_:function(t,e,r){void 0===r&&(r=0);var n,o=S(t,"x","split");return r=gt(r,o.shape)[0],n="number"==typeof e?(k(o.shape[r]%e==0,function(){return"Number of splits must evenly divide the axis."}),new Array(e).fill(o.shape[r]/e)):(k(o.shape[r]===e.reduce(function(t,e){return t+e}),function(){return"The sum of sizes must match the size of the axis dimension."}),e),E.runKernelFunc(function(t){return t.split(o,n,r)},{$x:o},function(t){return{$x:function(){return Xr(t,r)}}})}});function Jr(t,e){return t(e={exports:{}},e.exports),e.exports}var Zr=Jr(function(t){!function(t){function o(t){var n,e=this,r=(n=4022871197,function(t){t=t.toString();for(var e=0;e<t.length;e++){var r=.02519603282416938*(n+=t.charCodeAt(e));n=(r=(r-=n=r>>>0)*n)>>>0,n+=4294967296*(r-=n)}return 2.3283064365386963e-10*(n>>>0)});e.next=function(){var t=2091639*e.s0+2.3283064365386963e-10*e.c;return e.s0=e.s1,e.s1=e.s2,e.s2=t-(e.c=0|t)},e.c=1,e.s0=r(" "),e.s1=r(" "),e.s2=r(" "),e.s0-=r(t),e.s0<0&&(e.s0+=1),e.s1-=r(t),e.s1<0&&(e.s1+=1),e.s2-=r(t),e.s2<0&&(e.s2+=1)}function i(t,e){return e.c=t.c,e.s0=t.s0,e.s1=t.s1,e.s2=t.s2,e}function e(t,e){var r=new o(t),t=e&&e.state,n=r.next;return n.int32=function(){return 4294967296*r.next()|0},n.double=function(){return n()+11102230246251565e-32*(2097152*n()|0)},n.quick=n,t&&("object"==typeof t&&i(t,r),n.state=function(){return i(r,{})}),n}t&&t.exports?t.exports=e:this.alea=e}(t)}),tn=Jr(function(t){!function(t){function o(t){var e=this,r="";e.x=0,e.y=0,e.z=0,e.w=0,e.next=function(){var t=e.x^e.x<<11;return e.x=e.y,e.y=e.z,e.z=e.w,e.w^=e.w>>>19^t^t>>>8},t===(0|t)?e.x=t:r+=t;for(var n=0;n<r.length+64;n++)e.x^=0|r.charCodeAt(n),e.next()}function i(t,e){return e.x=t.x,e.y=t.y,e.z=t.z,e.w=t.w,e}function e(t,e){function r(){return(n.next()>>>0)/4294967296}var n=new o(t),t=e&&e.state;return r.double=function(){do{var t=((n.next()>>>11)+(n.next()>>>0)/4294967296)/2097152}while(0===t);return t},r.int32=n.next,r.quick=r,t&&("object"==typeof t&&i(t,n),r.state=function(){return i(n,{})}),r}t&&t.exports?t.exports=e:this.xor128=e}(t)}),en=Jr(function(t){!function(t){function o(t){var e=this,r="";e.next=function(){var t=e.x^e.x>>>2;return e.x=e.y,e.y=e.z,e.z=e.w,e.w=e.v,(e.d=e.d+362437|0)+(e.v=e.v^e.v<<4^t^t<<1)|0},e.x=0,e.y=0,e.z=0,e.w=0,t===((e.v=0)|t)?e.x=t:r+=t;for(var n=0;n<r.length+64;n++)e.x^=0|r.charCodeAt(n),n==r.length&&(e.d=e.x<<10^e.x>>>4),e.next()}function i(t,e){return e.x=t.x,e.y=t.y,e.z=t.z,e.w=t.w,e.v=t.v,e.d=t.d,e}function e(t,e){function r(){return(n.next()>>>0)/4294967296}var n=new o(t),t=e&&e.state;return r.double=function(){do{var t=((n.next()>>>11)+(n.next()>>>0)/4294967296)/2097152}while(0===t);return t},r.int32=n.next,r.quick=r,t&&("object"==typeof t&&i(t,n),r.state=function(){return i(n,{})}),r}t&&t.exports?t.exports=e:this.xorwow=e}(t)}),rn=Jr(function(t){!function(t){function o(t){var e,o=this,r=(o.next=function(){var t=o.x,e=o.i,r=t[e],n=(r^=r>>>7)^r<<24;return n=(n=(n^=(r=t[e+1&7])^r>>>10)^((r=t[e+3&7])^r>>>3))^((r=t[e+4&7])^r<<7),r=t[e+7&7],n^=(r^=r<<13)^r<<9,t[e]=n,o.i=e+1&7,n},o),n=t,i=[];if(n===(0|n))i[0]=n;else for(n=""+n,e=0;e<n.length;++e)i[7&e]=i[7&e]<<15^n.charCodeAt(e)+i[e+1&7]<<13;for(;i.length<8;)i.push(0);for(e=0;e<8&&0===i[e];++e);for(8==e&&(i[7]=-1),r.x=i,r.i=0,e=256;0<e;--e)r.next()}function i(t,e){return e.x=t.x.slice(),e.i=t.i,e}function e(t,e){function r(){return(n.next()>>>0)/4294967296}var n=new o(t=null==t?+new Date:t),t=e&&e.state;return r.double=function(){do{var t=((n.next()>>>11)+(n.next()>>>0)/4294967296)/2097152}while(0===t);return t},r.int32=n.next,r.quick=r,t&&(t.x&&i(t,n),r.state=function(){return i(n,{})}),r}t&&t.exports?t.exports=e:this.xorshift7=e}(t)}),nn=Jr(function(t){!function(t){function o(t){var e,r,n,o,i,a=this,s=(a.next=function(){var t,e,r=a.w,n=a.X,o=a.i;return a.w=r=r+1640531527|0,e=n[o+34&127],t=n[o=o+1&127],e=n[o]=(e^=e<<13)^e>>>15^((t^=t<<17)^t>>>12),a.i=o,e+(r^r>>>16)|0},a),u=t,c=[],l=128;for(u===(0|u)?(r=u,u=null):(u+="\0",r=0,l=Math.max(l,u.length)),n=0,o=-32;o<l;++o)u&&(r^=u.charCodeAt((o+32)%u.length)),0===o&&(i=r),r=(r=(r=(r^=r<<10)^r>>>15)^r<<4)^r>>>13,0<=o&&(n=0==(e=c[127&o]^=r+(i=i+1640531527|0))?n+1:0);for(128<=n&&(c[127&(u&&u.length||0)]=-1),n=127,o=512;0<o;--o)r=c[n+34&127],e=c[n=n+1&127],c[n]=(r=(r^=r<<13)^r>>>15)^(e=(e^=e<<17)^e>>>12);s.w=i,s.X=c,s.i=n}function i(t,e){return e.i=t.i,e.w=t.w,e.X=t.X.slice(),e}function e(t,e){function r(){return(n.next()>>>0)/4294967296}var n=new o(t=null==t?+new Date:t),t=e&&e.state;return r.double=function(){do{var t=((n.next()>>>11)+(n.next()>>>0)/4294967296)/2097152}while(0===t);return t},r.int32=n.next,r.quick=r,t&&(t.X&&i(t,n),r.state=function(){return i(n,{})}),r}t&&t.exports?t.exports=e:this.xor4096=e}(t)}),on=Jr(function(t){!function(t){function o(t){var o=this,e="";o.next=function(){var t=(t=o.b)<<25^t>>>7^(e=o.c),e=e-(r=o.d)|0,r=r<<24^r>>>8^(n=o.a),n=n-t|0;return o.b=t=t<<20^t>>>12^e,o.c=e=e-r|0,o.d=r<<16^e>>>16^n,o.a=n-t|0},o.a=0,o.b=0,o.c=-1640531527,o.d=1367130551,t===Math.floor(t)?(o.a=t/4294967296|0,o.b=0|t):e+=t;for(var r=0;r<e.length+20;r++)o.b^=0|e.charCodeAt(r),o.next()}function i(t,e){return e.a=t.a,e.b=t.b,e.c=t.c,e.d=t.d,e}function e(t,e){function r(){return(n.next()>>>0)/4294967296}var n=new o(t),t=e&&e.state;return r.double=function(){do{var t=((n.next()>>>11)+(n.next()>>>0)/4294967296)/2097152}while(0===t);return t},r.int32=n.next,r.quick=r,t&&("object"==typeof t&&i(t,n),r.state=function(){return i(n,{})}),r}t&&t.exports?t.exports=e:this.tychei=e}(t)}),an=((yn=Jr(function(e){!function(a,s){var u,c=this,l=256,h=6,p="random",d=s.pow(l,h),f=s.pow(2,52),v=2*f,m=l-1;function t(t,e,r){function n(){for(var t=i.g(h),e=d,r=0;t<f;)t=(t+r)*l,e*=l,r=i.g(1);for(;v<=t;)t/=2,e/=2,r>>>=1;return(t+r)/e}var o=[],t=x(function t(e,r){var n,o=[],i=typeof e;if(r&&"object"==i)for(n in e)try{o.push(t(e[n],r-1))}catch{}return o.length?o:"string"==i?e:e+"\0"}((e=1==e?{entropy:!0}:e||{}).entropy?[t,b(a)]:t??(()=>{try{return u&&(t=u.randomBytes)?t=t(l):(t=new Uint8Array(l),(c.crypto||c.msCrypto).getRandomValues(t)),b(t)}catch{var t=c.navigator,t=t&&t.plugins;return[+new Date,c,t,c.screen,b(a)]}})(),3),o),i=new g(o);return n.int32=function(){return 0|i.g(4)},n.quick=function(){return i.g(4)/4294967296},n.double=n,x(b(i.S),a),(e.pass||r||function(t,e,r,n){return n&&(n.S&&y(n,i),t.state=function(){return y(i,{})}),r?(s[p]=t,e):t})(n,t,"global"in e?e.global:this==s,e.state)}function g(t){var e,r=t.length,a=this,n=0,o=a.i=a.j=0,i=a.S=[];for(r||(t=[r++]);n<l;)i[n]=n++;for(n=0;n<l;n++)i[n]=i[o=m&o+t[n%r]+(e=i[n])],i[o]=e;(a.g=function(t){for(var e,r=0,n=a.i,o=a.j,i=a.S;t--;)e=i[n=m&n+1],r=r*l+i[m&(i[n]=i[o=m&o+e])+(i[o]=e)];return a.i=n,a.j=o,r})(l)}function y(t,e){return e.i=t.i,e.j=t.j,e.S=t.S.slice(),e}function x(t,e){for(var r,n=t+"",o=0;o<n.length;)e[m&o]=m&(r^=19*e[m&o])+n.charCodeAt(o++);return b(e)}function b(t){return String.fromCharCode.apply(0,t)}if(s["seed"+p]=t,x(s.random(),a),e.exports){e.exports=t;try{u=M()}catch{}}}([],Math)})).alea=Zr,yn.xor128=tn,yn.xorwow=en,yn.xorshift7=rn,yn.xor4096=nn,yn.tychei=on,yn.alea),sn=(pn.prototype.nextValue=function(){var t;if(!isNaN(this.nextVal))return t=this.nextVal,this.nextVal=NaN,t;for(var e=!1;!e;){for(var r=void 0,n=void 0,o=void 0;1<=(o=(r=2*this.random()-1)*r+(n=2*this.random()-1)*n)||0===o;);var i=Math.sqrt(-2*Math.log(o)/o),a=this.mean+this.stdDev*r*i,s=this.mean+this.stdDev*n*i;this.truncated&&!this.isValidTruncated(a)||(e=!0)}return this.truncated&&!this.isValidTruncated(s)||(this.nextVal=this.convertValue(s)),this.convertValue(a)},pn.prototype.convertValue=function(t){return null==this.dtype||"float32"===this.dtype?t:Math.round(t)},pn.prototype.isValidTruncated=function(t){return t<=this.upper&&t>=this.lower},pn),un=(hn.prototype.nextValue=function(){for(var t,e,r,n,o;;){for(;r=this.randn.nextValue(),(o=1+this.c*r)<=0;);if(o*=o*o,t=1-.331*(e=r*r)*e,e=.5*e+this.d*(1-o+Math.log(o)),(n=this.randu())<t||Math.log(n)<e)break}return o=1/this.beta*this.d*o,this.alpha<1&&(o*=Math.pow(this.randu(),1/this.alpha)),this.convertValue(o)},hn.prototype.convertValue=function(t){return"float32"===this.dtype?t:Math.round(t)},hn),cn=(ln.prototype.convertValue=function(t){return this.canReturnFloat()?t:Math.round(t)},ln.prototype.nextValue=function(){return this.convertValue(this.min+this.range*this.random())},ln);function ln(t,e,r,n){var o=this;if(void 0===t&&(t=0),void 0===e&&(e=1),this.canReturnFloat=function(){return null==o.dtype||"float32"===o.dtype},this.min=t,this.range=e-t,this.dtype=r,"number"==typeof(n=null==n?Math.random():n)&&(n=n.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error("The difference between "+t+" - "+e+" <= 1 and dtype is not float");this.random=an(n)}function hn(t,e,r,n){this.alpha=t,this.beta=1/e,this.dtype=r;e=n||Math.random();this.randu=an(e.toString()),this.randn=new sn(0,1,r,!1,this.randu()),this.d=t<1?t+2/3:t-1/3,this.c=1/Math.sqrt(9*this.d)}function pn(t,e,r,n,o){this.mean=t,this.stdDev=e,this.dtype=r,this.nextVal=NaN,this.truncated=n,this.truncated&&(this.upper=this.mean+2*this.stdDev,this.lower=this.mean-2*this.stdDev);t=o||Math.random();this.random=an(t.toString())}function st(t,e,r){return e=(e=void 0===e?"float32":e)||"float32",zt(t),new Zt(t,e,r)}var dn=n({batchToSpaceND_:function(t,e,r){var n=S(t,"x","batchToSpaceND"),o=e.reduce(function(t,e){return t*e});return k(n.rank>=1+e.length,function(){return"input rank is "+n.rank+" but should be > than blockShape.length "+e.length}),k(r.length===e.length,function(){return"crops.length is "+r.length+" but should be equal to blockShape.length  "+e.length}),k(n.shape[0]%o==0,function(){return"input tensor batch is "+n.shape[0]+" but is not divisible by the product of the elements of blockShape "+e.join(" * ")+" === "+o}),E.runKernelFunc(function(t){return t.batchToSpaceND(n,e,r)},{$x:n},function(t){return{$x:function(){return t.spaceToBatchND(e,r)}}})}}),Zr=n({broadcastTo_:function(t,e){var r=S(t,"broadcastTo","x"),n=r.shape;if(e.some(function(t){return!(0<t)||t%1!=0}))throw new Error("broadcastTo(): Invalid broadcast shape ["+e+"].");if(e.length<r.rank)throw new Error("broadcastTo(): shape.length="+e.length+" < input.rank="+r.rank+".");if(e.length>r.rank){for(var o=r.shape.slice();o.length<e.length;)o.unshift(1);r=r.reshape(o)}for(var i=Array.from(e),a=e.length-1;0<=a;a--)if(r.shape[a]===e[a])i[a]=1;else if(1!==r.shape[a])throw new Error("broadcastTo(): ["+n+"] cannot be broadcast to ["+e+"].");var s=i.map(function(t,e){return 1<t?e:-1}).filter(function(t){return 0<=t});return 0===s.length?r.clone():E.runKernelFunc(function(t){return t.tile(r,i)},{input:r},function(t){return{input:function(){return t.sum(s,!0)}}})}}),tn=n({cast_:function(t,e){var r=S(t,"x","cast");if(!Ct(e))throw new Error("Failed to cast to unknown dtype "+e);if("string"===e&&"string"!==r.dtype||"string"!==e&&"string"===r.dtype)throw new Error("Only strings can be casted to strings");return E.runKernelFunc(function(t){return t.cast(r,e)},{x:r},function(t){return{x:function(){return t.clone()}}},"Cast",{dtype:e})}}),en=n({clone_:function(t){var e=S(t,"x","clone",null);return E.runKernelFunc(function(){return E.makeTensorFromDataId(e.dataId,e.shape,e.dtype)},{$x:e},function(t){return{$x:function(){return t.toFloat()}}})}}),rn=n({cumsum_:function(t,e,r,n){void 0===e&&(e=0),void 0===r&&(r=!1),void 0===n&&(n=!1);var t=S(t,"x","cumsum"),o=Ar([e|=0],t.rank),i=t,a=(null!=o&&(i=t.transpose(o)),Fr(1,t.rank)[0]),t=E.runKernelFunc(function(t){return t.cumsum(i,a,r,n)},{permutedX:i},function(t){return{permutedX:function(){return t.cumsum(e,r,!n)}}});return t=null!=o?t.transpose(o):t}}),nn=n({depthToSpace_:function(t,e,r){void 0===r&&(r="NHWC");var n=S(t,"x","depthToSpace"),o="NHWC"===r?n.shape[1]:n.shape[2],i="NHWC"===r?n.shape[2]:n.shape[3],a="NHWC"===r?n.shape[3]:n.shape[1];return k(0<=o*e,function(){return`Negative dimension size caused by overflow when multiplying
      `+o+" and "+e+`  for depthToSpace with input shape
      `+n.shape}),k(0<=i*e,function(){return`Negative dimension size caused by overflow when multiplying
      `+i+" and "+e+` for depthToSpace with input shape
          `+n.shape}),k(a%(e*e)==0,function(){return"Dimension size must be evenly divisible by "+e*e+" but is "+a+" for depthToSpace with input shape "+n.shape}),E.runKernelFunc(function(t){return t.depthToSpace(n,e,r)},{$x:n})}}),fn=n({expandDims_:function(t,e){void 0===e&&(e=0);var r=S(t,"x","expandDims",null),t=(k(e<=r.rank,function(){return"Axis must be <= rank of the tensor"}),r.shape.slice());return e<0&&(k(-(r.rank+1)<=e,function(){return"Axis must be in the interval ["+-(r.rank+1)+", "+r.rank+"]"}),e=r.rank+e+1),t.splice(e,0,1),In(r,t)}}),vn=n({eye_:function(t,e,r,n){for(var o=st([t,e=null==e?t:e],n=void 0===n?"float32":n),i=t<=e?t:e,a=0;a<i;++a)o.set(1,a,a);n=o.toTensor().as2D(t,e);if(null==r)return n;if(1===r.length)return An(fn(n,0),[r[0],1,1]);if(2===r.length)return An(fn(fn(n,0),0),[r[0],r[1],1,1]);if(3===r.length)return An(fn(fn(fn(n,0),0),0),[r[0],r[1],r[2],1,1]);throw new Error("eye() currently supports only 1D and 2D batchShapes, but received "+r.length+"D.")}}),on=n({multinomial_:function(t,e,r,n){void 0===n&&(n=!1);var t=S(t,"logits","multinomial"),o=t.size,i=t.rank;if(o<2)throw new Error("Error in multinomial: you need at least 2 outcomes, but got "+o+".");if(2<i)throw new Error("Rank of probabilities must be 1 or 2, but is "+i);r=r||Math.random();var a=1===i?t.as2D(1,-1):t,o=E.runKernelFunc(function(t){return t.multinomial(a,n,e,r)},{logits2D:a});return 1===i?o.as1D():o}}),mn=n({oneHot_:function(t,e,r,n){if(void 0===r&&(r=1),void 0===n&&(n=0),e<2)throw new Error("Error in oneHot: depth must be >=2, but it is "+e);var t=(o=S(t,"indices","oneHot","int32")).shape.concat([e]),o=o.flatten();return E.runKernelFunc(function(t){return t.oneHot(o,e,r,n)},{$indices:o},function(t){return{$indices:function(){return g(o.shape,"float32")}}}).reshape(t)}}),gn=n({pad_:function(t,r,e){void 0===e&&(e=0);var n=S(t,"x","pad");if(0===n.rank)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");t={paddings:r,constantValue:e};return E.runKernelFunc(function(t){return t.pad(n,r,e)},{x:n},function(t){var e=r.map(function(t){return t[0]});return{x:function(){return t.slice(e,n.shape)}}},"PadV2",t)}}),yn=n({pad1d_:function(t,e,r){return void 0===r&&(r=0),k(2===e.length,function(){return"Invalid number of paddings. Must be length of 2."}),gn(t,[e],r)}}),xn=n({pad2d_:function(t,e,r){return void 0===r&&(r=0),k(2===e.length&&2===e[0].length&&2===e[1].length,function(){return"Invalid number of paddings. Must be length of 2 each."}),gn(t,e,r)}}),bn=n({pad3d_:function(t,e,r){return void 0===r&&(r=0),k(3===e.length&&2===e[0].length&&2===e[1].length&&2===e[2].length,function(){return"Invalid number of paddings. Must be length of 2 each."}),gn(t,e,r)}}),wn=n({pad4d_:function(t,e,r){return void 0===r&&(r=0),k(4===e.length&&2===e[0].length&&2===e[1].length&&2===e[2].length&&2===e[3].length,function(){return"Invalid number of paddings. Must be length of 2 each."}),gn(t,e,r)}}),Cn=n({rand_:function(t,e,r){var n=F(t),o=null;if(null==r||"float32"===r)o=new Float32Array(n);else if("int32"===r)o=new Int32Array(n);else{if("bool"!==r)throw new Error("Unknown data type "+r);o=new Uint8Array(n)}for(var i=0;i<n;i++)o[i]=e();return E.makeTensor(o,t,r)}}),En=n({randomNormal_:function(t,e,r,n,o){if(void 0===e&&(e=0),void 0===r&&(r=1),null!=n&&"bool"===n)throw new Error("Unsupported data type "+n);for(var i=new sn(e,r,n,!1,o),a=st(t,n),s=0;s<a.values.length;s++)a.values[s]=i.nextValue();return a.toTensor()}}),Sn=n({randomGamma_:function(t,e,r,n,o){if(null==(r=void 0===r?1:r)&&(r=1),"float32"!==(n=null==(n=void 0===n?"float32":n)?"float32":n)&&"int32"!==n)throw new Error("Unsupported data type "+n);for(var i=new un(e,r,n,o),a=st(t,n),s=0;s<a.values.length;s++)a.values[s]=i.nextValue();return a.toTensor()}}),_n=n({randomUniform_:function(t,e,r,n,o){void 0===e&&(e=0),void 0===r&&(r=1);for(var i=st(t,n=void 0===n?"float32":n),a=new cn(e,r,null,o),s=0;s<i.values.length;s++)i.values[s]=a.nextValue();return i.toTensor()}}),In=n({reshape_:function(t,e){var r=S(t,"x","reshape",null),t=(e=mt(e,r.size),k(r.size===F(e),function(){return"new shape and old shape must have the same number of elements."}),{shape:e});return E.runKernelFunc(function(t){return t.reshape(r,e)},{x:r},function(t){return{x:function(){return t.reshape(r.shape)}}},"Reshape",t)}}),Rn=n({spaceToBatchND_:function(t,n,o){var e=S(t,"x","spaceToBatchND");return k(e.rank>=1+n.length,function(){return"input rank "+e.rank+" should be > than [blockShape] "+n.length}),k(o.length===n.length,function(){return"paddings.shape[0] "+o.length+" must be equal to [blockShape] "+n.length}),k(e.shape.reduce(function(t,e,r){return 0<r&&r<=n.length?t&&(e+o[r-1][0]+o[r-1][1])%n[r-1]==0:t},!0),function(){return"input spatial dimensions "+e.shape.slice(1)+" with paddings "+o.toString()+" must be divisible by blockShapes "+n.toString()}),E.runKernelFunc(function(t){return t.spaceToBatchND(e,n,o)},{$x:e},function(t){return{$x:function(){return t.batchToSpaceND(n,o)}}})}}),kn=n({squeeze_:function(t,e){t=S(t,"x","squeeze");return In(t,yt(t.shape,e).newShape)}}),Tn=n({stack_:function(t,e){void 0===e&&(e=0);var r,n,o,t=Sr(t,"tensors","stack");return k(1<=t.length,function(){return"Pass at least one tensor to tf.stack"}),1===t.length?t[0].expandDims(e):(o=t[0].rank,r=t[0].shape,n=t[0].dtype,k(e<=o,function(){return"Axis must be <= rank of the tensor"}),t.forEach(function(t){b(r,t.shape,"All tensors passed to stack must have matching shapes")}),t.forEach(function(t){k(n===t.dtype,function(){return"All tensors passed to stack must have matching dtypes"})}),o=t.map(function(t){return t.expandDims(e)}),Xr(o,e))}}),An=n({tile_:function(t,s){var r=S(t,"x","tile",null);return k(r.rank===s.length,function(){return"Error in transpose: rank of input "+r.rank+" must match length of reps "+s+"."}),E.runKernelFunc(function(t,e){t=t.tile(r,s);return e([r]),t},{x:r},function(i,t){var a=t[0];return{x:function(){var t=h(a);if(1===a.rank)for(var e=0;e<s[0];++e)t=t.add(i.slice([e*a.shape[0]],[a.shape[0]]));else if(2===a.rank)for(e=0;e<s[0];++e)for(var r=0;r<s[1];++r)t=t.add(i.slice([e*a.shape[0],r*a.shape[1]],[a.shape[0],a.shape[1]]));else if(3===a.rank)for(e=0;e<s[0];++e)for(r=0;r<s[1];++r)for(var n=0;n<s[2];++n)t=t.add(i.slice([e*a.shape[0],r*a.shape[1],n*a.shape[2]],[a.shape[0],a.shape[1],a.shape[2]]));else{if(4!==a.rank)throw new Error("Gradient for tile operation is not implemented for rank-"+a.rank+" tensors yet.");for(e=0;e<s[0];++e)for(r=0;r<s[1];++r)for(n=0;n<s[2];++n)for(var o=0;o<s[3];++o)t=t.add(i.slice([e*a.shape[0],r*a.shape[1],n*a.shape[2],o*a.shape[3]],[a.shape[0],a.shape[1],a.shape[2],a.shape[3]]))}return t}}},"Tile",{reps:s},[r])}}),Dn=n({truncatedNormal_:function(t,e,r,n,o){if(void 0===e&&(e=0),void 0===r&&(r=1),null!=n&&"bool"===n)throw new Error("Unsupported data type "+n);for(var i=new sn(e,r,n,!0,o),a=st(t,n),s=0;s<a.values.length;s++)a.values[s]=i.nextValue();return a.toTensor()}}),Fn=n({unstack_:function(t,e){e=(e=void 0===e?0:e)||0;var r=S(t,"x","unstack"),t=(k(e>=-r.shape.length&&e<r.shape.length,function(){return"Axis = "+e+" is not in [-"+r.shape.length+", "+r.shape.length+")"}),e<0&&(e+=r.shape.length),{axis:e});return E.runKernelFunc(function(t){return t.unstack(r,e)},{x:r},function(t){return{x:function(){return Tn(t,e)}}},"Unpack",t)}});function Nn(t,e,r,n){var o=[];if(n=void 0===n?!0:n)(o=o.concat(e.slice(0))).push(t[0]/r),o=o.concat(t.slice(1));else{for(var o=o.concat(t[0]),i=e.length,a=0;a<i;++a)o=o.concat([t[a+1]/e[a],e[a]]);o=o.concat(t.slice(i+1))}return o}function Pn(t,e,r){var n=[];if(r=void 0===r?!0:r){n.push(e);for(var o=e+1;o<t;++o)o<=2*e?(n.push(o),n.push(o-(e+1))):n.push(o)}else{for(var i=[],a=[],o=1;o<t;++o)(2*e+1<=o||o%2==1?a:i).push(o);n.push.apply(n,i),n.push(0),n.push.apply(n,a)}return n}function Mn(t,e,r,n){var o=[];o.push((n=void 0===n?!0:n)?t[0]/r:t[0]*r);for(var i=1;i<t.length;++i)i<=e.length?o.push(n?e[i-1]*t[i]:t[i]/e[i-1]):o.push(t[i]);return o}function On(t,e){for(var r=[0],n=0;n<e;++n)r.push(t[n][0]);return r}function Bn(t,e,r){for(var n=t.slice(0,1),o=0;o<r;++o)n.push(t[o+1]-e[o][0]-e[o][1]);return n}function Ln(t,e){if(t.rank<1)throw new Error("tf.gatherND() expects the input to be rank 1 or higher, but the rank was "+t.rank+".");if(e.rank<1)throw new Error("tf.gatherND() expects the indices to be rank 1 or higher, but the rank was "+e.rank+".");if("int32"!==e.dtype)throw new Error("tf.gatherND() expects the indices to be int32 type, but the dtype was "+e.dtype+".");if(e.shape[e.rank-1]>t.rank)throw new Error("index innermost dimension length must be <= tensor rank; saw: "+e.shape[e.rank-1]+" vs. "+t.rank);if(0===t.size)throw new Error("Requested more than 0 entries, but input is empty. Input shape: "+t.shape+".");for(var r=e.shape,e=r[r.length-1],n=1,o=0;o<r.length-1;++o)n*=r[o];for(var i=t.shape,a=r.slice(),s=(a.pop(),1),o=e;o<t.rank;++o)s*=i[o],a.push(i[o]);e=Nt(t.shape).map(function(t){return t/s}).concat([1]).slice(0,e);return[a,n,s,e]}function zn(t){return t<=30?t:Ft(t,Math.floor(Math.sqrt(t)))}function Wn(t,e,r){var n=1<e.rank?e.shape[e.rank-1]:1,o=1<e.rank?e.rank-1:1,i="Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: "+r.shape+", indices.shape: "+e.shape+", shape: "+t+", sliceDim: "+n+", and batchDim: "+o+".";if(r.rank<o)throw new Error(i+" update.rank < "+o+". ");if(t.length<n+(r.rank-o))throw new Error(i+" Output shape length < "+(n+(r.rank-o)));if(r.rank!==o+t.length-n)throw new Error(i+" update.rank != "+(o+t.length-n));for(var a=0;a<o;++a)if(r.shape[a]!==e.shape[a])throw new Error(i+" updates.shape["+a+"] ("+r.shape[a]+") != indices.shape["+a+"] ("+e.shape[a]+").");for(a=0;a<r.rank-o;++a)if(r.shape[a+o]!==t[a+n])throw new Error(i+" updates.shape["+(a+o)+"] ("+r.shape[a+o]+") != shape["+(a+o)+"] ("+t[a+o]+")")}function Un(t,e,r){if(e.rank<1)throw new Error("tf.scatterND() expects the indices to be rank 1 or higher, but the rank was "+e.rank+".");if(t.rank<1)throw new Error("tf.scatterND() expects the updates to be rank 1 or higher, but the rank was "+t.rank+".");if("int32"!==e.dtype)throw new Error("The dtype of 'indices' should be int32, but got dtype: "+e.dtype);if(r.length<1)throw new Error("Output rank must be greater or equal to 1, but got shape: "+r);if(0===r.length){if(0===e.size)throw new Error("Indices specified for empty output. indices shape: "+e.shape);if(0===t.size)throw new Error("Updates specified for empty output. updates shape: "+t.shape)}Wn(r,e,t)}function Vn(t,e,r){for(var n=e.shape.length,n=1<n?e.shape[n-1]:1,o=r.length,i=1,a=n;a<o;++a)i*=r[a];var s=n<1?1:n;return{sliceRank:n,numUpdates:F(e.shape)/s,sliceSize:i,strides:Nt(r.slice(0,n)).concat([1]),outputSize:F(r)}}function Gn(e,r,n){k(e.rank===r.length,function(){return"Error in slice"+e.rank+"D: Length of begin "+r+" must match the rank of the array ("+e.rank+")."}),k(e.rank===n.length,function(){return"Error in slice"+e.rank+"D: Length of size "+n+" must match the rank of the array ("+e.rank+")."});for(var t=0;t<e.rank;++t)(t=>{k(r[t]+n[t]<=e.shape[t],function(){return"Error in slice"+e.rank+"D: begin["+t+"] + size["+t+"] ("+(r[t]+n[t])+") would overflow input.shape["+t+"] ("+e.shape[t]+")"})})(t)}function Hn(t){for(var e=[],r=0;0<t;)1&t&&e.push(r),t/=2,r++;return e}function qn(t,e,r){for(var n=[],o=0;o<t.length;o++)n[o]=Math.ceil((e[o]-t[o])/r[o]);return n}function jn(t,e,r,n,o){e=e[o],r=r[o]||1,(t&1<<o||null==e)&&(e=0<r?Number.MIN_SAFE_INTEGER:Number.MAX_SAFE_INTEGER),t=n[o];return e<0&&(e+=t),ot(0,e,t-1)}function Kn(t,e,r,n,o){e=e[o],r=r[o]||1,(t&1<<o||null==e)&&(e=0<r?Number.MAX_SAFE_INTEGER:Number.MIN_SAFE_INTEGER),t=n[o];return e<0&&(e+=t),0<r?ot(0,e,t):ot(-1,e,t-1)}function Xn(t,e,r){for(var n=r.length,o=0;o<r.length;o++)if(1<r[o]){n=o;break}for(o=n+1;o<r.length;o++)if(0<e[o]||r[o]!==t[o])return!1;return!0}function $n(t,e){for(var r=0<t.length?t[t.length-1]:1,n=0;n<t.length-1;n++)r+=t[n]*e[n];return r}function Yn(t){return E.customGrad(t)}Object.freeze({prepareAndValidate:Ln}),Object.freeze({validateUpdateShape:Wn,validateInput:Un,calculateShapes:Vn}),Object.freeze({assertParamsValid:Gn,maskToAxes:Hn,computeOutShape:qn,startForAxis:jn,stopForAxis:Kn,isSliceContinous:Xn,computeFlatOffset:$n});var Qn=n({softmax_:function(t,o){void 0===o&&(o=-1);var r=S(t,"logits","softmax","float32");if((o=-1===o?r.rank-1:o)!==r.rank-1)throw Error("Softmax along a non-last dimension is not yet supported. Logits was rank "+r.rank+" and dim was "+o);return E.runKernelFunc(function(t,e){t=t.softmax(r,o);return e([t]),t},{logits:r},function(t,e){var r=e[0],n=t.mul(r);return{logits:function(){return n.sub(n.sum([o],!0).mul(r))}}},"Softmax",{dim:o},[],[!0])}}),Jn=n({logSoftmax_:function(t,n){void 0===n&&(n=-1);t=S(t,"logits","logSoftmax");if((n=-1===n?t.rank-1:n)!==t.rank-1)throw Error("Log Softmax along a non-last dimension is not yet supported. Logits was rank "+t.rank+" and axis was "+n);return Yn(function(t,e){var r=t.max(n,!0),t=t.sub(r),r=t.toFloat().sub(t.exp().sum(n,!0).log());return e([r]),{value:r,gradFunc:function(t,e){e=e[0].exp();return t.sub(t.sum(n,!0).mul(e))}}})(t)}}),Zn=(eo.prototype.get=function(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)},eo.prototype.set=function(t,e){this.dataIdsCount++,this.data.set(t,e)},eo.prototype.has=function(t){return this.data.has(t)},eo.prototype.delete=function(t){return this.dataIdsCount--,this.data.delete(t)},eo.prototype.numDataIds=function(){return this.dataIdsCount},eo),to=(o.prototype.time=function(t){return s("time")},o.prototype.read=function(t){return s("read")},o.prototype.readSync=function(t){return s("readSync")},o.prototype.numDataIds=function(){return s("numDataIds")},o.prototype.disposeData=function(t){return s("disposeData")},o.prototype.write=function(t,e,r){return s("write")},o.prototype.move=function(t,e,r,n){return s("move")},o.prototype.memory=function(){return s("memory")},o.prototype.floatPrecision=function(){return s("floatPrecision")},o.prototype.epsilon=function(){return 32===this.floatPrecision()?1e-7:1e-4},o.prototype.batchMatMul=function(t,e,r,n){return s("batchMatMul")},o.prototype.fusedBatchMatMul=function(t){return t.a,s("fusedBatchMatMul")},o.prototype.slice=function(t,e,r){return s("slice")},o.prototype.stridedSlice=function(t,e,r,n){return s("stridedSlice")},o.prototype.unstack=function(t,e){return s("unstack")},o.prototype.reverse=function(t,e){return s("reverse")},o.prototype.concat=function(t,e){return s("concat")},o.prototype.neg=function(t){return s("neg")},o.prototype.add=function(t,e){return s("add")},o.prototype.addN=function(t){return s("addN")},o.prototype.subtract=function(t,e){return s("subtract")},o.prototype.multiply=function(t,e){return s("multiply")},o.prototype.realDivide=function(t,e){return s("realDivide")},o.prototype.floorDiv=function(t,e){return s("floorDiv")},o.prototype.sum=function(t,e){return s("sum")},o.prototype.prod=function(t,e){return s("prod")},o.prototype.unsortedSegmentSum=function(t,e,r){return s("unsortedSegmentSum")},o.prototype.argMin=function(t,e){return s("argMin")},o.prototype.argMax=function(t,e){return s("argMax")},o.prototype.equal=function(t,e){return s("equal")},o.prototype.notEqual=function(t,e){return s("notEqual")},o.prototype.less=function(t,e){return s("less")},o.prototype.lessEqual=function(t,e){return s("lessEqual")},o.prototype.greater=function(t,e){return s("greater")},o.prototype.greaterEqual=function(t,e){return s("greaterEqual")},o.prototype.logicalNot=function(t){return s("logicalNot")},o.prototype.logicalAnd=function(t,e){return s("logicalAnd")},o.prototype.logicalOr=function(t,e){return s("logicalOr")},o.prototype.where=function(t){return s("where")},o.prototype.select=function(t,e,r){return s("select")},o.prototype.topk=function(t,e,r){return s("topk")},o.prototype.min=function(t,e){return s("min")},o.prototype.minimum=function(t,e){return s("minimum")},o.prototype.mod=function(t,e){return s("mod")},o.prototype.max=function(t,e){return s("max")},o.prototype.maximum=function(t,e){return s("maximum")},o.prototype.all=function(t,e){return s("all")},o.prototype.any=function(t,e){return s("any")},o.prototype.squaredDifference=function(t,e){return s("squaredDifference")},o.prototype.ceil=function(t){return s("ceil")},o.prototype.floor=function(t){return s("floor")},o.prototype.round=function(t){return s("round")},o.prototype.sign=function(t){return s("sign")},o.prototype.isNaN=function(t){return s("isNaN")},o.prototype.isInf=function(t){return s("isInf")},o.prototype.isFinite=function(t){return s("isFinite")},o.prototype.pow=function(t,e){return s("pow")},o.prototype.exp=function(t){return s("exp")},o.prototype.expm1=function(t){return s("expm1")},o.prototype.softmax=function(t,e){return s("softmax")},o.prototype.log=function(t){return s("log")},o.prototype.log1p=function(t){return s("log1p")},o.prototype.sqrt=function(t){return s("sqrt")},o.prototype.rsqrt=function(t){return s("rsqrt")},o.prototype.square=function(t){return s("square")},o.prototype.reciprocal=function(t){return s("reciprocal")},o.prototype.relu=function(t){return s("relu")},o.prototype.relu6=function(t){return s("relu6")},o.prototype.prelu=function(t,e){return s("prelu")},o.prototype.elu=function(t){return s("elu")},o.prototype.eluDer=function(t,e){return s("eluDer")},o.prototype.selu=function(t){return s("selu")},o.prototype.int=function(t){return s("int")},o.prototype.clip=function(t,e,r){return s("clip")},o.prototype.abs=function(t){return s("abs")},o.prototype.complexAbs=function(t){return s("complexAbs")},o.prototype.sigmoid=function(t){return s("sigmoid")},o.prototype.softplus=function(t){return s("softplus")},o.prototype.sin=function(t){return s("sin")},o.prototype.cos=function(t){return s("cos")},o.prototype.tan=function(t){return s("tan")},o.prototype.asin=function(t){return s("asin")},o.prototype.acos=function(t){return s("acos")},o.prototype.atan=function(t){return s("atan")},o.prototype.atan2=function(t,e){return s("atan2")},o.prototype.sinh=function(t){return s("sinh")},o.prototype.cosh=function(t){return s("cosh")},o.prototype.tanh=function(t){return s("tanh")},o.prototype.asinh=function(t){return s("asinh")},o.prototype.acosh=function(t){return s("acosh")},o.prototype.atanh=function(t){return s("atanh")},o.prototype.erf=function(t){return s("erf")},o.prototype.step=function(t,e){return s("step")},o.prototype.fusedConv2d=function(t){return t.input,s("fusedConv2d")},o.prototype.conv2d=function(t,e,r){return s("conv2d")},o.prototype.conv2dDerInput=function(t,e,r){return s("conv2dDerInput")},o.prototype.conv2dDerFilter=function(t,e,r){return s("conv2dDerFilter")},o.prototype.fusedDepthwiseConv2D=function(t){return t.input,s("fusedDepthwiseConv2D")},o.prototype.depthwiseConv2D=function(t,e,r){return s("depthwiseConv2D")},o.prototype.depthwiseConv2DDerInput=function(t,e,r){return s("depthwiseConv2DDerInput")},o.prototype.depthwiseConv2DDerFilter=function(t,e,r){return s("depthwiseConv2DDerFilter")},o.prototype.conv3d=function(t,e,r){return s("conv3d")},o.prototype.conv3dDerInput=function(t,e,r){return s("conv3dDerInput")},o.prototype.conv3dDerFilter=function(t,e,r){return s("conv3dDerFilter")},o.prototype.maxPool=function(t,e){return s("maxPool")},o.prototype.maxPoolBackprop=function(t,e,r,n){return s("maxPoolBackprop")},o.prototype.avgPool=function(t,e){return s("avgPool")},o.prototype.avgPoolBackprop=function(t,e,r){return s("avgPoolBackprop")},o.prototype.avgPool3d=function(t,e){return s("avgPool3d")},o.prototype.avgPool3dBackprop=function(t,e,r){return s("avgPool3dBackprop")},o.prototype.maxPool3d=function(t,e){return s("maxPool3d")},o.prototype.maxPool3dBackprop=function(t,e,r,n){return s("maxPool3dBackprop")},o.prototype.reshape=function(t,e){return s("reshape")},o.prototype.cast=function(t,e){return s("cast")},o.prototype.tile=function(t,e){return s("tile")},o.prototype.pad=function(t,e,r){return s("pad")},o.prototype.transpose=function(t,e){return s("transpose")},o.prototype.gather=function(t,e,r){return s("gather")},o.prototype.gatherND=function(t,e){return s("gatherND")},o.prototype.scatterND=function(t,e,r){return s("scatterND")},o.prototype.batchToSpaceND=function(t,e,r){return s("batchToSpaceND")},o.prototype.spaceToBatchND=function(t,e,r){return s("spaceToBatchND")},o.prototype.resizeBilinear=function(t,e,r,n){return s("resizeBilinear")},o.prototype.resizeBilinearBackprop=function(t,e,r){return s("resizeBilinearBackprop")},o.prototype.resizeNearestNeighbor=function(t,e,r,n){return s("resizeNearestNeighbor")},o.prototype.resizeNearestNeighborBackprop=function(t,e,r){return s("resizeNearestNeighborBackprop")},o.prototype.batchNormalization=function(t,e,r,n,o,i){return s("batchNormalization")},o.prototype.localResponseNormalization4D=function(t,e,r,n,o){return s("localResponseNormalization4D")},o.prototype.LRNGrad=function(t,e,r,n,o,i,a){return s("LRNGrad")},o.prototype.multinomial=function(t,e,r,n){return s("multinomial")},o.prototype.oneHot=function(t,e,r,n){return s("oneHot")},o.prototype.cumsum=function(t,e,r,n){return s("cumsum")},o.prototype.nonMaxSuppression=function(t,e,r,n,o){return s("nonMaxSuppression")},o.prototype.fft=function(t){return s("fft")},o.prototype.ifft=function(t){return s("ifft")},o.prototype.complex=function(t,e){return s("complex")},o.prototype.real=function(t){return s("real")},o.prototype.imag=function(t){return s("imag")},o.prototype.cropAndResize=function(t,e,r,n,o,i){return s("cropAndResize")},o.prototype.depthToSpace=function(t,e,r){return s("depthToSpace")},o.prototype.split=function(t,e,r){return s("split")},o.prototype.sparseToDense=function(t,e,r,n){return s("sparseToDense")},o.prototype.diag=function(t){return s("diag")},o.prototype.fill=function(t,e,r){return s("fill")},o.prototype.onesLike=function(t){return s("onesLike")},o.prototype.zerosLike=function(t){return s("zerosLike")},o.prototype.linspace=function(t,e,r){return s("linspace")},o.prototype.dispose=function(){return s("dispose")},o);function o(){}function eo(t,e){this.backend=t,this.dataMover=e,this.data=new WeakMap,this.dataIdsCount=0}function s(t){throw new Error("'"+t+"' not yet implemented or not found in the registry. Did you forget to import the kernel?")}function ro(t,e){for(var r=t.length,n=[],o=0;o<r;o++){var i=r-1-o,a=t[i]||1;1<(e[e.length-1-o]||1)&&1===a&&n.unshift(i)}return n}function no(t,e){for(var r=[],n=0;n<e.length;n++){var o=t[t.length-n-1],i=e.length-n-1;(null==o||1===o&&1<e[i])&&r.unshift(i)}return r}function _(t,e){for(var r=[],n=Math.max(t.length,e.length),o=0;o<n;o++){var i=t[t.length-o-1],a=(null==i&&(i=1),e[e.length-o-1]);if(null==a&&(a=1),1===i)r.unshift(a);else{if(1!==a&&i!==a)throw Error("Operands could not be broadcast together with shapes "+t+" and "+e+".");r.unshift(i)}}return r}function oo(t,e,r,n,o,i,a){var s,e=co(e),u=e[0],e=e[1];if("channelsLast"===(a=void 0===a?"channelsLast":a))s=[u,e,t[3],t[3]];else{if("channelsFirst"!==a)throw new Error("Unknown dataFormat "+a);s=[u,e,t[1],t[1]]}return ao(t,s,r,n,o,i,!1,a)}function io(t,e,r,n,o,i,a){var s,u,e=lo(e),c=e[0],l=e[1],e=e[2];if("NDHWC"===(a=void 0===a?"NDHWC":a))u="channelsLast",s=[c,l,e,t[4],t[4]];else{if("NCDHW"!==a)throw new Error("Unknown dataFormat "+a);u="channelsFirst",s=[c,l,e,t[1],t[1]]}return so(t,s,r,n,o,!1,u,i)}function ao(t,e,r,n,o,g,i,a){void 0===i&&(i=!1);var s=[-1,-1,-1,-1],u=s[0],c=s[1],l=s[2],s=s[3];if("channelsLast"===(a=void 0===a?"channelsLast":a))u=t[0],c=t[1],l=t[2],s=t[3];else{if("channelsFirst"!==a)throw new Error("Unknown dataFormat "+a);u=t[0],s=t[1],c=t[2],l=t[3]}var h,p=e[0],d=e[1],f=e[3],r=co(r),v=r[0],r=r[1],n=co(n),m=n[0],n=n[1],y=ho(p,m),x=ho(d,n),o=((t,e,r,n,o,i,a)=>{var s,u;if("number"==typeof t){var c={top:t,bottom:t,left:t,right:t,type:0===t?"VALID":"NUMBER"};v=[e,r],h=i,d=n,f=g,null==(p=t)&&(p=uo(v,h,d)),l=v[1],k(ht(s=po((v[0]-h+2*p)/d+1,f)),function(){return"The output # of rows ("+s+") must be an integer. Change the stride and/or zero pad parameters"}),k(ht(u=po((l-h+2*p)/d+1,f)),function(){return"The output # of columns ("+u+") must be an integer. Change the stride and/or zero pad parameters"});var l=(v=[s,u])[0],h=v[1]}else if("same"===t){l=Math.ceil(e/n),h=Math.ceil(r/o);var p=Math.max(0,(l-1)*n+i-e),d=Math.max(0,(h-1)*o+a-r),f=Math.floor(p/2),v=p-f,m=Math.floor(d/2);c={top:f,bottom:v,left:m,right:d-m,type:"SAME"}}else{if("valid"!==t)throw Error("Unknown padding parameter: "+t);c={top:0,bottom:0,left:0,right:0,type:"VALID"},l=Math.ceil((e-i+1)/n),h=Math.ceil((r-a+1)/o)}return{padInfo:c,outHeight:l,outWidth:h}})(o,c,l,v,r,y,x),b=o.padInfo,w=o.outHeight,o=o.outWidth,i=i?f*s:f;return"channelsFirst"===a?h=[u,i,w,o]:"channelsLast"===a&&(h=[u,w,o,i]),{batchSize:u,dataFormat:a,inHeight:c,inWidth:l,inChannels:s,outHeight:w,outWidth:o,outChannels:i,padInfo:b,strideHeight:v,strideWidth:r,filterHeight:p,filterWidth:d,effectiveFilterHeight:y,effectiveFilterWidth:x,dilationHeight:m,dilationWidth:n,inShape:t,outShape:h,filterShape:e}}function so(t,e,r,n,o,i,a,_){void 0===i&&(i=!1);var s=[-1,-1,-1,-1,-1],u=s[0],c=s[1],l=s[2],h=s[3],s=s[4];if("channelsLast"===(a=void 0===a?"channelsLast":a))u=t[0],c=t[1],l=t[2],h=t[3],s=t[4];else{if("channelsFirst"!==a)throw new Error("Unknown dataFormat "+a);u=t[0],s=t[1],c=t[2],l=t[3],h=t[4]}var p,d=e[0],f=e[1],v=e[2],m=e[4],r=lo(r),g=r[0],y=r[1],r=r[2],n=lo(n),x=n[0],b=n[1],n=n[2],w=ho(d,x),C=ho(f,b),E=ho(v,n),o=((t,e,r,n,o,i,a,s,u,c)=>{var l,h,p;if("number"==typeof t){var d={top:t,bottom:t,left:t,right:t,front:t,back:t,type:0===t?"VALID":"NUMBER"};b=[e,r,n,1],m=s,y=o,x=_,null==(g=t)&&(g=uo(b,m,y)),f=b[1],v=b[2],k(ht(l=po((b[0]-m+2*g)/y+1,x)),function(){return"The output # of depths ("+l+") must be an integer. Change the stride and/or zero pad parameters"}),k(ht(h=po((f-m+2*g)/y+1,x)),function(){return"The output # of rows ("+h+") must be an integer. Change the stride and/or zero pad parameters"}),k(ht(p=po((v-m+2*g)/y+1,x)),function(){return"The output # of columns ("+p+") must be an integer. Change the stride and/or zero pad parameters"});var f=(b=[l,h,p,1])[0],v=b[1],m=b[2]}else if("same"===t){var g=((f=Math.ceil(e/o))-1)*o+s-e,y=((v=Math.ceil(r/i))-1)*i+u-r,x=((m=Math.ceil(n/a))-1)*a+c-n,b=Math.floor(g/2),w=g-b,C=Math.floor(y/2),E=y-C,S=Math.floor(x/2);d={top:C,bottom:E,left:S,right:x-S,front:b,back:w,type:"SAME"}}else{if("valid"!==t)throw Error("Unknown padding parameter: "+t);d={top:0,bottom:0,left:0,right:0,front:0,back:0,type:"VALID"},f=Math.ceil((e-s+1)/o),v=Math.ceil((r-u+1)/i),m=Math.ceil((n-c+1)/a)}return{padInfo:d,outDepth:f,outHeight:v,outWidth:m}})(o,c,l,h,g,y,r,w,C,E),S=o.padInfo,I=o.outDepth,R=o.outHeight,o=o.outWidth,i=i?m*s:m;return"channelsFirst"===a?p=[u,i,I,R,o]:"channelsLast"===a&&(p=[u,I,R,o,i]),{batchSize:u,dataFormat:a,inDepth:c,inHeight:l,inWidth:h,inChannels:s,outDepth:I,outHeight:R,outWidth:o,outChannels:i,padInfo:S,strideDepth:g,strideHeight:y,strideWidth:r,filterDepth:d,filterHeight:f,filterWidth:v,effectiveFilterDepth:w,effectiveFilterHeight:C,effectiveFilterWidth:E,dilationDepth:x,dilationHeight:b,dilationWidth:n,inShape:t,outShape:p,filterShape:e}}function uo(t,e,r,n){e=ho(e,n=void 0===n?1:n);return Math.floor((t[0]*(r-1)-r+e)/2)}function co(t){return"number"==typeof t?[t,t,t]:2===t.length?[t[0],t[1],1]:t}function lo(t){return"number"==typeof t?[t,t,t]:t}function ho(t,e){return e<=1?t:t+(t-1)*(e-1)}function po(t,e){if(!e)return t;switch(e){case"round":return Math.round(t);case"ceil":return Math.ceil(t);case"floor":return Math.floor(t);default:throw new Error("Unknown roundingMode "+e)}}function fo(t){t=co(t);return 1===t[0]&&1===t[1]&&1===t[2]}function vo(t,e){return fo(t)||fo(e)}function mo(t){if("NHWC"===t)return"channelsLast";if("NCHW"===t)return"channelsFirst";throw new Error("Unknown dataFormat "+t)}function go(t,e,r){var n,o,i;if("complex64"===e)return"complex64"===t.dtype?t.clone():(n=g(t.shape),i=t.toFloat(),o=r.complex(i,n),n.dispose(),i.dispose(),o);if(!Et(t.dtype,e))return E.makeTensorFromDataId(t.dataId,t.shape,e);if("complex64"===t.dtype)return o=(n=r.real(t)).cast(e),n.dispose(),o;if("int32"===e)return r.int(t);if("bool"===e)return i=T(0,t.dtype),o=r.notEqual(t,i),i.dispose(),o;throw new Error("Error in Cast: failed to cast "+t.dtype+" to "+e)}function yo(t,e){return E.makeTensorFromDataId(t.dataId,e,t.dtype)}function xo(t,e,r){var n=(e-t)/(r-1),o=Bt(r,"float32");o[0]=t;for(var i=1;i<o.length;i++)o[i]=o[i-1]+n;return Wr(o,"float32")}function bo(t,e){if(t.length!==e.length)throw new Error("Cannot merge real and imag arrays of different lengths. real:"+t.length+", imag: "+e.length+".");for(var r=new Float32Array(2*t.length),n=0;n<r.length;n+=2)r[n]=t[n/2],r[n+1]=e[n/2];return r}function wo(t,e){return{real:t[2*e],imag:t[2*e+1]}}function Co(u,c,l){var t=(()=>{for(var t,e=u,r=c,n=l||Eo,o=0,i=e.length,a=!1;o<i;){var s=n(r,e[t=o+(i-o>>>1)]);0<s?o=t+1:(i=t,a=!s)}return a?o:-o-1})();u.splice(t<0?-(t+1):t,0,c)}function Eo(t,e){return e<t?1:t<e?-1:0}function So(t,e,r,n,o){return Io(t,e,r,n,o,0).selectedIndices}function _o(t,e,r,n,o,i){t=Io(t,e,r,n,o,i,!0);return t.numValidOutputs.dispose(),{selectedIndices:t.selectedIndices,selectedScores:t.selectedScores}}function Io(t,e,r,n,o,i,a,s){void 0===a&&(a=!1),void 0===s&&(s=!1);for(var u,c,l,h,p,d,f,v,m,g=Array.from(e).map(function(t,e){return{score:t,boxIndex:e,suppressBeginIndex:0}}).filter(function(t){return t.score>o}).sort(Ro),y=0<i?-.5/i:0,x=[],b=[];x.length<r&&0<g.length;){var w=g.pop(),C=w.score,E=w.boxIndex,S=w.suppressBeginIndex;if(C<o)break;for(var _=!1,I=x.length-1;S<=I;--I){u=t,c=E,l=x[I],m=v=R=f=d=p=h=void 0,c=u.subarray(4*c,4*c+4),u=u.subarray(4*l,4*l+4),l=Math.min(c[0],c[2]),h=Math.min(c[1],c[3]),p=Math.max(c[0],c[2]),c=Math.max(c[1],c[3]),d=Math.min(u[0],u[2]),f=Math.min(u[1],u[3]),R=Math.max(u[0],u[2]),u=Math.max(u[1],u[3]),m=(R-d)*(u-f);var R=(v=(p-l)*(c-h))<=0||m<=0?0:(l=Math.max(l,d),d=Math.max(h,f),h=Math.min(p,R),f=Math.min(c,u),(p=Math.max(h-l,0)*Math.max(f-d,0))/(v+m-p));if(n<=R){_=!0;break}if(w.score=w.score*((t,e,r)=>(e=Math.exp(e*r*r),r<=t?e:0))(n,y,R),w.score<=o)break}w.suppressBeginIndex=x.length,_||(w.score===C?(x.push(E),b.push(w.score)):w.score>o&&Co(g,w,Ro))}a=x.length;return s&&(x.fill(0,a),b.fill(0,a)),{selectedIndices:Wr(x,"int32"),selectedScores:Wr(b,"float32"),numValidOutputs:T(a,"int32")}}function Ro(t,e){return t.score-e.score||t.score===e.score&&e.boxIndex-t.boxIndex}function ko(r,t,n){var o=new Array(r.rank).fill(0),i=r.shape.slice();return t.map(function(t){i[n]=t;var e=r.slice(o,i);return o[n]+=t,e})}function To(t,e){for(var r=new Array(t.rank),n=0;n<r.length;n++)r[n]=t.shape[n]*e[n];for(var o=st(r,t.dtype),n=0;n<o.values.length;++n){for(var i=o.indexToLoc(n),a=new Array(t.rank),s=0;s<a.length;s++)a[s]=i[s]%t.shape[s];var u=t.locToIndex(a);o.values[n]=t.values[u]}return o.toTensor()}function Ao(t,e,r,n){for(var o=e[e.length-1],o=[t.length/o,o],i=o[0],a=o[1],s=xt(r,i*n),u=xt("int32",i*n),c=0;c<i;c++){for(var l=c*a,h=t.subarray(l,l+a),p=[],d=0;d<h.length;d++)p.push({value:h[d],index:d});p.sort(function(t,e){return e.value-t.value});for(var l=c*n,f=s.subarray(l,l+n),v=u.subarray(l,l+n),d=0;d<n;d++)f[d]=p[d].value,v[d]=p[d].index}o=e.slice();return o[o.length-1]=n,[Lr(s,o,r),Lr(u,o,"int32")]}function Do(t,e){for(var r=[],n=0;n<e.length;n++)e[n]&&r.push(n);for(var o=st(t,"int32"),i=st([r.length,t.length],"int32"),n=0;n<r.length;n++){var a=o.indexToLoc(r[n]),s=n*t.length;i.values.set(a,s)}return i.toTensor()}function Fo(t,e){this.outputShape=[],this.outputShape=t,this.variableNames=e.map(function(t,e){return"T"+e});var r=[],t=(this.variableNames.forEach(function(t){r.push("float v"+t+" = get"+t+"AtOutCoords();")}),this.variableNames.map(function(t){return"v"+t}).join(" + "));this.userCode=`
      void main() {
        `+r.join(`
        `)+`

        float result = `+t+`;
        setOutput(result);
      }
    `}function No(t,e){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.variableNames=e.map(function(t,e){return"T"+e});var r=[],t=(this.variableNames.forEach(function(t){r.push("vec4 v"+t+" = get"+t+"AtOutCoords();")}),this.variableNames.map(function(t){return"v"+t}).join(" + "));this.userCode=`
      void main() {
        `+r.join(`
        `)+`

        vec4 result = `+t+`;
        setOutput(result);
      }
    `}function Po(t,e,r){this.variableNames=["A"];var n=t.windowSize,o=t.batchSize,t=Math.ceil(t.inSize/n),o=(r||this.variableNames.push("bestIndicesA"),this.outputShape=[o,t],"max"===e?">":"<");this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * `+n+`;

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < `+n+`; i++) {
          int inIdx = `+(r?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));")+`;
          float candidate = getA(batch, inIdx);
          if (candidate `+o+` bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}function Mo(e,t){return["x","y","z","w","u","v"].slice(0,t).map(function(t){return e+"."+t})}function Oo(t,e){return 1===e?[t]:Mo(t,e)}function Bo(){var t,e,r,n,o,i,a,s,u,c=2===x.getNumber("WEBGL_VERSION")?(t="#version 300 es",r="out",n=e="in",o="texture",i="outputColor",a="out vec4 outputColor;",s=`
      bool isnan_custom(float val) {
        return (val > 0.0 || val < 0.0) ? false : val != 0.0;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `,u="",`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(e="attribute",n=r="varying",o="texture2D",i="gl_FragColor",a=t="",s=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,u=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `);return{version:t,attribute:e,varyingVs:r,varyingFs:n,texture2D:o,output:i,defineOutput:a,defineSpecialNaN:s,defineSpecialInf:u,defineRound:c}}function Lo(r,t,n){void 0===n&&(n="index");var o=Nt(t);return o.map(function(t,e){return"int "+r[e]+" = "+n+" / "+t+"; "+(e===o.length-1?"int "+r[e+1]+" = "+n+" - "+r[e]+" * "+t:"index -= "+r[e]+" * "+t)+";"}).join("")}function zo(t){t=Nt(t).map(function(t){return t.toString()});return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * `+t[0]+" + coords.y * "+t[1]+` + coords.z;
  }
`}Object.freeze({castTensor:go,reshapeTensor:yo,linspaceImpl:xo,upcastType:ue,axesAreInnerMostDims:_r,combineLocations:Ir,computeOutAndReduceShapes:Rr,expandShapeToKeepDim:kr,assertAxesAreInnerMostDims:Tr,getAxesPermutation:Ar,getUndoAxesPermutation:Dr,getInnerMostAxes:Fr,getBroadcastDims:ro,getReductionAxes:no,assertAndGetBroadcastShape:_,assertParamsConsistent:Nr,computeOutShape:Pr,computePool2DInfo:oo,computePool3DInfo:io,computeConv2DInfo:ao,computeConv3DInfo:so,computeDefaultPad:uo,tupleValuesAreOne:fo,eitherStridesOrDilationsAreOne:vo,convertConv2DDataFormat:mo,PARALLELIZE_THRESHOLD:30,computeOptimalWindowSize:zn});var Wo=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;function Uo(t,y,e,x){var r=[];t.forEach(function(t){var e=F(t.shapeInfo.logicalShape);t.shapeInfo.isUniform?r.push("uniform float "+t.name+(1<e?"["+e+"]":"")+";"):(r.push("uniform sampler2D "+t.name+";"),r.push("uniform int offset"+t.name+";"))});var n,o=r.join(`
`),t=t.map(function(t){return e=y,v="",v+=((r=void 0===(r=x)?!1:x)?function s(t){var e,r,n;switch(t.shapeInfo.logicalShape.length){case 0:return e=t.name,r="get"+e.charAt(0).toUpperCase()+e.slice(1),n=Bo(),`
    vec4 `+r+`() {
      return `+n.texture2D+"("+e+`, halfCR);
    }
  `;case 1:return(t=>{var e=t.name,r="get"+e.charAt(0).toUpperCase()+e.slice(1),t=t.shapeInfo.texShape,t=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Bo();return`
    vec4 `+r+`(int index) {
      vec2 uv = packedUVfrom1D(
        `+t[0]+", "+t[1]+`, index);
      return `+n.texture2D+"("+e+`, uv);
    }
  `})(t);case 2:return(t=>{var e=t.shapeInfo.logicalShape,r=t.name,n="get"+r.charAt(0).toUpperCase()+r.slice(1),o=(t=t.shapeInfo.texShape)[0],i=t[1],a=Bo();return null!=t&&lt(e,t)?`
      vec4 `+n+`(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(`+i+".0, "+o+`.0);

        return `+a.texture2D+"("+r+`, uv);
      }
    `:(i=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],o=Math.ceil(e[1]/2),`
    vec4 `+n+`(int row, int col) {
      vec2 uv = packedUVfrom2D(`+o+", "+i[0]+", "+i[1]+`, row, col);
      return `+a.texture2D+"("+r+`, uv);
    }
  `)})(t);case 3:return(t=>{var e,r,n=t.shapeInfo.logicalShape,o=t.name,i="get"+o.charAt(0).toUpperCase()+o.slice(1),a=t.shapeInfo.texShape,a=[Math.ceil(a[0]/2),Math.ceil(a[1]/2)];return 1===n[0]?(e=n.slice(1),t=Ho(t,e),`
        `+s(t)+`
        vec4 `+i+`(int b, int row, int col) {
          return `+i+"("+qo(["b","row","col"],[1,2])+`);
        }
      `):(e=a[0],t=a[1],a=Math.ceil(n[2]/2),n=a*Math.ceil(n[1]/2),r=Bo(),`
    vec4 `+i+`(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        `+e+", "+t+", "+n+", "+a+`, b, row, col);
      return `+r.texture2D+"("+o+`, uv);
    }
  `)})(t);default:return(t=>{for(var e,r=t.shapeInfo.logicalShape,n=r.length,o=t.name,i="get"+o.charAt(0).toUpperCase()+o.slice(1),t=t.shapeInfo.texShape,a=(t=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)])[0],t=t[1],s=(e=Math.ceil(r[n-1]/2))*Math.ceil(r[n-2]/2),u="int b, int row, int col",c="b * "+s+" + (row / 2) * "+e+" + (col / 2)",l=2;l<n-1;l++)u="int b"+l+", "+u,s*=r[n-l-1],c="b"+l+" * "+s+" + "+c;return e=Bo(),`
    vec4 `+i+"("+u+`) {
      int index = `+c+`;
      int texR = index / `+t+`;
      int texC = index - texR * `+t+`;
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(`+t+", "+a+`);
      return `+e.texture2D+"("+o+`, uv);
    }
  `})(t)}}:function h(t){var e=t.shapeInfo.logicalShape;switch(e.length){case 0:return(t=>{var e,r,n=t.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1);return t.shapeInfo.isUniform?"float "+o+"() {return "+n+";}":(r=t.shapeInfo.texShape,e=r[0],r=r[1],1===e&&1===r?`
      float `+o+`() {
        return sampleTexture(`+n+`, halfCR);
      }
    `:(e=t.shapeInfo.texShape,r=e[0],t=e[1],`
    float `+o+`() {
      vec2 uv = uvFromFlat(`+r+", "+t+", "+Vo(n)+`);
      return sampleTexture(`+n+`, uv);
    }
  `))})(t);case 1:return(t=>{var e,r,n=t.name,o="get"+n.charAt(0).toUpperCase()+n.slice(1);return t.shapeInfo.isUniform?`
      float `+o+`(int index) {
        `+Go(t)+`
      }
    `:(t=t.shapeInfo.texShape,e=t[0],1===(t=t[1])&&1===e?`
      float `+o+`(int index) {
        return sampleTexture(`+n+`, halfCR);
      }
    `:(r=Vo(n),1===t?`
      float `+o+`(int index) {
        vec2 uv = vec2(0.5, (float(index + `+r+") + 0.5) / "+e+`.0);
        return sampleTexture(`+n+`, uv);
      }
    `:1===e?`
      float `+o+`(int index) {
        vec2 uv = vec2((float(index + `+r+") + 0.5) / "+t+`.0, 0.5);
        return sampleTexture(`+n+`, uv);
      }
    `:`
    float `+o+`(int index) {
      vec2 uv = uvFromFlat(`+e+", "+t+", index + "+r+`);
      return sampleTexture(`+n+`, uv);
    }
  `))})(t);case 2:return(t=>{var e,r,n=t.shapeInfo.logicalShape,o=t.name,i="get"+o.charAt(0).toUpperCase()+o.slice(1),a=t.shapeInfo.texShape;return null!=a&&lt(n,a)?(e=a[0],r=a[1],`
    float `+i+`(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(`+r+".0, "+e+`.0);
      return sampleTexture(`+o+`, uv);
    }
  `):(r=yt(n),e=r.newShape,r=r.keptDims,(e=e).length<n.length?(e=Ho(t,e),`
      `+h(e)+`
      float `+i+`(int row, int col) {
        return `+i+"("+qo(["row","col"],r)+`);
      }
    `):t.shapeInfo.isUniform?`
      float `+i+`(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(`+n[1]+`, 1)));
        `+Go(t)+`
      }
    `:(e=a[0],r=a[1],t=Vo(o),1===r?`
    float `+i+`(int row, int col) {
      float index = dot(vec3(row, col, `+t+"), vec3("+n[1]+`, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / `+e+`.0);
      return sampleTexture(`+o+`, uv);
    }
  `:1===e?`
    float `+i+`(int row, int col) {
      float index = dot(vec3(row, col, `+t+"), vec3("+n[1]+`, 1, 1));
      vec2 uv = vec2((index + 0.5) / `+r+`.0, 0.5);
      return sampleTexture(`+o+`, uv);
    }
  `:`
  float `+i+`(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * `+n[1]+" + col + "+t+`;
    vec2 uv = uvFromFlat(`+e+", "+r+`, index);
    return sampleTexture(`+o+`, uv);
  }
`))})(t);case 3:return(t=>{var e=t.shapeInfo.logicalShape,r=t.name,n="get"+r.charAt(0).toUpperCase()+r.slice(1),o=e[1]*e[2],i=e[2],a=(s=yt(e)).newShape,s=s.keptDims;return a.length<e.length?(a=Ho(t,a),`
        `+h(a)+`
        float `+n+`(int row, int col, int depth) {
          return `+n+"("+qo(["row","col","depth"],s)+`);
        }
      `):t.shapeInfo.isUniform?`
      float `+n+`(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(`+o+", "+i+`, 1)));
        `+Go(t)+`
      }
    `:(a=t.shapeInfo.texShape,s=a[0],a=a[1],t=t.shapeInfo.flatOffset,a===o&&null==t?`
        float `+n+`(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(`+i+`, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(`+a+".0, "+s+`.0);
          return sampleTexture(`+r+`, uv);
        }
      `:a===i&&null==t?`
    float `+n+`(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(`+e[1]+`, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(`+a+".0, "+s+`.0);
      return sampleTexture(`+r+`, uv);
    }
  `:`
      float `+n+`(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * `+o+" + col * "+i+" + depth + "+Vo(r)+`;
        vec2 uv = uvFromFlat(`+s+", "+a+`, index);
        return sampleTexture(`+r+`, uv);
      }
  `)})(t);case 4:return(t=>{var e=t.shapeInfo.logicalShape,r=t.name,n="get"+r.charAt(0).toUpperCase()+r.slice(1),o=e[3],i=e[2]*o,a=e[1]*i,s=(u=yt(e)).newShape,u=u.keptDims;return s.length<e.length?(s=Ho(t,s),`
      `+h(s)+`
      float `+n+`(int row, int col, int depth, int depth2) {
        return `+n+"("+qo(["row","col","depth","depth2"],u)+`);
      }
    `):t.shapeInfo.isUniform?`
      float `+n+`(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(`+a+", "+i+", "+o+`, 1)));
        `+Go(t)+`
      }
    `:(s=t.shapeInfo.flatOffset,u=t.shapeInfo.texShape,t=u[0],(u=u[1])===a&&null==s?`
      float `+n+`(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(`+i+", "+o+`, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(`+u+".0, "+t+`.0);
        return sampleTexture(`+r+`, uv);
      }
    `:u===o&&null==s?`
      float `+n+`(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(`+e[1]*e[2]+", "+e[2]+`, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(`+u+".0, "+t+`.0);
        return sampleTexture(`+r+`, uv);
      }
    `:`
    float `+n+`(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * `+a+" + col * "+i+` +
          depth * `+o+` + depth2;
      vec2 uv = uvFromFlat(`+t+", "+u+", index + "+Vo(r)+`);
      return sampleTexture(`+r+`, uv);
    }
  `)})(t);case 5:return(t=>{var e=t.shapeInfo.logicalShape,r=t.name,n="get"+r.charAt(0).toUpperCase()+r.slice(1),o=e[4],i=e[3]*o,a=e[2]*i,s=e[1]*a,u=(c=yt(e)).newShape,c=c.keptDims;return u.length<e.length?(u=Ho(t,u),`
      `+h(u)+`
      float `+n+`(int row, int col, int depth, int depth2, int depth3) {
        return `+n+"("+qo(["row","col","depth","depth2","depth3"],c)+`);
      }
    `):t.shapeInfo.isUniform?`
      float `+n+`(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(`+s+", "+a+", "+i+", "+o+`)) +
          depth3;
        `+Go(t)+`
      }
    `:(u=t.shapeInfo.flatOffset,c=t.shapeInfo.texShape,t=c[0],(c=c[1])===s&&null==u?`
      float `+n+`(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(`+a+", "+i+", "+o+`, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(`+c+".0, "+t+`.0);
        return sampleTexture(`+r+`, uv);
      }
    `:c===o&&null==u?`
      float `+n+`(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(`+e[1]*e[2]*e[3]+`,
               `+e[2]*e[3]+", "+e[3]+`, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(`+c+".0, "+t+`.0);
        return sampleTexture(`+r+`, uv);
      }
    `:`
    float `+n+`(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * `+s+" + col * "+a+" + depth * "+i+` +
          depth2 * `+o+" + depth3 + "+Vo(r)+`;
      vec2 uv = uvFromFlat(`+t+", "+c+`, index);
      return sampleTexture(`+r+`, uv);
    }
  `)})(t);case 6:return(t=>{var e,r,n,o,i,a=t.shapeInfo.logicalShape,s=t.name,u="get"+s.charAt(0).toUpperCase()+s.slice(1),c=(l=yt(a)).newShape,l=l.keptDims;return c.length<a.length?(c=Ho(t,c),`
      `+h(c)+`
      float `+u+`(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return `+u+"("+qo(["row","col","depth","depth2","depth3","depth4"],l)+`);
      }
    `):(c=a[5],l=a[4]*c,e=a[3]*l,r=a[2]*e,n=a[1]*r,t.shapeInfo.isUniform?`
      float `+u+`(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(`+n+", "+r+", "+e+", "+l+`)) +
          dot(
            vec2(depth3, depth4),
            vec2(`+c+`, 1)));
        `+Go(t)+`
      }
    `:(o=t.shapeInfo.flatOffset,t=t.shapeInfo.texShape,i=t[0],(t=t[1])===n&&null==o?`
      float `+u+`(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(`+r+", "+e+", "+l+", "+c+`)) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(`+t+".0, "+i+`.0);
        return sampleTexture(`+s+`, uv);
      }
    `:t===c&&null==o?`
      float `+u+`(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(`+a[1]*a[2]*a[3]*a[4]+`,
               `+a[2]*a[3]*a[4]+`,
               `+a[3]*a[4]+`,
               `+a[4]+`)) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(`+t+".0, "+i+`.0);
        return sampleTexture(`+s+`, uv);
      }
    `:`
    float `+u+`(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * `+n+" + col * "+r+" + depth * "+e+` +
          depth2 * `+l+" + depth3 * "+c+" + depth4 + "+Vo(s)+`;
      vec2 uv = uvFromFlat(`+i+", "+t+`, index);
      return sampleTexture(`+s+`, uv);
    }
  `))})(t);default:throw new Error(e.length+"-D input sampling is not yet supported")}})(t=t),m=t.shapeInfo.logicalShape,g=e.logicalShape,m.length<=g.length&&(v+=r?(m=e,r=(r=(g=t).name).charAt(0).toUpperCase()+r.slice(1),i="get"+r+"AtOutCoords",a=g.shapeInfo.logicalShape.length,s=m.logicalShape.length,u=ro(g.shapeInfo.logicalShape,m.logicalShape),c=I(s),l=s-a,h=["x","y","z","w","u","v"],p=0===a?"":s<2&&1<=u.length?"coords = 0;":u.map(function(t){return"coords."+h[t+l]+" = 0;"}).join(`
`),d=s<2&&0<a?"coords":g.shapeInfo.logicalShape.map(function(t,e){return"coords."+h[e+l]}).join(", "),f="return outputValue;",g=1===F(g.shapeInfo.logicalShape),m=1===F(m.logicalShape),1!==a||g||m?g&&!m?f=1===s?`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:`
        return vec4(outputValue.x);
      `:u.length&&(g=a-1,-1<u.indexOf(m=a-2)&&-1<u.indexOf(g)?f="return vec4(outputValue.x);":-1<u.indexOf(m)?f="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":-1<u.indexOf(g)&&(f="return vec4(outputValue.xx, outputValue.zz);")):f=`
      return vec4(outputValue.xy, outputValue.xy);
    `,`
    vec4 `+i+`() {
      `+c+` coords = getOutputCoords();
      `+p+`
      vec4 outputValue = get`+r+"("+d+`);
      `+f+`
    }
  `):(s=e,m=(a=t).name,u=m.charAt(0).toUpperCase()+m.slice(1),g="get"+u+"AtOutCoords",i=s.texShape,c=a.shapeInfo.texShape,p=a.shapeInfo.logicalShape.length,r=s.logicalShape.length,!a.shapeInfo.isUniform&&p===r&&null==a.shapeInfo.flatOffset&&lt(c,i)?`
      float `+g+`() {
        return sampleTexture(`+m+`, resultUV);
      }
    `:(c=I(r),i=ro(a.shapeInfo.logicalShape,s.logicalShape),n=r-p,o=["x","y","z","w","u","v"],`
    float `+g+`() {
      `+c+` coords = getOutputCoords();
      `+(0===p?"":r<2&&1<=i.length?"coords = 0;":i.map(function(t){return"coords."+o[t+n]+" = 0;"}).join(`
`))+`
      return get`+u+"("+(r<2&&0<p?"coords":a.shapeInfo.logicalShape.map(function(t,e){return"coords."+o[e+n]}).join(", "))+`);
    }
  `))),v;var e,r,n,o,i,a,s,u,c,l,h,p,d,f,v,m,g}).join(`
`),i=y.texShape,a=Bo(),s=`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return `+a.texture2D+`(textureSampler, uv).r;
    }
  `,u=a.version+`
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    `+a.varyingFs+` vec2 resultUV;
    `+a.defineOutput+`
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    `+a.defineSpecialNaN+`
    `+a.defineSpecialInf+`
    `+a.defineRound+`

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    `+`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`+`
    `+`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`+`
    `+`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`+`
  `,i=y.isPacked?(n=((t,e)=>{switch(t.length){case 0:return`
    int getOutputCoords() {
      return 0;
    }
  `;case 1:var r=e;return 1===(r=[Math.ceil(r[0]/2),Math.ceil(r[1]/2)])[0]?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * `+r[1]+`.0);
      }
    `:1===r[1]?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * `+r[0]+`.0);
      }
    `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(`+r[0]+", "+r[1]+`));
      return 2 * (resTexRC.x * `+r[1]+` + resTexRC.y);
    }
  `;case 2:return r=t,p=e,h=[Math.ceil(p[0]/2),Math.ceil(p[1]/2)],lt(r,p)?`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(`+h[0]+", "+h[1]+`));
      }
    `:(p=Math.ceil(r[1]/2),`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(`+h[0]+", "+h[1]+`));

      int index = resTexRC.x * `+h[1]+` + resTexRC.y;
      int r = 2 * (index / `+p+`);
      int c = imod(index, `+p+`) * 2;

      return ivec2(r, c);
    }
  `);case 3:return h=t,p=e,o=[Math.ceil(p[0]/2),Math.ceil(p[1]/2)],i=(a=Math.ceil(h[2]/2))*Math.ceil(h[1]/2),`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(`+o[0]+", "+o[1]+`));
      int index = resTexRC.x * `+o[1]+` + resTexRC.y;

      int b = index / `+i+`;
      index -= b * `+i+`;

      int r = 2 * (index / `+a+`);
      int c = imod(index, `+a+`) * 2;

      return ivec3(b, r, c);
    }
  `;default:for(var n=t,o=e,o=[Math.ceil(o[0]/2),Math.ceil(o[1]/2)],i=Math.ceil(n[n.length-1]/2),a=i*Math.ceil(n[n.length-2]/2),s=a,u="",c="b, r, c",l=2;l<n.length-1;l++)u=`
      int b`+l+" = index / "+(s*=n[n.length-l-1])+`;
      index -= b`+l+" * "+s+`;
    `+u,c="b"+l+", "+c;return`
    ivec`+n.length+` getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(`+o[0]+", "+o[1]+`));
      int index = resTexRC.x * `+o[1]+` + resTexRC.y;

      `+u+`

      int b = index / `+a+`;
      index -= b * `+a+`;

      int r = 2 * (index / `+i+`);
      int c = imod(index, `+i+`) * 2;

      return ivec`+n.length+"("+c+`);
    }
  `}var h,p,o,a,i})(y.logicalShape,i),`
    void setOutput(vec4 val) {
      `+a.output+` = val;
    }
  `):(n=((t,e)=>{switch(t.length){case 0:return`
    int getOutputCoords() {
      return 0;
    }
  `;case 1:return 1===e[0]?`
      int getOutputCoords() {
        return int(resultUV.x * `+e[1]+`.0);
      }
    `:1===e[1]?`
      int getOutputCoords() {
        return int(resultUV.y * `+e[0]+`.0);
      }
    `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(`+e[0]+", "+e[1]+`));
      return resTexRC.x * `+e[1]+` + resTexRC.y;
    }
  `;case 2:return lt(s=t,a=e)?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(`+a[0]+", "+a[1]+`));
      }
    `:1===s[1]?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(`+a[0]+", "+a[1]+`));
        int index = resTexRC.x * `+a[1]+` + resTexRC.y;
        return ivec2(index, 0);
      }
    `:1===s[0]?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(`+a[0]+", "+a[1]+`));
        int index = resTexRC.x * `+a[1]+` + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(`+a[0]+", "+a[1]+`));
      int index = resTexRC.x * `+a[1]+` + resTexRC.y;
      int r = index / `+s[1]+`;
      int c = index - r * `+s[1]+`;
      return ivec2(r, c);
    }
  `;case 3:return a=e,s=Lo(["r","c","d"],t),`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(`+a[0]+", "+a[1]+`));
      int index = resTexRC.x * `+a[1]+` + resTexRC.y;
      `+s+`
      return ivec3(r, c, d);
    }
  `;case 4:return o=e,i=Lo(["r","c","d","d2"],t),`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(`+o[0]+", "+o[1]+`));
      int index = resTexRC.x * `+o[1]+` + resTexRC.y;
      `+i+`
      return ivec4(r, c, d, d2);
    }
  `;case 5:return o=e,i=Lo(["r","c","d","d2","d3"],t),`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(`+o[0]+`,
                             `+o[1]+`));

      int index = resTexRC.x * `+o[1]+` + resTexRC.y;

      `+i+`

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `;case 6:return r=e,n=Lo(["r","c","d","d2","d3","d4"],t),`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(`+r[0]+", "+r[1]+`));
      int index = resTexRC.x * `+r[1]+` + resTexRC.y;

      `+n+`

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `;default:throw new Error(t.length+"-D output sampling is not yet supported")}var r,n,o,i,a,s})(y.logicalShape,i),`
    void setOutput(float val) {
      `+a.output+` = vec4(val, 0, 0, 0);
    }
  `);return x&&(u+=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`),[u,s,i,o,n,t,e].join(`
`)}function Vo(t){return"offset"+t}function Go(t){var e=t.name,t=F(t.shapeInfo.logicalShape);return t<2?"return "+e+";":`
    for (int i = 0; i < `+t+`; i++) {
      if (i == index) {
        return `+e+`[i];
      }
    }
  `}function I(t){if(t<=1)return"int";if(2===t)return"ivec2";if(3===t)return"ivec3";if(4===t)return"ivec4";if(5===t)return"ivec5";if(6===t)return"ivec6";throw Error("GPU for rank "+t+" is not yet supported")}function Ho(t,e){t=JSON.parse(JSON.stringify(t));return t.shapeInfo.logicalShape=e,t}function qo(e,t){return t.map(function(t){return e[t]}).join(", ")}function jo(t,e,r,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,k(2<t.length,function(){return"Packed arg"+(r.charAt(0).toUpperCase()+r.slice(1))+" supports only inputs with rank above 2."});var o=Math.ceil(t[t.length-1]/e);this.outputShape=t.slice(0,-1),1<o&&this.outputShape.push(o),n||this.variableNames.push("bestIndicesA");var i=(t=this.outputShape).length,a=I(i),s=Oo("coords",i),u=(o=1===o?`
        `+(o=I(f=i+1))+" sourceLocR = "+o+"("+s.join()+`, 0);
        ++`+s[i-1]+`;
        `+o+" sourceLocG = "+o+"("+s.join()+`, 0);
        ++`+s[i-2]+`;
        `+o+" sourceLocA = "+o+"("+s.join()+`, 0);
        --`+s[i-1]+`;
        `+o+" sourceLocB = "+o+"("+s.join()+`, 0);
        --`+s[i-2]+";":`
        `+a+` sourceLocR = coords;
        ++`+s[(f=i)-1]+`;
        `+a+` sourceLocG = coords;
        ++`+s[i-2]+`;
        `+a+` sourceLocA = coords;
        --`+s[i-1]+`;
        `+a+` sourceLocB = coords;
        --`+s[i-2]+";",["x","y","z","w","u","v"].slice(0,f)),c="."+u[f-1],l=u.map(function(t){return"int "+t}),h=Oo("sourceLocR",f-1).concat("inIdx.r"),p=Oo("sourceLocG",f-1).concat("inIdx.g"),d=Oo("sourceLocB",f-1).concat("inIdx.b"),f=Oo("sourceLocA",f-1).concat("inIdx.a"),v="max"===r?"greaterThan":"lessThan",m=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(`+h.join()+`),
                             getBestIndicesAChannel(`+p.join()+`),
                             getBestIndicesAChannel(`+d.join()+`),
                             getBestIndicesAChannel(`+f.join()+")));",h=`vec4(
            getAChannel(`+h.join()+`),
            hasNextCol ? getAChannel(`+p.join()+`) : 0.,
            hasNextRow ? getAChannel(`+d.join()+`) : 0.,
            hasNextRow && hasNextCol ? getAChannel(`+f.join()+") : 0.)",p=n?"":`
      float getBestIndicesAChannel(`+l.join()+`) {
        return getChannel(getBestIndicesA(`+u.join()+`),
                                          vec2(`+u.slice(-2).join()+`));
      }`;this.userCode=`
      float getAChannel(`+l.join()+`) {
        return getChannel(getA(`+u.join()+`),
                               vec2(`+u.slice(-2).join()+`));
      }
      `+p+`
      void main() {
        `+a+` coords = getOutputCoords();
        bool hasNextCol = `+s[i-1]+" < "+(t[i-1]-1)+`;
        bool hasNextRow = `+s[i-2]+" < "+(t[i-2]-1)+`;
        `+o+`
        ivec4 srcIdx = ivec4(sourceLocR`+c+", sourceLocG"+c+`,
          sourceLocB`+c+", sourceLocA"+c+") * "+e+`;
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = `+h+`;

        for (int i = 0; i < `+e+`; i++) {
          inIdx = srcIdx;
          `+m+`
          vec4 candidate = `+h+`;
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(`+v+`(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}function Ko(t){this.variableNames=["dy"],this.outputShape=t.inShape;var e=t.effectiveFilterHeight,r=t.effectiveFilterWidth,n=e-1-t.padInfo.top,o=r-1-t.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(`+n+", "+o+`);
      const float avgMultiplier = float(`+1/(t.filterHeight*t.filterWidth)+`);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < `+e+`;
            wR += `+t.dilationHeight+`) {
          float dyR = float(dyRCorner + wR) / `+t.strideHeight+`.0;

          if (dyR < 0.0 || dyR >= `+t.outHeight+`.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < `+r+`;
            wC+= `+t.dilationWidth+`) {
            float dyC = float(dyCCorner + wC) / `+t.strideWidth+`.0;

            if (dyC < 0.0 || dyC >= `+t.outWidth+`.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}function Xo(t){this.variableNames=["dy"],this.outputShape=t.inShape;var e=t.effectiveFilterDepth,r=t.effectiveFilterHeight,n=t.effectiveFilterWidth,o=e-1-t.padInfo.front,i=r-1-t.padInfo.top,a=n-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(`+o+", "+i+", "+a+`);
      const float avgMultiplier = float(`+1/(t.filterDepth*t.filterHeight*t.filterWidth)+`);

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < `+e+`;
            wD += `+t.dilationDepth+`) {
          float dyD = float(dyDCorner + wD) / `+t.strideDepth+`.0;

          if (dyD < 0.0 || dyD >= `+t.outDepth+`.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < `+r+`;
              wR += `+t.dilationHeight+`) {
            float dyR = float(dyRCorner + wR) / `+t.strideHeight+`.0;

            if (dyR < 0.0 || dyR >= `+t.outHeight+`.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < `+n+`;
                wC += `+t.dilationWidth+`) {
              float dyC = float(dyCCorner + wC) / `+t.strideWidth+`.0;

              if (dyC < 0.0 || dyC >= `+t.outWidth+`.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}function $o(t,e,r,n,o,i){this.outputShape=[],this.variableNames=["x","mean","variance"],_(t,e),_(t,r),e="0.0",null!=n&&(_(t,n),this.variableNames.push("offset"),e="getOffsetAtOutCoords()"),r="1.0",null!=o&&(_(t,o),this.variableNames.push("scale"),r="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = `+e+`;
        float scale = `+r+`;
        float inv = scale * inversesqrt(variance + float(`+i+`));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}function Yo(t,e,r,n,o,i){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],_(t,e),_(t,r),e="vec4(0.0)",null!=n&&(_(t,n),this.variableNames.push("offset"),e="getOffsetAtOutCoords()"),r="vec4(1.0)",null!=o&&(_(t,o),this.variableNames.push("scale"),r="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        vec4 offset = `+e+`;
        vec4 scale = `+r+`;

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(`+i+`));

        setOutput((x - mean) * inv + offset);
      }
    `}function Qo(t,e,r){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=_(e,r),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        `+t+`
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}function Jo(t,e,r){this.variableNames=["A","B"],this.outputShape=_(e,r),this.userCode=`
      float binaryOperation(float a, float b) {
        `+t+`
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}function Zo(t,e,r,n){void 0===n&&(n=!1),this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=_(e,r),e=this.outputShape.length,r="",n&&(0===e||1===F(this.outputShape)?r=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `:(r=`
          `+I(e)+` coords = getOutputCoords();
        `,r+=1===e?`
            result.y = (coords + 1) >= `+this.outputShape[0]+` ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:`
            bool nextRowOutOfBounds =
              (`+(n=Oo("coords",e))[e-2]+" + 1) >= "+this.outputShape[e-2]+`;
            bool nextColOutOfBounds =
              (`+n[e-1]+" + 1) >= "+this.outputShape[e-1]+`;
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `)),this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        `+t+`
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        `+r+`

        setOutput(result);
      }
    `}function ti(t){this.variableNames=["real","imag"],this.outputShape=t,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}function ei(t){this.outputShape=[],this.outputShape=Pr(t,1),this.variableNames=t.map(function(t,e){return"T"+e});var e=new Array(t.length-1);e[0]=t[0][1];for(var r=1;r<e.length;r++)e[r]=e[r-1]+t[r][1];for(var n=["if (yC < "+e[0]+") setOutput(getT0(yR, yC));"],r=1;r<e.length;r++){var o=e[r-1];n.push("else if (yC < "+e[r]+") setOutput(getT"+r+"(yR, yC-"+o+"));")}n.push("else setOutput(getT"+e.length+"(yR, yC-"+e[e.length-1]+"));"),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        `+n.join(`
        `)+`
      }
    `}function ri(t,e){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=Pr(t,e);var r=this.outputShape,n=r.length,o=I(n),i=Oo("coords",n),a=["x","y","z","w","u","v"].slice(0,n),s=(this.variableNames=t.map(function(t,e){return"T"+e}),new Array(t.length-1));s[0]=t[0][e];for(var u=1;u<s.length;u++)s[u]=s[u-1]+t[u][e];for(var c=a[e],l=a.slice(-2),h=a.join(),p="if ("+c+" < "+s[0]+`) {
        return getChannel(
            getT0(`+h+"), vec2("+l.join()+`));
        }`,u=1;u<s.length;u++){var d=s[u-1];p+=`
        if (`+c+" < "+s[u]+"  && "+c+" >= "+s[u-1]+`) {
          return getChannel(
            getT`+u+"("+pi(a,c,d)+`),
            vec2(`+pi(l,c,d)+`));
        }`}var h=s.length,f=s[s.length-1];p+=`
        return getChannel(
          getT`+h+"("+pi(a,c,f)+`),
          vec2(`+pi(l,c,f)+"));",this.userCode=`
      float getValue(`+a.map(function(t){return"int "+t})+`) {
        `+p+`
      }

      void main() {
        `+o+` coords = getOutputCoords();
        vec4 result = vec4(getValue(`+i+`), 0., 0., 0.);

        `+i[n-1]+" = "+i[n-1]+` + 1;
        if (`+i[n-1]+" < "+r[n-1]+`) {
          result.g = getValue(`+i+`);
        }

        `+i[n-2]+" = "+i[n-2]+` + 1;
        if (`+i[n-2]+" < "+r[n-2]+`) {
          result.a = getValue(`+i+`);
        }

        `+i[n-1]+" = "+i[n-1]+` - 1;
        if (`+i[n-2]+" < "+r[n-2]+` &&
            `+i[n-1]+" < "+r[n-1]+`) {
          result.b = getValue(`+i+`);
        }
        setOutput(result);
      }
    `}var ni="return a + b;",oi="return a - b;",ii="return a * b;",ai="return (a < 0.) ? b * a : a;",si=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`,ui=(hi.prototype.getCustomSetupFunc=function(r,n){var o=this;return function(t,e){null==o.minLoc&&(o.minLoc=t.getUniformLocationNoThrow(e,"minVal"),o.maxLoc=t.getUniformLocationNoThrow(e,"maxVal")),t.gl.uniform1f(o.minLoc,r),t.gl.uniform1f(o.maxLoc,n)}},hi),ci=(li.prototype.getCustomSetupFunc=function(r,n){var o=this;return function(t,e){null==o.minLoc&&(o.minLoc=t.getUniformLocationNoThrow(e,"minVal"),o.maxLoc=t.getUniformLocationNoThrow(e,"maxVal")),t.gl.uniform1f(o.minLoc,r),t.gl.uniform1f(o.maxLoc,n)}},li);function li(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.userCode=`
      uniform float minVal;
      uniform float maxVal;

      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}function hi(t){this.variableNames=["A"],this.outputShape=t,this.userCode=`
      uniform float minVal;
      uniform float maxVal;

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}function pi(t,e,r){var n=t.indexOf(e);return t.map(function(t,e){return e===n?t+" - "+r:t}).join()}function di(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;var e=t.padInfo.top,r=t.padInfo.left;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < `+t.batchSize+`; b++) {
          for (int yR = 0; yR < `+t.outHeight+`; yR++) {
            int xR = wR + yR * `+t.strideHeight+" - "+e+`;

            if (xR < 0 || xR >= `+t.inHeight+`) {
              continue;
            }

            for (int yC = 0; yC < `+t.outWidth+`; yC++) {
              int xC = wC + yC * `+t.strideWidth+" - "+r+`;

              if (xC < 0 || xC >= `+t.inWidth+`) {
                continue;
              }

              if (`+("channelsLast"===t.dataFormat)+`) {
                float dyValue = getDy(b, yR, yC, d2);
                float xValue = getX(b, xR, xC, d1);
                dotProd += (xValue * dyValue);
              } else {
                float dyValue = getDy(b, d2, yR, yC);
                float xValue = getX(b, d1, xR, xC);
                dotProd += (xValue * dyValue);
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}function fi(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;var e=t.filterHeight,r=t.filterWidth,n="channelsLast"===t.dataFormat,o=e-1-t.padInfo.top,i=r-1-t.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(`+o+", "+i+`);

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[`+(n?3:1)+`];

        ivec2 dyCorner = ivec2(coords[`+(n?1:2)+"], coords["+(n?2:3)+`]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < `+e+`; wR++) {
          float dyR = float(dyRCorner + wR) / `+t.strideHeight+`.0;

          if (dyR < 0.0 || dyR >= `+t.outHeight+`.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = `+e+` - 1 - wR;

          for (int wC = 0; wC < `+r+`; wC++) {
            float dyC = float(dyCCorner + wC) / `+t.strideWidth+`.0;

            if (dyC < 0.0 || dyC >= `+t.outWidth+`.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = `+r+` - 1 - wC;

            for (int d2 = 0; d2 < `+t.outChannels+`; d2++) {

              if (`+n+`) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}function vi(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;var e=t.padInfo.front,r=t.padInfo.top,n=t.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < `+t.batchSize+`; b++) {
          for (int yF = 0; yF < `+t.outDepth+`; yF++) {
            int xF = wF + yF * `+t.strideDepth+" - "+e+`;

            if (xF < 0 || xF >= `+t.inDepth+`) {
              continue;
            }

            for (int yR = 0; yR < `+t.outHeight+`; yR++) {
              int xR = wR + yR * `+t.strideHeight+" - "+r+`;

              if (xR < 0 || xR >= `+t.inHeight+`) {
                continue;
              }

              for (int yC = 0; yC < `+t.outWidth+`; yC++) {
                int xC = wC + yC * `+t.strideWidth+" - "+n+`;

                if (xC < 0 || xC >= `+t.inWidth+`) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}function mi(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;var e=t.filterDepth,r=t.filterHeight,n=t.filterWidth,o=e-1-t.padInfo.front,i=r-1-t.padInfo.top,a=n-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(`+o+", "+i+", "+a+`);

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < `+e+`; wF++) {
          float dyF = float(dyFCorner + wF) / `+t.strideDepth+`.0;

          if (dyF < 0.0 || dyF >= `+t.outDepth+`.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = `+e+` - 1 - wF;

          for (int wR = 0; wR < `+r+`; wR++) {
            float dyR = float(dyRCorner + wR) / `+t.strideHeight+`.0;

            if (dyR < 0.0 || dyR >= `+t.outHeight+`.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = `+r+` - 1 - wR;

            for (int wC = 0; wC < `+n+`; wC++) {
              float dyC = float(dyCCorner + wC) / `+t.strideWidth+`.0;

              if (dyC < 0.0 || dyC >= `+t.outWidth+`.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = `+n+` - 1 - wC;

              for (int d2 = 0; d2 < `+t.outChannels+`; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}function gi(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;var e=t.padInfo.top,r=t.padInfo.left;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * `+t.outChannels/t.inChannels+` + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < `+t.batchSize+`; b++) {
          for (int yR = 0; yR < `+t.outHeight+`; yR++) {
            int xR = wR + yR * `+t.strideHeight+" - "+e+`;

            if (xR < 0 || xR >= `+t.inHeight+`) {
              continue;
            }

            for (int yC = 0; yC < `+t.outWidth+`; yC++) {
              int xC = wC + yC * `+t.strideWidth+" - "+r+`;

              if (xC < 0 || xC >= `+t.inWidth+`) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}function yi(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;var e=t.filterHeight,r=t.filterWidth,n=e-1-t.padInfo.top,o=r-1-t.padInfo.left,i=t.outChannels/t.inChannels;this.userCode=`
      const ivec2 pads = ivec2(`+n+", "+o+`);

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < `+e+`; wR++) {
          float dyR = float(dyRCorner + wR) / `+t.strideHeight+`.0;

          if (dyR < 0.0 || dyR >= `+t.outHeight+`.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = `+e+` - 1 - wR;

          for (int wC = 0; wC < `+r+`; wC++) {
            float dyC = float(dyCCorner + wC) / `+t.strideWidth+`.0;

            if (dyC < 0.0 || dyC >= `+t.outWidth+`.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = `+r+` - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < `+i+`; dm++) {
              int d2 = d1 * `+i+` + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}function xi(t,e,r,n){void 0===e&&(e=!1),void 0===r&&(r=null),void 0===n&&(n=!1),this.variableNames=["x","W"],this.outputShape=t.outShape;var o=t.padInfo.top,i=t.padInfo.left,a=t.strideHeight,s=t.strideWidth,u=t.dilationHeight,c=t.dilationWidth,l=t.filterHeight,h=t.filterWidth,p=4*Math.floor(t.inChannels/4),d=t.inChannels%4,f="channelsLast"===t.dataFormat,v=f?1:2,m=f?2:3,g=f?3:1,y="",x="",r=(r&&(y=n?`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          `+r+`
        }`:`
          float activation(float x) {
            `+r+`
          }
        `,x="result = activation(result);"),e?"result += getBiasAtOutCoords();":"");e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),this.userCode=`
      `+y+`

      const ivec2 strides = ivec2(`+a+", "+s+`);
      const ivec2 pads = ivec2(`+o+", "+i+`);

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[`+g+`];

        ivec2 xRCCorner =
            ivec2(coords[`+v+"], coords["+m+`]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < `+l+`; wR++) {
          int xR = xRCorner + wR * `+u+`;

          if (xR < 0 || xR >= `+t.inHeight+`) {
            continue;
          }

          for (int wC = 0; wC < `+h+`; wC++) {
            int xC = xCCorner + wC * `+c+`;

            if (xC < 0 || xC >= `+t.inWidth+`) {
              continue;
            }

            for (int d1 = 0; d1 < `+p+`; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (`+f+`) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (`+(1==d)+`) {

              if (`+f+`) {
                dotProd +=
                    getX(batch, xR, xC, `+p+`) *
                    getW(wR, wC, `+p+`, d2);
              } else {
                dotProd +=
                    getX(batch, `+p+`, xR, xC) *
                    getW(wR, wC, `+p+`, d2);
              }

            } else if (`+(2==d)+`) {
              vec2 wValues = vec2(
                getW(wR, wC, `+p+`, d2),
                getW(wR, wC, `+p+` + 1, d2)
              );

              if (`+f+`) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, `+p+`),
                  getX(batch, xR, xC, `+p+` + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, `+p+`, xR, xC),
                  getX(batch, `+p+` + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (`+(3==d)+`) {
              vec3 wValues = vec3(
                getW(wR, wC, `+p+`, d2),
                getW(wR, wC, `+p+` + 1, d2),
                getW(wR, wC, `+p+` + 2, d2)
              );

              if (`+f+`) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, `+p+`),
                  getX(batch, xR, xC, `+p+` + 1),
                  getX(batch, xR, xC, `+p+` + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, `+p+`, xR, xC),
                  getX(batch, `+p+` + 1, xR, xC),
                  getX(batch, `+p+` + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        `+r+`
        `+x+`
        setOutput(result);
      }
    `}function bi(t){this.variableNames=["x","W"],this.outputShape=t.outShape;var e=t.padInfo.front,r=t.padInfo.top,n=t.padInfo.left,o=t.strideDepth,i=t.strideHeight,a=t.strideWidth,s=t.dilationDepth,u=t.dilationHeight,c=t.dilationWidth,l=t.filterDepth,h=t.filterHeight,p=t.filterWidth,d=4*Math.floor(t.inChannels/4),f=t.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(`+o+", "+i+", "+a+`);
      const ivec3 pads = ivec3(`+e+", "+r+", "+n+`);

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < `+l+`; wF++) {
          int xF = xFCorner + wF * `+s+`;

          if (xF < 0 || xF >= `+t.inDepth+`) {
            continue;
          }

          for (int wR = 0; wR < `+h+`; wR++) {
            int xR = xRCorner + wR * `+u+`;

            if (xR < 0 || xR >= `+t.inHeight+`) {
              continue;
            }

            for (int wC = 0; wC < `+p+`; wC++) {
              int xC = xCCorner + wC * `+c+`;

              if (xC < 0 || xC >= `+t.inWidth+`) {
                continue;
              }

              for (int d1 = 0; d1 < `+d+`; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (`+(1==f)+`) {
                dotProd +=
                  getX(batch, xF, xR, xC, `+d+`) *
                  getW(wF, wR, wC, `+d+`, d2);
              } else if (`+(2==f)+`) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, `+d+`),
                  getX(batch, xF, xR, xC, `+d+` + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, `+d+`, d2),
                  getW(wF, wR, wC, `+d+` + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (`+(3==f)+`) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, `+d+`),
                  getX(batch, xF, xR, xC, `+d+` + 1),
                  getX(batch, xF, xR, xC, `+d+` + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, `+d+`, d2),
                  getW(wF, wR, wC, `+d+` + 1, d2),
                  getW(wF, wR, wC, `+d+` + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}function wi(t,e,r,n){void 0===e&&(e=!1),void 0===r&&(r=null),void 0===n&&(n=!1),this.variableNames=["x","W"],this.outputShape=t.outShape;var o=t.inHeight,i=t.inWidth,a=t.padInfo.top,s=t.padInfo.left,u=t.strideHeight,c=t.strideWidth,l=t.dilationHeight,h=t.dilationWidth,p=t.filterHeight,d=t.filterWidth,t=t.outChannels/t.inChannels,f="",v="",r=(r&&(f=n?`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          `+r+`
        }`:`
          float activation(float x) {
            `+r+`
          }
        `,v="result = activation(result);"),e?"result += getBiasAtOutCoords();":"");e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),this.userCode=`
      `+f+`

      const ivec2 strides = ivec2(`+u+", "+c+`);
      const ivec2 pads = ivec2(`+a+", "+s+`);

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / `+t+`;
        int q = d2 - d1 * `+t+`;

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < `+p+`; wR++) {
          int xR = xRCorner + wR * `+l+`;

          if (xR < 0 || xR >= `+o+`) {
            continue;
          }

          for (int wC = 0; wC < `+d+`; wC++) {
            int xC = xCCorner + wC * `+h+`;

            if (xC < 0 || xC >= `+i+`) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        `+r+`
        `+v+`
        setOutput(result);
      }
    `}function Ci(t,e,r,n){void 0===e&&(e=!1),void 0===r&&(r=null),void 0===n&&(n=!1),this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t.outShape;for(var o,i=t.inHeight,a=t.inWidth,s=t.padInfo.top,u=t.padInfo.left,c=t.strideHeight,l=t.strideWidth,h=t.dilationHeight,p=t.dilationWidth,d=t.filterHeight,f=t.filterWidth,v=f,m="int xR; int xC; int xCOffset;",g=0;g<d;g++)for(var y=0;y<f;y++)m+=`
          vec4 xTexelR`+g+"C"+2*y+` = vec4(0.);
          vec4 wR`+g+"C"+y+` = vec4(0.);
          vec4 xR`+g+"C"+y+" = vec4(0.);";for(g=0;g<d;g++)for(var x=0;x<v;x++)m+=`
          xR = xRCorner + `+g*h+`;
          xC = xCCorner + `+(y=2*x)*p+`;
        `,1===l?y<f&&(m+=u%2==1?`
                xCOffset = xC + 1;
                if(xR >= 0 && xR < `+i+" && xCOffset >= 0 && xCOffset < "+a+`) {
                  xTexelR`+g+"C"+y+` = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if(xCOffset + 1 >= `+a+`) {
                    xTexelR`+g+"C"+y+`.zw = vec2(0.);
                  }
                } else {
                  xTexelR`+g+"C"+y+` = vec4(0.);
                }

                xCOffset = xC + 1 - 2;
                if(xR >= 0 && xR < `+i+" && xCOffset >= 0 && xCOffset < "+a+`) {
                  vec4 previous = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if(xCOffset + 1 >= `+a+`) {
                    previous.zw = vec2(0.);
                  }

                  xR`+g+"C"+y+" = vec4(previous.zw, xTexelR"+g+"C"+y+`.xy);
                } else {
                  xR`+g+"C"+y+" = vec4(0, 0, xTexelR"+g+"C"+y+`.xy);
                }
              `:`
                if(xR >= 0 && xR < `+i+" && xC >= 0 && xC < "+a+`) {
                  xTexelR`+g+"C"+y+` = getX(batch, xR, xC, d1);
                } else {
                  xTexelR`+g+"C"+y+` = vec4(0.);
                }

                xR`+g+"C"+y+" = xTexelR"+g+"C"+y+`;
              `,y+1<f)&&(o=u%2==0?it(p):p,p%2==0&&u%2==1||p%2!=0&&u%2!=1?(m+=`
                  xCOffset = xC + `+u%2+" + "+o+`;

                  if(xR >= 0 && xR < `+i+` &&
                    xCOffset >= 0 && xCOffset < `+a+`) {
                    xTexelR`+g+"C"+(y+2)+` = getX(batch, xR, xCOffset, d1);
                  }
                `,1<p&&(m+=`
                    xCOffset -= 2;
                    if(xR >= 0 && xR < `+i+` &&
                      xCOffset >= 0 && xCOffset < `+a+`) {
                      xTexelR`+g+"C"+y+` = getX(batch, xR, xCOffset, d1);
                    } else {
                      xTexelR`+g+"C"+y+` = vec4(0.);
                    }
                  `),m+=`
                  xR`+g+"C"+(y+1)+` = vec4(
                    xTexelR`+g+"C"+y+".zw, xTexelR"+g+"C"+(y+2)+`.xy);
                `):m+=`
                  xCOffset = xC + `+o+`;

                  if(xR >= 0 && xR < `+i+` &&
                    xCOffset >= 0 && xCOffset < `+a+`) {
                    xTexelR`+g+"C"+(y+2)+` = getX(batch, xR, xCOffset, d1);
                  }

                  xR`+g+"C"+(y+1)+" = xTexelR"+g+"C"+(y+2)+`;
                `):y<f&&(m+=`
              if(xR >= 0 && xR < `+i+`) {
            `,u%2==1?(m+=`
                xCOffset = xC + 1 - `+l+`;
                if(xCOffset >= 0 && xCOffset < `+a+`) {
                  xTexelR`+g+"C"+y+` = getX(batch, xR, xCOffset, d1);
                } else {
                  xTexelR`+g+"C"+y+` = vec4(0.);
                }

                if(xC + 1 >= 0 && xC + 1 < `+a+`) {
                  xTexelR`+g+"C"+(y+2)+` = getX(batch, xR, xC + 1, d1);
                } else {
                  xTexelR`+g+"C"+(y+2)+` = vec4(0.);
                }

                xR`+g+"C"+y+` = vec4(
                  xTexelR`+g+"C"+y+".zw, xTexelR"+g+"C"+(y+2)+`.zw);
              `,y+1<f&&(m+=`
                  vec4 final = vec4(0.);
                  xCOffset = xC + 1 + `+l+`;
                  if(xCOffset >= 0 && xCOffset < `+a+`) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xR`+g+"C"+(y+1)+" = vec4(xTexelR"+g+"C"+(y+2)+`.xy, final.xy);
                `)):(m+=`
                if(xC >= 0 && xC < `+a+`) {
                  xTexelR`+g+"C"+y+` = getX(batch, xR, xC, d1);
                } else {
                  xTexelR`+g+"C"+y+` = vec4(0.);
                }

                xCOffset = xC + `+l+`;
                if(xCOffset >= 0 && xCOffset < `+a+`) {
                  xTexelR`+g+"C"+(y+2)+` = getX(batch, xR, xCOffset, d1);
                } else {
                  xTexelR`+g+"C"+(y+2)+` = vec4(0.);
                }

                xR`+g+"C"+y+` = vec4(
                  xTexelR`+g+"C"+y+".xy, xTexelR"+g+"C"+(y+2)+`.xy);
              `,y+1<f&&(m+=`
                  xR`+g+"C"+(y+1)+` = vec4(
                    xTexelR`+g+"C"+y+".zw, xTexelR"+g+"C"+(y+2)+`.zw);
                `)),m+="}"),y<f&&(m+=`
            vec4 wTexelR`+g+"C"+y+" = getW("+g+", "+y+`, d1, q);
            wR`+g+"C"+y+" = vec4(wTexelR"+g+"C"+y+".xz, wTexelR"+g+"C"+y+`.xz);
          `,y+1<f)&&(m+=`
              vec4 wTexelR`+g+"C"+(y+1)+" = getW("+g+", "+(y+1)+`, d1, q);
              wR`+g+"C"+(y+1)+` =
                vec4(wTexelR`+g+"C"+(y+1)+".xz, wTexelR"+g+"C"+(y+1)+".xz);");for(g=0;g<d;g++)for(y=0;y<f;y++)m+="dotProd += xR"+g+"C"+y+" * wR"+g+"C"+y+";";var t="",b="",r=(r&&(t=n?`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          `+r+`
        }`:`vec4 activation(vec4 x) {
          `+r+`
        }`,b="result = activation(result);"),e?"result += getBiasAtOutCoords();":"");e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),this.userCode=`
      `+t+`

      const ivec2 strides = ivec2(`+c+", "+l+`);
      const ivec2 pads = ivec2(`+s+", "+u+`);

      void main() {

        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2;
        int q = 0;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        vec4 dotProd = vec4(0.);

        `+m+`

        vec4 result = dotProd;
        `+r+`
        `+b+`
        setOutput(result);
      }
    `}function Ei(t,e,r,n,o){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];var i=t[0],a=t[1],s=t[2],e=e[0],u=r[0],r=r[1],e=(this.outputShape=[e,u,r,t[3]],"bilinear"===n?1:0),n=(t=[a-1+".0",s-1+".0"])[0],t=t[1],a=1<u?[""+(a-1)/(u-1),"(y2-y1) * height_ratio","y1*"+n+" + float(y)*(height_scale)"]:["0.0","0.0","0.5 * (y1+y2) * "+n],u=1<r?[""+(s-1)/(r-1),"(x2-x1) * width_ratio","x1*"+t+" + float(x)*(width_scale)"]:["0.0","0.0","0.5 * (x1+x2) * "+t];this.userCode=`
      const float height_ratio = float(`+a[0]+`);
      const float width_ratio = float(`+u[0]+`);
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= `+i+`) {
          return;
        }

        float height_scale = `+a[1]+`;
        float width_scale = `+u[1]+`;

        float in_y = `+a[2]+`;
        if( in_y < 0.0 || in_y > `+n+` ) {
          setOutput(float(`+o+`));
          return;
        }
        float in_x = `+u[2]+`;
        if( in_x < 0.0 || in_x > `+t+` ) {
          setOutput(float(`+o+`));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(`+e+` == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}function Si(t,e,r){this.variableNames=["x"];var n=(this.outputShape=t).length,t=t[t.length-1],o=r?"<":">";this.userCode=`
      int getIndex(int i) {
        `+(r?"return "+t+" -i - 1;":"return i;")+`
      }

      void main() {
        `+I(n)+` coords = getOutputCoords();
        int end = `+_i(n,"coords")+`;
        float val = 0.0;
        for (int i = `+t+` - 1; i >= 0; i -= 1) {
          int idx = getIndex(i);
          if (idx `+o+` end) {
            continue;
          }
          if (idx == end && `+e+`) {
            continue;
          }
          `+_i(n,"coords")+` = idx;
          val += getX(`+(t=>{if(1===n)return t;if(2===n)return t+".x, "+t+".y";if(3===n)return"coords.x, coords.y, coords.z";if(4===n)return"coords.x, coords.y, coords.z, coords.w";throw Error("Cumulative sum for rank "+n+" is not yet supported")})("coords")+`);
        }
        setOutput(val);
      }
    `}function _i(t,e){if(1===t)return""+e;if(2===t)return e+".y";if(3===t)return e+".z";if(4===t)return e+".w";throw Error("Cumulative sum for rank "+t+" is not yet supported")}function Ii(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=be.DENSE;var e=Re(t),r=Bo();this.outputShape=t,this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        `+Lo(["r","c","d"],t)+`
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx *
          vec2(`+e[0]+", "+e[1]+`));
        int index = 4 * (resTexRC.x * `+e[1]+` + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        `+r.output+` = result;
      }
    `}function Ri(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=be.DENSE;var e=Re(t),r=Bo();this.outputShape=t,this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        `+Lo(["r","c","d"],t)+`
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx *
          vec2(`+e[0]+", "+e[1]+`));
        int index = 4 * (resTexRC.x * `+e[1]+` + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        `+r.output+` = result;
      }
    `}function ki(t){this.variableNames=["X"],this.outputShape=[t,t],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}function Ti(t){this.variableNames=["A"],this.outTexUsage=we.DOWNLOAD;var e=Bo();this.outputShape=t,this.userCode=`
      `+Wo+`

      void main() {
        float x = getAAtOutCoords();
        `+e.output+` = encode_float(x);
      }
    `}function Ai(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=we.DOWNLOAD;var e=Bo();this.outputShape=t,this.userCode=`
      `+Wo+`

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        `+e.output+` = encode_float(x);
      }
    `}function Di(t,e,r){void 0===r&&(r=!1),this.variableNames=["A"];var n=Bo(),o=e[0],e=e[1],i=(this.outputShape=t,"result");r&&(i="floor(result * 255. + 0.5)"),this.userCode=`
      `+zo(t)+`

      void main() {
        ivec3 coords = getOutputCoords();

        int flatIndex = getFlatIndex(coords);
        int offset = imod(flatIndex, 4);

        flatIndex = idiv(flatIndex, 4, 1.);
        
        int r = flatIndex / `+e+`;
        int c = imod(flatIndex, `+e+`);
        vec2 uv = (vec2(c, r) + halfCR) / vec2(`+e+".0, "+o+`.0);
        vec4 values = `+n.texture2D+`(A, uv);

        float result;

        if(offset == 0) {
          result = values[0];
        } else if(offset == 1) {
          result = values[1];
        } else if(offset == 2) {
          result = values[2];
        } else {
          result = values[3];
        }

        `+n.output+" = vec4("+i+`, 0., 0., 0.);
      }
    `}function Fi(t,e,r){void 0===r&&(r=!1),this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;var n=Bo(),o=e[0],i=e[1],a=(this.outputShape=t,""),e="result";r&&(e="floor(result * 255. + 0.5)");for(var s=0;s<=1;s++)for(var u=0;u<=1;u++){var c=2*s+u;a+=`
          localCoords = coords;
          if(localCoords[2] + `+u+" < "+t[2]+`) {
            localCoords[2] += `+u+`;
            if(localCoords[1] + `+s+" < "+t[1]+`) {
              localCoords[1] += `+s+`;

              flatIndex = getFlatIndex(localCoords);
              offset = imod(flatIndex, 4);

              flatIndex = idiv(flatIndex, 4, 1.);

              r = flatIndex / `+i+`;
              c = imod(flatIndex, `+i+`);
              uv = (vec2(c, r) + halfCR) / vec2(`+i+".0, "+o+`.0);
              values = `+n.texture2D+`(A, uv);

              if(offset == 0) {
                result[`+c+`] = values[0];
              } else if(offset == 1) {
                result[`+c+`] = values[1];
              } else if(offset == 2) {
                result[`+c+`] = values[2];
              } else {
                result[`+c+`] = values[3];
              }
            }
          }
        `}this.userCode=`
      `+zo(t)+`

      void main() {
        ivec3 coords = getOutputCoords();

        vec4 result = vec4(0.);
        int flatIndex, r, c, offset;
        ivec3 localCoords;
        vec2 uv;
        vec4 values;

        `+a+`

        `+n.output+" = "+e+`;
      }
    `}function Ni(t,e,r){this.variableNames=["real","imag"];var n=e[1],e=(this.outputShape=e,r?"2.0 * "+Math.PI:"-2.0 * "+Math.PI);this.userCode=`
      const float exponentMultiplier = `+e+`;

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        `+t+`
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(`+n+`);
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < `+n+`; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / `+(r?n+".0":"1.0")+`;
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}function Pi(t,e,r){this.variableNames=["A","indices"];(n=t.slice())[r]=e,this.outputShape=n,this.rank=n.length;var e=I(this.rank),n=((t,e)=>{var r=t.length;if(4<r)throw Error("Gather for rank "+r+" is not yet supported");if(1===r)return"int(getIndices(resRC))";for(var n=["resRC.x","resRC.y","resRC.z","resRC.w"],o=[],i=0;i<t.length;i++)o.push(i===e?"int(getIndices("+n[i]+"))":""+n[i]);return o.join()})(t,r);this.userCode=`
      void main() {
        `+e+` resRC = getOutputCoords();
        setOutput(getA(`+n+`));
      }
    `}function Mi(t,e,r){this.sliceDim=t,this.strides=e,this.variableNames=["x","indices"],this.outputShape=r,t=I(e.length),e=I(r.length),r=1<this.sliceDim?"strides[j]":"strides",this.userCode=`
        `+t+" strides = "+t+"("+this.strides+`);
         void main() {
          `+e+` coords = getOutputCoords();
          int flattenIndex = 0;
          for (int j = 0; j < `+this.sliceDim+`; j++) {
            int index = round(getIndices(coords[0], j));
            flattenIndex += index * `+r+`;
          }
          setOutput(getX(flattenIndex, coords[1]));
        }
      `}zi.prototype.getHeightCoordString=function(){return"NHWC"===this.dataFormat?"coords[1]":"coords[2]"},zi.prototype.getWidthCoordString=function(){return"NHWC"===this.dataFormat?"coords[2]":"coords[3]"},zi.prototype.getDepthCoordString=function(){return"NHWC"===this.dataFormat?"coords[3]":"coords[1]"},zi.prototype.getOutputDepthSize=function(){return"NHWC"===this.dataFormat?this.outputShape[3]:this.outputShape[1]},zi.prototype.getInputSamplingString=function(){return"NHWC"===this.dataFormat?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"};var Oi=zi,Bi=(Li.prototype.getCustomSetupFunc=function(r){var n=this;return function(t,e){null==n.valueLoc&&(n.valueLoc=t.getUniformLocationNoThrow(e,"value")),t.gl.uniform1f(n.valueLoc,r)}},Li);function Li(t,e){this.outputShape=[],this.variableNames=["x"],this.outputShape=t,this.userCode=`
      uniform float value;
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}function zi(t,e,r){this.variableNames=["x"],this.outputShape=[],this.outputShape=t,this.blockSize=e,this.dataFormat=r,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = `+this.getHeightCoordString()+`;
      int w = `+this.getWidthCoordString()+`;
      int d = `+this.getDepthCoordString()+`;

      int in_h = h / `+e+`;
      int offset_h = imod(h, `+e+`);
      int in_w = w / `+e+`;
      int offset_w = imod(w, `+e+`);
      int offset_d = (offset_h * `+e+` + offset_w) *
        `+this.getOutputDepthSize()+`;
      int in_d = d + offset_d;

      float result = `+this.getInputSamplingString()+`;
      setOutput(result);
    }
  `}function Wi(t,e){var r=Bo();return Ne(t,e,r.version+`
    precision highp float;
    `+r.attribute+` vec3 clipSpacePos;
    `+r.attribute+` vec2 uv;
    `+r.varyingVs+` vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`)}function Ui(t,e){return Ue(t,e,new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]))}function Vi(t,e){return Ve(t,e,new Uint16Array([0,1,2,2,1,3]))}function Gi(t,e,r,n,o,i,a){He(r,n);var s=Ge(t,e),u=t.TEXTURE_2D;return l(t,e,function(){return t.bindTexture(u,s)}),l(t,e,function(){return t.texParameteri(u,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE)}),l(t,e,function(){return t.texParameteri(u,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}),l(t,e,function(){return t.texParameteri(u,t.TEXTURE_MIN_FILTER,t.NEAREST)}),l(t,e,function(){return t.texParameteri(u,t.TEXTURE_MAG_FILTER,t.NEAREST)}),l(t,e,function(){return t.texImage2D(u,0,o,r,n,0,i,a,null)}),l(t,e,function(){return t.bindTexture(t.TEXTURE_2D,null)}),s}function Hi(t,e,r,n,o){n=[n,r];return Gi(t,e,n[0],n[1],o.internalFormatFloat,o.textureFormatFloat,t.FLOAT)}function qi(t,e,r,n,o){n=[n,r];return Gi(t,e,n[0],n[1],o.internalFormatHalfFloat,o.textureFormatFloat,o.textureTypeHalfFloat)}function ji(t,e,r,n,o){n=[n,r];return Gi(t,e,n[0],n[1],t.RGBA,t.RGBA,t.UNSIGNED_BYTE)}function Ki(t,e,r,n,o){r=ke(r,n);return Gi(t,e,r[0],r[1],o.internalFormatPackedFloat,t.RGBA,t.FLOAT)}function Xi(t,e,r,n,o){r=ke(r,n);return Gi(t,e,r[0],r[1],o.internalFormatPackedHalfFloat,t.RGBA,o.textureTypeHalfFloat)}function $i(t,e,r,n){return l(t,e,function(){return t.bindBuffer(t.ARRAY_BUFFER,n)}),je(t,e,r,"clipSpacePos",n,3,20,0)&&je(t,e,r,"uv",n,2,20,12)}function Yi(t,e,r,n,o,i,a){var s,u,c;l(t,e,function(){return t.bindTexture(t.TEXTURE_2D,r)}),c=i instanceof Uint8Array?(s=new Uint8Array(n*o*4),u=t.UNSIGNED_BYTE,t.RGBA):(s=new Float32Array(n*o*4),u=t.FLOAT,a.internalFormatPackedFloat),s.set(i),l(t,e,function(){return t.texImage2D(t.TEXTURE_2D,0,c,n,o,0,t.RGBA,u,s)}),l(t,e,function(){return t.bindTexture(t.TEXTURE_2D,null)})}function Qi(t,e,r,n){l(t,e,function(){return t.bindTexture(t.TEXTURE_2D,r)}),n.data instanceof Uint8Array?l(t,e,function(){return t.texImage2D(t.TEXTURE_2D,0,t.RGBA,n.width,n.height,0,t.RGBA,t.UNSIGNED_BYTE,n.data)}):l(t,e,function(){return t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,n)}),l(t,e,function(){return t.bindTexture(t.TEXTURE_2D,null)})}function Ji(t,e,r,n,o){var i=t.createBuffer(),a=(l(t,e,function(){return t.bindBuffer(t.PIXEL_PACK_BUFFER,i)}),16*r*n);return l(t,e,function(){return t.bufferData(t.PIXEL_PACK_BUFFER,a,t.STREAM_READ)}),l(t,e,function(){return t.readPixels(0,0,n,r,t.RGBA,t.FLOAT,0)}),l(t,e,function(){return t.bindBuffer(t.PIXEL_PACK_BUFFER,null)}),i}function Zi(t,e,r){r=new Float32Array(r);return t.bindBuffer(t.PIXEL_PACK_BUFFER,e),t.getBufferSubData(t.PIXEL_PACK_BUFFER,0,r),t.bindBuffer(t.PIXEL_PACK_BUFFER,null),r}function ta(t,e,r,n,o){var i=[n,r],a=i[0],s=i[1],u=new Uint8Array(r*n*4);return l(t,e,function(){return t.readPixels(0,0,a,s,o.downloadTextureFormat,t.UNSIGNED_BYTE,u)}),new Float32Array(u.buffer)}function ea(t,e,r,n,o,i,a,s){a=new Float32Array((i=ke(i,a))[0]*i[1]*4);return t.bindBuffer(t.PIXEL_PACK_BUFFER,e),t.getBufferSubData(t.PIXEL_PACK_BUFFER,0,a),t.bindBuffer(t.PIXEL_PACK_BUFFER,null),a}function ra(t,e,r,n){var o=new Float32Array(r*n*4);return l(t,e,function(){return t.readPixels(0,0,n,r,t.RGBA,t.FLOAT,o)}),o}var na=Object.freeze({createVertexShader:Wi,createVertexBuffer:Ui,createIndexBuffer:Vi,createFloat32MatrixTexture:Hi,createFloat16MatrixTexture:qi,createUnsignedBytesMatrixTexture:ji,createPackedMatrixTexture:Ki,createFloat16PackedMatrixTexture:Xi,bindVertexProgramAttributeStreams:$i,uploadDenseMatrixToTexture:Yi,uploadPixelDataToTexture:Qi,createBufferFromOutputTexture:Ji,downloadFloat32MatrixFromBuffer:Zi,downloadByteEncodedFloatMatrixFromOutputTexture:ta,downloadPackedMatrixFromBuffer:ea,downloadMatrixFromPackedOutputTexture:ra}),oa=(Object.defineProperty(i.prototype,"debug",{get:function(){return x.getBool("DEBUG")},enumerable:!0,configurable:!0}),i.prototype.dispose=function(){var t,e=this;this.disposed||(null!=this.program&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),null!=this.outputTexture&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing."),l(t=this.gl,this.debug,function(){return t.finish()}),l(t,this.debug,function(){return t.bindFramebuffer(t.FRAMEBUFFER,null)}),l(t,this.debug,function(){return t.deleteFramebuffer(e.framebuffer)}),l(t,this.debug,function(){return t.bindBuffer(t.ARRAY_BUFFER,null)}),l(t,this.debug,function(){return t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)}),l(t,this.debug,function(){return t.deleteBuffer(e.indexBuffer)}),this.disposed=!0)},i.prototype.createFloat32MatrixTexture=function(t,e){return this.throwIfDisposed(),Hi(this.gl,this.debug,t,e,this.textureConfig)},i.prototype.createFloat16MatrixTexture=function(t,e){return this.throwIfDisposed(),qi(this.gl,this.debug,t,e,this.textureConfig)},i.prototype.createUnsignedBytesMatrixTexture=function(t,e){return this.throwIfDisposed(),ji(this.gl,this.debug,t,e,this.textureConfig)},i.prototype.uploadPixelDataToTexture=function(t,e){this.throwIfDisposed(),Qi(this.gl,this.debug,t,e)},i.prototype.uploadDenseMatrixToTexture=function(t,e,r,n){this.throwIfDisposed(),Yi(this.gl,this.debug,t,e,r,n,this.textureConfig)},i.prototype.createFloat16PackedMatrixTexture=function(t,e){return this.throwIfDisposed(),Xi(this.gl,this.debug,t,e,this.textureConfig)},i.prototype.createPackedMatrixTexture=function(t,e){return this.throwIfDisposed(),Ki(this.gl,this.debug,t,e,this.textureConfig)},i.prototype.deleteMatrixTexture=function(t){var e=this;this.throwIfDisposed(),this.outputTexture===t&&(Je(this.gl,this.debug,this.framebuffer),this.outputTexture=null),l(this.gl,this.debug,function(){return e.gl.deleteTexture(t)})},i.prototype.downloadByteEncodedFloatMatrixFromOutputTexture=function(t,e,r){var n=this;return this.downloadMatrixDriver(t,function(){return ta(n.gl,n.debug,e,r,n.textureConfig)})},i.prototype.downloadPackedMatrixFromBuffer=function(t,e,r,n,o,i){return ea(this.gl,t,0,0,0,o,i,this.textureConfig)},i.prototype.downloadFloat32MatrixFromBuffer=function(t,e){return Zi(this.gl,t,e)},i.prototype.createBufferFromTexture=function(t,e,r){this.bindTextureToFrameBuffer(t);t=Ji(this.gl,this.debug,e,r,this.textureConfig);return this.unbindTextureToFrameBuffer(),t},i.prototype.createAndWaitForFence=function(){var t=this.createFence(this.gl);return this.pollFence(t)},i.prototype.createFence=function(t){var e,r,n,o,i=this;return x.getBool("WEBGL_FENCE_API_ENABLED")?(o=(n=t).fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),t.flush(),r=function(){var t=n.clientWaitSync(o,0,0);return t===n.ALREADY_SIGNALED||t===n.CONDITION_SATISFIED},e=o):r=0<x.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")?(e=this.beginQuery(),this.endQuery(),function(){return i.isQueryAvailable(e,x.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}):function(){return!0},{query:e,isFencePassed:r}},i.prototype.downloadMatrixFromPackedTexture=function(t,e,r){var n=this;return this.downloadMatrixDriver(t,function(){return ra(n.gl,n.debug,e,r)})},i.prototype.createProgram=function(t){this.throwIfDisposed();var e=this.gl,r=Pe(e,this.debug,t),n=Wi(e,this.debug),o=Le(e,this.debug);return l(e,this.debug,function(){return e.attachShader(o,n)}),l(e,this.debug,function(){return e.attachShader(o,r)}),ze(e,this.debug,o),this.debug&&We(e,this.debug,o),this.vertexAttrsAreBound||(this.setProgram(o),this.vertexAttrsAreBound=$i(e,this.debug,this.program,this.vertexBuffer)),o},i.prototype.deleteProgram=function(t){var e=this;this.throwIfDisposed(),t===this.program&&(this.program=null),null!=t&&l(this.gl,this.debug,function(){return e.gl.deleteProgram(t)})},i.prototype.setProgram=function(t){var e=this;this.throwIfDisposed(),this.program=t,null!=this.program&&this.debug&&We(this.gl,this.debug,this.program),l(this.gl,this.debug,function(){return e.gl.useProgram(t)})},i.prototype.getUniformLocation=function(t,e,r){return void 0===r&&(r=!0),this.throwIfDisposed(),r?Xe(this.gl,this.debug,t,e):$e(this.gl,t,e)},i.prototype.getAttributeLocation=function(t,e){var r=this;return this.throwIfDisposed(),l(this.gl,this.debug,function(){return r.gl.getAttribLocation(t,e)})},i.prototype.getUniformLocationNoThrow=function(t,e){return this.throwIfDisposed(),this.gl.getUniformLocation(t,e)},i.prototype.setInputMatrixTexture=function(t,e,r){this.throwIfDisposed(),this.throwIfNoProgram(),Ye(this.gl,this.debug,this.program,t,e,r)},i.prototype.setOutputMatrixTexture=function(t,e,r){this.setOutputMatrixTextureDriver(t,r,e)},i.prototype.setOutputPackedMatrixTexture=function(t,e,r){this.throwIfDisposed();e=ke(e,r),r=e[0];this.setOutputMatrixTextureDriver(t,r,e[1])},i.prototype.setOutputMatrixWriteRegion=function(t,e,r,n){this.setOutputMatrixWriteRegionDriver(r,t,n,e)},i.prototype.setOutputPackedMatrixWriteRegion=function(t,e,r,n){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")},i.prototype.debugValidate=function(){null!=this.program&&We(this.gl,this.debug,this.program),Ze(this.gl)},i.prototype.executeProgram=function(){this.throwIfDisposed(),this.throwIfNoProgram();var t=this.gl;this.debug&&this.debugValidate(),l(t,this.debug,function(){return t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0)})},i.prototype.blockUntilAllProgramsCompleted=function(){var t=this;this.throwIfDisposed(),l(this.gl,this.debug,function(){return t.gl.finish()})},i.prototype.getQueryTimerExtension=function(){return null==this.disjointQueryTimerExtension&&(this.disjointQueryTimerExtension=Fe(this.gl,this.debug,2===x.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension},i.prototype.getQueryTimerExtensionWebGL2=function(){return this.getQueryTimerExtension()},i.prototype.getQueryTimerExtensionWebGL1=function(){return this.getQueryTimerExtension()},i.prototype.beginQuery=function(){var t,e,r;return 2===x.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")?(e=this.gl,r=this.getQueryTimerExtensionWebGL2(),t=e.createQuery(),e.beginQuery(r.TIME_ELAPSED_EXT,t),t):(r=(e=this.getQueryTimerExtensionWebGL1()).createQueryEXT(),e.beginQueryEXT(e.TIME_ELAPSED_EXT,r),r)},i.prototype.endQuery=function(){var t,e;2!==x.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")?(t=this.getQueryTimerExtensionWebGL1()).endQueryEXT(t.TIME_ELAPSED_EXT):(t=this.gl,e=this.getQueryTimerExtensionWebGL2(),t.endQuery(e.TIME_ELAPSED_EXT))},i.prototype.waitForQueryAndGetTime=function(r){return y(this,void 0,void 0,function(){var e=this;return w(this,function(t){switch(t.label){case 0:return[4,vt(function(){return e.disposed||e.isQueryAvailable(r,x.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))})];case 1:return t.sent(),[2,this.getQueryTime(r,x.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))]}})})},i.prototype.getQueryTime=function(t,e){return 0===e?null:2===e?(e=this.gl).getQueryParameter(t,e.QUERY_RESULT)/1e6:(e=this.getQueryTimerExtensionWebGL1()).getQueryObjectEXT(t,e.QUERY_RESULT_EXT)/1e6},i.prototype.isQueryAvailable=function(t,e){var r,n;return 0===e||(n=2===e?(e=this.gl,r=this.getQueryTimerExtensionWebGL2(),e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)):(r=this.getQueryTimerExtensionWebGL1()).getQueryObjectEXT(t,r.QUERY_RESULT_AVAILABLE_EXT),null==this.disjoint&&(this.disjoint=this.gl.getParameter(r.GPU_DISJOINT_EXT)),n&&!this.disjoint)},i.prototype.pollFence=function(e){var r=this;return new Promise(function(t){r.addItemToPoll(function(){return e.isFencePassed()},function(){return t()})})},i.prototype.pollItems=function(){for(var t=(t=>{for(var e=0;e<t.length&&t[e]();++e);return e-1})(this.itemsToPoll.map(function(t){return t.isDoneFn})),e=0;e<=t;++e)(0,this.itemsToPoll[e].resolveFn)();this.itemsToPoll=this.itemsToPoll.slice(t+1)},i.prototype.addItemToPoll=function(t,e){var r=this;this.itemsToPoll.push({isDoneFn:t,resolveFn:e}),1<this.itemsToPoll.length||vt(function(){return r.pollItems(),0===r.itemsToPoll.length})},i.prototype.bindTextureToFrameBuffer=function(t){this.throwIfDisposed(),Qe(this.gl,this.debug,t,this.framebuffer),this.debug&&Ze(this.gl)},i.prototype.unbindTextureToFrameBuffer=function(){null!=this.outputTexture?(Qe(this.gl,this.debug,this.outputTexture,this.framebuffer),this.debug&&Ze(this.gl)):Je(this.gl,this.debug,this.framebuffer)},i.prototype.downloadMatrixDriver=function(t,e){this.bindTextureToFrameBuffer(t);t=e();return this.unbindTextureToFrameBuffer(),t},i.prototype.setOutputMatrixTextureDriver=function(t,e,r){this.throwIfDisposed();var n=this.gl;Qe(n,this.debug,t,this.framebuffer),this.debug&&Ze(n),this.outputTexture=t,l(n,this.debug,function(){return n.viewport(0,0,e,r)}),l(n,this.debug,function(){return n.scissor(0,0,e,r)})},i.prototype.setOutputMatrixWriteRegionDriver=function(t,e,r,n){var o=this;this.throwIfDisposed(),l(this.gl,this.debug,function(){return o.gl.scissor(t,e,r,n)})},i.prototype.throwIfDisposed=function(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")},i.prototype.throwIfNoProgram=function(){if(null==this.program)throw new Error("No GPU program is currently set.")},i);function i(t){this.outputTexture=null,this.program=null,this.disposed=!1,this.vertexAttrsAreBound=!1,this.itemsToPoll=[];var e=x.getNumber("WEBGL_VERSION");null!=t?_e(e,this.gl=t):this.gl=Ie(e);if(1===x.getNumber("WEBGL_VERSION")){if(this.textureFloatExtension=Fe(this.gl,this.debug,"OES_texture_float"),pr(this.gl,"OES_texture_half_float"))this.textureHalfFloatExtension=Fe(this.gl,this.debug,"OES_texture_half_float");else if(x.get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension("WEBGL_color_buffer_float"),pr(this.gl,"EXT_color_buffer_half_float"))this.colorBufferHalfFloatExtension=Fe(this.gl,this.debug,"EXT_color_buffer_half_float");else if(x.get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(pr(this.gl,t="EXT_color_buffer_float"))this.colorBufferFloatExtension=this.gl.getExtension(t);else{if(!pr(this.gl,"EXT_color_buffer_half_float"))throw new Error("GL context does not support color renderable floats");this.colorBufferHalfFloatExtension=this.gl.getExtension("EXT_color_buffer_half_float")}this.vertexBuffer=Ui(this.gl,this.debug),this.indexBuffer=Vi(this.gl,this.debug),this.framebuffer=qe(this.gl,this.debug),this.textureConfig=Te(this.gl,this.textureHalfFloatExtension)}function ia(t,o){if(t.length!==o.length)throw Error("Binary was compiled with "+t.length+" inputs, but was executed with "+o.length+" inputs");t.forEach(function(t,e){var r=t.logicalShape,e=o[e],n=e.shape;if(!lt(r,n))throw Error("Binary was compiled with different shapes than the current args. Shapes "+r+" and "+n+" must match");if(!t.isUniform||!e.isUniform){r=t.texShape,n=e.isUniform?null:e.texData.texShape;if(!lt(r,n))throw Error("Binary was compiled with different texture shapes than the current args. Shape "+r+" and "+n+" must match")}})}function aa(t,e,r){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t;for(var n=r.filterWidth,o=r.inChannels,i=r.strideWidth,a=r.strideHeight,s=r.padInfo,u=r.outWidth,c=r.dilationWidth,l=r.dilationHeight,r=r.dataFormat,h=s.left,p=s.top,d=o*n,s=Bo(),f="channelsLast"===r,v=f?0:1,m=f?1:2,g="",y=0;y<=1;y++)for(var x=0;x<=1;x++)g+=`
          blockIndex = rc.y + `+x+`;
          pos = rc.x + `+y+`;

          if(blockIndex < `+t[1]+" && pos < "+t[0]+`) {
            offsetY = int(blockIndex / (`+u+")) * "+a+" - "+p+`;
            d0 = offsetY + `+l+" * (pos / "+d+`);

            if(d0 < `+e[v]+` && d0 >= 0) {

              offsetX = int(mod(float(blockIndex), `+u+".) * "+i+". - "+h+`.);
              d1 = offsetX + `+c+" * (int(mod(float(pos), "+d+".) / "+o+`.));

              if(d1 < `+e[m]+` && d1 >= 0) {

                ch = int(mod(float(pos), `+o+`.));

                if (`+f+`) {
                  innerDims = vec2(d1, ch);
                  result[`+(2*y+x)+`] = getChannel(
                    getA(d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[`+(2*y+x)+`] = getChannel(
                    getA(ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec2 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        `+g+`

        `+s.output+` = result;
      }
    `}function sa(t,e,r,n,o){this.variableNames=["x"],this.outputShape=[];var i=t[3]-1,t=(this.outputShape=t,"float("+r+") + float("+n+") * sum");this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -`+e+"; j <= "+e+`; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  `+i+`) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * `+(.5===o?"inversesqrt("+t+")":1===o?"1.0/("+t+")":"exp(log("+t+") * float(-"+o+"));")+`;
        setOutput(val);
      }
    `}function ua(t,e,r,n,o){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=t,this.depth=t[3],this.depthRadius=e,this.bias=r,this.alpha=n,this.beta=o,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < `+this.depth+`; ++d) {
          int depthBegin = int(max(0.0, float(d - `+e+`)));
          int depthEnd = int(min(float(`+this.depth+`),
              float(d + `+e+` + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = `+this.depth+`;

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(`+n+") * norm + float("+r+`);

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(`+n+`)
                * float(`+o+`)
                * getInputImage(b ,r ,c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * `+o+`);
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}function ca(t,e,r,n,o){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;var i=t[3]-1,t=(this.outputShape=t,"float("+r+") + float("+n+") * sum");this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < `+this.outputShape[3]+`;
        bool hasNextRow = c < `+this.outputShape[2]+`;

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - `+e+`;
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - `+e+"; j <= "+e+`; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(`+i+`));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * `+(.5===o?"inversesqrt("+t+")":1===o?"1.0/("+t+")":"exp(log("+t+") * float(-"+o+"));")+`;
        setOutput(result);
      }
    `}function la(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;var e=t.effectiveFilterHeight,r=t.effectiveFilterWidth,n=e-1-t.padInfo.top,o=r-1-t.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(`+n+", "+o+`);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < `+e+`;
          wR += `+t.dilationHeight+`) {
          float dyR = float(dyRCorner + wR) / `+t.strideHeight+`.0;

          if (dyR < 0.0 || dyR >= `+t.outHeight+`.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < `+r+`; wC++) {
            float dyC = float(dyCCorner + wC) / `+t.strideWidth+`.0;

            if (dyC < 0.0 || dyC >= `+t.outWidth+`.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = `+(e*r-1)+` - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * `+r+` + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}function ha(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;var e=t.effectiveFilterDepth,r=t.effectiveFilterHeight,n=t.effectiveFilterWidth,o=e-1-t.padInfo.front,i=r-1-t.padInfo.top,a=n-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(`+o+", "+i+", "+a+`);

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < `+e+`;
           wD += `+t.dilationDepth+`) {
          float dyD = float(dyDCorner + wD) / `+t.strideDepth+`.0;

          if (dyD < 0.0 || dyD >= `+t.outDepth+`.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < `+r+`;
              wR += `+t.dilationHeight+`) {
            float dyR = float(dyRCorner + wR) / `+t.strideHeight+`.0;

            if (dyR < 0.0 || dyR >= `+t.outHeight+`.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < `+n+`;
                wC += `+t.dilationWidth+`) {
              float dyC = float(dyCCorner + wC) / `+t.strideWidth+`.0;

              if (dyC < 0.0 || dyC >= `+t.outWidth+`.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = `+(e*r*n-1)+` -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * `+r+" * "+n+` +
                  wR * `+n+` + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}function pa(t,e,r,n,o,i,a){void 0===r&&(r=!1),void 0===n&&(n=!1),void 0===o&&(o=!1),void 0===i&&(i=null),void 0===a&&(a=!1),this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e;var e=r?t[1]:t[2],t=Math.ceil(e/2),e=r?"i * 2, rc.y":"rc.y, i * 2",s=n?"rc.z, i * 2":"i * 2, rc.z",r=r?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],n=n?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],u="",c="",i=(i&&(u=a?`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          `+i+`
        }`:`vec4 activation(vec4 x) {
          `+i+`
        }`,c="result = activation(result);"),o?"result += getBiasAtOutCoords();":"");o&&this.variableNames.push("bias"),a&&this.variableNames.push("preluActivationWeights"),this.userCode=`
      `+u+`

      const float sharedDimension = `+t+`.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        for (int i = 0; i < `+t+`; i++) {
          vec4 a = getMatrixA(rc.x, `+e+`);
          vec4 b = getMatrixB(rc.x, `+s+`);

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (`+r[0]+" * "+n[0]+`);
          result += (`+r[1]+" * "+n[1]+`);
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        `+i+`

        `+c+`

        setOutput(result);
      }
    `}function da(t,e,r,n){this.variableNames=["indices"],this.outputShape=[t,e],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(`+n+"), float("+r+`),
                      float(index == coords.y)));
      }
    `}function fa(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;var e,r,n,o,i,a=(this.outputShape=t).length;0===a?this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `:(n=Oo("rc",a),e=I(a),r=((t,e,r)=>{if(1===t)return"rc > "+e[0];for(var n="",o=t-2;o<t;o++)n+=r[o]+" >= "+e[o],o<t-1&&(n+="||");return n})(a,t,n),o=t[t.length-1],i=t[t.length-2],a=1===a?"":`
    int r = `+(a=n.slice(-2))[0]+`;
    int c = `+a[1]+`;
    int rp1 = r + 1;
    int cp1 = c + 1;

    bool cEdge = cp1 >= `+o+`;
    bool rEdge = rp1 >= `+i+`;
  `,t=((t,e)=>{for(var r=[],n=0;n<=1;n++)for(var o=0;o<=1;o++){for(var i=(0===n?"r":"rp1")+", "+(0===o?"c":"cp1"),a=2;a<t;a++)i=e[e.length-1-a]+","+i;r.push(i)}return r})(i=(o=t).length,n),n=1===i?`getA(rc),
            rc + 1 >= `+o[0]+` ? 0. : getA(rc + 1),
            0, 0`:"getA("+t[0]+`),
          cEdge ? 0. : getA(`+t[1]+`),
          rEdge ? 0. : getA(`+t[2]+`),
          rEdge || cEdge ? 0. : getA(`+t[3]+")",this.userCode=`
        void main() {
          `+e+` rc = getOutputCoords();

          if(`+r+`) {
            setOutput(vec4(0));
          } else {
            `+a+`

            setOutput(vec4(`+n+`));
          }
        }
      `)}function va(r,t,e){this.variableNames=["x"],this.outputShape=t.map(function(t,e){return t[0]+r[e]+t[1]});var n=r.length,o=I(n),i=t.map(function(t){return t[0]}).join(","),t=t.map(function(t,e){return t[0]+r[e]}).join(","),a=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);this.userCode=1!==n?`
      `+o+" start = "+o+"("+i+`);
      `+o+" end = "+o+"("+t+`);

      void main() {
        `+o+` outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(float(`+e+`));
        } else {
          `+o+` coords = outC - start;
          setOutput(getX(`+a+`));
        }
      }
    `:`
        int start = `+i+`;
        int end = `+t+`;

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(float(`+e+`));
          } else {
            setOutput(getX(outC - start));
          }
        }
      `}function ma(r,t,e){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t.map(function(t,e){return t[0]+r[e]+t[1]});for(var n=r.length,o=I(n),i=t.map(function(t){return t[0]}).join(","),t=t.map(function(t,e){return t[0]+r[e]}).join(","),a=Oo("rc",n),s=Oo("source",n),u=a[n-1]+" < "+this.outputShape[n-1],c=1===n?"source":"vec2("+s.slice(-2).join()+")",l=[o+" rc = outputLoc;",a[n-1]+` += 1;
       if(`+u+`) {
      `,1===n?"":`}
       rc = outputLoc;
       `+a[n-2]+` += 1;
       if(`+a[n-2]+" < "+this.outputShape[n-2]+") {",1===n?"":"  "+a[n-1]+` += 1;
         if(`+u+") {"],h=1===n?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",p="",d=0,f=1===n?2:4;d<f;d++)p+=`
        `+l[d]+`
        if (`+h+`) {
          result[`+d+"] = float("+e+`);
        } else {
          `+o+` source = rc - start;
          result[`+d+"] = getChannel(getX("+s.join()+"), "+c+`);
        }
      `;this.userCode=`
      const `+o+" start = "+o+"("+i+`);
      const `+o+" end = "+o+"("+t+`);

      void main() {
        `+o+` outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        `+(p+=1===n?"} ":"}}")+`
        setOutput(result);
      }
    `}function ga(t,e,r){if(this.variableNames=["x"],"avg"===e&&r)throw new Error("Cannot compute positions for average pool.");var n=t.filterWidth,o=t.strideHeight,i=t.strideWidth,a=t.dilationHeight,s=t.dilationWidth,u=t.effectiveFilterHeight,c=t.effectiveFilterWidth,l=t.padInfo.top,h=t.padInfo.left,p=(this.outputShape=t.outShape,"avg"===e),d=p?"0.0":"-1.0 / 1e-20";r?this.userCode=`
        const ivec2 strides = ivec2(`+o+", "+i+`);
        const ivec2 pads = ivec2(`+l+", "+h+`);

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < `+u+`;
              wR += `+a+`) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= `+t.inHeight+`) {
              continue;
            }

            for (int wC = 0; wC < `+c+`;
                wC += `+s+`) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= `+t.inWidth+`) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = wR * `+c+` + wC;
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `:(r="avg"===e?"avgValue / count":e+"("+e+"("+e+"(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])",c=4*Math.floor(n/4),this.userCode=`
      const ivec2 strides = ivec2(`+o+", "+i+`);
      const ivec2 pads = ivec2(`+l+", "+h+`);
      const float initializationValue = `+d+`;
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= `+t.inWidth+`) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(`+d+`);
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < `+u+`;
            wR += `+a+`) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= `+t.inHeight+`) {
            continue;
          }

          for (int wC = 0; wC < `+c+`; wC += 4) {
            int xC = xCCorner + wC * `+s+`;

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + `+s+`, d),
              getValue(batch, xR, xC + 2 * `+s+`, d),
              getValue(batch, xR, xC + 3 * `+s+`, d)
            );

            `+(e=`
      if (`+p+`) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = max(values, minMaxValue);
      }
    `)+`
          }

          int xC = xCCorner + `+c+`;
          if (`+(1==(o=n%4))+`) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            `+e+`
          } else if (`+(2==o)+`) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + `+s+`, d),
              initializationValue,
              initializationValue
            );

            `+e+`
          } else if (`+(3==o)+`) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + `+s+`, d),
              getValue(batch, xR, xC + 2 * `+s+`, d),
              initializationValue
            );

            `+e+`
          }
        }
        setOutput(`+r+`);
      }
    `)}function ya(t,e,r){if(this.variableNames=["x"],"avg"===e&&r)throw new Error("Cannot compute positions for average pool.");var n=t.filterWidth,o=t.strideDepth,i=t.strideHeight,a=t.strideWidth,s=t.dilationDepth,u=t.dilationHeight,c=t.dilationWidth,l=t.effectiveFilterDepth,h=t.effectiveFilterHeight,p=t.effectiveFilterWidth,d=t.padInfo.front,f=t.padInfo.top,v=t.padInfo.left,m=(this.outputShape=t.outShape,"avg"===e),g=m?"0.0":"-1.0 / 1e-20";r?this.userCode=`
        const ivec3 strides =
            ivec3(`+o+", "+i+", "+a+`);
        const ivec3 pads = ivec3(`+d+", "+f+", "+v+`);

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < `+l+`;
              wD += `+s+`) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= `+t.inDepth+`) {
              continue;
            }

            for (int wR = 0; wR < `+h+`;
                wR += `+u+`) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= `+t.inHeight+`) {
                continue;
              }

              for (int wC = 0; wC < `+p+`;
                  wC += `+c+`) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= `+t.inWidth+`) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition =
                      wD * `+h+" * "+p+` +
                      wR * `+p+` + wC;;
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `:(r="avg"===e?"avgValue / count":e+"("+e+"("+e+"(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])",p=4*Math.floor(n/4),this.userCode=`
      const ivec3 strides =
        ivec3(`+o+", "+i+", "+a+`);
      const ivec3 pads = ivec3(`+d+", "+f+", "+v+`);
      const float initializationValue = `+g+`;
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= `+t.inWidth+`) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(`+g+`);
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < `+l+`;
            wD += `+s+`) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= `+t.inDepth+`) {
            continue;
          }

          for (int wR = 0; wR < `+h+`;
            wR += `+u+`) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= `+t.inHeight+`) {
              continue;
            }

            for (int wC = 0; wC < `+p+`; wC += 4) {
              int xC = xCCorner + wC * `+c+`;

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + `+c+`, ch),
                getValue(batch, xD, xR, xC + 2 * `+c+`, ch),
                getValue(batch, xD, xR, xC + 3 * `+c+`, ch)
              );

              `+(e=`
      if (`+m+`) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = max(values, minMaxValue);
      }
    `)+`
            }

            int xC = xCCorner + `+p+`;
            if (`+(1==(o=n%4))+`) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              `+e+`
            } else if (`+(2==o)+`) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + `+c+`, ch),
                initializationValue,
                initializationValue
              );

              `+e+`
            } else if (`+(3==o)+`) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + `+c+`, ch),
                getValue(batch, xD, xR, xC + 2 * `+c+`, ch),
                initializationValue
              );

              `+e+`
            }
          }
          setOutput(`+r+`);
        }
      }
    `)}function xa(t,e){this.variableNames=["x"];var r=t.windowSize,n=t.batchSize,t=t.inSize,o=Math.ceil(t/r),n=(this.outputShape=[n,o],"0.0"),o="",i=("prod"===e?n="1.0":"min"===e?(n="1.0 / 1e-20",o="min"):"max"===e&&(n="-1.0 / 1e-20",o="max"),e+"("+e+"("+e+"(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])"),a=("sum"===e?i="sumValue":"prod"===e?i="prodValue":"all"===e?i="allValue":"any"===e&&(i="anyValue"),4*Math.floor(r/4)),s=r%4,o=`
      if (`+("sum"===e)+`) {
        sumValue += dot(values, ones);
      } else if (`+("prod"===e)+`) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = `+o+`(values, minMaxValue);
      }
    `,u="vec4",e=("all"===e?(n="1.0",o=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,u="bvec4"):"any"===e&&(n="0.0",o=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,u="bvec4"),"");this.userCode=`
      const float initializationValue = `+n+`;
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        `+(e=0<t%r?`
        if (inIdx < 0 || inIdx >= `+t+`) {
          return initializationValue;
        }
      `:e)+`
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * `+r+`;

        vec4 minMaxValue = vec4(`+n+`);
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < `+a+`; i += 4) {
          int inIdx = inOffset + i;
          `+u+" values = "+u+`(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          `+o+`
        }

        int inIdx = inOffset + `+a+`;
        if (`+(1==s)+`) {
          `+u+" values = "+u+`(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          `+o+`
        } else if (`+(2==s)+`) {
          `+u+" values = "+u+`(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          `+o+`
        } else if (`+(3==s)+`) {
          `+u+" values = "+u+`(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          `+o+`
        }
        setOutput(`+i+`);
      }
    `}function ba(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t;for(var r="",n=0;n<4;n++){var o="thisRC = rc;";n%2==1&&(o+="thisRC.z += 1;"),1<n&&(o+="thisRC.y += 1;"),r+=`
        `+o+`
        `+(0<n?"if(thisRC.y < rows && thisRC.z < cols){":"")+`
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[`+n+`] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        `+(0<n?"}":"")+`
      `}this.userCode=`
      
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      `+Lo(["r","c","d"],e)+`
      return ivec3(r, c, d);
    }
  
      `+zo(t)+`

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = `+t[1]+`;
        int cols = `+t[2]+`;

        `+r+`

        setOutput(result);
      }
    `}function wa(t,e,r){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e.shape;var n=(e=e.shape)[1],e=e[2],o=(t=t.shape)[1],t=t[2],i=[r&&1<o?n-1:n,r&&1<t?e-1:e],r=[r&&1<o?o-1:o,r&&1<t?t-1:t],a=i[0]/r[0],i=i[1]/r[1],r=1/a,s=1/i,u=2*Math.ceil(r)+2,c=2*Math.ceil(s)+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(`+a+`);
        const float widthScale = float(`+i+`);

        const float invHeightScale = float(`+r+`);
        const float invWidthScale = float(`+s+`);

        const int winHeight = int(`+u+`);
        const int winWidth = int(`+c+`);

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= `+o+`) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= `+t+`) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), `+(n-1)+`.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), `+(e-1)+`.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}function Ca(t,e,r,n){this.variableNames=["A"],this.outputShape=[];var o=t[0],i=t[1],a=t[2],o=(this.outputShape=[o,e,r,t[3]],[n&&1<e?i-1:i,n&&1<r?a-1:a]),t=[n&&1<e?e-1:e,n&&1<r?r-1:r];this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          `+o[0]/t[0]+`,
          `+o[1]/t[1]+`);
      const vec2 inputShapeRC = vec2(`+i+".0, "+a+`.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = vec2(yRC) * effectiveInputOverOutputRatioRC;

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(sourceFracIndexRC);
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}function Ea(t,e,r,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];var o=t[0],i=t[1],a=t[2],t=t[3],o=(this.outputShape=[o,e,r,t],[n&&1<e?i-1:i,n&&1<r?a-1:a]),e=[n&&1<e?e-1:e,n&&1<r?r-1:r];this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          `+o[0]/e[0]+`,
          `+o[1]/e[1]+`,
          `+o[1]/e[1]+`);
      const vec3 inputShapeRC = vec3(`+i+".0, "+a+`.0,
                                     `+a+`.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = vec3(yRC) * effectiveInputOverOutputRatioRC;

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(sourceFracIndexRC);
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < `+(t-1)+`;
        bool hasNextRow = coords.z < `+(r-1)+`;

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}function Sa(t,e,r){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e.shape;var n=(e=e.shape)[1],e=e[2],o=(t=t.shape)[1],t=t[2],i=[r&&1<o?n-1:n,r&&1<t?e-1:e],a=[r&&1<o?o-1:o,r&&1<t?t-1:t],s=i[0]/a[0],u=i[1]/a[1],c=1/s,l=1/u,h=2*Math.ceil(c)+2,p=2*Math.ceil(l)+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(`+s+`);
        const float widthScale = float(`+u+`);

        const float invHeightScale = float(`+c+`);
        const float invWidthScale = float(`+l+`);

        const int winHeight = int(`+h+`);
        const int winWidth = int(`+p+`);

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= `+o+`) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= `+t+`) {
              continue;
            }

            float sourceFracRow =
              float(`+i[0]+`) *
                (float(dyR) / float(`+a[0]+`));

            float sourceFracCol =
                float(`+i[1]+`) *
                  (float(dyC) / float(`+a[1]+`));

            int sourceNearestRow = int(min(
                float(int(`+n+`) - 1),
                `+r+` ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(`+e+`) - 1),
                `+r+` ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}function _a(t,e,r,n){this.variableNames=["A"],this.outputShape=[];var o=t[0],i=t[1],a=t[2],o=(this.outputShape=[o,e,r,t[3]],[n&&1<e?i-1:i,n&&1<r?a-1:a]),t=[n&&1<e?e-1:e,n&&1<r?r-1:r];this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          `+o[0]/t[0]+`,
          `+o[1]/t[1]+`);
      const vec2 inputShapeRC = vec2(`+i+".0, "+a+`.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = vec2(yRC) * effectiveInputOverOutputRatioRC;

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + `+(n?"0.5":"0.0")+`)));

        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}function Ia(r,n){this.variableNames=["x"];var t,e=r.length;if(4<e)throw new Error("WebGL backend: Reverse of rank-"+e+" tensor is not yet supported");this.outputShape=r,1!==e?(t=r.map(function(t,e){return e=e,-1!==n.indexOf(e)&&1!==r[e]?r[e]+" - coords["+e+"] - 1":"coords["+e+"]"}).join(","),e=I(e),this.userCode=`
      void main() {
        `+e+` coords = getOutputCoords();
        setOutput(getX(`+t+`));
      }
    `):this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(`+r[0]+` - coord - 1));
        }
      `}function Ra(o,i){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;var t=o.length;if(4<t)throw new Error("WebGL backend: Reverse of rank-"+t+" tensor is not yet supported");this.outputShape=o;var e=Oo("rc",t),r=e[t-1]+" + 1 < "+this.outputShape[t-1],n=e[t-2]+" + 1 < "+this.outputShape[t-2],a=I(t);function s(n){var t=o.map(function(t,e){return e=e,r=n,-1!==i.indexOf(e)&&1!==o[e]?o[e]+" - "+r[e]+" - 1":""+r[e];var r});return"getChannel(getX("+t.join(",")+"), vec2("+t.slice(-2).join(",")+"))"}this.userCode=1===t?`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(`+o[0]+` - rc - 1),
            `+o[0]+` - rc - 1);
          if(`+r+`){
              result.g = getChannel(getX(`+o[0]+` - (rc  + 1) - 1),
                `+o[0]+` - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:`
        void main() {
          `+a+` rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = `+s(e.slice())+`;
          if(`+r+`){
            result.g = `+((a=e.slice())[t-1]="("+a[t-1]+" + 1)",s(a))+`;
          }
          if(`+n+`) {
            result.b = `+((a=e.slice())[t-2]="("+a[t-2]+" + 1)",s(a))+`;
            if(`+r+`) {
              result.a = `+((n=e.slice())[t-1]="("+n[t-1]+" + 1)",n[t-2]="("+n[t-2]+" + 1)",s(n))+`;
            }
          }
          setOutput(result);
        }
    `}function ka(t,e,r,n,o,i,a){void 0===a&&(a=!0),this.variableNames=["updates","indices","defaultValue"],this.outputShape=i;var a=I(o.length),i=I(i.length),s="";1===r?s="i":2===r&&(s="i, j"),r="",1===n?r="i":2===n&&(r="i, coords[1]"),this.userCode=`
        `+a+" strides = "+a+"("+o+`);

        void main() {
          `+i+` coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < `+t+`; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < `+e+`; j++) {
              int index = round(`+("getIndices("+s+")")+`);
              flattenedIndex += index * `+(1<e?"strides[j]":"strides")+`;
            }
            if (flattenedIndex == coords[0]) {
              sum += `+("getUpdates("+r+")")+`;
              found = true;
            }
          }
          setOutput(mix(getDefaultValue(), sum, float(found)));
        }
      `}function Ta(t,e){this.variableNames=["x","segmentIds"];var r=t.windowSize,n=t.batchSize,o=t.inSize,i=(t=t.numSegments)*Math.ceil(o/r),n=(this.outputShape=[n,i],4*Math.floor(r/4)),i=r%4,a=`
        sumValue += dot(values, segFilter);
    `,s="",u="";this.userCode=`
      const float initializationValue = 0.0;

      float getValue(int batch, int inIdx) {
        `+(s=0<o%r?`
        if (inIdx < 0 || inIdx >= `+o+`) {
          return initializationValue;
        }
      `:s)+`
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        `+(u=0<o%r?`
        if (inIdx < 0 || inIdx >= `+o+`) {
          return -1.0;
        }
      `:u)+`
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          `+t+")) * float("+r+`));
        int currentSeg = int(mod(float(outIdx), float(`+t+`)));

        float sumValue = 0.0;

        for (int i = 0; i < `+n+`; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          `+a+`
        }

        int inIdx = inOffset + `+n+`;
        if (`+(1==i)+`) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          `+a+`
        } else if (`+(2==i)+`) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          `+a+`
        } else if (`+(3==i)+`) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          `+a+`
        }
        setOutput(sumValue);
      }
    `}function Aa(t,e,r){var n,o;if(this.variableNames=["c","a","b"],this.outputShape=e,4<r)throw Error("Where for rank "+r+" is not yet supported");if(1===r)n=o="resRC";else{for(var i=["resRC.x","resRC.y","resRC.z","resRC.w"],a=[],s=[],u=0;u<e.length;u++)s.push(""+i[u]),u<t&&a.push(""+i[u]);n=a.join(),o=s.join()}r=I(r),this.userCode=`
      void main() {
        `+r+` resRC = getOutputCoords();
        float cVal = getC(`+n+`);
        if (cVal >= 1.0) {
          setOutput(getA(`+o+`));
        } else {
          setOutput(getB(`+o+`));
        }
      }
    `}function Da(t,e,r){this.variableNames=["x"];var n,o=(this.outputShape=r).length,i=I(r.length),a=I(r.length),s="";s=1===o?"coords * strides + begin":(n=0,r.map(function(t,e){return n++,1===r.length?"coords * strides["+e+"] + begin["+e+"]":"coords["+(n-1)+"] * strides["+e+"] + begin["+e+"]"}).join(",")),this.userCode=`
      `+i+" begin = "+i+"("+t+`);
      `+i+" strides = "+i+"("+e+`);

      void main() {
        `+a+` coords = getOutputCoords();
        setOutput(getX(`+s+`));
      }
    `}Wa.prototype.getCustomSetupFunc=function(r){var n=this;return function(t,e){null==n.seedLoc&&(n.seedLoc=t.getUniformLocation(e,"seed")),t.gl.uniform1f(n.seedLoc,r)}};var Fa=Wa,Na=(za.prototype.getCustomSetupFunc=function(r){var n=this;if(r.length!==this.rank)throw Error("The rank ("+this.rank+") of the program must match the length of start ("+r.length+")");return function(t,e){null==n.startLoc&&(n.startLoc=t.getUniformLocationNoThrow(e,"start"),null==n.startLoc)||t.gl.uniform1iv(n.startLoc,r)}},za),Pa=["x","y","z","w","u","v"],Ma=(La.prototype.getCustomSetupFunc=function(r){var n=this;if(r.length!==this.rank)throw Error("The rank ("+this.rank+") of the program must match the length of start ("+r.length+")");return function(t,e){null==n.startLoc&&(n.startLoc=t.getUniformLocationNoThrow(e,"start"),null==n.startLoc)||t.gl.uniform1iv(n.startLoc,r)}},La),Oa=(Ba.prototype.acquireTexture=function(t,e,r){var n,o,e=Ua(e,r),r=Va(t,e,r);return r in this.freeTextures||(this.freeTextures[r]=[]),r in this.usedTextures||(this.usedTextures[r]=[]),0<this.freeTextures[r].length?(this.numFreeTextures--,this.numUsedTextures++,this.log(),o=this.freeTextures[r].shift(),this.usedTextures[r].push(o),o):(this.numUsedTextures++,this.log(),e===Ce.PACKED_2X2_FLOAT32?n=this.gpgpu.createPackedMatrixTexture(t[0],t[1]):e===Ce.PACKED_2X2_FLOAT16?n=this.gpgpu.createFloat16PackedMatrixTexture(t[0],t[1]):e===Ce.UNPACKED_FLOAT32?n=this.gpgpu.createFloat32MatrixTexture(t[0],t[1]):e===Ce.UNPACKED_FLOAT16?n=this.gpgpu.createFloat16MatrixTexture(t[0],t[1]):e===Ce.PACKED_4X1_UNSIGNED_BYTE&&(n=this.gpgpu.createUnsignedBytesMatrixTexture(t[0],t[1])),this.usedTextures[r].push(n),n)},Ba.prototype.releaseTexture=function(t,e,r,n){if(null!=this.freeTextures){e=Va(e,Ua(r,n),n),r=(e in this.freeTextures||(this.freeTextures[e]=[]),this.freeTextures[e].push(t),this.numFreeTextures++,this.numUsedTextures--,this.usedTextures[e]),n=r.indexOf(t);if(n<0)throw new Error("Cannot release a texture that was never provided by this texture manager");r.splice(n,1),this.log()}},Ba.prototype.log=function(){var t;this.logEnabled&&(t=this.numFreeTextures+this.numUsedTextures,console.log("Free/Used",this.numFreeTextures+" / "+this.numUsedTextures,"("+t+")"))},Ba.prototype.getNumUsedTextures=function(){return this.numUsedTextures},Ba.prototype.getNumFreeTextures=function(){return this.numFreeTextures},Ba.prototype.dispose=function(){var e=this;if(null!=this.freeTextures){for(var t in this.freeTextures)this.freeTextures[t].forEach(function(t){e.gpgpu.deleteMatrixTexture(t)});for(var t in this.usedTextures)this.usedTextures[t].forEach(function(t){e.gpgpu.deleteMatrixTexture(t)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0}},Ba);function Ba(t){this.gpgpu=t,this.numUsedTextures=0,this.numFreeTextures=0,this.freeTextures={},this.logEnabled=!1,this.usedTextures={}}function La(t){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.rank=t.length;var e=I(this.rank),r=Oo("coords",this.rank),n=Oo("sourceLoc",this.rank),o=1===this.rank?"sourceLoc":"vec2("+n.slice(-2).join()+")",o="getChannel(getSource("+n.join()+"), "+o+")",i=`
      result.x = `+o+`;
      if (++`+r[this.rank-1]+" < "+t[this.rank-1]+`) {
        ++`+n[this.rank-1]+`;
        result.y = `+o+`;
        --`+n[this.rank-1]+`;
      }
    `,o=1===this.rank?"":`
      --`+r[this.rank-1]+`;
      if (++`+r[this.rank-2]+" < "+t[this.rank-2]+`) {
        ++`+n[this.rank-2]+`;
        result.z = `+o+`;
        if (++`+r[this.rank-1]+" < "+t[this.rank-1]+`) {
          ++`+n[this.rank-1]+`;
          result.w = `+o+`;
        }
      }
    `,t=this.rank<=4?`sourceLoc = coords +
            `+e+"("+t.map(function(t,e){return"start["+e+"]"}).join()+");":t.map(function(t,e){return n[e]+" = "+r[e]+" + start["+e+"];"}).join(`
`);this.userCode=`
      uniform int start[`+this.rank+`];
      void main() {
        `+e+` coords = getOutputCoords();
        `+e+` sourceLoc;
        `+t+`
        vec4 result = vec4(0.);
        `+i+`
        `+o+`
        setOutput(result);
      }
    `}function za(t){this.variableNames=["source"],this.outputShape=t,this.rank=t.length;var e=I(this.rank),r="uniform int start["+this.rank+"];",n=(t=>{if(1===t)return"sourceLoc";if(t<=6)return Pa.slice(0,t).map(function(t){return"sourceLoc."+t}).join(",");throw Error("Slicing for rank "+t+" is not yet supported")})(this.rank),e=`
        `+e+` sourceLoc;
        `+e+` coords = getOutputCoords();
        `+t.map(function(t,e){return"sourceLoc."+Pa[e]+" = start["+e+"] + coords."+Pa[e]+";"}).join(`
`)+`
      `;this.userCode=`
      `+r+`
      void main() {
        `+e+`
        setOutput(getSource(`+n+`));
      }
    `}function Wa(t,e,r){this.variableNames=["probs"],this.outputShape=[t,r],this.userCode=`
      uniform float seed;

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < `+(e-1)+`; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(`+(e-1)+`));
      }
    `}function Ua(t,e){if(t===we.UPLOAD)return Ce.PACKED_2X2_FLOAT32;if(t===we.RENDER||null==t)return e=e,x.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?e?Ce.PACKED_2X2_FLOAT32:Ce.UNPACKED_FLOAT32:e?Ce.PACKED_2X2_FLOAT16:Ce.UNPACKED_FLOAT16;if(t===we.DOWNLOAD||t===we.PIXELS)return Ce.PACKED_4X1_UNSIGNED_BYTE;throw new Error("Unknown logical texture type "+t)}function Va(t,e,r){return t[0]+"_"+t[1]+"_"+e+"_"+r}function Ga(t,e){this.variableNames=["A"];for(var r=new Array(t.length),n=0;n<r.length;n++)r[n]=t[n]*e[n];this.outputShape=r,this.rank=r.length;var o=I(this.rank),i=(t=>{var e=t.length;if(5<e)throw Error("Tile for rank "+e+" is not yet supported");if(1===e)return"imod(resRC, "+t[0]+")";for(var r=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],n=[],o=0;o<t.length;o++)n.push("imod("+r[o]+", "+t[o]+")");return n.join()})(t);this.userCode=`
      void main() {
        `+o+` resRC = getOutputCoords();
        setOutput(getA(`+i+`));
      }
    `}function Ha(t,e){this.variableNames=["A"];for(var r=new Array(t.length),n=0;n<r.length;n++)r[n]=t[e[n]];this.outputShape=r,this.rank=r.length;var o=I(this.rank),i=(t=>{var e=t.length;if(6<e)throw Error("Transpose for rank "+e+" is not yet supported");for(var r=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],n=new Array(e),o=0;o<t.length;o++)n[t[o]]=r[o];return n.join()})(e);this.userCode=`
    void main() {
      `+o+` resRC = getOutputCoords();
      setOutput(getA(`+i+`));
    }
    `}function qa(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;for(var r=new Array(t.length),n=0;n<r.length;n++)r[n]=t[e[n]];if(this.outputShape=r,this.rank=r.length,6<this.rank)throw Error("Packed transpose for rank "+this.rank+" is not yet supported.");for(var o=I(this.rank),i=Mo("rc",this.rank),a=new Array(this.rank),n=0;n<e.length;n++)a[e[n]]=i[n];var s="vec2("+a.slice(-2).join()+")",u="++"+i[this.rank-1]+" < "+r[this.rank-1],s="getChannel(getA("+a.join()+"), "+s+")";this.userCode=`
    void main() {
      `+o+` rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = `+s+`;
      if(`+u+`) {
        result[1] = `+s+`;
      }
      --`+i[this.rank-1]+`;
      if(++`+i[this.rank-2]+" < "+r[this.rank-2]+`) {
        result[2] = `+s+`;
        if(`+u+`) {
          result[3] = `+s+`;
        }
      }
      setOutput(result);
    }
    `}function f(t,e){this.variableNames=["A"],this.outputShape=t,this.userCode=`
      float unaryOperation(float x) {
        `+e+`
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}function ja(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.userCode=`
      vec4 unaryOperation(vec4 x) {
        `+e+`
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}function Ka(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1;var e=Oo("rc",t=(this.outputShape=t).length),r=I(t),n=((t,e)=>{if(1===t)return"rc";for(var r="",n=0;n<t;n++)r+=e[n],n<t-1&&(r+=",");return r})(t,e),e=e.slice(-2),t=t<=1?"rc":"vec2("+e.join(",")+")";this.userCode=`
      void main() {
        `+r+` rc = getOutputCoords();
        vec4 packedInput = getA(`+n+`);

        setOutput(getChannel(packedInput, `+t+`));
      }
    `}var Xa=1.7580993408473768,$a=1.0507009873554805,Ya="if (isnan(x)) return x;",Qa="return abs(x);",Ja=Ya+`
  return (x < 0.0) ? 0.0 : x;
`,Za=Ya+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,ts="return (x >= 0.0) ? x : (exp(x) - 1.0);",es="return -x;",rs="return ceil(x);",ns="return floor(x);",os="return exp(x);",is="return exp(x) - 1.0;",as="return x;",ss=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,us=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,cs=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,ls={};function hs(t,e){if(void 0===e&&(e=!1),"linear"===t)return"return x;";if("relu"===t)return e?ss:Ja;if("elu"===t)return e?cs:ts;if("relu6"===t)return e?us:Za;if("prelu"===t)return e?si:ai;throw new Error("Activation "+t+" has not been implemented for the WebGL backend.")}K(a,ps=to),a.prototype.numDataIds=function(){return this.texData.numDataIds()+(this.cpuBackend?this.cpuBackend.numDataIds():0)-this.pendingDeletes},a.prototype.write=function(t,e,r){if(x.getBool("DEBUG")&&this.checkNumericalProblems(t),"complex64"===r&&null!=t)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");var n={};return this.texData.set(n,{shape:e,dtype:r,values:t,usage:we.UPLOAD}),n},a.prototype.move=function(t,e,r,n){if(x.getBool("DEBUG")&&this.checkNumericalProblems(e),"complex64"===n)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(t,{shape:r,dtype:n,values:e,usage:we.UPLOAD})},a.prototype.readSync=function(t){var e,r,n=this.texData.get(t),o=n.values,i=n.dtype,a=n.complexTensors,s=n.shape;return null!=n.slice?(e=void 0,e=new(n.isPacked?ja:f)(s,as),n=this.runWebGLProgram(e,[{dataId:t,shape:s,dtype:i}],i),e=this.readSync(n.dataId),this.disposeData(n.dataId),e):null!=o?this.convertAndCacheOnCPU(t):"string"===i?o:((s=null!=this.activeTimers)&&(r=Lt()),n="complex64"===i?bo(a.real.dataSync(),a.imag.dataSync()):this.getValuesFromTexture(t),s&&(this.downloadWaitMs+=Lt()-r),this.convertAndCacheOnCPU(t,n))},a.prototype.read=function(d){return y(this,void 0,void 0,function(){var e,r,n,o,i,a,s,u,c,l,h,p;return w(this,function(t){switch(t.label){case 0:if(this.pendingRead.has(d))return e=this.pendingRead.get(d),[2,new Promise(function(t){return e.push(t)})];if(p=this.texData.get(d),u=p.values,r=p.shape,n=p.dtype,o=p.complexTensors,c=p.isPacked,null!=p.slice)return p=new(c?ja:f)(r,as),c=this.runWebGLProgram(p,[{dataId:d,shape:r,dtype:n}],n),p=this.read(c.dataId),this.disposeData(c.dataId),[2,p];if(null!=u)return[2,this.convertAndCacheOnCPU(d)];if(x.getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")||2!==x.getNumber("WEBGL_VERSION"))return i=null,"complex64"!==n&&x.get("WEBGL_BUFFER_SUPPORTED")&&(a=this.decode(d),c=this.texData.get(a.dataId),i=(p=this.gpgpu).createBufferFromTexture.apply(p,[c.texture].concat(Re(r)))),this.pendingRead.set(d,[]),"complex64"===n?[3,2]:[4,this.gpgpu.createAndWaitForFence()];throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");case 1:t.sent(),t.label=2;case 2:return"complex64"!==n?[3,4]:[4,Promise.all([o.real.data(),o.imag.data()])];case 3:return u=t.sent(),p=u[0],s=bo(p,u[1]),[3,5];case 4:s=null==i?this.getValuesFromTexture(d):(c=F(r),this.gpgpu.downloadFloat32MatrixFromBuffer(i,c)),t.label=5;case 5:return null!=a&&this.disposeData(a.dataId),l=this.convertAndCacheOnCPU(d,s),h=this.pendingRead.get(d),this.pendingRead.delete(d),h.forEach(function(t){return t(l)}),this.pendingDisposal.has(d)&&(this.pendingDisposal.delete(d),this.disposeData(d),this.pendingDeletes--),[2,l]}})})},a.prototype.checkNumericalProblems=function(t){if(null!=t)for(var e=0;e<t.length;e++){var r=t[e];if(!Ae(r))throw x.getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error("The value "+r+" cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'"):Error("The value "+r+" cannot be represented on this device.")}},a.prototype.getValuesFromTexture=function(t){var e,r,n,o=this.texData.get(t),i=o.shape,a=o.dtype,o=o.isPacked,s=F(i);return x.getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")?(e=this.decode(t),n=this.texData.get(e.dataId),r=(r=this.gpgpu).downloadMatrixFromPackedTexture.apply(r,[n.texture].concat(Re(i))).subarray(0,s),this.disposeData(e.dataId),r):(e=(n=x.getBool("WEBGL_PACK")&&!0===o)?ir(i):i,r=new(n?Ai:Ti)(e),o=this.runWebGLProgram(r,[{shape:e,dtype:a,dataId:t}],"float32"),i=this.texData.get(o.dataId),n=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(i.texture,i.texShape[0],i.texShape[1]).subarray(0,s),this.disposeData(o.dataId),n)},a.prototype.time=function(a){return y(this,void 0,void 0,function(){var e,r,n,o,i;return w(this,function(t){switch(t.label){case 0:return o=this.activeTimers,e=!(r=[]),null==this.programTimersStack?(this.programTimersStack=r,e=!0):this.activeTimers.push(r),this.activeTimers=r,a(),r=ct(this.activeTimers.map(function(t){return t.query})).filter(function(t){return null!=t}),n=ct(this.activeTimers.map(function(t){return t.name})).filter(function(t){return null!=t}),this.activeTimers=o,e&&(this.programTimersStack=null),o={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null},0<x.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")?[4,Promise.all(r)]:[3,2];case 1:return i=t.sent(),o.kernelMs=at(i),o.getExtraProfileInfo=function(){return i.map(function(t,e){return{name:n[e],ms:t}}).map(function(t){return t.name+": "+t.ms}).join(", ")},[3,3];case 2:o.kernelMs={error:"WebGL query timers are not supported in this environment."},t.label=3;case 3:return this.uploadWaitMs=0,this.downloadWaitMs=0,[2,o]}})})},a.prototype.memory=function(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU}},a.prototype.startTimer=function(){return 0<x.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")?this.gpgpu.beginQuery():{startMs:Lt(),endMs:null}},a.prototype.endTimer=function(t){return 0<x.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")?this.gpgpu.endQuery():t.endMs=Lt(),t},a.prototype.getQueryTime=function(e){return y(this,void 0,void 0,function(){return w(this,function(t){return 0<x.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")?[2,this.gpgpu.waitForQueryAndGetTime(e)]:[2,e.endMs-e.startMs]})})},a.prototype.disposeData=function(t){var e;this.pendingDisposal.has(t)||(this.pendingRead.has(t)?(this.pendingDisposal.add(t),this.pendingDeletes++):this.texData.has(t)&&(this.releaseGPUData(t),null!=(e=this.texData.get(t).complexTensors)&&(e.real.dispose(),e.imag.dispose()),this.texData.delete(t)))},a.prototype.releaseGPUData=function(t){var e=this.texData.get(t),r=e.texture,n=e.dtype,o=e.texShape,i=e.usage,a=e.isPacked,e=e.slice,e=e&&e.origDataId||t,s=this.dataRefCount.get(e),s=(1<s?this.dataRefCount.set(e,s-1):(this.dataRefCount.delete(e),null!=r&&(this.numBytesInGPU-=this.computeBytes(o,n),this.textureManager.releaseTexture(r,o,i,a))),this.texData.get(t));s.texture=null,s.texShape=null,s.isPacked=!1,s.slice=null},a.prototype.getTexture=function(t){return this.uploadToGPU(t),this.texData.get(t).texture},a.prototype.getDataInfo=function(t){return this.texData.get(t)},a.prototype.getCPUBackend=function(){return x.getBool("WEBGL_CPU_FORWARD")?(null==this.cpuBackend&&(this.cpuBackend=E.findBackend("cpu")),this.cpuBackend):null},a.prototype.shouldExecuteOnCPU=function(t,e){var r=this;return void 0===e&&(e=128),null!=this.getCPUBackend()&&t.every(function(t){return null==r.texData.get(t.dataId).texture&&t.size<e})},a.prototype.getGPGPUContext=function(){return this.gpgpu},a.prototype.complex=function(t,e){var r=this.makeOutput(t.shape,"complex64");return this.texData.get(r.dataId).complexTensors={real:E.keep(t.clone()),imag:E.keep(e.clone())},r},a.prototype.real=function(t){return this.texData.get(t.dataId).complexTensors.real.clone()},a.prototype.imag=function(t){return this.texData.get(t.dataId).complexTensors.imag.clone()},a.prototype.slice=function(t,e,r){var n,o;return this.shouldExecuteOnCPU([t])?this.cpuBackend.slice(t,e,r):0===F(r)?Lr([],r,t.dtype):(n=this.texData.get(t.dataId).isPacked,o=Xn(t.shape,e,r),n||!o?(o=(n=new(x.getBool("WEBGL_PACK_ARRAY_OPERATIONS")?Ma:Na)(r)).getCustomSetupFunc(e),this.compileAndRun(n,[t],null,o)):(this.uploadToGPU(t.dataId),this.shallowSlice(t,e,r)))},a.prototype.shallowSlice=function(t,e,r){var n=this.texData.get(t.dataId),o=this.makeOutput(r,t.dtype),i=this.texData.get(o.dataId),r=(Object.assign(i,n),i.shape=r,i.dtype=t.dtype,$n(e,t.strides)),e=(n.slice&&(r+=n.slice.flatOffset),i.slice={flatOffset:r,origDataId:n.slice&&n.slice.origDataId||t.dataId},this.dataRefCount.get(i.slice.origDataId)||1);return this.dataRefCount.set(i.slice.origDataId,e+1),o},a.prototype.stridedSlice=function(t,e,r,n){return this.shouldExecuteOnCPU([t])?this.cpuBackend.stridedSlice(t,e,r,n):(r=qn(e,r,n)).some(function(t){return 0===t})?Lr([],r):(e=new Da(e,n,r),this.compileAndRun(e,[t]))},a.prototype.reverse=function(t,e){e=new(x.getBool("WEBGL_PACK_ARRAY_OPERATIONS")?Ra:Ia)(t.shape,e);return this.compileAndRun(e,[t])},a.prototype.concat=function(t,e){var r,n;return"complex64"===t[0].dtype?(r=t.map(function(t){return Or(t)}),n=t.map(function(t){return Br(t)}),Mr(this.concat(r,e),this.concat(n,e))):this.shouldExecuteOnCPU(t)?this.cpuBackend.concat(t,e):1===t.length?t[0]:t.length>x.getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")?(r=Math.floor(t.length/2),n=this.concat(t.slice(0,r),e),r=this.concat(t.slice(r),e),this.concat([n,r],e)):x.getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&1<t[0].rank?(n=new ri(t.map(function(t){return t.shape}),e),this.compileAndRun(n,t)):(r=Pr(t.map(function(t){return t.shape}),e),n=t.map(function(t){return t.as2D(-1,F(t.shape.slice(e)))}),t=new ei(n.map(function(t){return t.shape})),this.compileAndRun(t,n).reshape(r))},a.prototype.neg=function(t){var e;return this.shouldExecuteOnCPU([t])?this.cpuBackend.neg(t):x.getBool("WEBGL_PACK_UNARY_OPERATIONS")?this.packedUnaryOp(t,es,t.dtype):(e=new f(t.shape,es),this.compileAndRun(e,[t]))},a.prototype.batchMatMul=function(t,e,r,n){var o,i,a=r?t.shape[2]:t.shape[1],s=n?e.shape[1]:e.shape[2],u=r?t.shape[1]:t.shape[2],c=t.shape[0];return(1===a||1===s)&&1e3<u?(r&&(t=t.transpose([0,2,1])),n&&(e=e.transpose([0,2,1])),i=1===s?t:t.as3D(c,u,1),o=1===s?2:1,u=1===s?e.as3D(c,1,u):e,this.multiply(i,u).sum(o,!0)):(i=ue(t.dtype,e.dtype),u=new pa(t.shape,[c,a,s],r,n),this.compileAndRun(u,[t,e],i))},a.prototype.fusedBatchMatMul=function(t){var e=t.a,r=t.b,n=t.transposeA,o=t.transposeB,i=t.bias,a=t.activation,t=t.preluActivationWeights,s=n?e.shape[2]:e.shape[1],u=o?r.shape[1]:r.shape[2],c=e.shape[0],l=ue(e.dtype,r.dtype),h=null!=i,p=null!=t,a=a?hs(a,!0):null,c=new pa(e.shape,[c,s,u],n,o,h,a,p),s=[e,r];return i&&s.push(i),t&&s.push(t),this.compileAndRun(c,s,l)},a.prototype.multiply=function(t,e){var r,n,o,i;return"complex64"===t.dtype?(i=this.texData.get(t.dataId),r=this.texData.get(e.dataId),n=new Qo("return areal * breal - aimag * bimag;",t.shape,e.shape),o=new Qo("return areal * bimag + aimag * breal;",t.shape,e.shape),i=[this.makeComplexComponentTensorInfo(t,i.complexTensors.real),this.makeComplexComponentTensorInfo(t,i.complexTensors.imag),this.makeComplexComponentTensorInfo(e,r.complexTensors.real),this.makeComplexComponentTensorInfo(e,r.complexTensors.imag)],r=this.compileAndRun(n,i),n=this.compileAndRun(o,i),o=this.complex(r,n),r.dispose(),n.dispose(),o):this.shouldExecuteOnCPU([t,e])?this.cpuBackend.multiply(t,e):x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?this.packedBinaryOp(t,e,ii,t.dtype):(i=new Jo(ii,t.shape,e.shape),this.compileAndRun(i,[t,e],t.dtype))},a.prototype.batchNormalization=function(t,e,r,n,o,i){var a=[t,e,r],s=null,i=(null!=i&&(s=i.shape,a.push(i)),null);return null!=o&&(i=o.shape,a.push(o)),o=new(x.getBool("WEBGL_PACK_NORMALIZATION")?Yo:$o)(t.shape,e.shape,r.shape,s,i,n),this.compileAndRun(o,a)},a.prototype.localResponseNormalization4D=function(t,e,r,n,o){e=new(x.getBool("WEBGL_PACK_NORMALIZATION")?ca:sa)(t.shape,e,r,n,o);return this.compileAndRun(e,[t])},a.prototype.LRNGrad=function(t,e,r,n,o,i,a){n=new ua(e.shape,n,o,i,a);return this.compileAndRun(n,[e,r,t])},a.prototype.tile=function(t,e){var r;return"string"===t.dtype?(r=this.readSync(t.dataId).map(function(t){return Ut(t)}),To(st(t.shape,t.dtype,r),e)):(r=new Ga(t.shape,e),this.compileAndRun(r,[t]))},a.prototype.pad=function(t,e,r){e=new(x.getBool("WEBGL_PACK_ARRAY_OPERATIONS")?ma:va)(t.shape,e,r);return this.compileAndRun(e,[t])},a.prototype.transpose=function(t,e){return this.shouldExecuteOnCPU([t])?this.cpuBackend.transpose(t,e):(e=new(x.getBool("WEBGL_PACK_ARRAY_OPERATIONS")?qa:Ha)(t.shape,e),this.compileAndRun(e,[t]))},a.prototype.gather=function(t,e,r){return this.shouldExecuteOnCPU([t,e])?this.cpuBackend.gather(t,e,r):(r=new Pi(t.shape,e.size,r),this.compileAndRun(r,[t,e]))},a.prototype.batchToSpaceND=function(t,e,r){k(t.rank<=4,function(){return"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet"});var n=e.reduce(function(t,e){return t*e}),o=Nn(t.shape,e,n),i=Pn(o.length,e.length),n=Mn(t.shape,e,n),a=On(r,e.length),r=Bn(n,r,e.length);return t.reshape(o).transpose(i).reshape(n).slice(a,r)},a.prototype.spaceToBatchND=function(t,e,r){k(t.rank<=4,function(){return"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet"});var n=e.reduce(function(t,e){return t*e}),o=[[0,0]];o.push.apply(o,r);for(var i=1+e.length;i<t.shape.length;++i)o.push([0,0]);var r=t.pad(o),a=Nn(r.shape,e,n,!1),s=Pn(a.length,e.length,!1),e=Mn(r.shape,e,n,!1);return r.reshape(a).transpose(s).reshape(e)},a.prototype.reduce=function(t,e,r){var n=t.shape[0],o=t.shape[1],i=zn(o),i=new xa({windowSize:i,inSize:o,batchSize:n},e),o=this.compileAndRun(i,[t],r);return 1===o.shape[1]?o:this.reduce(o,e,r)},a.prototype.argReduce=function(t,e,r){var n=t.shape[0],o=t.shape[1],i=(null!=(r=void 0===r?null:r)&&(n=r.shape[0],o=r.shape[1]),zn(o)),i=new Po({windowSize:i,inSize:o,batchSize:n},e,null==r),o=[t],n=(null!=r&&o.push(r),this.compileAndRun(i,o,"int32"));return 1===n.shape[1]?n:this.argReduce(t,e,n)},a.prototype.argReducePacked=function(t,e,r){var n=(null!=(r=void 0===r?null:r)?r:t).shape,o=zn(n[n.length-1]),n=new jo(n,o,e,null==r),o=this.compileAndRun(n,null==r?[t]:[t,r],"int32");return o.rank===t.rank?this.argReducePacked(t,e,o):o},a.prototype.sum=function(t,e){Tr("sum",e,t.rank);var e=Rr(t.shape,e),r=e[0],e=F(e[1]),e=t.as2D(-1,e),t=ce(t.dtype);return this.reduce(e,"sum",t).reshape(r)},a.prototype.prod=function(t,e){var r;return this.shouldExecuteOnCPU([t])?this.cpuBackend.prod(t,e):(r=(e=Rr(t.shape,e))[0],e=F(e[1]),e=t.as2D(-1,e),t=ce(t.dtype),this.reduce(e,"prod",t).reshape(r))},a.prototype.unsortedSegmentSum=function(t,e,r){var n=0,o=Ar([n],t.rank),i=t,a=(null!=o&&(i=t.transpose(o),n=Fr(1,t.rank)[0]),((t,e,r)=>{for(var n=[],o=t.length,i=0;i<o;i++)n.push(i!==e?t[i]:r);return n})(i.shape,n,r)),n=F([i.shape[n]]),i=i.as2D(-1,n),n=ce(t.dtype),t=this.segOpCompute(i,"unsortedSegmentSum",e,n,r).reshape(a);return t=null!=o?t.transpose(Dr(o)):t},a.prototype.segOpCompute=function(t,e,r,n,o){var i=t.shape[0],a=t.shape[1],s=((t,e)=>{var r,n=!1;for(t<=30?(r=t,n=!0):r=Ft(t,Math.floor(Math.sqrt(t)));!n;)e<r||r===t?n=!0:r=Ft(t,r+1);return r})(a,o),i=new Ta({windowSize:s,inSize:a,batchSize:i,numSegments:o}),i=this.compileAndRun(i,[t,r],n);return i.shape[1]===o?i:(r=jr(0,o).tile([a/s]),this.segOpCompute(i,e,r,n,o))},a.prototype.argMinMaxReduce=function(t,e,r){var n,e=[e];return Tr("arg"+r.charAt(0).toUpperCase()+r.slice(1),e,t.rank),!x.getBool("WEBGL_PACK_REDUCE")||t.rank<=2?(n=(e=Rr(t.shape,e))[0],e=F(e[1]),e=t.as2D(-1,e),this.argReduce(e,r).reshape(n)):this.argReducePacked(t,r)},a.prototype.argMin=function(t,e){return this.argMinMaxReduce(t,e,"min")},a.prototype.argMax=function(t,e){return this.argMinMaxReduce(t,e,"max")},a.prototype.cumsum=function(t,e,r,n){if(e!==t.rank-1)throw new Error("WebGL cumsum shader expects an inner-most axis="+(t.rank-1)+" but got axis="+e);e=new Si(t.shape,r,n);return this.compileAndRun(e,[t])},a.prototype.equal=function(t,e){var r;return x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?this.packedBinaryOp(t,e,`
  return vec4(equal(a, b));
`,"bool"):(r=new Jo("return float(a == b);",t.shape,e.shape),this.compileAndRun(r,[t,e],"bool"))},a.prototype.notEqual=function(t,e){var r;return x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?this.packedBinaryOp(t,e,`
  return vec4(notEqual(a, b));
`,"bool"):(r=new Jo("return float(a != b);",t.shape,e.shape),this.compileAndRun(r,[t,e],"bool"))},a.prototype.less=function(t,e){var r;return this.shouldExecuteOnCPU([t,e])?this.cpuBackend.less(t,e):x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?this.packedBinaryOp(t,e,`
  return vec4(lessThan(a, b));
`,"bool"):(r=new Jo("return float(a < b);",t.shape,e.shape),this.compileAndRun(r,[t,e],"bool"))},a.prototype.lessEqual=function(t,e){var r;return x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?this.packedBinaryOp(t,e,`
  return vec4(lessThanEqual(a, b));
`,"bool"):(r=new Jo("return float(a <= b);",t.shape,e.shape),this.compileAndRun(r,[t,e],"bool"))},a.prototype.greater=function(t,e){var r;return this.shouldExecuteOnCPU([t,e])?this.cpuBackend.greater(t,e):x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?this.packedBinaryOp(t,e,`
  return vec4(greaterThan(a, b));
`,"bool"):(r=new Jo("return float(a > b);",t.shape,e.shape),this.compileAndRun(r,[t,e],"bool"))},a.prototype.greaterEqual=function(t,e){var r;return x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?this.packedBinaryOp(t,e,`
  return vec4(greaterThanEqual(a, b));
`,"bool"):(r=new Jo("return float(a >= b);",t.shape,e.shape),this.compileAndRun(r,[t,e],"bool"))},a.prototype.logicalNot=function(t){var e=new f(t.shape,"return float(!(x >= 1.0));");return this.compileAndRun(e,[t])},a.prototype.logicalAnd=function(t,e){var r;return x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?this.packedBinaryOp(t,e,`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,"bool"):(r=new Jo("return float(a >= 1.0 && b >= 1.0);",t.shape,e.shape),this.compileAndRun(r,[t,e],"bool"))},a.prototype.logicalOr=function(t,e){var r;return x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?this.packedBinaryOp(t,e,`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,"bool"):(r=new Jo("return float(a >= 1.0 || b >= 1.0);",t.shape,e.shape),this.compileAndRun(r,[t,e],"bool"))},a.prototype.select=function(t,e,r){var n=new Aa(t.rank,e.shape,e.rank);return this.compileAndRun(n,[t,e,r],ue(e.dtype,r.dtype))},a.prototype.where=function(t){wr("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");var e=t.dataSync();return Do(t.shape,e)},a.prototype.topk=function(t,e,r){return Ao(t.dataSync(),t.shape,t.dtype,e)},a.prototype.min=function(t,e){Tr("min",e,t.rank);var e=Rr(t.shape,e),r=e[0],e=F(e[1]),t=t.as2D(-1,e);return this.reduce(t,"min",t.dtype).reshape(r)},a.prototype.minimum=function(t,e){var r;return this.shouldExecuteOnCPU([t,e])?this.cpuBackend.minimum(t,e):(r=x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Zo(`
  vec4 result = vec4(min(a, b));
  vec4 isNaN = min(vec4(isnan(a)) + vec4(isnan(b)), vec4(1.0));
  
  result.r = isNaN.r > 0. ? NAN : result.r;
  result.g = isNaN.g > 0. ? NAN : result.g;
  result.b = isNaN.b > 0. ? NAN : result.b;
  result.a = isNaN.a > 0. ? NAN : result.a;

  return result;
`,t.shape,e.shape):new Jo(`
  if (isnan(a)) return a;
  if (isnan(b)) return b;

  return min(a, b);
`,t.shape,e.shape),this.compileAndRun(r,[t,e]))},a.prototype.mod=function(t,e){var r=x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Zo(`
  vec4 result = mod(a, b);
  vec4 isNaN = vec4(equal(b, vec4(0.0)));
  
  result.r = isNaN.r > 0. ? NAN : result.r;
  result.g = isNaN.g > 0. ? NAN : result.g;
  result.b = isNaN.b > 0. ? NAN : result.b;
  result.a = isNaN.a > 0. ? NAN : result.a;

  return result;
`,t.shape,e.shape):new Jo(`if (b == 0.0) return NAN;
  return mod(a, b);`,t.shape,e.shape);return this.compileAndRun(r,[t,e])},a.prototype.max=function(t,e){if(this.shouldExecuteOnCPU([t]))return this.cpuBackend.max(t,e);Tr("max",e,t.rank);var e=Rr(t.shape,e),r=e[0],e=F(e[1]),t=t.as2D(-1,e);return this.reduce(t,"max",t.dtype).reshape(r)},a.prototype.maximum=function(t,e){var r;return this.shouldExecuteOnCPU([t,e])?this.cpuBackend.maximum(t,e):(r=x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Zo(`
  vec4 result = vec4(max(a, b));
  vec4 isNaN = min(vec4(isnan(a)) + vec4(isnan(b)), vec4(1.0));
  
  result.r = isNaN.r > 0. ? NAN : result.r;
  result.g = isNaN.g > 0. ? NAN : result.g;
  result.b = isNaN.b > 0. ? NAN : result.b;
  result.a = isNaN.a > 0. ? NAN : result.a;

  return result;
`,t.shape,e.shape):new Jo(`
  if (isnan(a)) return a;
  if (isnan(b)) return b;

  return max(a, b);
`,t.shape,e.shape),this.compileAndRun(r,[t,e]))},a.prototype.all=function(t,e){Tr("all",e,t.rank);var e=Rr(t.shape,e),r=e[0],e=F(e[1]),t=t.as2D(-1,e);return this.reduce(t,"all",t.dtype).reshape(r)},a.prototype.any=function(t,e){Tr("any",e,t.rank);var e=Rr(t.shape,e),r=e[0],e=F(e[1]),t=t.as2D(-1,e);return this.reduce(t,"any",t.dtype).reshape(r)},a.prototype.realDivide=function(t,e){var r;return x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?this.packedBinaryOp(t,e,`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,"float32",!0):(r=new Jo(`
if (a == b) {
  return 1.0;
};
return a / b;`,t.shape,e.shape),this.compileAndRun(r,[t,e],"float32"))},a.prototype.floorDiv=function(t,e){var r;return x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?this.packedBinaryOp(t,e,`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,"int32"):(r=new Jo(`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,t.shape,e.shape),this.compileAndRun(r,[t,e],"int32"))},a.prototype.add=function(t,e){var r,n;return"complex64"===t.dtype&&"complex64"===e.dtype?this.complexSeparableBinaryOp(t,e,ni):this.shouldExecuteOnCPU([t,e])?this.cpuBackend.add(t,e):(r=ue(t.dtype,e.dtype),x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?this.packedBinaryOp(t,e,ni,r):(n=new Jo(ni,t.shape,e.shape),this.compileAndRun(n,[t,e],r)))},a.prototype.packedUnaryOp=function(t,e,r){e=new ja(t.shape,e);return this.compileAndRun(e,[t],r)},a.prototype.packedBinaryOp=function(t,e,r,n,o){r=new Zo(r,t.shape,e.shape,o=void 0===o?!1:o);return this.compileAndRun(r,[t,e],n)},a.prototype.complexSeparableBinaryOp=function(i,a,s){var u=this,t=this.texData.get(i.dataId),e=this.texData.get(a.dataId),t=[[t.complexTensors.real,e.complexTensors.real],[t.complexTensors.imag,e.complexTensors.imag]].map(function(t){var e=t[0],t=t[1],r=u.makeComplexComponentTensorInfo(i,e),n=u.makeComplexComponentTensorInfo(a,t),o=new Jo(s,i.shape,a.shape);return u.compileAndRun(o,[r,n],ue(e.dtype,t.dtype))}),e=t[0],t=t[1],r=this.complex(e,t);return e.dispose(),t.dispose(),r},a.prototype.makeComplexComponentTensorInfo=function(t,e){return{dataId:e.dataId,dtype:e.dtype,shape:t.shape}},a.prototype.addN=function(t){var e,r;return 1===t.length?t[0]:t.length>x.get("WEBGL_MAX_TEXTURES_IN_SHADER")?(r=Math.floor(t.length/2),e=this.addN(t.slice(0,r)),r=this.addN(t.slice(r)),this.addN([e,r])):(e=t.map(function(t){return t.dtype}).reduce(ue),r=t.map(function(t){return t.shape}),r=new(x.getBool("WEBGL_PACK")?No:Fo)(t[0].shape,r),this.compileAndRun(r,t,e))},a.prototype.subtract=function(t,e){var r,n;return"complex64"===t.dtype&&"complex64"===e.dtype?this.complexSeparableBinaryOp(t,e,oi):this.shouldExecuteOnCPU([t,e])?this.cpuBackend.subtract(t,e):(r=ue(t.dtype,e.dtype),x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?this.packedBinaryOp(t,e,oi,t.dtype):(n=new Jo(oi,t.shape,e.shape),this.compileAndRun(n,[t,e],r)))},a.prototype.pow=function(t,e){var r=x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Zo(`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  vec4 isNaN = vec4(lessThan(a, vec4(0.0))) * vec4(lessThan(floor(b), b));
  
  result.r = isNaN.r > 0. ? NAN : result.r;
  result.g = isNaN.g > 0. ? NAN : result.g;
  result.b = isNaN.b > 0. ? NAN : result.b;
  result.a = isNaN.a > 0. ? NAN : result.a;

  return result;
`,t.shape,e.shape):new Jo(`
if(a < 0.0 && floor(b) < b){
  return NAN;
}
if (b == 0.0) {
  return 1.0;
}
return (round(mod(b, 2.0)) != 1) ?
    pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,t.shape,e.shape),n=ue(t.dtype,e.dtype);return this.compileAndRun(r,[t,e],n)},a.prototype.ceil=function(t){var e;return this.shouldExecuteOnCPU([t])?this.cpuBackend.ceil(t):x.getBool("WEBGL_PACK_UNARY_OPERATIONS")?this.packedUnaryOp(t,rs,t.dtype):(e=new f(t.shape,rs),this.compileAndRun(e,[t]))},a.prototype.floor=function(t){var e;return this.shouldExecuteOnCPU([t])?this.cpuBackend.floor(t):x.getBool("WEBGL_PACK_UNARY_OPERATIONS")?this.packedUnaryOp(t,ns,t.dtype):(e=new f(t.shape,ns),this.compileAndRun(e,[t]))},a.prototype.sign=function(t){var e=new f(t.shape,`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`);return this.compileAndRun(e,[t])},a.prototype.isNaN=function(t){var e=new f(t.shape,"return float(isnan(x));");return this.compileAndRun(e,[t],"bool")},a.prototype.isInf=function(t){var e=new f(t.shape,"return float(isinf(x));");return this.compileAndRun(e,[t],"bool")},a.prototype.isFinite=function(t){var e=new f(t.shape,"return float(!isnan(x) && !isinf(x));");return this.compileAndRun(e,[t],"bool")},a.prototype.round=function(t){var e=new f(t.shape,`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`);return this.compileAndRun(e,[t])},a.prototype.exp=function(t){var e;return this.shouldExecuteOnCPU([t])?this.cpuBackend.exp(t):x.getBool("WEBGL_PACK_UNARY_OPERATIONS")?this.packedUnaryOp(t,os,t.dtype):(e=new f(t.shape,os),this.compileAndRun(e,[t]))},a.prototype.expm1=function(t){var e;return this.shouldExecuteOnCPU([t])?this.cpuBackend.expm1(t):x.getBool("WEBGL_PACK_UNARY_OPERATIONS")?this.packedUnaryOp(t,is,t.dtype):(e=new f(t.shape,is),this.compileAndRun(e,[t]))},a.prototype.softmax=function(t,e){var e=gt([e],t.shape),r=this.max(t,e),n=kr(r.shape,e),t=this.subtract(t,r.reshape(n)),r=this.exp(t),t=this.sum(r,e).reshape(n);return this.realDivide(r,t)},a.prototype.log=function(t){var e;return this.shouldExecuteOnCPU([t])?this.cpuBackend.log(t):x.getBool("WEBGL_PACK_UNARY_OPERATIONS")?this.packedUnaryOp(t,`
  vec4 result = log(x);
  vec4 isNaN = vec4(lessThan(x, vec4(0.0)));
  result.r = isNaN.r == 1.0 ? NAN : result.r;
  result.g = isNaN.g == 1.0 ? NAN : result.g;
  result.b = isNaN.b == 1.0 ? NAN : result.b;
  result.a = isNaN.a == 1.0 ? NAN : result.a;

  return result;
`,t.dtype):(e=new f(t.shape,`if (x < 0.0) return NAN;
  return log(x);`),this.compileAndRun(e,[t]))},a.prototype.log1p=function(t){var e=new f(t.shape,"return log(1.0 + x);");return this.compileAndRun(e,[t])},a.prototype.sqrt=function(t){var e=new f(t.shape,"return sqrt(x);");return this.compileAndRun(e,[t])},a.prototype.rsqrt=function(t){var e;return this.shouldExecuteOnCPU([t])?this.cpuBackend.rsqrt(t):(e=new f(t.shape,"return inversesqrt(x);"),this.compileAndRun(e,[t]))},a.prototype.reciprocal=function(t){var e=new f(t.shape,"return 1.0 / x;");return this.compileAndRun(e,[t])},a.prototype.relu=function(t){var e=x.getBool("WEBGL_PACK")?new ja(t.shape,ss):new f(t.shape,Ja);return this.compileAndRun(e,[t])},a.prototype.relu6=function(t){var e=x.getBool("WEBGL_PACK")?new ja(t.shape,us):new f(t.shape,Za);return this.compileAndRun(e,[t])},a.prototype.prelu=function(t,e){var r=x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Zo(si,t.shape,e.shape):new Jo(ai,t.shape,e.shape);return this.compileAndRun(r,[t,e])},a.prototype.elu=function(t){var e;return x.getBool("WEBGL_PACK_UNARY_OPERATIONS")?this.packedUnaryOp(t,cs,t.dtype):(e=new f(t.shape,ts),this.compileAndRun(e,[t]))},a.prototype.eluDer=function(t,e){var r=x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Zo(`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,t.shape,e.shape):new Jo("return (b >= 1.0) ? a : a * (b + 1.0);",t.shape,e.shape);return this.compileAndRun(r,[t,e])},a.prototype.selu=function(t){var e=new f(t.shape,"\n  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.\n  // see: https://arxiv.org/abs/1706.02515\n  float scaleAlpha = 1.7580993408473768;\n  float scale = 1.0507009873554805;\n  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);\n");return this.compileAndRun(e,[t])},a.prototype.int=function(t){var e=new f(t.shape,"return float(int(x));");return this.compileAndRun(e,[t],"int32")},a.prototype.clip=function(t,e,r){var n,e=(n=new(x.getBool("WEBGL_PACK_CLIP")?ci:ui)(t.shape)).getCustomSetupFunc(e,r);return this.compileAndRun(n,[t],null,e)},a.prototype.abs=function(t){var e;return this.shouldExecuteOnCPU([t])?this.cpuBackend.abs(t):x.getBool("WEBGL_PACK_UNARY_OPERATIONS")?this.packedUnaryOp(t,Qa,t.dtype):(e=new f(t.shape,Qa),this.compileAndRun(e,[t]))},a.prototype.complexAbs=function(t){var e=this.texData.get(t.dataId),r=new ti(t.shape),t=[this.makeComplexComponentTensorInfo(t,e.complexTensors.real),this.makeComplexComponentTensorInfo(t,e.complexTensors.imag)];return this.compileAndRun(r,t)},a.prototype.sigmoid=function(t){var e=new f(t.shape,"return 1.0 / (1.0 + exp(-1.0 * x));");return this.compileAndRun(e,[t])},a.prototype.softplus=function(t){var e=new f(t.shape,`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`);return this.compileAndRun(e,[t])},a.prototype.sin=function(t){var e=new f(t.shape,"if (isnan(x)) return x;\n  return sin(x);\n");return this.compileAndRun(e,[t])},a.prototype.cos=function(t){var e=new f(t.shape,"if (isnan(x)) return x;\n  return cos(x);\n");return this.compileAndRun(e,[t])},a.prototype.tan=function(t){var e=new f(t.shape,"return tan(x);");return this.compileAndRun(e,[t])},a.prototype.asin=function(t){var e=new f(t.shape,"if (isnan(x)) return x;\n  if (abs(x) > 1.) {\n    return NAN;\n  }\n  return asin(x);\n");return this.compileAndRun(e,[t])},a.prototype.acos=function(t){var e=new f(t.shape,"if (isnan(x)) return x;\n  if (abs(x) > 1.) {\n    return NAN;\n  }\n  return acos(x);\n");return this.compileAndRun(e,[t])},a.prototype.atan=function(t){var e=new f(t.shape,"if (isnan(x)) return x;\n  return atan(x);\n");return this.compileAndRun(e,[t])},a.prototype.atan2=function(t,e){var r=x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Zo(`
  vec4 result = atan(a, b);
  vec4 isNaN = min(vec4(isnan(a)) + vec4(isnan(b)), vec4(1.0));
  
  result.r = isNaN.r > 0. ? NAN : result.r;
  result.g = isNaN.g > 0. ? NAN : result.g;
  result.b = isNaN.b > 0. ? NAN : result.b;
  result.a = isNaN.a > 0. ? NAN : result.a;

  return result;
`,t.shape,e.shape):new Jo(`
  if (isnan(a)) return a;
  if (isnan(b)) return b;

  return atan(a, b);
`,t.shape,e.shape);return this.compileAndRun(r,[t,e])},a.prototype.sinh=function(t){var e=new f(t.shape,`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`);return this.compileAndRun(e,[t])},a.prototype.cosh=function(t){var e=new f(t.shape,`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`);return this.compileAndRun(e,[t])},a.prototype.tanh=function(t){var e=new f(t.shape,`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`);return this.compileAndRun(e,[t])},a.prototype.asinh=function(t){var e=new f(t.shape,"if (isnan(x)) return x;return log(x + sqrt(x * x + 1.0));");return this.compileAndRun(e,[t])},a.prototype.acosh=function(t){var e=new f(t.shape,"if (isnan(x)) return x;\n  if (x < 1.0) return NAN;\n  return log(x + sqrt(x * x - 1.0));");return this.compileAndRun(e,[t])},a.prototype.atanh=function(t){var e=new f(t.shape,"if (isnan(x)) return x;\n  if ((x < -1.0) || (x > 1.0)) return NAN;\n  return (log(1.0 + x) - log(1.0 - x)) / 2.0;");return this.compileAndRun(e,[t])},a.prototype.erf=function(t){var e=new f(t.shape,`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = 0.3275911;
  float a1 = 0.254829592;
  float a2 = -0.284496736;
  float a3 = 1.421413741;
  float a4 = -1.453152027;
  float a5 = 1.061405429;

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`);return this.compileAndRun(e,[t])},a.prototype.step=function(t,e){e=new f(t.shape,Ya+`
    return x > 0.0 ? 1.0 : float(`+(void 0===e?0:e)+`);
  `);return this.compileAndRun(e,[t])},a.prototype.conv2dByMatMul=function(t,e,r,n,o,i){var a,s=t.shape,u=this.texData.get(t.dataId),c=r.inChannels,l=s[0]*s[1]*s[2],h="channelsLast"===r.dataFormat,p=s[2]%2!=0&&!!u.isPacked;return(1==l||1===r.outChannels)&&1e3<c||!x.getBool("WEBGL_LAZILY_UNPACK")||!x.getBool("WEBGL_PACK_BINARY_OPERATIONS")||!p?(l=h?s[0]*s[1]*s[2]:s[0]*s[2]*s[3],c=this.reshape(t,[1,l,r.inChannels]),p=this.reshape(e,[1,r.inChannels,r.outChannels]),this.reshape(this.fusedBatchMatMul({a:c,b:p,transposeA:!1,transposeB:!1,bias:n,activation:o,preluActivationWeights:i}),r.outShape)):(l=h?s[0]*s[1]*(s[2]+1):s[0]*s[2]*(s[3]+1),a={dataId:t.dataId,shape:[1,l,r.inChannels],dtype:t.dtype},c=u.shape,u.shape=u.shape.slice(),u.shape[u.shape.length-2]++,k(ur(u.shape,a.shape),function(){return"packed reshape "+u.shape+" to "+a.shape+" isn't free"}),p=this.reshape(e,[1,r.inChannels,r.outChannels]),h=this.fusedBatchMatMul({a:a,b:p,transposeA:!1,transposeB:!1,bias:n,activation:o,preluActivationWeights:i}),k((s=this.texData.get(h.dataId)).isPacked,function(){return"batchMatMul result is expected to be packed"}),u.shape=c,s.shape=r.outShape,E.makeTensorFromDataId(h.dataId,r.outShape,h.dtype))},a.prototype.conv2dWithIm2Row=function(t,e,r,n,o,i){var a=r.filterWidth,s=r.outWidth,u=r.outHeight,c="channelsLast"===r.dataFormat,a=a*r.filterHeight*r.inChannels,l=u*s,h=[a,l],t=t.squeeze([0]),e=e.reshape([1,a,-1]),a=new aa(h,t.shape,r),a=this.compileAndRun(a,[t]).reshape([1,h[0],h[1]]),t=null!=n,h=null!=i,o=o?hs(o,!0):null,l=new pa(a.shape,[1,l,r.outChannels],!0,!1,t,o,h),t=[a,e],o=(n&&t.push(n),h&&t.push(i),this.compileAndRun(l,t));return c?o.reshape([1,u,s,r.outChannels]):o.reshape([1,r.outChannels,u,s])},a.prototype.fusedConv2d=function(t){var e,r,n,o=t.input,i=t.filter,a=t.convInfo,s=t.bias,u=t.activation,t=t.preluActivationWeights;return 1!==a.filterHeight||1!==a.filterWidth||1!==a.dilationHeight||1!==a.dilationWidth||1!==a.strideHeight||1!==a.strideWidth||"SAME"!==a.padInfo.type&&"VALID"!==a.padInfo.type?x.getBool("WEBGL_CONV_IM2COL")&&1===o.shape[0]?this.conv2dWithIm2Row(o,i,a,s,u,t):(r=null!=s,e=null!=t,n=u?hs(u,!1):null,r=new xi(a,r,n,e),n=[o,i],s&&n.push(s),t&&n.push(t),this.compileAndRun(r,n)):this.conv2dByMatMul(o,i,a,s,u,t)},a.prototype.conv2d=function(t,e,r){var n;return 1!==r.filterHeight||1!==r.filterWidth||1!==r.dilationHeight||1!==r.dilationWidth||1!==r.strideHeight||1!==r.strideWidth||"SAME"!==r.padInfo.type&&"VALID"!==r.padInfo.type?x.getBool("WEBGL_CONV_IM2COL")&&1===t.shape[0]?this.conv2dWithIm2Row(t,e,r):(n=new xi(r),this.compileAndRun(n,[t,e])):this.conv2dByMatMul(t,e,r)},a.prototype.conv2dDerInput=function(t,e,r){r=new fi(r);return this.compileAndRun(r,[t,e])},a.prototype.conv2dDerFilter=function(t,e,r){r=new di(r);return this.compileAndRun(r,[t,e])},a.prototype.fusedDepthwiseConv2D=function(t){var e=t.input,r=t.filter,n=t.convInfo,o=t.bias,i=t.activation,t=t.preluActivationWeights,a=x.getBool("WEBGL_PACK_DEPTHWISECONV")&&n.strideWidth<=2&&n.outChannels/n.inChannels==1,i=i?hs(i,a):null,e=[e,r],r=null!=o,s=null!=t;return r&&e.push(o),s&&e.push(t),o=new(a?Ci:wi)(n,r,i,s),this.compileAndRun(o,e)},a.prototype.depthwiseConv2D=function(t,e,r){r=new(x.getBool("WEBGL_PACK_DEPTHWISECONV")&&r.strideWidth<=2&&r.outChannels/r.inChannels==1?Ci:wi)(r);return this.compileAndRun(r,[t,e])},a.prototype.depthwiseConv2DDerInput=function(t,e,r){r=new yi(r);return this.compileAndRun(r,[t,e])},a.prototype.depthwiseConv2DDerFilter=function(t,e,r){r=new gi(r);return this.compileAndRun(r,[t,e])},a.prototype.conv3d=function(t,e,r){r=new bi(r);return this.compileAndRun(r,[t,e])},a.prototype.conv3dDerInput=function(t,e,r){r=new mi(r);return this.compileAndRun(r,[t,e])},a.prototype.conv3dDerFilter=function(t,e,r){r=new vi(r);return this.compileAndRun(r,[t,e])},a.prototype.maxPool=function(t,e){e=new ga(e,"max",!1);return this.compileAndRun(e,[t])},a.prototype.avgPool=function(t,e){e=new ga(e,"avg",!1);return this.compileAndRun(e,[t],"float32")},a.prototype.maxPoolBackprop=function(t,e,r,n){var o=new ga(n,"max",!0),o=this.compileAndRun(o,[e]),n=new la(n),n=this.compileAndRun(n,[t,o],e.dtype);return o.dispose(),n},a.prototype.avgPoolBackprop=function(t,e,r){r=new Ko(r);return this.compileAndRun(r,[t],e.dtype)},a.prototype.cast=function(t,e){return go(t,e,this)},a.prototype.unstack=function(t,e){for(var r=t.shape[e],n=new Array(t.rank-1),o=0,i=0;i<t.rank;i++)i!==e&&(n[o++]=t.shape[i]);for(var a=new Array(t.rank).fill(0),s=t.shape.slice(),u=(s[e]=1,new Array(r)),i=0;i<u.length;i++)u[a[e]=i]=this.slice(t,a,s).reshape(n);return u},a.prototype.avgPool3d=function(t,e){e=new ya(e,"avg",!1);return this.compileAndRun(e,[t],"float32")},a.prototype.avgPool3dBackprop=function(t,e,r){r=new Xo(r);return this.compileAndRun(r,[t],e.dtype)},a.prototype.maxPool3d=function(t,e){e=new ya(e,"max",!1);return this.compileAndRun(e,[t],"float32")},a.prototype.maxPool3dBackprop=function(t,e,r,n){var o=new ya(n,"max",!0),o=this.compileAndRun(o,[e]),n=new ha(n),n=this.compileAndRun(n,[t,o],e.dtype);return o.dispose(),n},a.prototype.reshape=function(t,e){var r=this.texData.get(t.dataId);return!r.isPacked||ur(t.shape,e)||null!==r.texture&&ur(r.shape,e)?yo(t,e):(r=this.packedReshape(t,e),E.makeTensorFromDataId(r.dataId,r.shape,r.dtype))},a.prototype.resizeBilinear=function(t,e,r,n){e=new(x.getBool("WEBGL_PACK_IMAGE_OPERATIONS")?Ea:Ca)(t.shape,e,r,n);return this.compileAndRun(e,[t],"float32")},a.prototype.resizeBilinearBackprop=function(t,e,r){e=new wa(t,e,r);return this.compileAndRun(e,[t])},a.prototype.resizeNearestNeighbor=function(t,e,r,n){e=new _a(t.shape,e,r,n);return this.compileAndRun(e,[t])},a.prototype.resizeNearestNeighborBackprop=function(t,e,r){e=new Sa(t,e,r);return this.compileAndRun(e,[t])},a.prototype.multinomial=function(t,e,r,n){var e=e?t:Qn(t),t=e.shape[0],o=e.shape[1],t=new Fa(t,o,r),o=t.getCustomSetupFunc(n);return this.compileAndRun(t,[e],"int32",o)},a.prototype.oneHot=function(t,e,r,n){e=new da(t.size,e,r,n);return this.compileAndRun(e,[t])},a.prototype.diag=function(t){var e=new ki(t.size);return this.compileAndRun(e,[t])},a.prototype.nonMaxSuppression=function(t,e,r,n,o){return wr("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead"),So(t.dataSync(),e.dataSync(),r,n,o)},a.prototype.cropAndResize=function(t,e,r,n,o,i){n=new Ei(t.shape,e.shape,n,o,i);return this.compileAndRun(n,[t,e,r],"float32")},a.prototype.depthToSpace=function(t,e,r){k(1<e,function(){return"blockSize should be > 1 for depthToSpace, but was: "+e});var n=t.shape[0],o="NHWC"===r?t.shape[1]:t.shape[2],i="NHWC"===r?t.shape[2]:t.shape[3],a="NHWC"===r?t.shape[3]:t.shape[1],o=o*e,i=i*e,a=a/(e*e),n=new Oi("NHWC"===r?[n,o,i,a]:[n,a,o,i],e,r);return this.compileAndRun(n,[t])},a.prototype.split=ko,a.prototype.scatterND=function(t,e,r){var n=Vn(0,t,r),o=n.sliceRank,i=n.numUpdates,a=n.sliceSize,s=n.strides,n=n.outputSize,u=[n/a,a],t=t.reshape([i,o]),e=e.reshape([i,a]);return 0===n?yo(Lr([]),r):(a=T(0),n=new ka(i,o,t.rank,e.rank,s,u),this.compileAndRun(n,[e,t,a]).reshape(r))},a.prototype.sparseToDense=function(t,e,r,n){var o=Vn(0,t,r),i=o.sliceRank,i=new ka(o.numUpdates,i,t.rank,e.rank,o.strides,[o.outputSize,1],!1);return this.compileAndRun(i,[e,t,n]).reshape(r)},a.prototype.fft=function(t){return this.fftImpl(t,!1)},a.prototype.ifft=function(t){return this.fftImpl(t,!0)},a.prototype.fftImpl=function(t,e){var r=this.texData.get(t.dataId),n=new Ni("return real * expR - imag * expI;",t.shape,e),e=new Ni("return real * expI + imag * expR;",t.shape,e),r=[this.makeComplexComponentTensorInfo(t,r.complexTensors.real),this.makeComplexComponentTensorInfo(t,r.complexTensors.imag)],n=this.compileAndRun(n,r),e=this.compileAndRun(e,r),r=this.complex(n,e).as2D(t.shape[0],t.shape[1]);return n.dispose(),e.dispose(),r},a.prototype.gatherND=function(t,e){var r=e.shape,r=r[r.length-1],n=Ln(t,e),o=n[0],i=n[1],a=n[2],n=n[3],e=e.reshape([i,r]),t=t.reshape([t.size/a,a]),r=new Mi(r,n,[i,a]);return this.compileAndRun(r,[t,e]).reshape(o)},a.prototype.fill=function(t,e,r){var n;return"string"===(r=r||At(e))?((n=bt(r,F(t))).fill(e),E.makeTensor(n,t,r,this)):(t=(n=new Bi(t,e)).getCustomSetupFunc(e),this.compileAndRun(n,[],r,t))},a.prototype.onesLike=function(t){if("string"===t.dtype)throw new Error("onesLike is not supported under string dtype");return this.fill(t.shape,1,t.dtype)},a.prototype.zerosLike=function(t){return this.fill(t.shape,"string"===t.dtype?"":0,t.dtype)},a.prototype.linspace=xo,a.prototype.makeTensorInfo=function(t,e){var r=this.write(null,t,e);return this.texData.get(r).usage=null,{dataId:r,shape:t,dtype:e}},a.prototype.makeOutput=function(t,e){var r=this.makeTensorInfo(t,e).dataId;return E.makeTensorFromDataId(r,t,e,this)},a.prototype.unpackTensor=function(t){var e=new Ka(t.shape);return this.runWebGLProgram(e,[t],t.dtype)},a.prototype.packTensor=function(t){var e=new fa(t.shape);return this.runWebGLProgram(e,[t],t.dtype,null,!0)},a.prototype.packedReshape=function(t,e){var r=[nr(t.shape)].concat(or(t.shape)),n={dtype:t.dtype,shape:r,dataId:t.dataId},o=[nr(e)].concat(or(e)),o=new ba(o,r),r=this.runWebGLProgram(o,[n],t.dtype,null,!0);return{dataId:r.dataId,shape:e,dtype:r.dtype}},a.prototype.decode=function(t){var e=this.texData.get(t),r=e.isPacked,n=e.shape,e=e.dtype,o=ir(n),r=new(r?Ri:Ii)(o);return{dtype:e,shape:n,dataId:this.runWebGLProgram(r,[{shape:o,dtype:e,dataId:t}],e,null,!0).dataId}},a.prototype.runWebGLProgram=function(h,t,e,r,n){var p=this,e=(void 0===n&&(n=!1),this.makeTensorInfo(h.outputShape,e)),o=this.texData.get(e.dataId);if(h.packedOutput&&(o.isPacked=!0),h.outPackingScheme===be.DENSE&&(s=Re(h.outputShape),o.texShape=s.map(function(t){return 2*t})),null!=h.outTexUsage&&(o.usage=h.outTexUsage),0===F(e.shape))return o.values=xt(e.dtype,0),e;var i=[],d=t.map(function(t){if("complex64"===t.dtype)throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");var e,r,n=p.texData.get(t.dataId);if(null==n.texture){if(!h.packedInputs&&F(t.shape)<=x.getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:t.shape,texData:null,isUniform:!0,uniformValues:n.values};h.packedInputs&&(n.isPacked=!0,n.shape=t.shape)}else!!n.isPacked!=!!h.packedInputs?(t=n.isPacked?p.unpackTensor(t):p.packTensor(t),i.push(t),n=p.texData.get(t.dataId)):n.isPacked&&!ur(n.shape,t.shape)&&(r=(e=t).shape,t.shape=n.shape,t=p.packedReshape(t,r),i.push(t),n=p.texData.get(t.dataId),e.shape=r);return p.uploadToGPU(t.dataId),{shape:t.shape,texData:n,isUniform:!1}});this.uploadToGPU(e.dataId);var a,s,u,c,l,f,v,m,g={shape:e.shape,texData:o,isUniform:!1},t=(s=h,u="",d.concat(g).forEach(function(t){var e=null!=t.texData&&null!=t.texData.slice&&0<t.texData.slice.flatOffset,r=t.isUniform?"uniform":t.texData.texShape;u+=t.shape+"_"+r+"_"+e}),t=s.userCode,s.constructor.name+"_"+u+"_"+t),t=this.getAndSaveBinary(t,function(){var t=p.gpgpu,n=h,e=d,r=g,o=n.userCode,i=(e=e.map(function(t,e){var r={logicalShape:t.shape,texShape:t.isUniform?null:t.texData.texShape,isUniform:t.isUniform,isPacked:!t.isUniform&&t.texData.isPacked,flatOffset:null};return null!=t.texData&&null!=t.texData.slice&&0<t.texData.slice.flatOffset&&(r.flatOffset=t.texData.slice.flatOffset),{name:n.variableNames[e],shapeInfo:r}})).map(function(t){return t.shapeInfo}),r={logicalShape:r.shape,texShape:r.texData.texShape,isUniform:!1,isPacked:r.texData.isPacked,flatOffset:null},e=Uo(e,r,o,n.packedInputs),a=t.createProgram(e),o=null,s=t.getUniformLocation(a,"NAN",!1);1===x.getNumber("WEBGL_VERSION")&&(o=t.getUniformLocation(a,"INFINITY",!1));for(var u={},c=0;c<n.variableNames.length;c++){var l=n.variableNames[c];u[l]=t.getUniformLocation(a,l,!1),u["offset"+l]=t.getUniformLocation(a,"offset"+l,!1)}return{program:n,source:e,webGLProgram:a,uniformLocations:u,inShapeInfos:i,outShapeInfo:r,infLoc:o,nanLoc:s}}),y=null!=this.activeTimers;return y&&(a=this.startTimer()),c=this.gpgpu,f=d,v=g,r=r,ia((l=t).inShapeInfos,f),ia([l.outShapeInfo],[v]),t=v.texData.texture,m=v.texData.texShape,v.texData.isPacked?c.setOutputPackedMatrixTexture(t,m[0],m[1]):c.setOutputMatrixTexture(t,m[0],m[1]),c.setProgram(l.webGLProgram),1===x.getNumber("WEBGL_VERSION")&&null!==l.infLoc&&c.gl.uniform1f(l.infLoc,1/0),null!==l.nanLoc&&c.gl.uniform1f(l.nanLoc,NaN),f.forEach(function(t,e){var r,n=l.program.variableNames[e],o=l.uniformLocations[n],n=l.uniformLocations["offset"+n];null!=o&&(t.isUniform?F(t.shape)<2?c.gl.uniform1f(o,t.uniformValues[0]):((r=t.uniformValues)instanceof Float32Array||(r=new Float32Array(r)),c.gl.uniform1fv(o,r)):(null!=t.texData.slice&&null!=n&&c.gl.uniform1i(n,t.texData.slice.flatOffset),c.setInputMatrixTexture(t.texData.texture,o,e)))}),r?.(c,l.webGLProgram),c.executeProgram(),i.forEach(function(t){return p.disposeData(t.dataId)}),y&&(a=this.endTimer(a),this.activeTimers.push({name:h.constructor.name,query:this.getQueryTime(a)})),!x.getBool("WEBGL_LAZILY_UNPACK")&&o.isPacked&&!1===n?(v=this.unpackTensor(e),this.disposeData(e.dataId),v):e},a.prototype.compileAndRun=function(t,e,r,n,o){r=r||e[0].dtype;t=this.runWebGLProgram(t,e,r,n,o=void 0===o?!1:o);return E.makeTensorFromDataId(t.dataId,t.shape,t.dtype)},a.prototype.getAndSaveBinary=function(t,e){return t in this.binaryCache||(this.binaryCache[t]=e()),this.binaryCache[t]},a.prototype.getTextureManager=function(){return this.textureManager},a.prototype.dispose=function(){var e=this;this.disposed||(x.getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(function(t){e.gpgpu.deleteProgram(e.binaryCache[t].webGLProgram),delete e.binaryCache[t]}),this.textureManager.dispose(),null!=this.canvas&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)},a.prototype.floatPrecision=function(){var r=this;return null==this.floatPrecisionValue&&(this.floatPrecisionValue=R(function(){if(!x.get("WEBGL_RENDER_FLOAT32_ENABLED")){var t=x.getBool("DEBUG"),e=(x.set("DEBUG",!1),r.abs(T(1e-8)).dataSync()[0]);if(x.set("DEBUG",t),0<e)return 32}return 16})),this.floatPrecisionValue},a.prototype.epsilon=function(){return 32===this.floatPrecision()?1e-7:1e-4},a.prototype.uploadToGPU=function(t){var e,r,n,o,i,a,s,u,t=this.texData.get(t),c=t.shape,l=t.dtype,h=t.values,p=t.usage,d=t.isPacked;null==t.texture&&((r=null!=this.activeTimers)&&(e=Lt()),null==(n=t.texShape)&&(n=ar(c,d),t.texShape=n),null!=h?(c=ir(c),i=void 0,u=n[1],o=n[0],s=h instanceof Uint8Array,i=new(d?(u=(a=ke(n[0],n[1]))[0],o=a[1],Fi):Di)(c,[o,u],s),a=this.makeTensorInfo([o,u],l),this.texData.get(a.dataId).usage=s?we.PIXELS:we.UPLOAD,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(a.dataId),u,o,h),c=this.runWebGLProgram(i,[a],l,null,!0),s=this.texData.get(c.dataId),t.texture=s.texture,t.texShape=s.texShape,t.isPacked=s.isPacked,t.usage=s.usage,this.disposeData(a.dataId),this.texData.delete(c.dataId),t.values=null,r&&(this.uploadWaitMs+=Lt()-e)):(u=this.acquireTexture(n,p,l,d),t.texture=u))},a.prototype.convertAndCacheOnCPU=function(t,e){var r=this.texData.get(t),n=r.dtype;return this.releaseGPUData(t),null!=e&&(r.values=((t,e)=>{if("float32"===e||"complex64"===e)return t;if("int32"!==e&&"bool"!==e)throw new Error("Unknown dtype "+e);for(var r=new("int32"===e?Int32Array:Uint8Array)(t.length),n=0;n<r.length;++n)r[n]=Math.round(t[n]);return r})(e,n)),r.values},a.prototype.acquireTexture=function(t,e,r,n){return this.numBytesInGPU+=this.computeBytes(t,r),!this.warnedAboutMemory&&this.numBytesInGPU>1024*this.numMBBeforeWarning*1024&&(r=(this.numBytesInGPU/1024/1024).toFixed(2),this.warnedAboutMemory=!0,console.warn("High memory usage in GPU: "+r+" MB, most likely due to a memory leak")),this.textureManager.acquireTexture(t,e,n)},a.prototype.computeBytes=function(t,e){return t[0]*t[1]*_t(e)};var ps,ds=a;function a(t){var e,r,n=ps.call(this)||this;if(n.pendingRead=new WeakMap,n.pendingDisposal=new WeakSet,n.dataRefCount=new WeakMap,n.numBytesInGPU=0,n.uploadWaitMs=0,n.downloadWaitMs=0,n.warnedAboutMemory=!1,n.pendingDeletes=0,n.disposed=!1,x.getBool("HAS_WEBGL"))return null==t?(r=Ie(x.getNumber("WEBGL_VERSION")),n.binaryCache=((e=x.getNumber("WEBGL_VERSION"))in ls||(ls[e]={}),ls[e]),n.gpgpu=new oa(r),n.canvas=r.canvas,n.gpgpuCreatedLocally=!0):(n.gpgpu=t,n.binaryCache={},n.gpgpuCreatedLocally=!1,n.canvas=t.gl.canvas),n.textureManager=new Oa(n.gpgpu),n.numMBBeforeWarning=null==x.global.screen?1024:x.global.screen.height*x.global.screen.width*window.devicePixelRatio*600/1024/1024,n.texData=new Zn(n,E),n;throw new Error("WebGL is not supported on this device")}ye()&&E.registerBackend("webgl",function(){return new ds},2);var fs=n({square_:function(t){var r=S(t,"x","square");return E.runKernelFunc(function(t,e){return e([r]),t.square(r)},{x:r},null,"Square",{},[r],[])}}),vs="SquaredDifference",ms=n({squaredDifference_:function(t,e){var r=S(t,"a","squaredDifference"),n=S(e,"b","squaredDifference"),t=C(r,n);return _((r=t[0]).shape,(n=t[1]).shape),E.runKernelFunc(function(t,e){t=t.squaredDifference(r,n);return e([r,n]),t},{a:r,b:n},function(t,e){var r=e[0],n=e[1],o=T(2);return{a:function(){return t.mul(r.sub(n).mul(o))},b:function(){return t.mul(n.sub(r).mul(o))}}},vs,{},[r,n],[])}}),gs=n({abs_:function(t){var r=S(t,"x","abs");return"complex64"===r.dtype?E.runKernelFunc(function(t){return t.complexAbs(r)},{$x:r}):E.runKernelFunc(function(t,e){t=t.abs(r);return e([r]),t},{x:r},function(t,e){var r=e[0];return{x:function(){return t.mul(r.toFloat().step(-1))}}},"Abs")}}),ys=n({acos_:function(t){var r=S(t,"x","acos");return E.runKernelFunc(function(t,e){t=t.acos(r);return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return t.divStrict(T(1).sub(r.toFloat().square()).sqrt()).neg()}}})}}),xs=n({acosh_:function(t){var r=S(t,"x","acosh");return E.runKernelFunc(function(t,e){t=t.acosh(r);return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return t.divStrict(r.toFloat().square().sub(1).sqrt())}}})}}),bs=n({asin_:function(t){var r=S(t,"x","asin");return E.runKernelFunc(function(t,e){t=t.asin(r);return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return t.divStrict(T(1).sub(r.toFloat().square()).sqrt())}}})}}),ws=n({asinh_:function(t){var r=S(t,"x","asinh");return E.runKernelFunc(function(t,e){t=t.asinh(r);return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return t.divStrict(T(1).add(r.toFloat().square()).sqrt())}}})}}),Cs=n({atan_:function(t){var r=S(t,"x","atan");return E.runKernelFunc(function(t,e){t=t.atan(r);return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return t.div(r.toFloat().square().add(1))}}})}}),Es=n({atanh_:function(t){var r=S(t,"x","atanh");return E.runKernelFunc(function(t,e){t=t.atanh(r);return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return t.div(T(1).sub(r.toFloat().square()))}}})}}),Ss=n({ceil_:function(t){var e=S(t,"x","ceil");return E.runKernelFunc(function(t){return t.ceil(e)},{$x:e},function(t){return{$x:function(){return h(t)}}})}}),_s=n({clipByValue_:function(t,n,o){var r=S(t,"x","clipByValue");return k(n<=o,function(){return"Error in clip: min ("+n+") must be less than or equal to max ("+o+")."}),E.runKernelFunc(function(t,e){t=t.clip(r,n,o);return e([r]),t},{x:r},function(t,e){var r=e[0];return{x:function(){return t.where(r.greaterEqual(n).logicalAnd(r.lessEqual(o)),h(t))}}},"ClipByValue",{min:n,max:o},[r])}}),Is=n({cos_:function(t){var r=S(t,"x","cos");return E.runKernelFunc(function(t,e){t=t.cos(r);return e([r]),t},{x:r},function(t,e){var r=e[0];return{x:function(){return r.toFloat().sin().neg().mul(t)}}},"Cos",{},[r])}}),Rs=n({cosh_:function(t){var r=S(t,"x","cosh");return E.runKernelFunc(function(t,e){t=t.cosh(r);return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return r.toFloat().sinh().mulStrict(t)}}})}}),ks=n({erf_:function(t){var r=S(t,"x","erf");return k("int32"===r.dtype||"float32"===r.dtype,function(){return"Input dtype must be `int32` or `float32`."}),"int32"===r.dtype&&(r=r.toFloat()),E.runKernelFunc(function(t,e){t=t.erf(r);return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return t.mul(r.square().neg().exp().mul(2/Math.sqrt(Math.PI)))}}})}}),Ts=n({exp_:function(t){var r=S(t,"x","exp");return E.runKernelFunc(function(t,e){t=t.exp(r);return e([t]),t},{x:r},function(t,e){return{x:function(){return t.mulStrict(e[0])}}},"Exp",{},[],[!0])}}),As=n({expm1_:function(t){var r=S(t,"x","expm1");return E.runKernelFunc(function(t,e){t=t.expm1(r);return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return t.mul(r.exp())}}})}}),Ds=n({floor_:function(t){var e=S(t,"x","floor");return E.runKernelFunc(function(t){return t.floor(e)},{$x:e},function(t){return{$x:function(){return h(t)}}})}}),Fs=n({log_:function(t){var r=S(t,"x","log");return E.runKernelFunc(function(t,e){t=t.log(r);return e([r]),t},{x:r},function(t,e){var r=e[0];return{x:function(){return t.div(r.toFloat())}}},"Log",{},[r])}}),Ns=n({log1p_:function(t){var r=S(t,"x","log1p");return E.runKernelFunc(function(t,e){t=t.log1p(r);return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return t.div(r.add(1))}}})}}),Ps=n({logSigmoid_:function(t){var r=S(t,"x","logSigmoid");return E.runKernelFunc(function(t,e){t=t.softplus(r.neg()).neg();return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return t.mul(r.neg().sigmoid())}}})}}),Ms=n({neg_:function(t){var e=S(t,"x","neg");return E.runKernelFunc(function(t){return t.neg(e)},{x:e},function(t){return{x:function(){return t.neg()}}},"Neg",{},[e])}}),Os=n({reciprocal_:function(t){var r=S(t,"x","reciprocal");return E.runKernelFunc(function(t,e){t=t.reciprocal(r);return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return t.div(r.square().neg())}}})}}),Bs=n({round_:function(t){var e=S(t,"x","round");return E.runKernelFunc(function(t){return t.round(e)},{$x:e},function(t){return{$x:function(){return h(t)}}})}}),Ls=n({rsqrt_:function(t){var r=S(t,"x","rsqrt");return E.runKernelFunc(function(t,e){t=t.rsqrt(r);return e([r]),t},{x:r},function(t,e){var r=e[0];return{x:function(){return t.div(r.pow(1.5).mul(2)).neg()}}},"Rsqrt",{},[r])}}),zs=n({sigmoid_:function(t){var r=S(t,"x","sigmoid");return E.runKernelFunc(function(t,e){t=t.sigmoid(r);return e([t]),t},{x:r},function(t,e){var r=e[0];return{x:function(){return t.mul(r.mul(T(1).sub(r)))}}},"Sigmoid")}}),Ws=n({sign_:function(t){var e=S(t,"x","sign");return E.runKernelFunc(function(t){return t.sign(e)},{$x:e},function(t){return{$x:function(){return h(t)}}})}}),Us=n({isNaN_:function(t){var e=S(t,"x","isNaN");return E.runKernelFunc(function(t){return t.isNaN(e)},{$x:e},function(t){return{$x:function(){return h(t)}}})}}),Vs=n({isInf_:function(t){var e=S(t,"x","isInf");return E.runKernelFunc(function(t){return t.isInf(e)},{$x:e},function(t){return{$x:function(){return h(t)}}})}}),Gs=n({isFinite_:function(t){var e=S(t,"x","isFinite");return E.runKernelFunc(function(t){return t.isFinite(e)},{$x:e},function(t){return{$x:function(){return h(t)}}})}}),Hs=n({sin_:function(t){var r=S(t,"x","sin");return E.runKernelFunc(function(t,e){t=t.sin(r);return e([r]),t},{x:r},function(t,e){var r=e[0];return{x:function(){return r.toFloat().cos().mul(t)}}},"Sin",{},[r])}}),qs=n({sinh_:function(t){var r=S(t,"x","sinh");return E.runKernelFunc(function(t,e){t=t.sinh(r);return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return r.toFloat().cosh().mulStrict(t)}}})}}),js=n({softplus_:function(t){var r=S(t,"x","softplus");return E.runKernelFunc(function(t,e){t=t.softplus(r);return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return t.mul(r.sigmoid())}}})}}),Ks=n({sqrt_:function(t){var r=S(t,"x","sqrt");return E.runKernelFunc(function(t,e){t=t.sqrt(r);return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return t.div(r.toFloat().sqrt().mul(2))}}})}}),Xs=n({step_:function(t,e){void 0===e&&(e=0);var r=S(t,"x","step");return E.runKernelFunc(function(t){return t.step(r,e)},{$x:r},function(t){return{$x:function(){return h(t)}}})}}),$s=n({tan_:function(t){var r=S(t,"x","tan");return E.runKernelFunc(function(t,e){t=t.tan(r);return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return t.div(r.cos().square())}}})}}),Ys=n({tanh_:function(t){var r=S(t,"x","tanh");return E.runKernelFunc(function(t,e){t=t.tanh(r);return e([t]),t},{x:r},function(t,e){var r=e[0];return{x:function(){return T(1).sub(r.square()).mulStrict(t)}}},"Tanh",{},null,[!0])}});function Qs(t,e,r,n,o,i){var a,s,u=S(t,"x","batchNorm"),c=S(e,"mean","batchNorm"),l=S(r,"variance","batchNorm");return null!=o&&(a=S(o,"scale","batchNorm")),null!=n&&(s=S(n,"offset","batchNorm")),k(2===u.rank,function(){return"Error in batchNorm3D: x must be rank 3 but got rank "+u.rank+"."}),k(2===c.rank||1===c.rank,function(){return"Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank "+c.rank+"."}),k(2===l.rank||1===l.rank,function(){return"Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank "+l.rank+"."}),null!=a&&k(2===a.rank||1===a.rank,function(){return"Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank "+a.rank+"."}),null!=s&&k(2===s.rank||1===s.rank,function(){return"Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank "+s.rank+"."}),tu(u,c,l,s,a,i)}function Js(t,e,r,n,o,i){var a,s,u=S(t,"x","batchNorm"),c=S(e,"mean","batchNorm"),l=S(r,"variance","batchNorm");return null!=o&&(a=S(o,"scale","batchNorm")),null!=n&&(s=S(n,"offset","batchNorm")),k(3===u.rank,function(){return"Error in batchNorm3D: x must be rank 3 but got rank "+u.rank+"."}),k(3===c.rank||1===c.rank,function(){return"Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank "+c.rank+"."}),k(3===l.rank||1===l.rank,function(){return"Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank "+l.rank+"."}),null!=a&&k(3===a.rank||1===a.rank,function(){return"Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank "+a.rank+"."}),null!=s&&k(3===s.rank||1===s.rank,function(){return"Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank "+s.rank+"."}),tu(u,c,l,s,a,i)}function Zs(t,e,r,n,o,i){var a,s,u=S(t,"x","batchNorm"),c=S(e,"mean","batchNorm"),l=S(r,"variance","batchNorm");return null!=o&&(a=S(o,"scale","batchNorm")),null!=n&&(s=S(n,"offset","batchNorm")),k(4===u.rank,function(){return"Error in batchNorm4D: x must be rank 4 but got rank "+u.rank+"."}),k(4===c.rank||1===c.rank,function(){return"Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank "+c.rank+"."}),k(4===l.rank||1===l.rank,function(){return"Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank "+l.rank+"."}),null!=a&&k(4===a.rank||1===a.rank,function(){return"Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank "+a.rank+"."}),null!=s&&k(4===s.rank||1===s.rank,function(){return"Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank "+s.rank+"."}),tu(u,c,l,s,a,i)}function tu(t,e,r,n,o,d){null==d&&(d=.001);var i,a,f,s=S(t,"x","batchNorm"),u=S(e,"mean","batchNorm"),c=S(r,"variance","batchNorm"),t=(null!=o&&(i=S(o,"scale","batchNorm")),null!=n&&(a=S(n,"offset","batchNorm")),k(u.rank===c.rank,function(){return"Batch normalization gradient requires mean and variance to have equal ranks."}),k(null==a||u.rank===a.rank,function(){return"Batch normalization gradient requires mean and offset to have equal ranks."}),k(null==i||u.rank===i.rank,function(){return"Batch normalization gradient requires mean and scale to have equal ranks."}),f=0===s.rank||1===s.rank?s.as4D(1,1,1,s.size):2===s.rank?s.as4D(1,1,s.shape[0],s.shape[1]):3===s.rank?s.as4D(1,s.shape[0],s.shape[1],s.shape[2]):s,[s,u,c,i]);return E.runKernelFunc(function(t,e){t=t.batchNormalization(f,eu(u),eu(c),d,eu(i),eu(a));return e([s,u,c,i]),t},{x:s,mean:u,variance:c,scale:i,offset:a},function(e,t){var r=t[0],n=t[1],o=t[2],i=t[3]??T(1),a=no(n.shape,f.shape),s=[];if(1===n.rank){for(var u=0;u<f.shape.length-1;++u)s.push(f.shape[u]);s.push(1)}var c=r.sub(n),l=e.mul(i),h=Ls(o.add(T(d))),p=h.mul(h).mul(h).mul(T(-.5));return{x:function(){return(1===n.rank?e.mul(An(h.as4D(1,1,1,n.shape[0]),s)):e.mul(h)).mul(i).reshape(r.shape)},mean:function(){var t=h.mul(T(-1)).mul(l);return(t=1===n.rank?t.sum(a):t).reshape(n.shape)},variance:function(){var t=p.mul(c).mul(l);return(t=1===n.rank?t.sum(a):t).reshape(n.shape)},scale:function(){var t=c.mul(h),t=e.mul(t);return(t=1===n.rank?t.sum(a):t).reshape(n.shape)},offset:function(){var t=e;return(t=1===n.rank?t.sum(a):t).reshape(n.shape)}}},"BatchNormalization",{varianceEpsilon:d},t).reshape(s.shape)}function eu(t){return null==t?null:0===t.rank?t.as1D():1===t.rank?t:2===t.rank?t.as4D(1,1,t.shape[0],t.shape[1]):3===t.rank?t.as4D(1,t.shape[0],t.shape[1],t.shape[2]):t}function ru(){xr("tf.batchNormalization() is going away. Use tf.batchNorm() instead, and note the positional argument change of scale, offset, and varianceEpsilon")}function nu(n){return y(this,void 0,void 0,function(){var e,r;return w(this,function(t){switch(t.label){case 0:return[4,(e=S(n,"condition","whereAsync","bool")).data()];case 1:return r=t.sent(),r=Do(e.shape,r),n!==e&&e.dispose(),[2,r]}})})}var ou=n({batchNormalization2d_:function(t,e,r,n,o,i){return void 0===n&&(n=.001),ru(),Qs(t,e,r,i,o,n)}}),iu=n({batchNormalization3d_:function(t,e,r,n,o,i){return void 0===n&&(n=.001),ru(),Js(t,e,r,i,o,n)}}),au=n({batchNormalization4d_:function(t,e,r,n,o,i){return void 0===n&&(n=.001),ru(),Zs(t,e,r,i,o,n)}}),su=n({batchNormalization_:function(t,e,r,n,o,i){return void 0===n&&(n=.001),ru(),tu(t,e,r,i,o,n)}}),uu=n({batchNorm_:tu}),cu=n({batchNorm2d_:Qs}),lu=n({batchNorm3d_:Js}),hu=n({batchNorm4d_:Zs}),pu=n({logicalAnd_:function(t,e){var r=S(t,"a","logicalAnd","bool"),n=S(e,"b","logicalAnd","bool");return _(r.shape,n.shape),E.runKernelFunc(function(t){return t.logicalAnd(r,n)},{a:r,b:n},null,"LogicalAnd")}}),du=n({logicalNot_:function(t){var e=S(t,"x","logicalNot","bool");return E.runKernelFunc(function(t){return t.logicalNot(e)},{$x:e})}}),fu=n({logicalOr_:function(t,e){var r=S(t,"a","logicalOr","bool"),n=S(e,"b","logicalOr","bool");return _(r.shape,n.shape),E.runKernelFunc(function(t){return t.logicalOr(r,n)},{$a:r,$b:n})}}),vu=n({logicalXor_:function(t,e){var r=S(t,"a","logicalXor","bool"),n=S(e,"b","logicalXor","bool");return _(r.shape,n.shape),fu(t,e).logicalAnd(pu(t,e).logicalNot())}}),mu=n({where_:function(t,e,r){var n=S(e,"a","where"),o=S(r,"b","where"),i=S(t,"condition","where","bool");return b(n.shape,o.shape,"Error in where: "),1===i.rank?k(i.shape[0]===n.shape[0],function(){return"The first dimension of `a` must match the size of `condition`."}):b(i.shape,o.shape,"Error in where: "),E.runKernelFunc(function(t,e){t=t.select(i,n,o);return e([i]),t},{$condition:i,$a:n,$b:o},function(t,e){var r=e[0];return{$condition:function(){return h(r).toFloat()},$a:function(){return t.mul(r.cast(t.dtype))},$b:function(){return t.mul(r.logicalNot().cast(t.dtype))}}})}}),A=n({add_:function(t,e){var n=S(t,"a","add"),o=S(e,"b","add"),t=C(n,o),i=_((n=t[0]).shape,(o=t[1]).shape);return E.runKernelFunc(function(t){return t.add(n,o)},{a:n,b:o},function(r){return{a:function(){var t=r,e=no(n.shape,i);return(t=0<e.length?t.sum(e):t).reshape(n.shape)},b:function(){var t=r,e=no(o.shape,i);return(t=0<e.length?t.sum(e):t).reshape(o.shape)}}},"Add")}}),gu=n({addN_:function(t){k(Array.isArray(t),function(){return"The argument passed to tf.addN() must be a list of tensors"}),k(1<=t.length,function(){return"Must pass at least one tensor to tf.addN(), but got "+t.length});var e=t.map(function(t,e){return S(t,"tensors"+e,"addN")}),r=e[0];return e.forEach(function(t){if(t.dtype!==r.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),e.forEach(function(t){if(!lt(t.shape,r.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")}),E.runKernelFunc(function(t){return t.addN(e)},e,function(r){var n={};return e.forEach(function(t,e){n[e]=function(){return r.clone()}}),n},"AddN")}}),yu=n({addStrict_:function(t,e){t=S(t,"a","addStrict"),e=S(e,"b","addStrict");return b(t.shape,e.shape,"Error in addStrict: "),t.add(e)}}),xu=n({atan2_:function(t,e){var r=S(t,"a","atan2"),n=S(e,"b","atan2"),t=C(r,n),i=_((r=t[0]).shape,(n=t[1]).shape);return E.runKernelFunc(function(t,e){t=t.atan2(r,n);return e([r,n]),t},{$a:r,$b:n},function(r,t){var n=t[0],o=t[1];return{$a:function(){var t=A(n.square(),o.square()),t=r.mul(o.div(t)),e=no(n.shape,i);return(t=0<e.length?t.sum(e):t).reshape(n.shape)},$b:function(){var t=A(n.square(),o.square()),t=Ms(r.mul(n.div(t))),e=no(o.shape,i);return(t=0<e.length?t.sum(e):t).reshape(o.shape)}}})}}),bu=n({div_:function(t,e){var i,r=S(t,"a","div"),n=S(e,"b","div");return t=C(r,n),r=t[0],n=t[1],"int32"===r.dtype&&"int32"===n.dtype?Eu(r,n):(i=_(r.shape,n.shape),E.runKernelFunc(function(t,e){t=t.realDivide(r,n);return e([r,n]),t},{a:r,b:n},function(r,t){var n=t[0],o=t[1];return{a:function(){var t=r.div(o.toFloat()),e=no(n.shape,i);return 0<e.length?t.sum(e).reshape(n.shape):t},b:function(){var t=r.mul(n.toFloat()),e=no(o.shape,i),e=(0<e.length&&(t=t.sum(e).reshape(o.shape)),o.square());return t.div(e.toFloat()).neg()}}},"Div"))}}),wu=n({divNoNan_:function(t,e){var t=S(t,"a","div"),e=S(e,"b","div"),t=(r=C(t,e))[0],t=bu(t,e=r[1]),r=h(t),e=e.equal(r);return mu(e,r,t)}}),Cu=n({divStrict_:function(t,e){t=S(t,"a","div"),e=S(e,"b","div");return b(t.shape,e.shape,"Error in divideStrict: "),t.div(e)}}),Eu=n({floorDiv_:function(t,e){var r=S(t,"a","floorDiv"),n=S(e,"b","floorDiv"),t=C(r,n),i=_((r=t[0]).shape,(n=t[1]).shape);return E.runKernelFunc(function(t,e){t=t.floorDiv(r,n);return e([r,n]),t},{a:r,b:n},function(r,t){var n=t[0],o=t[1];return{a:function(){var t=r.div(o.toFloat()),e=no(n.shape,i);return 0<e.length?t.sum(e).reshape(n.shape):t},b:function(){var t=r.mul(n.toFloat()),e=no(o.shape,i),e=(0<e.length&&(t=t.sum(e).reshape(o.shape)),o.square());return t.div(e.toFloat()).neg()}}},"FloorDiv")}}),Su=n({maximum_:function(t,e){var r=S(t,"a","maximum"),n=S(e,"b","maximum"),t=C(r,n),r=t[0],n=t[1];return"bool"===r.dtype&&(r=r.toInt(),n=n.toInt()),_(r.shape,n.shape),E.runKernelFunc(function(t,e){t=t.maximum(r,n);return e([r,n]),t},{a:r,b:n},function(t,e){var r=e[0],n=e[1];return{a:function(){return t.mul(r.greaterEqual(n).toFloat())},b:function(){return t.mul(r.less(n).toFloat())}}},"Maximum")}}),_u=n({maximumStrict_:function(t,e){t=S(t,"a","maximumStrict"),e=S(e,"b","maximumStrict");return b(t.shape,e.shape,"Error in maximumStrict: "),t.maximum(e)}}),Iu=n({minimum_:function(t,e){var r=S(t,"a","minimum"),n=S(e,"b","minimum"),t=C(r,n),r=t[0],n=t[1];return"bool"===r.dtype&&(r=r.toInt(),n=n.toInt()),_(r.shape,n.shape),E.runKernelFunc(function(t,e){t=t.minimum(r,n);return e([r,n]),t},{a:r,b:n},function(t,e){var r=e[0],n=e[1];return{a:function(){return t.mul(r.lessEqual(n).toFloat())},b:function(){return t.mul(r.greater(n).toFloat())}}},"Minimum")}}),Ru=n({minimumStrict_:function(t,e){t=S(t,"a","minimumStrict"),e=S(e,"b","minimumStrict");return b(t.shape,e.shape,"Error in minimumStrict: "),t.minimum(e)}}),ku=n({mod_:function(t,e){var r=S(t,"a","mod"),n=S(e,"b","mod"),t=C(r,n),i=_((r=t[0]).shape,(n=t[1]).shape);return E.runKernelFunc(function(t,e){t=t.mod(r,n);return e([r,n]),t},{$a:r,$b:n},function(r,t){var n=t[0],o=t[1];return{$a:function(){var t=no(n.shape,i);return 0<t.length?r.sum(t).reshape(n.shape):r},$b:function(){var t=r.mul(n.div(o).floor().neg()),e=no(o.shape,i);return 0<e.length?t.sum(e).reshape(o.shape):t}}})}}),Tu=n({modStrict_:function(t,e){t=S(t,"a","modStrict"),e=S(e,"b","modStrict");return b(t.shape,e.shape,"Error in modStrict: "),t.mod(e)}}),Au=n({mul_:function(t,e){var r=S(t,"a","mul"),n=S(e,"b","mul"),t=C(r,n),i=_((r=t[0]).shape,(n=t[1]).shape);return E.runKernelFunc(function(t,e){t=t.multiply(r,n);return e([r,n]),t},{a:r,b:n},function(r,t){var n=t[0],o=t[1];return{a:function(){var t=r.mul(o.toFloat()),e=no(n.shape,i);return 0<e.length?t.sum(e).reshape(n.shape):t},b:function(){var t=r.mul(n.toFloat()),e=no(o.shape,i);return 0<e.length?t.sum(e).reshape(o.shape):t}}},"Mul")}}),Du=n({mulStrict_:function(t,e){t=S(t,"a","mul"),e=S(e,"b","mul");return b(t.shape,e.shape,"Error in multiplyStrict: "),t.mul(e)}}),Fu=n({pow_:function(t,e){var r=S(t,"base","pow"),n=S(e,"exp","pow"),t=C(r,n),a=_((r=t[0]).shape,(n=t[1]).shape);return E.runKernelFunc(function(t,e){t=t.pow(r,n);return e([r,n,t]),t},{a:r,b:n},function(r,t){var n=t[0],o=t[1],i=t[2];return{a:function(){var t=o.toFloat(),t=r.mul(t.mul(n.pow(t.sub(T(1))))),e=no(n.shape,a);return(t=0<e.length?t.sum(e):t).reshape(n.shape)},b:function(){var t=n.greater(0),t=n.log().where(t,h(n)),t=r.mul(i.mul(t)),e=no(o.shape,a);return(t=0<e.length?t.sum(e):t).reshape(o.shape)}}},"Pow",{},[r,n],[!0])}}),Nu=n({powStrict_:function(t,e){return b(t.shape,e.shape,"Error in powStrict: "),t.pow(e)}}),Pu=n({squaredDifferenceStrict_:function(t,e){t=S(t,"a","squaredDifferenceStrict"),e=S(e,"b","squaredDifferenceStrict");return b(t.shape,e.shape,"Error in squaredDifferenceStrict: "),t.squaredDifference(e)}}),Mu=n({sub_:function(t,e){var n=S(t,"a","sub"),o=S(e,"b","sub"),t=C(n,o),i=_((n=t[0]).shape,(o=t[1]).shape);return E.runKernelFunc(function(t){return t.subtract(n,o)},{a:n,b:o},function(r){return{a:function(){var t=r,e=no(n.shape,i);return(t=0<e.length?t.sum(e):t).reshape(n.shape)},b:function(){var t=r,e=no(o.shape,i);return(t=0<e.length?t.sum(e):t).neg().reshape(o.shape)}}},"Sub")}}),Ou=n({subStrict_:function(t,e){t=S(t,"a","subStrict"),e=S(e,"b","subStrict");return b(t.shape,e.shape,"Error in subStrict: "),t.sub(e)}}),Bu=n({equal_:function(t,e){var r=S(t,"a","equal"),n=S(e,"b","equal"),t=C(r,n);return _((r=t[0]).shape,(n=t[1]).shape),E.runKernelFunc(function(t){return t.equal(r,n)},{$a:r,$b:n})}}),Lu=n({equalStrict_:function(t,e){t=S(t,"a","equalStrict"),e=S(e,"b","equalStrict");return b(t.shape,e.shape,"Error in equalStrict: "),t.equal(e)}}),zu=n({greater_:function(t,e){var r=S(t,"a","greater"),n=S(e,"b","greater"),t=C(r,n);return _((r=t[0]).shape,(n=t[1]).shape),E.runKernelFunc(function(t){return t.greater(r,n)},{a:r,b:n},null,"Greater")}}),Wu=n({greaterEqual_:function(t,e){var r=S(t,"a","greaterEqual"),n=S(e,"b","greaterEqual"),t=C(r,n);return _((r=t[0]).shape,(n=t[1]).shape),E.runKernelFunc(function(t,e){t=t.greaterEqual(r,n);return e([r,n]),t},{a:r,b:n},function(t,e){var r=e[0],n=e[1];return{a:function(){return h(r)},b:function(){return h(n)}}},"GreaterEqual")}}),Uu=n({greaterEqualStrict_:function(t,e){t=S(t,"a","greaterEqualStrict"),e=S(e,"b","greaterEqualStrict");return b(t.shape,e.shape,"Error in greaterEqualStrict: "),t.greaterEqual(e)}}),Vu=n({greaterStrict_:function(t,e){t=S(t,"a","greaterStrict"),e=S(e,"b","greaterStrict");return b(t.shape,e.shape,"Error in greaterStrict: "),t.greater(e)}}),Gu=n({less_:function(t,e){var r=S(t,"a","less"),n=S(e,"b","less"),t=C(r,n);return _((r=t[0]).shape,(n=t[1]).shape),E.runKernelFunc(function(t){return t.less(r,n)},{a:r,b:n},null,"Less")}}),Hu=n({lessEqual_:function(t,e){var r=S(t,"a","lessEqual"),n=S(e,"b","lessEqual"),t=C(r,n);return _((r=t[0]).shape,(n=t[1]).shape),E.runKernelFunc(function(t,e){t=t.lessEqual(r,n);return e([r,n]),t},{a:r,b:n},null,"LessEqual")}}),qu=n({lessEqualStrict_:function(t,e){t=S(t,"a","lessEqualStrict"),e=S(e,"b","lessEqualStrict");return b(t.shape,e.shape,"Error in lessEqualStrict: "),t.lessEqual(e)}}),ju=n({lessStrict_:function(t,e){t=S(t,"a","lessStrict"),e=S(e,"b","lessStrict");return b(t.shape,e.shape,"Error in lessStrict: "),t.less(e)}}),Ku=n({notEqual_:function(t,e){var r=S(t,"a","notEqual"),n=S(e,"b","notEqual"),t=C(r,n);return _((r=t[0]).shape,(n=t[1]).shape),E.runKernelFunc(function(t){return t.notEqual(r,n)},{a:r,b:n},null,"NotEqual")}}),Xu=n({notEqualStrict_:function(t,e){t=S(t,"a","notEqualStrict"),e=S(e,"b","notEqualStrict");return b(t.shape,e.shape,"Error in notEqualStrict: "),t.notEqual(e)}});function $u(t,e){for(var r=[],n=t;n<e;++n)r.push(n);return r}function Yu(t){for(var e=[],r=0;r<t.length;++r)for(var n=0;n<t[r].length;++n)e.push(t[r][n]);return e}var Qu=n({gather_:function(t,e,u){void 0===u&&(u=0);var c=S(t,"x","gather"),r=S(e,"indices","gather","int32"),t=(u=gt(u,c.shape)[0],((t,e,r)=>{for(var n=t.shape[r],o=[],i=1,a=1,s=0;s<r;s++)o.push(t.shape[s]),i*=t.shape[s];for(s=0;s<e.rank;s++)o.push(e.shape[s]);for(s=r+1;s<t.rank;s++)o.push(t.shape[s]),a*=t.shape[s];return{batchSize:i,sliceSize:a,dimSize:n,outputShape:o}})(c,r,u));return E.runKernelFunc(function(t,e){t=t.gather(c,r.flatten(),u);return e([r]),t},{x:c,indices:r},function(a,t){var s=t[0];return{x:function(){var t=c.shape,e=s.size,r=t.slice(0,u),n=r.length,t=t.slice(u,t.length).slice(1),o=t.length,i=$u(0,n),o=$u(n+1,n+1+o),r=Yu([r,[e],t]),t=a.reshape(r),r=s.reshape([e]),e=Yu([[n],i,o]),n=t.transpose(e),i=Ju(n,r,c.shape[u]),o=Dr(e);return i.transpose(o)},indices:function(){return s}}},"Gather",{axis:u}).reshape(t.outputShape)}}),Ju=n({unsortedSegmentSum_:function(t,e,r){var n=S(t,"x","unsortedSegmentSum"),o=S(e,"segmentIds","unsortedSegmentSum","int32");return k(ht(r),function(){return"numSegments must be of dtype int"}),E.runKernelFunc(function(t,e){t=t.unsortedSegmentSum(n,o,r);return e([o]),t},{$x:n},function(a,t){var s=t[0];return{$x:function(){for(var t=a,e=s,r=Su(e,h(e)),t=Qu(t,r),n=Wu(e,T(0,"int32")),o=t.rank-n.rank,i=0;i<o;++i)n=fn(n,i+1);return n=pu(n,Hr(t.shape,"bool")),r=h(t),mu(n,t,r)}}})}});function Zu(t,e,r,o,i,a,s){void 0===a&&(a="NHWC"),k(t.length===e.rank,function(){return"Length of inShape ("+t.length+") and rank of dy ("+e.rank+") must match"});var n=t,u=e,c=!1,l=(3===e.rank&&(c=!0,u=e.as4D(1,e.shape[0],e.shape[1],e.shape[2]),n=[1,t[0],t[1],t[2]]),k(4===n.length,function(){return"Error in conv2dDerInput: inShape must be length 4, but got length "+n.length+"."}),k(4===u.rank,function(){return"Error in conv2dDerInput: dy must be rank 4, but got rank "+u.rank}),k(4===r.rank,function(){return"Error in conv2dDerInput: filter must be rank 4, but got rank "+r.rank}),"NHWC"===a?n[3]:n[1]),h="NHWC"===a?u.shape[3]:u.shape[1],p=(k(l===r.shape[2],function(){return"Error in conv2dDerInput: depth of input ("+l+") must match input depth for filter "+r.shape[2]+"."}),k(h===r.shape[3],function(){return"Error in conv2dDerInput: depth of output ("+h+") must match output depth for filter "+r.shape[3]+"."}),null!=s&&k(ht(i),function(){return"Error in conv2dDerInput: pad must be an integer when using, dimRoundingMode "+s+" but got pad "+i+"."}),mo(a)),d=ao(n,r.shape,o,1,i,s,!1,p),p=E.runKernelFunc(function(t,e){t=t.conv2dDerInput(u,r,d);return e([r,u]),t},{dy4D:u,filter:r},function(t,e){var r=e[0],n=e[1];return{dy4D:function(){return nc(t,r,o,i,a,1,s)},filter:function(){return ic(t,n,r.shape,o,i,a,s)}}});return c?p.as3D(p.shape[1],p.shape[2],p.shape[3]):p}function tc(t){t="number"==typeof t?[t,t,t]:2===t.length?[t[0],t[1],1]:t;return 1===t[0]&&1===t[1]&&1===t[2]}function ec(t,e,r,n,o){k(t.length===e.rank,function(){return"Length of inShape ("+t.length+") and rank of dy ("+e.rank+") must match"});var i=t,a=e,s=!1,u=(4===e.rank&&(s=!0,a=e.as5D(1,e.shape[0],e.shape[1],e.shape[2],e.shape[3]),i=[1,t[0],t[1],t[2],t[3]]),i[4]),c=a.shape[4],l=(k(5===i.length,function(){return"Error in conv3dDerInput: inShape must be length 5, but got length "+i.length+"."}),k(5===a.rank,function(){return"Error in conv3dDerInput: dy must be rank 5, but got rank "+a.rank}),k(5===r.rank,function(){return"Error in conv3dDerInput: filter must be rank 5, but got rank "+r.rank}),k(u===r.shape[3],function(){return"Error in conv3dDerInput: depth of input ("+u+") must match input depth for filter "+r.shape[3]+"."}),k(c===r.shape[4],function(){return"Error in conv3dDerInput: depth of output ("+c+") must match output depth for filter "+r.shape[4]+"."}),so(i,r.shape,n,1,o)),n=E.runKernelFunc(function(t){return t.conv3dDerInput(a,r,l)},{dy5D:a});return s?n.as4D(n.shape[1],n.shape[2],n.shape[3],n.shape[4]):n}var rc=n({conv1d_:function(t,e,r,n,o,i,a){void 0===o&&(o="NWC"),void 0===i&&(i=1);var t=S(t,"x","conv1d"),s=S(e,"filter","conv1d"),u=t,e=!1,t=(2===t.rank&&(e=!0,u=t.as3D(1,t.shape[0],t.shape[1])),k(3===u.rank,function(){return"Error in conv1d: input must be rank 3, but got rank "+u.rank+"."}),k(3===s.rank,function(){return"Error in conv1d: filter must be rank 3, but got rank "+s.rank+"."}),null!=a&&k(ht(n),function(){return"Error in conv1d: pad must be an integer when using, dimRoundingMode "+a+" but got pad "+n+"."}),k(u.shape[2]===s.shape[1],function(){return"Error in conv1d: depth of input ("+u.shape[2]+") must match input depth for filter "+s.shape[1]+"."}),k(vo(r,i),function(){return"Error in conv1D: Either stride or dilation must be 1. Got stride "+r+" and dilation '"+i+"'"}),k("NWC"===o,function(){return"Error in conv1d: got dataFormat of "+o+" but only NWC is currently supported."}),s.as4D(1,s.shape[0],s.shape[1],s.shape[2])),c=u.as4D(u.shape[0],1,u.shape[1],u.shape[2]),c=nc(c,t,[1,r],n,"NHWC",[1,i],a);return e?c.as2D(c.shape[2],c.shape[3]):c.as3D(c.shape[0],c.shape[2],c.shape[3])}}),nc=n({conv2d_:function(t,e,o,i,a,s,r){void 0===a&&(a="NHWC"),void 0===s&&(s=[1,1]);var t=S(t,"x","conv2d"),n=S(e,"filter","conv2d"),u=t,e=!1,c=(3===t.rank&&(e=!0,u=t.as4D(1,t.shape[0],t.shape[1],t.shape[2])),k(4===u.rank,function(){return"Error in conv2d: input must be rank 4, but got rank "+u.rank+"."}),k(4===n.rank,function(){return"Error in conv2d: filter must be rank 4, but got rank "+n.rank+"."}),null!=r&&k(ht(i),function(){return"Error in conv2d: pad must be an integer when using, dimRoundingMode "+r+" but got pad "+i+"."}),"NHWC"===a?u.shape[3]:u.shape[1]),t=(k(c===n.shape[2],function(){return"Error in conv2d: depth of input ("+c+") must match input depth for filter "+n.shape[2]+"."}),k(vo(o,s),function(){return"Error in conv2D: Either strides or dilations must be 1. Got strides "+o+" and dilations '"+s+"'"}),mo(a)),l=ao(u.shape,n.shape,o,s,i,r,!1,t),t=[n,u],t=E.runKernelFunc(function(t,e){t=t.conv2d(u,n,l);return e([n,u]),t},{x:u,filter:n},function(t,e){var r=e[0],n=e[1];return k(fo(s),function(){return"Error in gradient of conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '"+s+"'"}),{x:function(){return ac(n.shape,t,r,o,i,a)},filter:function(){return ic(n,t,r.shape,o,i,a)}}},"Conv2D",l,t);return e?t.as3D(t.shape[1],t.shape[2],t.shape[3]):t}}),oc=n({conv3d_:function(t,e,h,p,r,n){void 0===r&&(r="NDHWC"),void 0===n&&(n=[1,1,1]);var t=S(t,"x","conv3d"),o=S(e,"filter","conv3d"),i=t,e=!1,a=(4===t.rank&&(e=!0,i=t.as5D(1,t.shape[0],t.shape[1],t.shape[2],t.shape[3])),k(5===i.rank,function(){return"Error in conv3d: input must be rank 5, but got rank "+i.rank+"."}),k(5===o.rank,function(){return"Error in conv3d: filter must be rank 5, but got rank "+o.rank+"."}),k(i.shape[4]===o.shape[3],function(){return"Error in conv3d: depth of input ("+i.shape[4]+") must match input depth for filter "+o.shape[3]+"."}),k((t=n,tc(h)||tc(t)),function(){return"Error in conv3D: Either strides or dilations must be 1. Got strides "+h+" and dilations '"+n+"'"}),k("NDHWC"===r,function(){return"Error in conv3d: got dataFormat of "+r+" but only NDHWC is currently supported."}),so(i.shape,o.shape,h,n,p)),t=E.runKernelFunc(function(t,e){t=t.conv3d(i,o,a);return e([i,o]),t},{x:i,$filter:o},function(u,t){k(tc(n),function(){return"Error in gradient of conv3D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '"+n+"'"});var c=t[0],l=t[1];return{x:function(){return ec(c.shape,u,l,h,p)},$filter:function(){return t=c,e=u,r=l.shape,n=h,o=p,4===(i=t).rank&&(i=t.as5D(1,t.shape[0],t.shape[1],t.shape[2],t.shape[3])),4===(a=e).rank&&(a=e.as5D(1,e.shape[0],e.shape[1],e.shape[2],e.shape[3])),k(5===i.rank,function(){return"Error in conv3dDerFilter: input must be rank 5, but got shape "+i.shape+"."}),k(5===a.rank,function(){return"Error in conv3dDerFilter: dy must be rank 5, but got shape "+a.shape+"."}),k(5===r.length,function(){return"Error in conv3dDerFilter: filterShape must be length 5, but got "+r+"."}),k(i.shape[4]===r[3],function(){return"Error in conv3dDerFilter: depth of input "+i.shape[4]+") must match input depth in filter ("+r[3]+"."}),k(a.shape[4]===r[4],function(){return"Error in conv3dDerFilter: depth of dy ("+a.shape[4]+") must match output depth for filter ("+r[4]+")."}),s=so(i.shape,r,n,1,o),E.runKernelFunc(function(t){return t.conv3dDerFilter(i,a,s)},{x5D:i,dy5D:a});var t,e,r,n,o,i,a,s}}});return e?t.as4D(t.shape[1],t.shape[2],t.shape[3],t.shape[4]):t}}),ic=n({conv2dDerFilter_:function(t,e,r,n,o,i,a){void 0===i&&(i="NHWC");var s=t,u=(3===t.rank&&(s=t.as4D(1,t.shape[0],t.shape[1],t.shape[2])),e),c=(3===u.rank&&(u=e.as4D(1,e.shape[0],e.shape[1],e.shape[2])),k(4===s.rank,function(){return"Error in conv2dDerFilter: input must be rank 4, but got shape "+s.shape+"."}),k(4===u.rank,function(){return"Error in conv2dDerFilter: dy must be rank 4, but got shape "+u.shape+"."}),k(4===r.length,function(){return"Error in conv2dDerFilter: filterShape must be length 4, but got "+r+"."}),"NHWC"===i?s.shape[3]:s.shape[1]),l="NHWC"===i?u.shape[3]:u.shape[1],t=(k(c===r[2],function(){return"Error in conv2dDerFilter: depth of input "+c+") must match input depth in filter ("+r[2]+"."}),k(l===r[3],function(){return"Error in conv2dDerFilter: depth of dy ("+l+") must match output depth for filter ("+r[3]+")."}),null!=a&&k(ht(o),function(){return"Error in conv2dDerFilter: pad must be an integer when using, dimRoundingMode "+a+" but got pad "+o+"."}),mo(i)),h=ao(s.shape,r,n,1,o,a,!1,t);return E.runKernelFunc(function(t){return t.conv2dDerFilter(s,u,h)},{x4D:s,dy4D:u})}}),ac=n({conv2dDerInput_:Zu}),sc=n({depthwiseConv2d_:function(t,e,r,n,o,i,a){void 0===o&&(o="NHWC"),void 0===i&&(i=[1,1]);var o=S(t,"x","depthwiseConv2d"),s=S(e,"filter","depthwiseConv2d"),u=o,t=!1,c=(3===o.rank&&(t=!0,u=o.as4D(1,o.shape[0],o.shape[1],o.shape[2])),k(4===u.rank,function(){return"Error in depthwiseConv2d: input must be rank 4, but got rank "+u.rank+"."}),k(4===s.rank,function(){return"Error in depthwiseConv2d: filter must be rank 4, but got rank "+s.rank+"."}),k(u.shape[3]===s.shape[2],function(){return"Error in depthwiseConv2d: number of input channels ("+u.shape[3]+") must match the inChannels dimension in filter "+s.shape[2]+"."}),k(vo(r,i=null==i?[1,1]:i),function(){return"Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides "+r+" and dilations '"+i+"'"}),null!=a&&k(ht(n),function(){return"Error in depthwiseConv2d: pad must be an integer when using, dimRoundingMode "+a+" but got pad "+n+"."}),ao(u.shape,s.shape,r,i,n,a,!0)),e=[u,s],o=E.runKernelFunc(function(t,e){t=t.depthwiseConv2D(u,s,c);return e([u,s]),t},{x:u,filter:s},function(t,e){k(fo(i),function(){return"Error in gradient of depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '"+i+"'"});var r=e[0],n=e[1];return{x:function(){return uc(r.shape,t,n,c)},filter:function(){return cc(r,t,n.shape,c)}}},"DepthwiseConv2dNative",c,e);return t?o.as3D(o.shape[1],o.shape[2],o.shape[3]):o}}),uc=n({depthwiseConv2dDerInput_:function(t,e,r,n){var o=e,i=!1,e=(3===e.rank&&(i=!0,o=e.as4D(1,e.shape[0],e.shape[1],e.shape[2])),E.runKernelFunc(function(t){return t.depthwiseConv2DDerInput(o,r,n)},{dy4D:o}));return i?e.as3D(e.shape[1],e.shape[2],e.shape[3]):e}}),cc=n({depthwiseConv2dDerFilter_:function(t,e,r,n){var o=t,i=(3===t.rank&&(o=t.as4D(1,t.shape[0],t.shape[1],t.shape[2])),e);return 3===i.rank&&(i=e.as4D(1,e.shape[0],e.shape[1],e.shape[2])),E.runKernelFunc(function(t){return t.depthwiseConv2DDerFilter(o,i,n)},{x4D:o,dy4D:i})}}),lc=n({separableConv2d_:function(t,e,r,n,o,i,a){void 0===i&&(i=[1,1]),void 0===a&&(a="NHWC");var t=S(t,"x","separableConv2d"),s=S(e,"depthwiseFilter","separableConv2d"),u=S(r,"pointwiseFilter","separableConv2d"),c=t,e=!1;if(3===t.rank&&(e=!0,c=t.as4D(1,t.shape[0],t.shape[1],t.shape[2])),"NCHW"===a)throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");k(4===c.rank,function(){return"Error in separableConv2d: input must be rank 4, but got rank "+c.rank+"."}),k(4===s.rank,function(){return"Error in separableConv2d: depthwise filter must be rank 4, but got rank "+s.rank+"."}),k(4===u.rank,function(){return"Error in separableConv2d: pointwise filter must be rank 4, but got rank "+s.rank+"."}),k(1===u.shape[0],function(){return"Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got "+u.shape[0]+"."}),k(1===u.shape[1],function(){return"Error in separableConv2d: the second dimension of pointwise filter must be 1, but got "+u.shape[1]+"."});var l=s.shape[2],h=s.shape[3],r=(k(u.shape[2]===l*h,function(){return"Error in separableConv2d: the third dimension of pointwise filter must be "+l*h+", but got "+u.shape[2]+"."}),sc(c,s,n,o,a,i)),t=nc(r,u,1,"valid",a);return e?t.as3D(t.shape[1],t.shape[2],t.shape[3]):t}}),hc=n({conv2dTranspose_:function(t,e,r,n,o,i){return Zu(r,S(t,"x","conv2dTranspose"),S(e,"filter","conv2dTranspose"),n,o,"NHWC",i)}}),pc=n({conv3dTranspose_:function(t,e,r,n,o){return ec(r,S(t,"x","conv3dTranspose"),S(e,"filter","conv3dTranspose"),n,o)}}),dc=n({matMul_:function(t,e,o,i){void 0===o&&(o=!1),void 0===i&&(i=!1);var r=S(t,"a","matMul"),n=S(e,"b","matMul"),t=C(r,n),r=t[0],n=t[1],a=o?r.shape[r.rank-2]:r.shape[r.rank-1],s=i?n.shape[n.rank-1]:n.shape[n.rank-2],e=o?r.shape[r.rank-1]:r.shape[r.rank-2],t=i?n.shape[n.rank-2]:n.shape[n.rank-1],u=r.shape.slice(0,-2),c=n.shape.slice(0,-2),l=F(u),h=F(c),p=(k(2<=r.rank&&2<=n.rank&&r.rank===n.rank,function(){return"Error in matMul: inputs must have the same rank of at least 2, got ranks "+r.rank+" and "+n.rank+"."}),k(lt(u,c),function(){return"Error in matMul: outer dimensions ("+u+") and ("+c+") of Tensors with shapes "+r.shape+" and "+n.shape+" must match."}),k(a===s,function(){return"Error in matMul: inner shapes ("+a+") and ("+s+") of Tensors with shapes "+r.shape+" and "+n.shape+" and transposeA="+o+" and transposeB="+i+" must match."}),r.shape.slice(0,-2).concat([e,t])),d=o?r.as3D(l,a,e):r.as3D(l,e,a),f=i?n.as3D(h,t,s):n.as3D(h,s,t),l={transposeA:o,transposeB:i};return E.runKernelFunc(function(t,e){t=t.batchMatMul(d,f,o,i);return e([d,f]),t},{a:d,b:f},function(t,e){var r=e[0],n=e[1];return o||i?!o&&i?{a:function(){return t.matMul(n,!1,!1)},b:function(){return t.matMul(r,!0,!1)}}:o&&!i?{a:function(){return n.matMul(t,!1,!0)},b:function(){return r.matMul(t,!1,!1)}}:{a:function(){return n.matMul(t,!0,!0)},b:function(){return t.matMul(r,!0,!0)}}:{a:function(){return t.matMul(n,!1,!0)},b:function(){return r.matMul(t,!0,!1)}}},"BatchMatMul",l).reshape(p)}}),fc=n({dot_:function(t,e){var r=S(t,"t1","dot"),n=S(e,"t2","dot"),o=(k(!(1!==r.rank&&2!==r.rank||1!==n.rank&&2!==n.rank),function(){return"Error in dot: inputs must all be rank 1 or 2, but got ranks "+r.rank+" and "+n.rank+"."}),1===r.rank?r.size:r.shape[1]),i=1===n.rank?n.size:n.shape[0];return k(o===i,function(){return"Error in dot: inner dimensions of inputs must match, but got "+o+" and "+i+"."}),1===r.rank&&1===n.rank?r.as2D(1,-1).matMul(n.as2D(-1,1)).asScalar():1===r.rank&&2===n.rank?r.as2D(1,-1).matMul(n.as2D(n.shape[0],n.shape[1])).as1D():2===r.rank&&1===n.rank?r.matMul(n.as2D(-1,1)).as1D():r.matMul(n.as2D(n.shape[0],n.shape[1]))}}),vc=n({outerProduct_:function(t,e){var r=S(t,"v1","outerProduct"),n=S(e,"v2","outerProduct");return k(1===r.rank&&1===n.rank,function(){return"Error in outerProduct: inputs must be rank 1, but got ranks "+r.rank+" and "+n.rank+"."}),r.as2D(-1,1).matMul(n.as2D(1,-1))}}),mc=n({reverse_:function(t,e){var r,n=S(t,"x","reverse");return 0===n.rank?n.clone():(r=gt(e,n.shape),E.runKernelFunc(function(t){return t.reverse(n,r)},{$x:n},function(t){return{$x:function(){return t.reverse(r)}}}).reshapeAs(n))}}),gc=n({reverse1d_:function(t){var e=S(t,"x","reverse");return k(1===e.rank,function(){return"Error in reverse1D: x must be rank 1 but got rank "+e.rank+"."}),mc(e,0)}}),yc=n({reverse2d_:function(t,e){var r=S(t,"x","reverse");return k(2===r.rank,function(){return"Error in reverse2D: x must be rank 2 but got rank "+r.rank+"."}),mc(r,e)}}),xc=n({reverse3d_:function(t,e){var r=S(t,"x","reverse");return k(3===r.rank,function(){return"Error in reverse3D: x must be rank 3 but got rank "+r.rank+"."}),mc(r,e)}}),bc=n({reverse4d_:function(t,e){var r=S(t,"x","reverse");return k(4===r.rank,function(){return"Error in reverse4D: x must be rank 4 but got rank "+r.rank+"."}),mc(r,e)}});function wc(t,d,f,v,m,e){var t=S(t,"x","maxPool"),r=t,n=!1,o=(3===t.rank&&(n=!0,r=t.as4D(1,t.shape[0],t.shape[1],t.shape[2])),null==v&&(v=[1,1]),k(4===r.rank,function(){return"Error in maxPool: input must be rank 4 but got rank "+r.rank+"."}),k(vo(f,v),function(){return"Error in maxPool: Either strides or dilations must be 1. Got strides "+f+" and dilations '"+v+"'"}),null!=e&&k(ht(m),function(){return"Error in maxPool: pad must be an integer when using, dimRoundingMode "+e+" but got pad "+m+"."}),oo(r.shape,d,f,v,m,e));return 1===o.filterWidth&&1===o.filterHeight&&lt(o.inShape,o.outShape)?t.clone():(t=[r],t=E.runKernelFunc(function(t,e){t=t.maxPool(r,o);return e([r,t]),t},{x:r},function(l,t){var h=t[0],p=t[1];return{x:function(){return t=h,e=p,r=d,n=f,o=v,i=m,a=S(l,"dy","maxPoolBackprop"),s=S(t,"input","maxPoolBackprop"),u=S(e,"output","maxPoolBackprop"),k(s.rank===a.rank,function(){return"Rank of input ("+s.rank+") does not match rank of dy ("+a.rank+")"}),k(vo(n,o=null==o?[1,1]:o),function(){return"Error in maxPoolBackProp: Either strides or dilations must be 1. Got strides "+n+" and dilations '"+o+"'"}),k(4===a.rank,function(){return"Error in maxPoolBackprop: dy must be rank 4 but got rank "+a.rank+"."}),k(4===s.rank,function(){return"Error in maxPoolBackprop: input must be rank 4 but got rank "+s.rank+"."}),c=oo(s.shape,r,n,o,i,void 0),E.runKernelFunc(function(t){return t.maxPoolBackprop(a,s,u,c)},{$dy:a,$input:s});var t,e,r,n,o,i,a,s,u,c}}},"MaxPool",o,t),n?t.as3D(t.shape[1],t.shape[2],t.shape[3]):t)}function Cc(t,h,p,d,f,e){var r,t=S(t,"x","avgPool","float32"),v=(k(vo(p,d=null==d?[1,1]:d),function(){return"Error in avgPool: Either strides or dilations must be 1. Got strides "+p+" and dilations '"+d+"'"}),t),n=!1,o=(3===t.rank&&(n=!0,v=t.as4D(1,t.shape[0],t.shape[1],t.shape[2])),k(4===v.rank,function(){return"Error in avgPool: x must be rank 4 but got rank "+v.rank+"."}),null!=e&&k(ht(f),function(){return"Error in avgPool: pad must be an integer when using, dimRoundingMode "+e+" but got pad "+f+"."}),oo(v.shape,h,p,d,f,e));return 1===o.filterWidth&&1===o.filterHeight&&lt(o.inShape,o.outShape)?t.clone():(r=(r=E.runKernelFunc(function(t){return t.avgPool(v,o)},{x:v},function(l){return{x:function(){return t=v,e=h,r=p,n=d,o=f,i=S(l,"dy","avgPoolBackprop"),k((a=S(t,"input","avgPoolBackprop")).rank===i.rank,function(){return"Rank of input ("+a.rank+") does not match rank of dy ("+i.rank+")"}),k(vo(r,n=null==n?[1,1]:n),function(){return"Error in avgPoolBackprop: Either strides or dilations must be 1. Got strides "+r+" and dilations '"+n+"'"}),u=i,t=!1,3===(s=a).rank&&(t=!0,s=a.as4D(1,a.shape[0],a.shape[1],a.shape[2]),u=i.as4D(1,i.shape[0],i.shape[1],i.shape[2])),k(4===u.rank,function(){return"Error in avgPoolBackprop: dy must be rank 4 but got rank "+u.rank+"."}),k(4===s.rank,function(){return"Error in avgPoolBackprop: input must be rank 4 but got rank "+s.rank+"."}),c=oo(s.shape,e,r,n,o),e=E.runKernelFunc(function(t){return t.avgPoolBackprop(u,s,c)},{dy4D:u,input4D:s}),t?e.as3D(e.shape[1],e.shape[2],e.shape[3]):e;var t,e,r,n,o,i,a,s,u,c}}},"AvgPool",o)).cast(t.dtype),n?r.as3D(r.shape[1],r.shape[2],r.shape[3]):r)}var Ec=n({maxPool_:function(t,e,r,n,o){return wc(t,e,r,1,n,o)}}),Sc=n({avgPool_:function(t,e,r,n,o){return Cc(t,e,r,1,n,o)}}),_c=n({pool_:function(t,e,r,n,o,i){null==o&&(o=[1,1]),null==i&&(i=1),0===n&&(n="valid");var t=S(t,"x","maxPool"),a=t,s=!1;3===t.rank&&(s=!0,a=t.as4D(1,t.shape[0],t.shape[1],t.shape[2])),k(vo(i,o),function(){return"Error in pool: Either strides or dilations must be 1. Got strides "+i+" and dilations '"+o+"'"});var u,c,l,h,p,d,f,t=oo(a.shape,e,i,o,n),v=[t.dilationHeight,t.dilationWidth],m="same"===n?(m=[t.filterHeight,t.filterWidth],u=v,m=m.map(function(t,e){return t+(t-1)*(u[e]-1)}).map(function(t){return t-1}),c=m.map(function(t){return Math.floor(t/2)}),l=m.map(function(t,e){return t-c[e]}),m.map(function(t,e){return[c[e],l[e]]})):[[0,0],[0,0]],g=1===v[0]&&1===v[1],t=(t=[t.inHeight,t.inWidth],w=v,h=(y=m).map(function(t){return t[0]}),y=y.map(function(t){return t[1]}),p=t.concat(h,y),d=w.map(function(t,e){return(t-p[e]%t)%t}),f=y.map(function(t,e){return t+d[e]}),[w.map(function(t,e){return[h[e],f[e]]}),w.map(function(t,e){return[0,d[e]]})]),y=t[1],x=g?n:"valid",b=g?a:Rn(a,v,t[0]),w=("avg"===r?function(){return Cc(b,e,i,1,x)}:function(){return wc(b,e,i,1,x)})(),n=g?w:dn(w,v,y);return s?n.as3D(n.shape[1],n.shape[2],n.shape[3]):n}}),Ic=n({maxPool3d_:function(t,m,g,y,x,e,b){void 0===e&&(e="NDHWC");var t=S(t,"x","maxPool3d"),r=t,n=!1,o=(4===t.rank&&(n=!0,r=t.as5D(1,t.shape[0],t.shape[1],t.shape[2],t.shape[3])),null==b&&(b=[1,1,1]),k(5===r.rank,function(){return"Error in maxPool3d: x must be rank 5 but got rank "+r.rank+"."}),k("NDHWC"===e,function(){return"Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of "+e}),k(vo(g,b),function(){return"Error in maxPool3d: Either strides or dilations must be 1. Got strides "+g+" and dilations '"+b+"'"}),null!=x&&k(ht(y),function(){return"Error in maxPool3d: pad must be an integer when using, dimRoundingMode "+x+" but got pad "+y+"."}),io(r.shape,m,g,b,y,x,e)),t=E.runKernelFunc(function(t,e){t=t.maxPool3d(r,o);return e([r,t]),t},{x:r},function(d,t){var f=t[0],v=t[1];return{x:function(){return t=f,e=v,r=m,n=g,o=b,i=y,a=x,s=S(d,"dy","maxPool3dBackprop"),t=S(t,"input","maxPool3dBackprop"),e=S(e,"output","maxPool3dBackprop"),u=s,l=e,h=!1,4===(c=t).rank&&(h=!0,u=s.as5D(1,s.shape[0],s.shape[1],s.shape[2],s.shape[3]),c=t.as5D(1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]),l=e.as5D(1,e.shape[0],e.shape[1],e.shape[2],e.shape[3])),k(5===u.rank,function(){return"Error in maxPool3dBackprop: dy must be rank 5 but got rank "+u.rank+"."}),k(5===c.rank,function(){return"Error in maxPool3dBackprop: input must be rank 5 but got rank "+c.rank+"."}),k(5===l.rank,function(){return"Error in maxPool3dBackprop: output must be rank 5 but got rank "+l.rank+"."}),k(vo(n,o=null==o?[1,1,1]:o),function(){return"Error in maxPool3dBackprop: Either strides or dilations must be 1. Got strides "+n+" and dilations '"+o+"'"}),null!=a&&k(ht(i),function(){return"Error in maxPool3dBackprop: pad must be an integer when using, dimRoundingMode "+a+" but got pad "+i+"."}),p=io(c.shape,r,n,o,i,a),s=E.runKernelFunc(function(t){return t.maxPool3dBackprop(u,c,l,p)},{dy5D:u,input5D:c}),h?s.as4D(s.shape[1],s.shape[2],s.shape[3],s.shape[4]):s;var t,e,r,n,o,i,a,s,u,c,l,h,p}}});return n?t.as4D(t.shape[1],t.shape[2],t.shape[3],t.shape[4]):t}}),Rc=n({avgPool3d_:function(t,p,d,f,v,e,m){void 0===e&&(e="NDHWC");var t=S(t,"x","avgPool3d","float32"),g=t,r=!1,n=(4===t.rank&&(r=!0,g=t.as5D(1,t.shape[0],t.shape[1],t.shape[2],t.shape[3])),null==m&&(m=[1,1,1]),k(5===g.rank,function(){return"Error in avgPool3d: x must be rank 5 but got rank "+g.rank+"."}),k("NDHWC"===e,function(){return"Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of "+e}),k(vo(d,m),function(){return"Error in avgPool3d: Either strides or dilations must be 1. Got strides "+d+" and dilations '"+m+"'"}),null!=v&&k(ht(f),function(){return"Error in avgPool3d: pad must be an integer when using, dimRoundingMode "+v+" but got pad "+f+"."}),io(g.shape,p,d,m,f,v,e)),t=(t=E.runKernelFunc(function(t){return t.avgPool3d(g,n)},{x:g},function(h){return{x:function(){return t=g,e=p,r=d,n=m,o=f,i=v,a=S(h,"dy","avgPool3dBackprop"),t=S(t,"input","avgPool3dBackprop"),s=a,c=!1,4===(u=t).rank&&(c=!0,s=a.as5D(1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]),u=t.as5D(1,t.shape[0],t.shape[1],t.shape[2],t.shape[3])),k(5===s.rank,function(){return"Error in avgPool3dBackprop: dy must be rank 5 but got rank "+s.rank+"."}),k(5===u.rank,function(){return"Error in avgPool3dBackprop: input must be rank 5 but got rank "+u.rank+"."}),k(vo(r,n=null==n?[1,1,1]:n),function(){return"Error in avgPool3dBackprop: Either strides or dilations must be 1. Got strides "+r+" and dilations '"+n+"'"}),null!=i&&k(ht(o),function(){return"Error in maxPool3dBackprop: pad must be an integer when using, dimRoundingMode "+i+" but got pad "+o+"."}),l=io(u.shape,e,r,n,o,i),a=E.runKernelFunc(function(t){return t.avgPool3dBackprop(s,u,l)},{dy5D:s,input5D:u}),c?a.as4D(a.shape[1],a.shape[2],a.shape[3],a.shape[4]):a;var t,e,r,n,o,i,a,s,u,c,l}}})).cast(g.dtype);return r?t.as4D(t.shape[1],t.shape[2],t.shape[3],t.shape[4]):t}}),kc=n({slice_:function(t,e,r){var n,o,i=S(t,"x","slice");if(0===i.rank)throw new Error("Slicing scalar is not possible");(n="number"==typeof e?[e].concat(new Array(i.rank-1).fill(0)):e.length<i.rank?e.concat(new Array(i.rank-e.length).fill(0)):e.slice()).forEach(function(t){k(-1!==t,function(){return"slice() does not support negative begin indexing."})}),o=(o=null==r?new Array(i.rank).fill(-1):"number"==typeof r?[r].concat(new Array(i.rank-1).fill(-1)):r.length<i.rank?r.concat(new Array(i.rank-r.length).fill(-1)):r).map(function(t,e){return 0<=t?t:(k(-1===t,function(){return"Negative size values should be exactly -1 but got "+t+" for the slice() size at index "+e+"."}),i.shape[e]-n[e])}),Gn(i,n,o);var a=i.shape,t={begin:n,size:o};return E.runKernelFunc(function(t){return t.slice(i,n,o)},{x:i},function(t){for(var e=[],r=0;r<t.rank;r++)e.push([n[r],a[r]-n[r]-o[r]]);return{x:function(){return t.pad(e)}}},"Slice",t)}}),Tc=n({slice1d_:function(t,e,r){var n=S(t,"x","slice1d");return k(1===n.rank,function(){return"slice1d expects a rank-1 tensor, but got a rank-"+n.rank+" tensor"}),kc(n,[e],[r])}}),Ac=n({slice2d_:function(t,e,r){var n=S(t,"x","slice2d");return k(2===n.rank,function(){return"slice2d expects a rank-2 tensor, but got a rank-"+n.rank+" tensor"}),kc(n,e,r)}}),Dc=n({slice3d_:function(t,e,r){var n=S(t,"x","slice3d");return k(3===n.rank,function(){return"slice3d expects a rank-3 tensor, but got a rank-"+n.rank+" tensor"}),kc(n,e,r)}}),Fc=n({slice4d_:function(t,e,r){var n=S(t,"x","slice4d");return k(4===n.rank,function(){return"slice4d expects a rank-4 tensor, but got a rank-"+n.rank+" tensor"}),kc(n,e,r)}});function Nc(e,r,n,t,o){return r.rank<n.rank&&(r=r.reshape(kr(r.shape,t))),e.rank<n.rank&&(e=e.reshape(kr(e.shape,t))),{x:function(){var t=e.mul(n.equal(r).cast(e.dtype));return null==o?t:t.transpose(o)}}}var Pc=n({all_:function(t,e,r){void 0===e&&(e=null),void 0===r&&(r=!1);var n=S(t,"x","all","bool"),t=gt(e,n.shape),o=t,e=Ar(o,n.rank),e=(null!=e&&(n=n.transpose(e),o=Fr(o.length,n.rank)),E.runKernelFunc(function(t){return t.all(n,o)},{$x:n}));return r?(r=kr(e.shape,t),e.reshape(r)):e}}),Mc=n({any_:function(t,e,r){void 0===e&&(e=null),void 0===r&&(r=!1);var n=S(t,"x","any","bool"),t=gt(e,n.shape),o=t,e=Ar(o,n.rank),e=(null!=e&&(n=n.transpose(e),o=Fr(o.length,n.rank)),E.runKernelFunc(function(t){return t.any(n,o)},{$x:n}));return r?(r=kr(e.shape,t),e.reshape(r)):e}}),Oc=n({argMax_:function(t,e){void 0===e&&(e=0);var r=S(t,"x","argMax"),n=gt(e=null==e?0:e,r.shape),t=Ar(n,r.rank),e=(null!=t&&(r=r.transpose(t),n=Fr(n.length,r.rank)),{axis:n[0]}),t=[r];return E.runKernelFunc(function(t,e){t=t.argMax(r,n[0]);return e([r]),t},{x:r},function(t,e){var r=e[0];return{x:function(){return h(r)}}},"ArgMax",e,t)}}),Bc=n({argMin_:function(t,e){void 0===e&&(e=0);var r=S(t,"x","argMin"),n=gt(e=null==e?0:e,r.shape),t=Ar(n,r.rank);return null!=t&&(r=r.transpose(t),n=Fr(n.length,r.rank)),E.runKernelFunc(function(t,e){t=t.argMin(r,n[0]);return e([r]),t},{$x:r},function(t,e){var r=e[0];return{$x:function(){return h(r)}}})}}),Lc=n({logSumExp_:function(t,e,r){void 0===e&&(e=null),void 0===r&&(r=!1);var t=S(t,"x","logSumExp"),e=gt(e,t.shape),n=t.max(e,!0),t=t.sub(n).exp().sum(e).log(),n=n.reshape(t.shape).add(t);return r?(t=kr(n.shape,e),n.reshape(t)):n}}),zc=n({max_:function(t,e,r){void 0===e&&(e=null),void 0===r&&(r=!1);var n=S(t,"x","max"),o=n,i=gt(e,n.shape),a=i,s=Ar(a,n.rank),t=(null!=s&&(n=n.transpose(s),a=Fr(a.length,n.rank)),[n]),e=E.runKernelFunc(function(t,e){t=t.max(n,a);return e([o,t]),t},{x:n},function(t,e){return Nc(t,e[1],e[0],i,s)},"Max",{axes:a},t,[!0]);return r&&(t=kr(e.shape,i),e=e.reshape(t)),e}}),Wc=n({mean_:function(t,e,n){void 0===e&&(e=null),void 0===n&&(n=!1);var t=S(t,"x","mean"),o=gt(e,t.shape),i=F(Rr(t.shape,o)[1]);return Yn(function(r){var t=T(i);return{value:(t.dtype===r.dtype?r:r.cast(t.dtype)).div(t).sum(e,n),gradFunc:function(t){var e=r.shape.slice();return o.forEach(function(t){e[t]=1}),t.reshape(e).mul(Hr(r.shape,"float32")).div(i)}}})(t)}}),Uc=n({min_:function(t,e,r){void 0===e&&(e=null),void 0===r&&(r=!1);var n=S(t,"x","min"),o=n,i=gt(e,n.shape),a=i,s=Ar(a,n.rank),t=(null!=s&&(n=n.transpose(s),a=Fr(a.length,n.rank)),[n]),e=E.runKernelFunc(function(t,e){t=t.min(n,a);return e([o,t]),t},{x:n},function(t,e){return Nc(t,e[1],e[0],i,s)},"Min",{axes:a},t,[!0]);return r&&(t=kr(e.shape,i),e=e.reshape(t)),e}}),Vc=n({moments_:function(t,e,r){void 0===r&&(r=!1);var e=gt(e=void 0===e?null:e,(t=S(t,"x","moments")).shape),n=t.mean(e,r),o=n.shape,t=(r||(o=kr(n.shape,e)),t.toFloat().sub(n.reshape(o)).square());return{mean:n,variance:t.mean(e,r)}}}),Gc=n({sum_:function(t,e,a){void 0===e&&(e=null),void 0===a&&(a=!1);var t=S(t,"x","sum"),s=gt(e,(t="bool"===t.dtype?t.toInt():t).shape);return Yn(function(r){function e(t){var e=r.shape.slice();return s.forEach(function(t){e[t]=1}),t.reshape(e).mul(Hr(r.shape,"float32"))}var t,n=Ar(s,r.rank),o=s,i=r,n=(null!=n&&(i=r.transpose(n),o=Fr(o.length,r.rank)),{axes:o}),n=E.runKernelFunc(function(t){return t.sum(i,o)},{x:i},function(t){return{x:function(){return e(t)}}},"Sum",n);return a&&(t=kr(n.shape,s),n=n.reshape(t)),{value:n,gradFunc:e}})(t)}}),Hc=n({prod_:function(t,e,r){void 0===e&&(e=null),void 0===r&&(r=!1);var t=S(t,"x","prod"),e=gt(e,(t="bool"===t.dtype?t.toInt():t).shape),n=Ar(e,t.rank),o=e,i=t,n=(null!=n&&(i=t.transpose(n),o=Fr(o.length,t.rank)),E.runKernelFunc(function(t){return t.prod(i,o)},{permutedX:i}));return r&&(t=kr(n.shape,e),n=n.reshape(t)),n}}),qc=n({elu_:function(t){var r=S(t,"x","elu");return E.runKernelFunc(function(t,e){t=t.elu(r);return e([t]),t},{$x:r},function(e,t){var r=t[0];return{$x:function(){return E.runKernelFunc(function(t){return t.eluDer(e,r)},{dy:e,y:r})}}})}}),jc=n({leakyRelu_:function(t,e){void 0===e&&(e=.2);t=S(t,"x","leakyRelu");return Su(T(e).mul(t),t)}}),Kc=n({prelu_:function(t,e){var r=S(t,"x","prelu"),n=S(e,"alpha","prelu");return E.runKernelFunc(function(t,e){t=t.prelu(r,n);return e([r,n]),t},{x:r,alpha:n},function(r,t){var n=t[0],o=t[1],i=n.greater(0);return{x:function(){return mu(i,r,r.mul(o))},alpha:function(){var t=mu(i,h(r),r.mul(n)),e=no(o.shape,r.shape);return(t=0<e.length?t.sum(e):t).reshape(o.shape)}}},"Prelu")}}),Xc=n({relu_:function(t){var r=S(t,"x","relu");return"bool"===r.dtype?r.toInt():E.runKernelFunc(function(t,e){t=t.relu(r);return e([r]),t},{x:r},function(t,e){var r=e[0];return{x:function(){return t.mulStrict(r.step().toFloat())}}},"Relu")}}),$c=n({relu6_:function(t){var r=S(t,"x","relu6");return"bool"===r.dtype?r.toInt():E.runKernelFunc(function(t,e){t=t.relu6(r);return e([r]),t},{x:r},function(t,e){var e=e[0],r=e.lessEqual(6).mul(e.step());return{x:function(){return t.mulStrict(r.toFloat())}}},"Relu6")}}),Yc=n({selu_:function(t){var r=S(t,"x","selu");return E.runKernelFunc(function(t,e){t=t.selu(r);return e([r]),t},{$x:r},function(n,t){var o=t[0];return{$x:function(){var t=o.greater(T(0)),e=T(Xa),r=T($a),r=n.mul(r),e=n.mul(e).mul(o.toFloat().exp());return mu(t,r,e)}}})}}),Qc=n({transpose_:function(t,r){var e=S(t,"x","transpose");return null==r&&(r=e.shape.map(function(t,e){return e}).reverse()),k(e.rank===r.length,function(){return"Error in transpose: rank of input "+e.rank+" must match length of perm "+r+"."}),r.forEach(function(t){k(0<=t&&t<e.rank,function(){return"All entries in 'perm' must be between 0 and "+(e.rank-1)+" but got "+r})}),e.rank<=1?e.clone():(t={perm:r},E.runKernelFunc(function(t){return t.transpose(e,r)},{x:e},function(t){var e=Dr(r);return{x:function(){return t.transpose(e)}}},"Transpose",t))}}),Jc=n({localResponseNormalization_:function(t,o,i,a,s){void 0===o&&(o=5),void 0===i&&(i=1),void 0===a&&(a=1),void 0===s&&(s=.5);var e=S(t,"x","localResponseNormalization"),r=(k(4===e.rank||3===e.rank,function(){return`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank `+e.rank+"."}),k(ht(o),function(){return"Error in localResponseNormalization: depthRadius must be an integer but got depthRadius "+o+"."}),e),t=!1,n=(3===e.rank&&(t=!0,r=e.as4D(1,e.shape[0],e.shape[1],e.shape[2])),E.runKernelFunc(function(t,e){t=t.localResponseNormalization4D(r,o,i,a,s);return e([r,t]),t},{x4D:r},function(e,t){var r=t[0],n=t[1];return{x4D:function(){return E.runKernelFunc(function(t){return t.LRNGrad(e,r,n,o,i,a,s)},{})}}}));return t?n.as3D(n.shape[1],n.shape[2],n.shape[3]):n}}),Zc=n({norm_:function(t,e,r,n){void 0===e&&(e="euclidean"),void 0===r&&(r=null),void 0===n&&(n=!1);var e=function t(e,r,n){if(void 0===n&&(n=null),0===e.rank)return e.abs();if(1!==e.rank&&null===n)return t(e.reshape([-1]),r,n);if(1===e.rank||"number"==typeof n||Array.isArray(n)&&1===n.length){if(1===r)return e.abs().sum(n);if(r===1/0)return e.abs().max(n);if(r===-1/0)return e.abs().min(n);if("euclidean"===r||2===r)return e.abs().pow(T(2,"int32")).sum(n).sqrt();throw new Error("Error in norm: invalid ord value: "+r)}if(Array.isArray(n)&&2===n.length){if(1===r)return e.abs().sum(n[0]).max(n[1]-1);if(r===1/0)return e.abs().sum(n[1]).max(n[0]);if(r===-1/0)return e.abs().sum(n[1]).min(n[0]);if("fro"===r||"euclidean"===r)return e.square().sum(n).sqrt();throw new Error("Error in norm: invalid ord value: "+r)}throw new Error("Error in norm: invalid axis: "+n)}(t=S(t,"x","norm"),e,r),o=e.shape;return n&&(n=gt(r,t.shape),o=kr(e.shape,n)),e.reshape(o)}}),tl=n({basicLSTMCell_:function(t,e,r,n,o,i){var t=S(t,"forgetBias","basicLSTMCell"),e=S(e,"lstmKernel","basicLSTMCell"),r=S(r,"lstmBias","basicLSTMCell"),n=S(n,"data","basicLSTMCell"),o=S(o,"c","basicLSTMCell"),i=S(i,"h","basicLSTMCell"),n=n.concat(i,1).matMul(e).add(r),i=n.shape[0],e=n.shape[1]/4,r=[i,e],i=n.slice([0,0],r),a=n.slice([0,e],r),s=n.slice([0,2*e],r),n=n.slice([0,3*e],r),e=i.sigmoid().mulStrict(a.tanh()).addStrict(o.mulStrict(t.add(s).sigmoid())),r=e.tanh().mulStrict(n.sigmoid());return[e,r]}}),el=n({multiRNNCell_:function(t,e,r,n){for(var e=S(e,"data","multiRNNCell"),o=Sr(r,"c","multiRNNCell"),i=Sr(n,"h","multiRNNCell"),a=e,s=[],u=0;u<t.length;u++){var c=t[u](a,o[u],i[u]);s.push(c[0]),s.push(c[1]),a=c[1]}for(var l=[],h=[],u=0;u<s.length;u+=2)l.push(s[u]),h.push(s[u+1]);return[l,h]}}),rl=n({movingAverage_:function(t,e,r,n,o){void 0===o&&(o=!0);var t=S(t,"v","movingAverage"),e=S(e,"x","movingAverage"),r=S(r,"decay","movingAverage"),i=(le(t,e),k(lt(t.shape,e.shape),function(){return"Shape mismatch in v and x"}),T(1)),a=i.sub(r),e=e.sub(t).mul(a);return o&&(k(null!=n,function(){return"When using zeroDebias: true, step is required."}),a=S(n,"step","movingAverage"),e=e.div(i.sub(Fu(r,a)))),t.add(e)}}),nl=n({stridedSlice_:function(t,e,r,n,o,i,a,s,u){if(void 0===o&&(o=0),void 0===i&&(i=0),void 0===a&&(a=0),void 0===s&&(s=0),void 0===u&&(u=0),null==n&&(n=new Array(e.length)),0!==a)throw new Error("ellipsis mask is not yet supported");var c=S(t,"x","stridedSlice"),a=Hn(s),l=c.shape.slice();a.forEach(function(t){e[t]=0,r[t]=1,l.splice(t,0,1)});for(var c=c.reshape(l),h=0;h<c.rank;h++)e[h]=jn(o,e,n,c.shape,h),r[h]=Kn(i,r,n,c.shape,h),n[h]=n[h]||1;var p=Hn(u),t=(p.forEach(function(t){r[t]=e[t]+1,n[t]=1}),qn(e,r,n)),s=t.filter(function(t,e){return-1===p.indexOf(e)});return(n.every(function(t){return 1===t})?kc(c,e,t):E.runKernelFunc(function(t){return t.stridedSlice(c,e,r,n)},{$x:c})).reshape(s)}}),ol=n({topk_:function(t,e,r){void 0===e&&(e=1),void 0===r&&(r=!0);var n=S(t,"x","topk");if(0===n.rank)throw new Error("topk() expects the input to be of rank 1 or higher");t=n.shape[n.shape.length-1];if(t<e)throw new Error("'k' passed to topk() must be <= the last dimension ("+t+") but got "+e);t=E.runKernelFunc(function(t){return t.topk(n,e,r)},{$x:n});return{values:t[0],indices:t[1]}}}),il=n({scatterND_:function(t,e,r){var n=S(t,"indices","scatterND","int32"),o=S(e,"updates","scatterND");return Un(o,n,r),E.runKernelFunc(function(t){return t.scatterND(n,o,r)},{indices:n,updates:o},null,"ScatterNd",{shape:r})}}),al=n({fft_:function(t){k("complex64"===t.dtype,function(){return"The dtype for tf.spectral.fft() must be complex64 but got "+t.dtype+"."});var e=t.shape[t.shape.length-1],r=t.as2D(t.size/e,e);return E.runKernelFunc(function(t){return t.fft(r)},{input:t}).reshape(t.shape)}}),sl=n({ifft_:function(t){k("complex64"===t.dtype,function(){return"The dtype for tf.spectral.ifft() must be complex64 but got "+t.dtype+"."});var e=t.shape[t.shape.length-1],r=t.as2D(t.size/e,e);return E.runKernelFunc(function(t){return t.ifft(r)},{input:t}).reshape(t.shape)}}),ul=n({rfft_:function(t,e){k("float32"===t.dtype,function(){return"The dtype for rfft() must be real value but got "+t.dtype});var r,n=t.shape[t.shape.length-1],o=t.size/n,i=(null!=e&&e<n?(r=t.shape.map(function(t){return 0}),(i=t.shape.map(function(t){return t}))[t.shape.length-1]=e,r=t.slice(r,i),n=e):null!=e&&n<e?((i=t.shape.map(function(t){return t}))[t.shape.length-1]=e-n,r=t.concat(g(i),t.shape.length-1),n=e):r=t,r.zerosLike()),e=Mr(r,i).as2D(o,n),i=al(e),o=Math.floor(n/2)+1,e=Or(i),i=Br(i),e=e.split([o,n-o],e.shape.length-1),n=i.split([o,n-o],i.shape.length-1),i=r.shape.slice();return i[r.shape.length-1]=o,Mr(e[0],n[0]).reshape(i)}}),cl=n({irfft_:function(t){var e,r,n,o,i,a=t.shape[t.shape.length-1],s=t.size/a;return a<=2?(o=t.as2D(s,a),i=sl(o)):(e=[s,2*(a-1)],n=Or(t).as2D(s,a),t=Br(t).as2D(s,a),r=n.slice([0,1],[s,a-2]).reverse(1),s=t.slice([0,1],[s,a-2]).reverse(1).mul(T(-1)),a=n.concat(r,1),n=t.concat(s,1),o=Mr(a,n).as2D(e[0],e[1]),i=sl(o)),Or(i)}}),ll=Object.freeze({fft:al,ifft:sl,rfft:ul,irfft:cl}),hl=n({sparseToDense_:function(t,e,r,n){void 0===n&&(n=0);var o=S(t,"sparseIndices","sparseToDense","int32"),i=S(e,"sparseValues","sparseToDense"),a=S(n,"defaultValue","sparseToDense",i.dtype),t=i,e=r,n=a;if("int32"!==(u=o).dtype)throw new Error("tf.sparseToDense() expects the indices to be int32 type, but the dtype was "+u.dtype+".");if(2<u.rank)throw new Error("sparseIndices should be a scalar, vector, or matrix, but got shape "+u.shape+".");var s=0<u.rank?u.shape[0]:1,u=1<u.rank?u.shape[1]:1;if(e.length!==u)throw new Error("outputShape has incorrect number of elements:, "+e.length+", should be: "+u+".");if(0!==t.rank&&(1!==t.rank||t.size!==s))throw new Error("sparseValues has incorrect shape "+t.shape+", should be [] or ["+s+"]");if(t.dtype!==n.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype");return E.runKernelFunc(function(t){return t.sparseToDense(o,i,r,a)},{$sparseIndices:o,$sparseValues:i,$defaultValue:a})}}),pl=n({gatherND_:function(t,e){var r=S(e,"indices","gatherND","int32"),n=S(t,"x","gatherND");return E.runKernelFunc(function(t){return t.gatherND(n,r)},{x:n,indices:r},null,"GatherNd")}}),dl=n({diag_:function(t){var e=S(t,"x","diag").flatten(),t=t.shape.concat(t.shape);return E.runKernelFunc(function(t){return t.diag(e)},{$x:e}).reshape(t)}}),fl=n({dropout_:function(t,e,r,n){var o=S(t,"x","dropout");return k("float32"===o.dtype,function(){return"x has to be a floating point tensor since it's going to be scaled, but got a "+o.dtype+" tensor instead."}),k(0<=e&&e<1,function(){return"rate must be a float in the range [0, 1), but got "+e+"."}),0===e?t instanceof re?o.clone():o:(t=((t,e)=>{if(null==e)return t.shape.slice();if(lt(t.shape,e))return e;if(t.shape.length!==e.length)return e;for(var r=[],n=0;n<t.shape.length;n++)null==e[n]&&null!=t.shape[n]?r.push(t.shape[n]):r.push(e[n]);return r})(o,r),r=1-e,t=_n(t,0,1,"float32",n).add(r).floor().div(r),o.mul(t))}});function vl(t,e,r){for(var n=1-t%2,o=new Float32Array(t),i=0;i<t;++i){var a=2*Math.PI*i/(t+n-1);o[i]=e-r*Math.cos(a)}return Wr(o,"float32")}var ml,gl=n({hannWindow_:function(t){return vl(t,.5,.5)}}),yl=n({hammingWindow_:function(t){return vl(t,.54,.46)}}),xl=n({frame_:function(t,e,r,n,o){void 0===n&&(n=!1),void 0===o&&(o=0);for(var i=0,a=[];i+e<=t.size;)a.push(kc(t,i,e)),i+=r;if(n)for(;i<t.size;){var s=i+e-t.size,s=Xr([kc(t,i,e-s),qr([s],o)]);a.push(s),i+=r}return 0===a.length?Ur([],[0,e]):Xr(a).as2D(a.length,e)}}),bl=n({stft_:function(t,e,r,n,o){void 0===o&&(o=gl),null==n&&(n=Math.floor(Math.pow(2,Math.ceil(Math.log(e)/Math.log(2)))));for(var i=xl(t,e,r),a=Au(i,o(e)),s=[],u=0;u<i.shape[0];u++)s.push(ul(a.slice([u,0],[1,e]),n));return Xr(s)}}),wl=Object.freeze({hannWindow:gl,hammingWindow:yl,frame:xl,stft:bl}),Cl=((Cl=ml=ml||{})[Cl.NONE=0]="NONE",Cl[Cl.MEAN=1]="MEAN",Cl[Cl.SUM=2]="SUM",Cl[Cl.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS",n({absoluteDifference_:function(t,e,r,n){void 0===n&&(n=ml.SUM_BY_NONZERO_WEIGHTS);var t=S(t,"labels","absoluteDifference"),e=S(e,"predictions","absoluteDifference"),o=null,r=(null!=r&&(o=S(r,"weights","absoluteDifference")),b(t.shape,e.shape,"Error in absoluteDifference: "),t.sub(e).abs());return El(r,o,n)}})),El=n({computeWeightedLoss_:function(t,e,r){void 0===r&&(r=ml.SUM_BY_NONZERO_WEIGHTS);var n,o,t=S(t,"losses","computeWeightedLoss"),i=null,e=null==(i=null!=e?S(e,"weights","computeWeightedLoss"):i)?t:t.mul(i);if(r===ml.NONE)return e;if(r===ml.SUM)return e.sum();if(r===ml.MEAN)return null==i?e.mean():(o=t.size/i.size,n=e.sum().div(i.sum()),1<o?n.div(T(o)):n);if(r===ml.SUM_BY_NONZERO_WEIGHTS)return null==i?e.sum().div(T(t.size)):(o=i.mul(Hr(t.shape)).notEqual(T(0)).sum().toFloat(),e.sum().div(o));throw Error("Unknown reduction: "+r)}}),Sl=n({cosineDistance_:function(t,e,r,n,o){void 0===o&&(o=ml.SUM_BY_NONZERO_WEIGHTS);var t=S(t,"labels","cosineDistance"),e=S(e,"predictions","cosineDistance"),i=null,n=(null!=n&&(i=S(n,"weights","cosineDistance")),b(t.shape,e.shape,"Error in cosineDistance: "),T(1).sub(t.mul(e).sum(r,!0)));return El(n,i,o)}}),_l=n({hingeLoss_:function(t,e,r,n){void 0===n&&(n=ml.SUM_BY_NONZERO_WEIGHTS);var t=S(t,"labels","hingeLoss"),e=S(e,"predictions","hingeLoss"),o=null,r=(null!=r&&(o=S(r,"weights","hingeLoss")),b(t.shape,e.shape,"Error in hingeLoss: "),T(1)),t=T(2).mul(t).sub(r),r=r.sub(t.mul(e)).relu();return El(r,o,n)}}),Il=n({huberLoss_:function(t,e,r,n,o){void 0===n&&(n=1),void 0===o&&(o=ml.SUM_BY_NONZERO_WEIGHTS);var t=S(t,"labels","huberLoss"),e=S(e,"predictions","huberLoss"),i=null,r=(null!=r&&(i=S(r,"weights","huberLoss")),b(t.shape,e.shape,"Error in huberLoss: "),T(n)),n=e.sub(t).abs(),e=Iu(n,r),t=n.sub(e),n=T(.5).mul(e.square()).add(r.mul(t));return El(n,i,o)}}),Rl=n({logLoss_:function(t,e,r,n,o){void 0===n&&(n=1e-7),void 0===o&&(o=ml.SUM_BY_NONZERO_WEIGHTS);var t=S(t,"labels","logLoss"),e=S(e,"predictions","logLoss"),i=null,r=(null!=r&&(i=S(r,"weights","logLoss")),b(t.shape,e.shape,"Error in logLoss: "),T(1)),n=T(n),t=t.mul(e.add(n).log()).neg().sub(r.sub(t).mul(r.sub(e).add(n).log()));return El(t,i,o)}}),kl=n({meanSquaredError_:function(t,e,r,n){void 0===n&&(n=ml.SUM_BY_NONZERO_WEIGHTS);var t=S(t,"labels","meanSquaredError"),e=S(e,"predictions","meanSquaredError"),o=null,r=(null!=r&&(o=S(r,"weights","meanSquaredError")),b(t.shape,e.shape,"Error in meanSquaredError: "),t.squaredDifference(e));return El(r,o,n)}}),Tl=n({sigmoidCrossEntropy_:function(t,e,r,n,o){void 0===n&&(n=0),void 0===o&&(o=ml.SUM_BY_NONZERO_WEIGHTS);var i,t=S(t,"multiClassLabels","sigmoidCrossEntropy"),e=S(e,"logits","sigmoidCrossEntropy"),a=null,e=(null!=r&&(a=S(r,"weights","sigmoidCrossEntropy")),b(t.shape,e.shape,"Error in sigmoidCrossEntropy: "),0<n&&(r=T(n),n=T(1),i=T(.5),t=t.mul(n.sub(r)).add(i.mul(r))),n=e,i=S(t,"labels","sigmoidCrossEntropyWithLogits"),n=S(n,"logits","sigmoidCrossEntropyWithLogits"),b(i.shape,n.shape,"Error in sigmoidCrossEntropyWithLogits: "),r=n.relu(),i=n.mul(i),n=n.abs().neg().exp().log1p(),r.sub(i).add(n));return El(e,a,o)}}),Al=n({softmaxCrossEntropy_:function(t,e,r,n,o){void 0===n&&(n=0),void 0===o&&(o=ml.SUM_BY_NONZERO_WEIGHTS);var i,t=S(t,"onehotLabels","softmaxCrossEntropy"),e=S(e,"logits","softmaxCrossEntropy"),a=null,n=(null!=r&&(a=S(r,"weights","softmaxCrossEntropy")),b(t.shape,e.shape,"Error in softmaxCrossEntropy: "),0<n&&(r=T(n),n=T(1),i=T(t.shape[1]),t=t.mul(n.sub(r)).add(r.div(i))),((t,e,o)=>{if((o=-1===(o=void 0===o?-1:o)?e.rank-1:o)!==e.rank-1)throw Error("Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank "+e.rank+" and dim was "+o);return Yn(function(t,e,r){var n=e.logSumExp([o],!0),e=e.toFloat().sub(n);return r([t,e]),{value:e.mul(t).neg().sum([o]),gradFunc:function(t,e){var r=e[0],e=e[1],n=kr(t.shape,[o]);return[t.reshape(n).mul(r.toFloat().sub(e.exp())),t.reshape(n).mul(e.exp().sub(r.toFloat()))]}}})(t,e)})(t,e));return El(n,a,o)}}),Cl=Object.freeze({get Reduction(){return ml},absoluteDifference:Cl,computeWeightedLoss:El,cosineDistance:Sl,hingeLoss:_l,huberLoss:Il,logLoss:Rl,meanSquaredError:kl,sigmoidCrossEntropy:Tl,softmaxCrossEntropy:Al});function Dl(r,n){return void 0===n&&(n=!1),E.tidy(function(){if(2!==r.shape.length)throw new Error("qr2d() requires a 2D Tensor, but got a "+r.shape.length+"D Tensor.");for(var i=r.shape[0],a=r.shape[1],s=vn(i),u=r.clone(),c=Ur([[1]],[1,1]),l=c.clone(),t=a<=i?a:i,e=0;e<t;++e)(o=>{var t=u,e=l,r=s,n=E.tidy(function(){var t=u.slice([o,o],[i-o,1]),e=t.norm(),r=u.slice([o,o],[1,1]),n=Ur([[-1]]).where(r.greater(0),Ur([[1]])),r=r.sub(n.mul(e)),t=t.div(r),t=(l=1===t.shape[0]?c.clone():c.concat(t.slice([1,0],[t.shape[0]-1,t.shape[1]]),0),n.matMul(r).div(e).neg()),n=u.slice([o,0],[i-o,a]),r=t.mul(l),t=(u=0===o?n.sub(r.matMul(l.transpose().matMul(n))):(e=n.sub(r.matMul(l.transpose().matMul(n))),u.slice([0,0],[o,a]).concat(e,0)),s.slice([0,o],[i,s.shape[1]-o]));return s=0===o?t.sub(t.matMul(l).matMul(r.transpose())):(n=t.sub(t.matMul(l).matMul(r.transpose())),s.slice([0,0],[i,o]).concat(n,1)),[l,u,s]});l=n[0],u=n[1],s=n[2],br([t,e,r])})(e);return!n&&a<i&&(s=s.slice([0,0],[i,a]),u=u.slice([0,0],[a,a])),[s,u]})}function Fl(t,e,r,n,o,i){null==n&&(n=.5),null==o&&(o=Number.NEGATIVE_INFINITY),null==i&&(i=0);var a=t.shape[0];return r=Math.min(r,a),k(0<=n&&n<=1,function(){return"iouThreshold must be in [0, 1], but was '"+n+"'"}),k(2===t.rank,function(){return"boxes must be a 2D tensor, but was of rank '"+t.rank+"'"}),k(4===t.shape[1],function(){return"boxes must have 4 columns, but 2nd dimension was "+t.shape[1]}),k(1===e.rank,function(){return"scores must be a 1D tensor"}),k(e.shape[0]===a,function(){return"scores has incompatible shape with boxes. Expected "+a+", but was "+e.shape[0]}),k(0<=i&&i<=1,function(){return"softNmsSigma must be in [0, 1], but was '"+i+"'"}),{maxOutputSize:r,iouThreshold:n,scoreThreshold:o,softNmsSigma:i}}function Nl(t,e){return!(0<t)||"linear"===e}function Pl(t,e,r){if(null==r||"linear"===r)return t;if("relu"===r)return t.mul(e.step());throw new Error("Gradient for activation "+r+" has not been implemented yet.")}function Ml(t,e){var r=e,e=no(t.shape,e.shape);return(r=0<e.length?r.sum(e):r).reshape(t.shape)}function Ol(t,e,r){if("linear"===e)return t;if("relu"===e)return Xc(t);if("elu"===e)return qc(t);if("relu6"===e)return $c(t);if("prelu"===e)return Kc(t,r);throw new Error("Unknown fused activation "+e+".")}Sl=n({bandPart_:function(t,e,r){if(e%1!=0)throw new Error("bandPart(): numLower must be an integer, got "+e+".");if(r%1!=0)throw new Error("bandPart(): numUpper must be an integer, got "+r+".");t=S(t,"a","bandPart");if(t.rank<2)throw new Error("bandPart(): Rank must be at least 2, got "+t.rank+".");var n=t.shape,o=t.shape.slice(-2),i=o[0],o=o[1];if(!(e<=i))throw new Error("bandPart(): numLower ("+e+") must not be greater than the number of rows ("+i+").");if(!(r<=o))throw new Error("bandPart(): numUpper ("+r+") must not be greater than the number of columns ("+o+").");e<0&&(e=i),r<0&&(r=o);var a=jr(0,i,1,"int32").reshape([-1,1]),s=jr(0,o,1,"int32"),a=Mu(a,s),u=pu(a.lessEqual(T(+e,"int32")),a.greaterEqual(T(-r,"int32"))),c=g([i,o],t.dtype);return Tn(Fn(t.reshape([-1,i,o])).map(function(t){return mu(u,t,c)})).reshape(n)}}),_l=n({gramSchmidt_:function(e){var t;if(Array.isArray(e)){t=!1,k(null!=e&&0<e.length,function(){return"Gram-Schmidt process: input must not be null, undefined, or empty"});for(var r=e[0].shape[0],n=1;n<e.length;++n)(t=>{k(e[t].shape[0]===r,function(){return"Gram-Schmidt: Non-unique lengths found in the input vectors: ("+e[t].shape[0]+" vs. "+r+")"})})(n)}else t=!0,e=Qr(e,e.shape[0],0).map(function(t){return kn(t,[0])});k(e.length<=e[0].shape[0],function(){return"Gram-Schmidt: Number of vectors ("+e.length+") exceeds number of dimensions ("+e[0].shape[0]+")."});for(var o=[],i=e,n=0;n<e.length;++n)(n=>{o.push(E.tidy(function(){var t=i[n];if(0<n)for(var e=0;e<n;++e)var r=Gc(o[e].mulStrict(t)).mul(o[e]),t=t.sub(r);return t.div(Zc(t,"euclidean"))}))})(n);return t?Tn(o,0):o}}),Il=n({qr_:function(t,r){if(void 0===r&&(r=!1),t.rank<2)throw new Error("qr() requires input tensor to have a rank >= 2, but got rank "+t.rank);var e,n,o;return 2===t.rank?Dl(t,r):(e=t.shape.slice(0,t.shape.length-2).reduce(function(t,e){return t*e}),e=Fn(t.reshape([e,t.shape[t.shape.length-2],t.shape[t.shape.length-1]]),0),n=[],o=[],e.forEach(function(t){var t=Dl(t,r),e=t[0],t=t[1];n.push(e),o.push(t)}),[Tn(n,0).reshape(t.shape),Tn(o,0).reshape(t.shape)])}}),Rl=Object.freeze({bandPart:Sl,gramSchmidt:_l,qr:Il});var kl=n({resizeBilinear_:function(t,e,n){void 0===n&&(n=!1);var r=S(t,"images","resizeBilinear"),o=(k(3===r.rank||4===r.rank,function(){return"Error in resizeBilinear: x must be rank 3 or 4, but got rank "+r.rank+"."}),k(2===e.length,function(){return"Error in resizeBilinear: new shape must 2D, but got shape "+e+"."}),r),t=!1,i=(3===r.rank&&(t=!0,o=r.as4D(1,r.shape[0],r.shape[1],r.shape[2])),e[0]),a=e[1],s=E.runKernelFunc(function(t,e){return e([o]),t.resizeBilinear(o,i,a,n)},{x:o},function(e,r){return{x:function(){return E.runKernelFunc(function(t){return t.resizeBilinearBackprop(e,r[0],n)},{})}}},"ResizeBilinear",{alignCorners:n,newHeight:i,newWidth:a});return t?s.as3D(s.shape[1],s.shape[2],s.shape[3]):s}}),Tl=n({resizeNearestNeighbor_:function(t,e,n){void 0===n&&(n=!1);var r=S(t,"images","resizeNearestNeighbor"),o=(k(3===r.rank||4===r.rank,function(){return"Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank "+r.rank+"."}),k(2===e.length,function(){return"Error in resizeNearestNeighbor: new shape must 2D, but got shape "+e+"."}),k("float32"===r.dtype||"int32"===r.dtype,function(){return"`images` must have `int32` or `float32` as dtype"}),r),t=!1,i=(3===r.rank&&(t=!0,o=r.as4D(1,r.shape[0],r.shape[1],r.shape[2])),e[0]),a=e[1],s=E.runKernelFunc(function(t,e){return e([o]),t.resizeNearestNeighbor(o,i,a,n)},{batchImages:o},function(e,r){return{batchImages:function(){return E.runKernelFunc(function(t){return t.resizeNearestNeighborBackprop(e,r[0],n)},{})}}});return t?s.as3D(s.shape[1],s.shape[2],s.shape[3]):s}}),Al=n({nonMaxSuppression_:function(t,e,r,n,o){void 0===n&&(n=.5),void 0===o&&(o=Number.NEGATIVE_INFINITY);var i=S(t,"boxes","nonMaxSuppression"),a=S(e,"scores","nonMaxSuppression"),t=Fl(i,a,r,n,o),e={maxOutputSize:r=t.maxOutputSize,iouThreshold:n=t.iouThreshold,scoreThreshold:o=t.scoreThreshold};return E.runKernelFunc(function(t){return t.nonMaxSuppression(i,a,r,n,o)},{boxes:i,scores:a},null,"NonMaxSuppressionV3",e)}}),Sl=n({nonMaxSuppressionWithScore_:function(t,e,r,n,o,i){void 0===n&&(n=.5),void 0===o&&(o=Number.NEGATIVE_INFINITY),void 0===i&&(i=0);var t=S(t,"boxes","nonMaxSuppression"),e=S(e,"scores","nonMaxSuppression"),a=Fl(t,e,r,n,o,i),r={maxOutputSize:r=a.maxOutputSize,iouThreshold:n=a.iouThreshold,scoreThreshold:o=a.scoreThreshold,softNmsSigma:i=a.softNmsSigma},n=E.runKernel("NonMaxSuppressionV5",{boxes:t,scores:e},r);return{selectedIndices:n[0],selectedScores:n[1]}}}),_l=n({cropAndResize_:function(t,e,r,n,o,i){var a=S(t,"image","cropAndResize"),s=S(e,"boxes","cropAndResize","float32"),u=S(r,"boxInd","cropAndResize","int32"),c=(o=o||"bilinear",i=i||0,s.shape[0]);return k(4===a.rank,function(){return"Error in cropAndResize: image must be rank 4,but got rank "+a.rank+"."}),k(2===s.rank&&4===s.shape[1],function(){return"Error in cropAndResize: boxes must be have size ["+c+",4] but had shape "+s.shape+"."}),k(1===u.rank&&u.shape[0]===c,function(){return"Error in cropAndResize: boxInd must be have size ["+c+"] but had shape "+s.shape+"."}),k(2===n.length,function(){return"Error in cropAndResize: cropSize must be of length 2, but got length "+n.length+"."}),k(1<=n[0]&&1<=n[1],function(){return"cropSize must be atleast [1,1], but was "+n}),k("bilinear"===o||"nearest"===o,function(){return"method must be bilinear or nearest, but was "+o}),E.runKernelFunc(function(t,e){return t.cropAndResize(a,s,u,n,o,i)},{images:a,boxes:s,boxInd:u},null,"CropAndResize",{method:o,extrapolationValue:i,cropSize:n})}}),Bl=Object.freeze({resizeBilinear:kl,resizeNearestNeighbor:Tl,nonMaxSuppression:Al,nonMaxSuppressionAsync:function(i,a,s,u,c){return void 0===u&&(u=.5),void 0===c&&(c=Number.NEGATIVE_INFINITY),y(this,void 0,void 0,function(){var e,r,n,o;return w(this,function(t){switch(t.label){case 0:return e=S(i,"boxes","nonMaxSuppressionAsync"),r=S(a,"scores","nonMaxSuppressionAsync"),n=Fl(e,r,s,u,c),s=n.maxOutputSize,u=n.iouThreshold,c=n.scoreThreshold,[4,Promise.all([e.data(),r.data()])];case 1:return n=t.sent(),o=n[0],o=So(o,n[1],s,u,c),e!==i&&e.dispose(),r!==a&&r.dispose(),[2,o]}})})},nonMaxSuppressionWithScore:Sl,nonMaxSuppressionWithScoreAsync:function(i,a,s,u,c,l){return void 0===u&&(u=.5),void 0===c&&(c=Number.NEGATIVE_INFINITY),void 0===l&&(l=0),y(this,void 0,void 0,function(){var e,r,n,o;return w(this,function(t){switch(t.label){case 0:return e=S(i,"boxes","nonMaxSuppressionAsync"),r=S(a,"scores","nonMaxSuppressionAsync"),n=Fl(e,r,s,u,c,l),s=n.maxOutputSize,u=n.iouThreshold,c=n.scoreThreshold,l=n.softNmsSigma,[4,Promise.all([e.data(),r.data()])];case 1:return n=t.sent(),o=n[0],o=_o(o,n[1],s,u,c,l),e!==i&&e.dispose(),r!==a&&r.dispose(),[2,o]}})})},cropAndResize:_l}),Il=n({fusedMatMul_:function(t){var e=t.a,r=t.b,n=t.transposeA,i=void 0!==n&&n,n=t.transposeB,a=void 0!==n&&n,s=t.bias,n=t.activation,u=void 0===n?"linear":n,n=t.preluActivationWeights;if(!1===Nl(E.state.gradientDepth,u))return t=dc(e,r,i,a),null!=s&&(t=A(t,s)),Ol(t,u,n);var o=S(e,"a","fused matMul"),c=S(r,"b","fused matMul"),o=(t=C(o,c))[0],c=t[1],l=i?o.shape[o.rank-2]:o.shape[o.rank-1],h=a?c.shape[c.rank-1]:c.shape[c.rank-2],e=i?o.shape[o.rank-1]:o.shape[o.rank-2],r=a?c.shape[c.rank-2]:c.shape[c.rank-1],p=o.shape.slice(0,-2),d=c.shape.slice(0,-2),t=F(p),f=F(d);k(2<=o.rank&&2<=c.rank&&o.rank===c.rank,function(){return"Error in fused matMul: inputs must have the same rank of at least 2, got ranks "+o.rank+" and "+c.rank+"."}),k(lt(p,d),function(){return"Error in fused matMul: outer dimensions ("+p+") and ("+d+") of Tensors with shapes "+o.shape+" and "+c.shape+" must match."}),k(l===h,function(){return"Error in fused matMul: inner shapes ("+l+") and ("+h+") of Tensors with shapes "+o.shape+" and "+c.shape+" and transposeA="+i+" and transposeB="+a+" must match."});var v,m,g=o.shape.slice(0,-2).concat([e,r]),y=i?o.as3D(t,l,e):o.as3D(t,e,l),x=a?c.as3D(f,r,h):c.as3D(f,h,r),t=(null!=s&&_(g,(v=C(v=S(s,"bias","fused matMul"),o)[0]).shape),null!=n&&(m=S(n,"prelu weights","fused matMul")),{a:y,b:x}),e=(null!=s&&(t.bias=v),null!=n&&(t.preluActivationWeights=m),[y,x]);return E.runKernelFunc(function(t,e){t=t.fusedBatchMatMul({a:y,b:x,transposeA:i,transposeB:a,bias:v,activation:u,preluActivationWeights:m});return e([y,x,t]),t},t,function(t,e){var r=e[0],n=e[1],o=Pl(t,e[2],u),t=null!=s?{bias:function(){return Ml(v,o)}}:{};return Object.assign(i||a?!i&&a?{a:function(){return o.matMul(n,!1,!1)},b:function(){return o.matMul(r,!0,!1)}}:i&&!a?{a:function(){return n.matMul(o,!1,!0)},b:function(){return r.matMul(o,!1,!1)}}:{a:function(){return n.matMul(o,!0,!0)},b:function(){return o.matMul(r,!0,!0)}}:{a:function(){return o.matMul(n,!1,!0)},b:function(){return r.matMul(o,!0,!1)}},t)},"_FusedMatMul",{transposeA:i,transposeB:a,activation:u},e,[!0]).reshape(g)}}),kl=n({fusedConv2d_:function(t){var i,e=t.x,r=t.filter,a=t.strides,s=t.pad,n=t.dataFormat,o=void 0===n?"NHWC":n,n=t.dilations,u=void 0===n?[1,1]:n,c=t.dimRoundingMode,l=t.bias,n=t.activation,t=t.preluActivationWeights;if(!1===Nl(E.state.gradientDepth,i=(void 0===n?"linear":n)||"linear"))return n=nc(e,r,a,s,o,u,c),null!=l&&(n=A(n,l)),Ol(n,i,t);var n=S(e,"x","conv2d"),h=S(r,"filter","conv2d"),p=n,e=!1;3===n.rank&&(e=!0,p=n.as4D(1,n.shape[0],n.shape[1],n.shape[2])),k(4===p.rank,function(){return"Error in fused conv2d: input must be rank 4, but got rank "+p.rank+"."}),k(4===h.rank,function(){return"Error in fused conv2d: filter must be rank 4, but got rank "+h.rank+"."}),null!=c&&k(ht(s),function(){return"Error in fused conv2d: pad must be an integer when using, dimRoundingMode "+c+" but got pad "+s+"."}),k(p.shape[3]===h.shape[2],function(){return"Error in conv2d: depth of input ("+p.shape[3]+") must match input depth for filter "+h.shape[2]+"."}),k(vo(a,u),function(){return"Error in conv2D: Either strides or dilations must be 1. Got strides "+a+" and dilations '"+u+"'"}),k("NHWC"===o,function(){return"Error in conv2d: got dataFormat of "+o+" but only NHWC is currently supported."});var d,f,v=ao(p.shape,h.shape,a,u,s,c),r=(null!=l&&(d=C(d=S(l,"bias","fused conv2d"),n)[0],_(v.outShape,d.shape)),null!=t&&(f=S(t,"prelu weights","fused conv2d")),{x:p,filter:h}),n=(null!=l&&(r.bias=d),null!=t&&(r.preluActivationWeights=f),[h,p]),t=E.runKernelFunc(function(t,e){t=t.fusedConv2d({input:p,filter:h,convInfo:v,bias:d,activation:i,preluActivationWeights:f});return e([h,p,t]),t},r,function(t,e){var r=e[0],n=e[1],o=Pl(t,e[2],i),t=(k(fo(u),function(){return"Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '"+u+"'"}),{});return null!=l&&(t={bias:function(){return Ml(d,o)}}),Object.assign({x:function(){return ac(n.shape,o,r,a,s)},filter:function(){return ic(n,o,r.shape,a,s)}},t)},"FusedConv2D",{convInfo:v,activation:i},n,[!0]);return e?t.as3D(t.shape[1],t.shape[2],t.shape[3]):t}}),Tl=n({fusedDepthwiseConv2d_:function(t){var e=t.x,r=t.filter,n=t.strides,o=t.pad,i=t.dataFormat,a=t.dilations,s=void 0===a?[1,1]:a,u=t.dimRoundingMode,c=t.bias,a=t.activation,l=void 0===a?"linear":a,a=t.preluActivationWeights;if(!1===Nl(E.state.gradientDepth,l))return t=sc(e,r,n,o,void 0===i?"NHWC":i,s,u),null!=c&&(t=A(t,c)),Ol(t,l,a);var i=S(e,"x","depthwiseConv2d"),h=S(r,"filter","depthwiseConv2d"),p=i,t=!1;3===i.rank&&(t=!0,p=i.as4D(1,i.shape[0],i.shape[1],i.shape[2])),k(4===p.rank,function(){return"Error in fused depthwiseConv2d: input must be rank 4, but got rank "+p.rank+"."}),k(4===h.rank,function(){return"Error in fused depthwiseConv2d: filter must be rank 4, but got rank "+h.rank+"."}),k(p.shape[3]===h.shape[2],function(){return"Error in fused depthwiseConv2d: number of input channels ("+p.shape[3]+") must match the inChannels dimension in filter "+h.shape[2]+"."}),k(vo(n,s=null==s?[1,1]:s),function(){return"Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides "+n+" and dilations '"+s+"'"}),null!=u&&k(ht(o),function(){return"Error in fused depthwiseConv2d: pad must be an integer when using dimRoundingMode "+u+" but got pad "+o+"."});var d,f,v=ao(p.shape,h.shape,n,s,o,u,!0),e=(null!=c&&(d=C(d=S(c,"bias","fused conv2d"),i)[0],_(v.outShape,d.shape)),null!=a&&(f=S(a,"prelu weights","fused depthwiseConv2d")),{x:p,filter:h}),r=(null!=c&&(e.bias=d),null!=a&&(e.preluActivationWeights=f),[h,p]),i=E.runKernelFunc(function(t,e){t=t.fusedDepthwiseConv2D({input:p,filter:h,convInfo:v,bias:d,activation:l,preluActivationWeights:f});return e([h,p,t]),t},e,function(t,e){k(fo(s),function(){return"Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '"+s+"'"});var r=e[0],n=e[1],o=Pl(t,e[2],l),t=null!=c?{bias:function(){return Ml(d,o)}}:{};return Object.assign({x:function(){return uc(n.shape,o,r,v)},filter:function(){return cc(n,o,r.shape,v)}},t)},"FusedDepthwiseConv2D",{convInfo:v,activation:l},r,[!0]);return t?i.as3D(i.shape[1],i.shape[2],i.shape[3]):i}}),Al=Object.freeze({matMul:Il,conv2d:kl,depthwiseConv2d:Tl}),Sl=Object.freeze({image:Bl,linalg:Rl,losses:Cl,spectral:ll,fused:Al,signal:wl,square:fs,squaredDifference:ms,conv1d:rc,conv2d:nc,conv3d:oc,depthwiseConv2d:sc,separableConv2d:lc,conv2dTranspose:hc,conv3dTranspose:pc,op:n,batchNormalization2d:ou,batchNormalization3d:iu,batchNormalization4d:au,batchNormalization:su,batchNorm:uu,batchNorm2d:cu,batchNorm3d:lu,batchNorm4d:hu,booleanMaskAsync:function(d,f,v){return y(this,void 0,void 0,function(){var e,r,n,o,i,a,s,u,c,l,h,p;return w(this,function(t){switch(t.label){case 0:for(e=S(d,"tensor","boolMask"),r=S(f,"mask","boolMask","bool"),n=v??0,o=r.rank,i=e.shape,k(0<o,function(){return"mask cannot be scalar"}),b(i.slice(n,n+o),r.shape,"mask's shape must match the first K dimensions of tensor's shape,"),a=1,s=n;s<n+o;s++)a*=i[s];return u=i.slice(0,n).concat([a],i.slice(n+o)),u=e.reshape(u),c=r.reshape([-1]),[4,nu(c)];case 1:return l=t.sent(),h=l.squeeze([1]),p=Qu(u,h,n),d!==e&&e.dispose(),f!==r&&r.dispose(),h.dispose(),u.dispose(),c.dispose(),l.dispose(),[2,p]}})})},complex:Mr,real:Or,imag:Br,concat:Xr,concat1d:$r,concat2d:X,concat3d:me,concat4d:Yr,split:Qr,matMul:dc,dot:fc,outerProduct:vc,reverse:mc,reverse1d:gc,reverse2d:yc,reverse3d:xc,reverse4d:bc,maxPool:Ec,avgPool:Sc,pool:_c,maxPool3d:Ic,avgPool3d:Rc,slice:kc,slice1d:Tc,slice2d:Ac,slice3d:Dc,slice4d:Fc,abs:gs,acos:ys,acosh:xs,asin:bs,asinh:ws,atan:Cs,atanh:Es,ceil:Ss,clipByValue:_s,cos:Is,cosh:Rs,erf:ks,exp:Ts,expm1:As,floor:Ds,log:Fs,log1p:Ns,logSigmoid:Ps,neg:Ms,reciprocal:Os,round:Bs,rsqrt:Ls,sigmoid:zs,sign:Ws,isNaN:Us,isInf:Vs,isFinite:Gs,sin:Hs,sinh:qs,softplus:js,sqrt:Ks,step:Xs,tan:$s,tanh:Ys,all:Pc,any:Mc,argMax:Oc,argMin:Bc,logSumExp:Lc,max:zc,mean:Wc,min:Uc,moments:Vc,sum:Gc,prod:Hc,equal:Bu,equalStrict:Lu,greater:zu,greaterEqual:Wu,greaterEqualStrict:Uu,greaterStrict:Vu,less:Gu,lessEqual:Hu,lessEqualStrict:qu,lessStrict:ju,notEqual:Ku,notEqualStrict:Xu,add:A,addN:gu,addStrict:yu,atan2:xu,div:bu,divNoNan:wu,divStrict:Cu,floorDiv:Eu,maximum:Su,maximumStrict:_u,minimum:Iu,minimumStrict:Ru,mod:ku,modStrict:Tu,mul:Au,mulStrict:Du,pow:Fu,powStrict:Nu,squaredDifferenceStrict:Pu,sub:Mu,subStrict:Ou,elu:qc,leakyRelu:jc,prelu:Kc,relu:Xc,relu6:$c,selu:Yc,logicalAnd:pu,logicalNot:du,logicalOr:fu,logicalXor:vu,where:mu,whereAsync:nu,buffer:st,print:function(t,e){void 0===e&&(e=!1),console.log(t.toString(e))},batchToSpaceND:dn,broadcastTo:Zr,cast:tn,clone:en,cumsum:rn,depthToSpace:nn,expandDims:fn,eye:vn,multinomial:on,oneHot:mn,pad:gn,pad1d:yn,pad2d:xn,pad3d:bn,pad4d:wn,rand:Cn,randomNormal:En,randomGamma:Sn,randomUniform:_n,reshape:In,spaceToBatchND:Rn,squeeze:kn,stack:Tn,tile:An,truncatedNormal:Dn,unstack:Fn,setdiff1dAsync:function(h,p){return y(this,void 0,void 0,function(){var e,r,n,o,i,a,s,u,c,l;return w(this,function(t){switch(t.label){case 0:return e=S(h,"x","setdiff1d"),r=S(p,"y","setdiff1d"),k(e.dtype===r.dtype,function(){return"x and y should have the same dtype, but got x ("+e.dtype+") and y ("+r.dtype+")."}),k(1===e.rank,function(){return"x should be 1D tensor, but got x ("+e.shape+")."}),k(1===r.rank,function(){return"y should be 1D tensor, but got y ("+r.shape+")."}),[4,e.data()];case 1:return n=t.sent(),[4,r.data()];case 2:for(o=t.sent(),i=new Set(o),c=a=0;c<n.length;c++)i.has(n[c])||a++;for(s=new Zt([a],e.dtype),u=new Zt([a],"int32"),l=c=0;c<n.length;c++)i.has(n[c])||(s.values[l]=n[c],u.values[l]=c,l++);return[2,[s.toTensor(),u.toTensor()]]}})})},fill:qr,linspace:function(e,r,n){if(n<=0)throw new Error("The number of values should be positive.");return E.runKernelFunc(function(t){return t.linspace(e,r,n)},{})},ones:Hr,range:jr,scalar:T,tensor:Lr,tensor1d:Wr,tensor2d:Ur,tensor3d:Vr,tensor4d:Gr,tensor5d:function(t,e,r){if(ut(t),null!=e&&5!==e.length)throw new Error("tensor5d() requires shape to have five numbers");var n=Cr(t,r);if(5!==n.length&&1!==n.length)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(1===n.length&&null==e)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return zr(t,e,n,r)},tensor6d:function(t,e,r){if(ut(t),null!=e&&6!==e.length)throw new Error("tensor6d() requires shape to have six numbers");var n=Cr(t,r);if(6!==n.length&&1!==n.length)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(1===n.length&&null==e)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return zr(t,e=e||n,n,r)},variable:function(t,e,r,n){return E.makeVariable(t,e=void 0===e?!0:e,r,n)},zeros:g,onesLike:Kr,zerosLike:h,transpose:Qc,softmax:Qn,logSoftmax:Jn,localResponseNormalization:Jc,norm:Zc,gather:Qu,unsortedSegmentSum:Ju,basicLSTMCell:tl,multiRNNCell:el,movingAverage:rl,stridedSlice:nl,topk:ol,scatterND:il,fft:al,ifft:sl,rfft:ul,irfft:cl,sparseToDense:hl,gatherND:pl,diag:dl,dropout:fl,hannWindow:gl,hammingWindow:yl,frame:xl,stft:bl,inTopKAsync:function(v,m,g){return void 0===g&&(g=1),y(this,void 0,void 0,function(){var e,r,n,o,i,a,s,u,c,l,h,p,d,f;return w(this,function(t){switch(t.label){case 0:return e=S(v,"predictions","inTopK"),r=S(m,"targets","inTopK"),k(1<e.rank,function(){return"inTopK() expects the predictions to be of rank 2 or higher, but got "+e.rank}),k(e.rank-1===r.rank,function(){return"predictions rank should be 1 larger than targets rank, but got predictions rank "+e.rank+" and targets rank "+r.rank}),b(e.shape.slice(0,e.shape.length-1),r.shape,"predictions's shape should be align with the targets' shape, except the last dimension."),n=e.shape[e.shape.length-1],k(0<g&&g<=n,function(){return"'k' passed to inTopK() must be > 0 && <= the predictions last dimension ("+n+"), but got "+g}),[4,e.data()];case 1:return o=t.sent(),[4,r.data()];case 2:for(i=t.sent(),a=[o.length/n,n],u=a[1],c=xt("bool",s=a[0]),l=0;l<s;l++){for(h=l*u,p=o.subarray(h,h+u),d=[],f=0;f<p.length;f++)d.push({value:p[f],index:f});for(d.sort(function(t,e){return e.value-t.value}),c[l]=0,f=0;f<g;f++)if(d[f].index===i[l]){c[l]=1;break}}return v!==e&&e.dispose(),m!==r&&r.dispose(),[2,Lr(c,r.shape,"bool")]}})})}});function Y(t,e){(t=Array.isArray(t)?t:[t]).forEach(function(t){null!=t&&k("complex64"!==t.dtype,function(){return e+" does not support complex64 tensors."})})}function Ll(t,e,r,n){if("linear"===r)return t.linear(e);if("relu"===r)return t.relu(e);if("elu"===r)return t.elu(e);if("relu6"===r)return t.relu6(e);if("prelu"===r)return t.prelu(e,n);throw new Error("Activation "+r+" has not been implemented for the CPU backend.")}K(c,zl=to),c.prototype.write=function(t,e,r){this.firstUse&&(this.firstUse=!1,x.get("IS_NODE"))&&wr(`
============================
Hi there 👋. Looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, which binds to TensorFlow C++, by running npm i @tensorflow/tfjs-node, or npm i @tensorflow/tfjs-node-gpu if you have CUDA. Then call require('@tensorflow/tfjs-node'); (-gpu suffix for CUDA) at the start of your program. Visit https://github.com/tensorflow/tfjs-node for more details.
============================`);var n={};return this.data.set(n,{values:t,dtype:r}),n},c.prototype.move=function(t,e,r,n){this.data.set(t,{values:e,dtype:n})},c.prototype.numDataIds=function(){return this.data.numDataIds()},c.prototype.read=function(e){return y(this,void 0,void 0,function(){return w(this,function(t){return[2,this.readSync(e)]})})},c.prototype.readSync=function(t){var e=this.data.get(t),r=e.dtype,e=e.complexTensors;return"complex64"===r?bo(this.readSync(e.real.dataId),this.readSync(e.imag.dataId)):this.data.get(t).values},c.prototype.bufferSync=function(t){var e=this.readSync(t.dataId),r=e;if("string"===t.dtype)try{r=e.map(function(t){return Ut(t)})}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return st(t.shape,t.dtype,r)},c.prototype.makeOutput=function(t,e,r){t=this.write(t,e,r);return E.makeTensorFromDataId(t,e,r,this)},c.prototype.disposeData=function(t){var e;this.data.has(t)&&(null!=(e=this.data.get(t).complexTensors)&&(e.real.dispose(),e.imag.dispose()),this.data.delete(t))},c.prototype.time=function(r){return y(this,void 0,void 0,function(){var e;return w(this,function(t){return e=Lt(),r(),[2,{kernelMs:Lt()-e}]})})},c.prototype.memory=function(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}},c.prototype.complex=function(t,e){var r=this.makeOutput(null,t.shape,"complex64");return this.data.get(r.dataId).complexTensors={real:E.keep(t.clone()),imag:E.keep(e.clone())},r},c.prototype.real=function(t){return this.data.get(t.dataId).complexTensors.real.clone()},c.prototype.imag=function(t){return this.data.get(t.dataId).complexTensors.imag.clone()},c.prototype.slice=function(t,r,e){var n,o;if(Y(t,"slice"),Xn(t.shape,r,e))return n=$n(r,t.strides),o=F(e),Lr(this.readSync(t.dataId).subarray(n,n+o),e,t.dtype);for(var i=st(e,t.dtype),a=this.bufferSync(t),s=0;s<i.size;++s){var u=i.indexToLoc(s).map(function(t,e){return t+r[e]});i.values[s]=a.get.apply(a,u)}return i.toTensor()},c.prototype.stridedSlice=function(t,e,r,n){Y(t,"stridedSlice");r=qn(e,r,n);if(r.some(function(t){return 0===t}))return Lr([],r);for(var o=st(r,t.dtype),i=this.bufferSync(t),a=0;a<o.size;a++){for(var s=o.indexToLoc(a),u=new Array(s.length),c=0;c<u.length;c++)u[c]=s[c]*n[c]+e[c];o.set.apply(o,[i.get.apply(i,u)].concat(s))}return o.toTensor()},c.prototype.diag=function(t){for(var e=this.readSync(t.dataId),r=st([t.size,t.size],t.dtype),n=r.values,o=0;o<e.length;o++)n[o*t.size+o]=e[o];return r.toTensor()},c.prototype.unstack=function(t,e){for(var r=t.shape[e],n=new Array(t.rank-1),o=0,i=0;i<t.rank;i++)i!==e&&(n[o++]=t.shape[i]);for(var a=new Array(t.rank).fill(0),s=t.shape.slice(),u=(s[e]=1,new Array(r)),i=0;i<u.length;i++)u[a[e]=i]=this.slice(t,a,s).reshape(n);return u},c.prototype.reverse=function(r,n){Y(r,"reverse");for(var o=st(r.shape,r.dtype),i=this.bufferSync(r),t=0;t<o.size;t++)(t=>{var e=(t=o.indexToLoc(t)).slice();n.forEach(function(t){return e[t]=r.shape[t]-1-e[t]}),o.set.apply(o,[i.get.apply(i,e)].concat(t))})(t);return o.toTensor()},c.prototype.concat=function(t,r){var e,a,s,n,u,o,c=this;return"complex64"===t[0].dtype?(e=t.map(function(t){return Or(t)}),o=t.map(function(t){return Br(t)}),Mr(this.concat(e,r),this.concat(o,r))):(e=t.map(function(t){var e=F(t.shape.slice(r));return t.as2D(-1,e)}),a=Pr(e.map(function(t){return t.shape}),1),s=st(a,t[0].dtype).values,1===e[0].shape[0]?(n=0,e.forEach(function(t){s.set(c.readSync(t.dataId),n),n+=t.size})):(u=0,e.forEach(function(t){for(var e=c.readSync(t.dataId),r=0,n=0;n<t.shape[0];++n)for(var o=n*a[1]+u,i=0;i<t.shape[1];++i)s[o+i]=e[r++];u+=t.shape[1]})),o=Pr(t.map(function(t){return t.shape}),r),Lr(s,o,t[0].dtype))},c.prototype.neg=function(t){return Y(t,"neg"),this.multiply(T(-1),t)},c.prototype.add=function(t,e){return"complex64"===t.dtype||"complex64"===e.dtype?this.broadcastedBinaryComplexOp(t.cast("complex64"),e.cast("complex64"),function(t,e,r,n){return{real:t+r,imag:e+n}}):this.broadcastedBinaryOp(t,e,ue(t.dtype,e.dtype),function(t,e){return t+e})},c.prototype.addN=function(t){var e=this;Y(t,"addN");for(var r=t.map(function(t){return e.readSync(t.dataId)}),n=st(t[0].shape,t[0].dtype),o=n.values,i=0;i<t.length;i++)for(var a=r[i],s=0;s<o.length;s++)o[s]+=a[s];return n.toTensor()},c.prototype.softmax=function(t,e){var e=gt([e],t.shape),r=this.max(t,e),n=kr(r.shape,e),t=this.subtract(t,r.reshape(n)),r=this.exp(t),t=this.sum(r,e).reshape(n);return this.realDivide(r,t)},c.prototype.subtract=function(t,e){return"complex64"===t.dtype||"complex64"===e.dtype?this.broadcastedBinaryComplexOp(t.cast("complex64"),e.cast("complex64"),function(t,e,r,n){return{real:t-r,imag:e-n}}):this.broadcastedBinaryOp(t,e,ue(t.dtype,e.dtype),function(t,e){return t-e})},c.prototype.pow=function(t,e){return Y([t,e],"pow"),this.broadcastedBinaryOp(t,e,t.dtype,function(t,e){return Math.pow(t,e)})},c.prototype.batchMatMul=function(t,e,r,n){Y([t,e],"matMul");for(var o=r?t.shape[1]:t.shape[2],i=r?t.shape[2]:t.shape[1],a=n?e.shape[1]:e.shape[2],s=t.shape[0],u=this.readSync(t.dataId),c=this.readSync(e.dataId),r=r?[t.strides[0],1,t.strides[1]]:[t.strides[0],t.strides[1],1],l=r[0],h=r[1],p=r[2],r=n?[1,e.strides[1],e.strides[0]]:[e.strides[1],1,e.strides[0]],d=r[0],f=r[1],v=r[2],m=i*a,n=st([s,i,a],t.dtype),g=n.values,y=this.blockSize,x=0;x<s;x++)for(var b=0;b<i;b+=y)for(var w=0;w<a;w+=y)for(var C=0;C<o;C+=y)for(var E=Math.min(b+y,i),S=Math.min(w+y,a),_=Math.min(C+y,o),I=b;I<E;I++)for(var R=w;R<S;R++){for(var k=0,T=C;T<_;T++)k+=u[x*l+I*h+T*p]*c[T*d+R*f+x*v];g[x*m+(I*a+R)]+=k}return n.toTensor()},c.prototype.fusedBatchMatMul=function(t){var e=t.a,r=t.bias,n=t.activation,o=t.preluActivationWeights,e=this.batchMatMul(e,t.b,t.transposeA,t.transposeB);return r&&(e=this.add(e,r)),e=n?Ll(this,e,n,o):e},c.prototype.multiply=function(t,e){return"complex64"===t.dtype||"complex64"===e.dtype?this.broadcastedBinaryComplexOp(t.cast("complex64"),e.cast("complex64"),function(t,e,r,n){return{real:t*r-e*n,imag:t*n+e*r}}):this.broadcastedBinaryOp(t,e,ue(t.dtype,e.dtype),function(t,e){return t*e})},c.prototype.realDivide=function(t,e){return Y([t,e],"realDivide"),this.broadcastedBinaryOp(t,e,"float32",function(t,e){return t/e})},c.prototype.floorDiv=function(t,e){return Y([t,e],"floorDiv"),this.broadcastedBinaryOp(t,e,"int32",function(t,e){return Math.floor(t/e)})},c.prototype.sum=function(t,e){Y(t,"sum"),Tr("sum",e,t.rank);for(var e=Rr(t.shape,e),r=e[0],e=e[1],r=g(r,ue(t.dtype,"int32")),n=F(e),o=this.readSync(r.dataId),i=this.readSync(t.dataId),a=0;a<o.length;++a){for(var s=a*n,u=0,c=0;c<n;++c)u+=i[s+c];o[a]=u}return r},c.prototype.prod=function(t,e){Y(t,"sum");for(var e=Rr(t.shape,e),r=e[0],e=e[1],r=g(r,ue(t.dtype,"int32")),n=F(e),o=this.readSync(r.dataId),i=this.readSync(t.dataId),a=0;a<o.length;++a){for(var s=a*n,u=1,c=0;c<n;++c)u*=i[s+c];o[a]=u}return r},c.prototype.unsortedSegmentSum=function(t,e,r){Y(t,"unsortedSegmentSum");for(var n=[],o=t.rank-e.rank,i=0;i<o;++i)e=e.expandDims(i+1);for(i=0;i<r;++i){var a=T(i,"int32"),a=Bu(a,e).asType("float32").mul(t).sum(0);n.push(a)}return Tn(n)},c.prototype.argMin=function(t,e){Y(t,"argMin");e=[e];Tr("argMin",e,t.rank);for(var e=Rr(t.shape,e),r=e[0],e=e[1],r=g(r,"int32"),n=F(e),o=this.readSync(r.dataId),i=this.readSync(t.dataId),a=0;a<o.length;++a){for(var s=a*n,u=i[s],c=0,l=0;l<n;++l){var h=i[s+l];h<u&&(u=h,c=l)}o[a]=c}return r},c.prototype.argMax=function(t,e){Y(t,"argMax");e=[e];Tr("argMax",e,t.rank);for(var e=Rr(t.shape,e),r=e[0],e=e[1],r=g(r,"int32"),n=F(e),o=this.readSync(r.dataId),i=this.readSync(t.dataId),a=0;a<o.length;++a){for(var s=a*n,u=i[s],c=0,l=0;l<n;++l){var h=i[s+l];u<h&&(u=h,c=l)}o[a]=c}return r},c.prototype.cumsum=function(t,e,r,n){if(Y(t,"cumsum"),e!==t.rank-1)throw new Error("backend.cumsum in CPU expects an inner-most axis="+(t.rank-1)+" but got axis="+e);for(var e=ue(t.dtype,"int32"),e=g(t.shape,e),o=this.readSync(e.dataId),i=this.readSync(t.dataId),a=t.shape[t.rank-1],s=n?function(t,e){return t+a-e-1}:function(t,e){return t+e},u=0;u<i.length;u+=a)for(var c=0;c<a;c++){var l,h=s(u,c);0===c?o[h]=r?0:i[h]:(l=s(u,c-1),o[h]=r?i[l]+o[l]:i[h]+o[l])}return e},c.prototype.equal=function(t,e){return Y([t,e],"equal"),this.broadcastedBinaryOp(t,e,"bool",function(t,e){return t===e?1:0})},c.prototype.notEqual=function(t,e){return Y([t,e],"notEqual"),this.broadcastedBinaryOp(t,e,"bool",function(t,e){return t!==e?1:0})},c.prototype.less=function(t,e){return Y([t,e],"less"),this.broadcastedBinaryOp(t,e,"bool",function(t,e){return t<e?1:0})},c.prototype.lessEqual=function(t,e){return Y([t,e],"lessEqual"),this.broadcastedBinaryOp(t,e,"bool",function(t,e){return t<=e?1:0})},c.prototype.greater=function(t,e){return Y([t,e],"greater"),this.broadcastedBinaryOp(t,e,"bool",function(t,e){return e<t?1:0})},c.prototype.greaterEqual=function(t,e){return Y([t,e],"greaterEqual"),this.broadcastedBinaryOp(t,e,"bool",function(t,e){return e<=t?1:0})},c.prototype.logicalNot=function(t){Y(t,"logicalNot");for(var e=this.readSync(t.dataId),r=new Uint8Array(e.length),n=0;n<e.length;++n)r[n]=e[n]?0:1;return this.makeOutput(r,t.shape,"bool")},c.prototype.logicalAnd=function(t,e){return Y([t,e],"logicalAnd"),this.broadcastedBinaryOp(t,e,"bool",function(t,e){return t&&e})},c.prototype.logicalOr=function(t,e){return Y([t,e],"logicalOr"),this.broadcastedBinaryOp(t,e,"bool",function(t,e){return t||e})},c.prototype.select=function(t,e,r){Y([t,e,r],"select");for(var n=this.readSync(t.dataId),o=this.readSync(e.dataId),i=this.readSync(r.dataId),r=g(e.shape,ue(e.dtype,r.dtype)),a=this.readSync(r.dataId),s=0,u=0===t.rank||1<t.rank||1===e.rank?1:F(e.shape.slice(1)),c=0;c<n.length;c++)for(var l=0;l<u;l++)1===n[c]?a[s++]=o[c]:a[s++]=i[c];return r},c.prototype.where=function(t){Y([t],"where");var e=this.readSync(t.dataId);return Do(t.shape,e)},c.prototype.topk=function(t,e,r){return Y(t,"topk"),Ao(this.readSync(t.dataId),t.shape,t.dtype,e)},c.prototype.min=function(t,e){Y(t,"min"),Tr("min",e,t.rank);for(var e=Rr(t.shape,e),r=e[0],e=e[1],r=g(r,t.dtype),n=F(e),o=this.readSync(r.dataId),i=this.readSync(t.dataId),a=0;a<o.length;++a){for(var s=a*n,u=i[s],c=0;c<n;++c){var l=i[s+c];l<u&&(u=l)}o[a]=u}return r},c.prototype.minimum=function(t,e){return Y([t,e],"minimum"),this.broadcastedBinaryOp(t,e,t.dtype,function(t,e){return Math.min(t,e)})},c.prototype.mod=function(t,e){return Y([t,e],"mod"),this.broadcastedBinaryOp(t,e,t.dtype,function(t,e){var r=t%e;return t<0&&e<0||0<=t&&0<=e?r:(r+e)%e})},c.prototype.max=function(t,e){Y(t,"max"),Tr("max",e,t.rank);for(var e=Rr(t.shape,e),r=e[0],e=e[1],r=g(r,t.dtype),n=F(e),o=this.readSync(r.dataId),i=this.readSync(t.dataId),a=0;a<o.length;++a){for(var s=a*n,u=i[s],c=0;c<n;++c){var l=i[s+c];u<l&&(u=l)}o[a]=u}return r},c.prototype.maximum=function(t,e){return Y([t,e],"maximum"),this.broadcastedBinaryOp(t,e,t.dtype,function(t,e){return Math.max(t,e)})},c.prototype.all=function(t,e){Y(t,"all"),Tr("all",e,t.rank);for(var e=Rr(t.shape,e),r=e[0],e=e[1],r=g(r,t.dtype),n=F(e),o=this.readSync(r.dataId),i=this.readSync(t.dataId),a=0;a<o.length;++a){for(var s=a*n,u=i[s],c=0;c<n;++c)var l=i[s+c],u=u&&l;o[a]=u}return r},c.prototype.any=function(t,e){Y(t,"any"),Tr("any",e,t.rank);for(var e=Rr(t.shape,e),r=e[0],e=e[1],r=g(r,t.dtype),n=F(e),o=this.readSync(r.dataId),i=this.readSync(t.dataId),a=0;a<o.length;++a){for(var s=a*n,u=i[s],c=0;c<n;++c)var l=i[s+c],u=u||l;o[a]=u}return r},c.prototype.squaredDifference=function(t,e){return Y([t,e],"squaredDifference"),this.broadcastedBinaryOp(t,e,t.dtype,function(t,e){t-=e;return t*t})},c.prototype.ceil=function(t){Y(t,"ceil");for(var e=this.readSync(t.dataId),r=new Float32Array(e.length),n=0;n<e.length;++n)r[n]=Math.ceil(e[n]);return this.makeOutput(r,t.shape,"float32")},c.prototype.floor=function(t){Y(t,"floor");for(var e=this.readSync(t.dataId),r=new Float32Array(e.length),n=0;n<e.length;++n)r[n]=Math.floor(e[n]);return this.makeOutput(r,t.shape,"float32")},c.prototype.sign=function(t){Y(t,"x");for(var e=this.readSync(t.dataId),r=new Float32Array(e.length),n=0;n<e.length;++n)e[n]<0?r[n]=-1:0<e[n]?r[n]=1:r[n]=0;return this.makeOutput(r,t.shape,"float32")},c.prototype.isNaN=function(t){Y(t,"x");for(var e=this.readSync(t.dataId),r=new Uint8Array(e.length),n=0;n<e.length;++n)Number.isNaN(e[n])&&(r[n]=1);return this.makeOutput(r,t.shape,"bool")},c.prototype.isInf=function(t){Y(t,"x");for(var e=this.readSync(t.dataId),r=new Uint8Array(e.length),n=0;n<e.length;++n)Math.abs(e[n])===1/0&&(r[n]=1);return this.makeOutput(r,t.shape,"bool")},c.prototype.isFinite=function(t){Y(t,"x");for(var e=this.readSync(t.dataId),r=new Uint8Array(e.length),n=0;n<e.length;++n)Number.isFinite(e[n])&&(r[n]=1);return this.makeOutput(r,t.shape,"bool")},c.prototype.round=function(t){Y(t,"round");for(var e=this.readSync(t.dataId),r=new Float32Array(e.length),n=0;n<e.length;++n){var o=Math.floor(e[n]);e[n]-o<.5?r[n]=Math.floor(e[n]):.5<e[n]-o?r[n]=Math.ceil(e[n]):r[n]=o%2==0?o:o+1}return this.makeOutput(r,t.shape,"float32")},c.prototype.exp=function(t){Y(t,"exp");for(var e=this.readSync(t.dataId),r=new Float32Array(e.length),n=0;n<e.length;++n)r[n]=Math.exp(e[n]);return this.makeOutput(r,t.shape,"float32")},c.prototype.expm1=function(t){Y(t,"expm1");for(var e=this.readSync(t.dataId),r=new Float32Array(e.length),n=0;n<e.length;++n)r[n]=Math.expm1(e[n]);return this.makeOutput(r,t.shape,"float32")},c.prototype.log=function(t){Y(t,"log");for(var e=this.readSync(t.dataId),r=new Float32Array(e.length),n=0;n<e.length;++n){var o=e[n];r[n]=Math.log(o)}return this.makeOutput(r,t.shape,"float32")},c.prototype.log1p=function(t){Y(t,"log1p");for(var e=this.readSync(t.dataId),r=new Float32Array(e.length),n=0;n<e.length;++n){var o=e[n];r[n]=Math.log1p(o)}return this.makeOutput(r,t.shape,"float32")},c.prototype.sqrt=function(t){Y(t,"sqrt");for(var e=this.readSync(t.dataId),r=new Float32Array(e.length),n=0;n<e.length;++n){var o=e[n];r[n]=Math.sqrt(o)}return this.makeOutput(r,t.shape,"float32")},c.prototype.rsqrt=function(t){Y(t,"rsqrt");for(var e=this.readSync(t.dataId),r=new Float32Array(e.length),n=0;n<e.length;++n){var o=e[n];r[n]=1/Math.sqrt(o)}return this.makeOutput(r,t.shape,"float32")},c.prototype.reciprocal=function(t){Y(t,"reciprocal");for(var e=this.readSync(t.dataId),r=new Float32Array(e.length),n=0;n<e.length;++n)r[n]=1/e[n];return this.makeOutput(r,t.shape,"float32")},c.prototype.linear=function(t){return t},c.prototype.relu=function(t){Y(t,"relu");for(var e=g(t.shape,t.dtype),r=this.readSync(e.dataId),n=this.readSync(t.dataId),o=0;o<n.length;++o)r[o]=Math.max(0,n[o]);return e},c.prototype.relu6=function(t){Y(t,"relu");for(var e=g(t.shape,t.dtype),r=this.readSync(e.dataId),n=this.readSync(t.dataId),o=0;o<n.length;++o)r[o]=Math.min(Math.max(0,n[o]),6);return e},c.prototype.prelu=function(t,e){return Y([t,e],"prelu"),this.broadcastedBinaryOp(t,e,t.dtype,function(t,e){return t<0?e*t:t})},c.prototype.elu=function(t){Y(t,"elu");for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n){var o=r[n];e[n]=0<=o?o:Math.exp(o)-1}return this.makeOutput(e,t.shape,"float32")},c.prototype.eluDer=function(t,e){Y([t,e],"eluDer");for(var r=new Float32Array(e.size),n=this.readSync(e.dataId),o=this.readSync(t.dataId),i=0;i<n.length;++i){var a=n[i];r[i]=1<=a?o[i]:o[i]*(a+1)}return this.makeOutput(r,e.shape,"float32")},c.prototype.selu=function(t){Y(t,"selu");for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n){var o=r[n];e[n]=0<=o?1.0507009873554805*o:1.7580993408473768*(Math.exp(o)-1)}return this.makeOutput(e,t.shape,"float32")},c.prototype.clip=function(t,e,r){Y(t,"clip");for(var n=new Float32Array(t.size),o=this.readSync(t.dataId),i=0;i<o.length;++i){var a=o[i];n[i]=r<a?r:a<e?e:a}return this.makeOutput(n,t.shape,"float32")},c.prototype.abs=function(t){for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n)e[n]=Math.abs(r[n]);return this.makeOutput(e,t.shape,"float32")},c.prototype.complexAbs=function(t){for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<t.size;++n){var o=r[2*n],i=r[2*n+1];e[n]=Math.hypot(o,i)}return this.makeOutput(e,t.shape,"float32")},c.prototype.int=function(t){Y(t,"int");for(var e=new Int32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n)e[n]=r[n];return this.makeOutput(e,t.shape,"int32")},c.prototype.sigmoid=function(t){Y(t,"sigmoid");for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n)e[n]=1/(1+Math.exp(-r[n]));return this.makeOutput(e,t.shape,"float32")},c.prototype.softplus=function(t){Y(t,"softplus");for(var e=Math.log(1.1920928955078125e-7)+2,r=new Float32Array(t.size),n=this.readSync(t.dataId),o=0;o<n.length;++o){var i=n[o]>-e,a=n[o]<e,s=Math.exp(n[o]),a=a?s:i?n[o]:Math.log(1+s);r[o]=a}return this.makeOutput(r,t.shape,"float32")},c.prototype.sin=function(t){Y(t,"sin");for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n)e[n]=Math.sin(r[n]);return this.makeOutput(e,t.shape,"float32")},c.prototype.cos=function(t){Y(t,"cos");for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n)e[n]=Math.cos(r[n]);return this.makeOutput(e,t.shape,"float32")},c.prototype.tan=function(t){Y(t,"tan");for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n)e[n]=Math.tan(r[n]);return this.makeOutput(e,t.shape,"float32")},c.prototype.asin=function(t){Y(t,"asin");for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n)e[n]=Math.asin(r[n]);return this.makeOutput(e,t.shape,"float32")},c.prototype.acos=function(t){Y(t,"acos");for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n)e[n]=Math.acos(r[n]);return this.makeOutput(e,t.shape,"float32")},c.prototype.atan=function(t){Y(t,"atan");for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n)e[n]=Math.atan(r[n]);return this.makeOutput(e,t.shape,"float32")},c.prototype.atan2=function(t,e){return Y([t,e],"atan2"),this.broadcastedBinaryOp(t,e,t.dtype,function(t,e){return Math.atan2(t,e)})},c.prototype.sinh=function(t){Y(t,"sinh");for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n)e[n]=Math.sinh(r[n]);return this.makeOutput(e,t.shape,"float32")},c.prototype.cosh=function(t){Y(t,"cosh");for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n)e[n]=Math.cosh(r[n]);return this.makeOutput(e,t.shape,"float32")},c.prototype.tanh=function(t){Y(t,"tanh");for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n)e[n]=pt(r[n]);return this.makeOutput(e,t.shape,"float32")},c.prototype.asinh=function(t){Y(t,"asinh");for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n)e[n]=Math.asinh(r[n]);return this.makeOutput(e,t.shape,"float32")},c.prototype.acosh=function(t){Y(t,"acosh");for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n)e[n]=Math.acosh(r[n]);return this.makeOutput(e,t.shape,"float32")},c.prototype.atanh=function(t){Y(t,"atanh");for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n)e[n]=Math.atanh(r[n]);return this.makeOutput(e,t.shape,"float32")},c.prototype.erf=function(t){Y(t,"erf");for(var e=new Float32Array(t.size),r=this.readSync(t.dataId),n=0;n<r.length;++n){var o=Math.sign(r[n]),i=Math.abs(r[n]),a=1/(1+.3275911*i);e[n]=o*(1-((((1.061405429*a-1.453152027)*a+1.421413741)*a-.284496736)*a+.254829592)*a*Math.exp(-i*i))}return this.makeOutput(e,t.shape,"float32")},c.prototype.step=function(t,e){void 0===e&&(e=0),Y(t,"step");for(var r=new Float32Array(t.size),n=this.readSync(t.dataId),o=0;o<n.length;++o){var i=n[o];isNaN(i)?r[o]=NaN:r[o]=0<i?1:e}return this.makeOutput(r,t.shape,"float32")},c.prototype.fusedConv2d=function(t){var e=t.input,r=t.bias,n=t.activation,o=t.preluActivationWeights,e=this.conv2d(e,t.filter,t.convInfo);return r&&(e=this.add(e,r)),e=n?Ll(this,e,n,o):e},c.prototype.conv2d=function(t,e,r){Y([t,e],"conv2d");for(var n=r.filterHeight,o=r.filterWidth,i=r.dilationHeight,a=r.dilationWidth,s=r.padInfo.left,u=r.padInfo.top,c="channelsLast"===r.dataFormat,l=st(r.outShape,t.dtype),h=t.strides[0],p=c?t.strides[1]:t.strides[2],d=c?t.strides[2]:1,f=c?1:t.strides[1],v=l.strides[0],m=c?l.strides[1]:l.strides[2],g=c?l.strides[2]:1,y=c?1:l.strides[1],x=this.readSync(t.dataId),b=this.readSync(e.dataId),w=l.values,C=0;C<r.batchSize;++C)for(var E=C*h,S=C*v,_=0;_<r.outHeight;++_)for(var I=S+_*m,R=_*r.strideHeight-u,k=0;k<n;k++){var T=R+k*i;if(!(T<0||T>=r.inHeight))for(var O=k*e.strides[0],B=E+T*p,A=0;A<r.outWidth;++A)for(var L=I+A*g,z=A*r.strideWidth-s,D=0;D<o;D++){var F=z+D*a;if(!(F<0||F>=r.inWidth))for(var W=B+F*d,N=O+D*e.strides[1],P=0;P<r.inChannels;++P){for(var U=x[W+P*f],M=0;M<r.outChannels;++M)w[L+M*y]+=U*b[N+M];N+=r.outChannels}}}return l.toTensor()},c.prototype.conv3d=function(t,e,r){for(var n=r.filterDepth,o=r.filterHeight,i=r.filterWidth,a=r.dilationDepth,s=r.dilationHeight,u=r.dilationWidth,c=r.padInfo.front,l=r.padInfo.left,h=r.padInfo.top,p=st(r.outShape,t.dtype),d=this.readSync(t.dataId),f=this.readSync(e.dataId),v=p.values,m=0;m<r.batchSize;++m)for(var g=m*t.strides[0],y=m*p.strides[0],x=0;x<r.outDepth;++x)for(var b=y+x*p.strides[1],w=x*r.strideDepth-c,C=0;C<n;C++){var E=w+C*a;if(!(E<0||E>=r.inDepth))for(var S=C*e.strides[0],_=g+E*t.strides[1],I=0;I<r.outHeight;++I)for(var R=b+I*p.strides[2],O=I*r.strideHeight-h,k=0;k<o;k++){var T=O+k*s;if(!(T<0||T>=r.inHeight))for(var B=S+k*e.strides[1],L=_+T*t.strides[2],A=0;A<r.outWidth;++A)for(var z=R+A*r.outChannels,W=A*r.strideWidth-l,D=0;D<i;D++){var F=W+D*u;if(!(F<0||F>=r.inWidth))for(var U=B+D*e.strides[2],V=L+F*r.inChannels,N=U,P=0;P<r.inChannels;++P){for(var G=d[V+P],M=0;M<r.outChannels;++M)v[z+M]+=G*f[N+M];N+=r.outChannels}}}}return p.toTensor()},c.prototype.conv2dDerInput=function(t,e,r){Y([t,e],"conv2dDerInput");for(var n=st(r.inShape,"float32"),o=n.values,i=this.readSync(t.dataId),a=this.readSync(e.dataId),e=e.strides,s=e[0],u=e[1],c=e[2],l=r.batchSize,h=r.filterHeight,p=r.filterWidth,d=r.inChannels,f=r.inHeight,v=r.inWidth,m=r.outChannels,g=r.outHeight,y=r.outWidth,x=r.strideHeight,b=r.strideWidth,w=h-1-r.padInfo.top,C=p-1-r.padInfo.left,e="channelsLast"===r.dataFormat,E=n.strides[0],S=e?n.strides[1]:n.strides[2],_=e?n.strides[2]:1,O=e?1:n.strides[1],B=t.strides[0],L=e?t.strides[1]:t.strides[2],z=e?t.strides[2]:1,W=e?1:t.strides[1],I=0;I<l;++I)for(var R=0;R<d;++R)for(var k=0;k<f;++k)for(var T=k-w,U=Math.max(0,Math.ceil(T/x)),V=Math.min(g,(h+T)/x),A=0;A<v;++A){for(var D=A-C,G=Math.max(0,Math.ceil(D/b)),H=Math.min(y,(p+D)/b),F=0,N=U;N<V;++N)for(var q=N*x-T,P=G;P<H;++P)for(var j=B*I+L*N+z*P,K=s*(h-1-q)+u*(p-1-(P*b-D))+c*R,M=0;M<m;++M)F+=i[j+W*M]*a[K+M];o[E*I+S*k+_*A+O*R]=F}return n.toTensor()},c.prototype.conv3dDerInput=function(t,e,r){for(var n=st(r.inShape,"float32"),o=n.values,i=n.strides,a=i[0],s=i[1],u=i[2],c=i[3],l=this.readSync(t.dataId),i=t.strides,h=i[0],p=i[1],d=i[2],f=i[3],v=this.readSync(e.dataId),t=e.strides,m=t[0],O=t[1],B=t[2],L=t[3],z=r.batchSize,g=r.filterDepth,y=r.filterHeight,x=r.filterWidth,W=r.inChannels,U=r.inDepth,V=r.inHeight,G=r.inWidth,H=r.outChannels,q=r.outDepth,j=r.outHeight,K=r.outWidth,b=r.strideDepth,w=r.strideHeight,C=r.strideWidth,X=g-1-r.padInfo.front,$=y-1-r.padInfo.top,Y=x-1-r.padInfo.left,E=0;E<z;++E)for(var S=0;S<W;++S)for(var _=0;_<U;++_)for(var I=_-X,Q=Math.max(0,Math.ceil(I/b)),J=Math.min(q,(g+I)/b),R=0;R<V;++R)for(var k=R-$,Z=Math.max(0,Math.ceil(k/w)),tt=Math.min(j,(y+k)/w),T=0;T<G;++T){for(var A=T-Y,et=Math.max(0,Math.ceil(A/C)),rt=Math.min(K,(x+A)/C),D=0,F=Q;F<J;++F)for(var nt=F*b-I,N=Z;N<tt;++N)for(var ot=N*w-k,P=et;P<rt;++P)for(var it=h*E+p*F+d*N+f*P,at=m*(g-1-nt)+O*(y-1-ot)+B*(x-1-(P*C-A))+L*S,M=0;M<H;++M)D+=l[it+M]*v[at+M];o[a*E+s*_+u*R+c*T+S]=D}return n.toTensor()},c.prototype.conv2dDerFilter=function(t,e,r){Y([t,e],"conv2dDerFilter");for(var n=r.strideHeight,o=r.strideWidth,i=r.filterHeight,a=r.filterWidth,s="channelsLast"===r.dataFormat,u=st(r.filterShape,"float32"),c=r.padInfo.left,l=r.padInfo.top,h=this.bufferSync(t),p=this.bufferSync(e),d=0;d<i;++d)for(var f=Math.max(0,Math.ceil((l-d)/n)),v=Math.min(r.outHeight,(r.inHeight+l-d)/n),m=0;m<a;++m)for(var g=Math.max(0,Math.ceil((c-m)/o)),y=Math.min(r.outWidth,(r.inWidth+c-m)/o),x=0;x<r.inChannels;++x)for(var b=0;b<r.outChannels;++b){for(var w=0,C=0;C<r.batchSize;++C)for(var E=f;E<v;++E)for(var S=d+E*n-l,_=g;_<y;++_){var I=m+_*o-c;w+=s?h.get(C,S,I,x)*p.get(C,E,_,b):h.get(C,x,S,I)*p.get(C,b,E,_)}u.set(w,d,m,x,b)}return u.toTensor()},c.prototype.conv3dDerFilter=function(t,e,r){for(var n=r.strideDepth,o=r.strideHeight,i=r.strideWidth,a=r.filterDepth,s=r.filterHeight,u=r.filterWidth,c=st(r.filterShape,"float32"),l=c.values,h=c.strides,p=h[0],d=h[1],f=h[2],v=h[3],m=this.readSync(e.dataId),h=e.strides,g=h[0],y=h[1],x=h[2],b=h[3],w=this.readSync(t.dataId),e=t.strides,C=e[0],O=e[1],B=e[2],L=e[3],E=r.padInfo.front,S=r.padInfo.left,_=r.padInfo.top,I=0;I<a;++I)for(var z=Math.max(0,Math.ceil((E-I)/n)),W=Math.min(r.outDepth,(r.inDepth+E-I)/n),U=I*p,R=0;R<s;++R)for(var V=Math.max(0,Math.ceil((_-R)/o)),G=Math.min(r.outHeight,(r.inHeight+_-R)/o),H=R*d+U,k=0;k<u;++k)for(var q=Math.max(0,Math.ceil((S-k)/i)),j=Math.min(r.outWidth,(r.inWidth+S-k)/i),K=k*f+H,T=0;T<r.inChannels;++T)for(var X=T*v+K,A=0;A<r.outChannels;++A){for(var D=0,F=0;F<r.batchSize;++F)for(var $=F*C,Y=F*g,N=z;N<W;++N)for(var Q=(I+N*n-E)*O+$,J=N*y+Y,P=V;P<G;++P)for(var Z=(R+P*o-_)*B+Q,tt=P*x+J,M=q;M<j;++M)D+=w[(k+M*i-S)*L+Z+T]*m[M*b+tt+A];l[X+A]=D}return c.toTensor()},c.prototype.fusedDepthwiseConv2D=function(t){var e=t.input,r=t.bias,n=t.activation,o=t.preluActivationWeights,e=this.depthwiseConv2D(e,t.filter,t.convInfo);return r&&(e=this.add(e,r)),e=n?Ll(this,e,n,o):e},c.prototype.depthwiseConv2D=function(t,e,r){Y([t,e],"depthwiseConv2D");for(var n=r.filterHeight,o=r.filterWidth,i=r.dilationHeight,a=r.dilationWidth,s=r.padInfo.left,u=r.padInfo.top,c=r.outChannels/r.inChannels,l=st(r.outShape,t.dtype),h=this.readSync(t.dataId),p=this.readSync(e.dataId),d=l.values,f=0;f<r.batchSize;++f)for(var v=f*t.strides[0],m=f*l.strides[0],g=0;g<r.outHeight;++g)for(var y=m+g*l.strides[1],x=g*r.strideHeight-s,b=0;b<n;++b){var w=x+b*i;if(!(w<0||w>=r.inHeight))for(var C=b*e.strides[0],E=v+w*t.strides[1],S=0;S<r.outWidth;++S)for(var _=y+S*l.strides[2],I=S*r.strideWidth-u,R=0;R<o;++R){var k=I+R*a;if(!(k<0||k>=r.inWidth))for(var T=C+R*e.strides[1],A=E+k*r.inChannels,D=_,F=T,N=0;N<r.inChannels;++N){for(var P=h[A+N],M=0;M<c;++M)d[D+M]+=P*p[F+M];D+=c,F+=c}}}return l.toTensor()},c.prototype.depthwiseConv2DDerInput=function(t,e,r){Y([t,e],"depthwiseConv2DDerInput");for(var n=st(r.inShape,"float32"),o=n.values,i=n.strides,a=i[0],s=i[1],u=i[2],c=this.readSync(t.dataId),i=t.strides,l=i[0],h=i[1],p=i[2],d=this.readSync(e.dataId),t=e.strides,f=t[0],v=t[1],m=t[2],g=r.batchSize,y=r.filterHeight,x=r.filterWidth,b=r.inChannels,w=r.inHeight,C=r.inWidth,O=r.outHeight,B=r.outWidth,E=r.strideHeight,S=r.strideWidth,L=y-1-r.padInfo.top,z=x-1-r.padInfo.left,_=r.outChannels/b,I=0;I<g;++I)for(var R=0;R<b;++R)for(var k=0;k<w;++k)for(var T=k-L,W=Math.max(0,Math.ceil(T/E)),U=Math.min(O,(y+T)/E),A=0;A<C;++A){for(var D=A-z,V=Math.max(0,Math.ceil(D/S)),G=Math.min(B,(x+D)/S),F=0,N=W;N<U;++N)for(var H=N*E-T,P=V;P<G;++P)for(var q=l*I+h*N+p*P,j=f*(y-1-H)+v*(x-1-(P*S-D))+m*R,M=0;M<_;++M)F+=c[q+(R*_+M)]*d[j+M];o[a*I+s*k+u*A+R]=F}return n.toTensor()},c.prototype.depthwiseConv2DDerFilter=function(t,e,r){Y([t,e],"depthwiseConv2DDerFilter");for(var n=r.strideHeight,o=r.strideWidth,i=r.filterHeight,a=r.filterWidth,s=st(r.filterShape,"float32"),u=r.padInfo.left,c=r.padInfo.top,l=r.outChannels/r.inChannels,h=this.bufferSync(t),p=this.bufferSync(e),d=0;d<i;++d)for(var f=Math.max(0,Math.ceil((c-d)/n)),v=Math.min(r.outHeight,(r.inHeight+c-d)/n),m=0;m<a;++m)for(var g=Math.max(0,Math.ceil((u-m)/o)),y=Math.min(r.outWidth,(r.inWidth+u-m)/o),x=0;x<r.outChannels;++x){for(var b=Math.trunc(x/l),w=x%l,C=0,E=0;E<r.batchSize;++E)for(var S=f;S<v;++S)for(var _=d+S*n-c,I=g;I<y;++I)C+=h.get(E,_,m+I*o-u,b)*p.get(E,S,I,x);s.set(C,d,m,b,w)}return s.toTensor()},c.prototype.tile=function(t,e){return Y(t,"tile"),To(this.bufferSync(t),e)},c.prototype.pad=function(r,t,e){Y(r,"pad");var n=t.map(function(t,e){return t[0]+r.shape[e]+t[1]}),o=t.map(function(t){return t[0]}),i=this.bufferSync(r),a=st(n,r.dtype);0!==e&&a.values.fill(e);for(var s=0;s<r.size;s++){var u=i.indexToLoc(s),c=u.map(function(t,e){return t+o[e]});a.set.apply(a,[i.get.apply(i,u)].concat(c))}return a.toTensor()},c.prototype.transpose=function(t,e){Y(t,"transpose");for(var r=new Array(t.rank),n=0;n<r.length;n++)r[n]=t.shape[e[n]];for(var o=this.readSync(t.dataId),i=st(r,t.dtype),a=this.bufferSync(t),n=0;n<t.size;++n){for(var s=a.indexToLoc(n),u=new Array(s.length),c=0;c<u.length;c++)u[c]=s[e[c]];var l=i.locToIndex(u);i.values[l]=o[n]}return i.toTensor()},c.prototype.gather=function(t,e,r){Y([t,e],"gather");var n=t.shape.slice(),o=this.readSync(e.dataId);n[r]=o.length;for(var i=st(n,t.dtype),a=this.bufferSync(t),s=0;s<i.size;++s){var u=i.indexToLoc(s),c=u.slice(),u=(c[r]=o[u[r]],a.locToIndex(c));i.values[s]=a.values[u]}return i.toTensor()},c.prototype.batchToSpaceND=function(t,e,r){Y([t],"batchToSpaceND");var n=e.reduce(function(t,e){return t*e}),o=Nn(t.shape,e,n),i=Pn(o.length,e.length),n=Mn(t.shape,e,n),a=On(r,e.length),r=Bn(n,r,e.length);return t.reshape(o).transpose(i).reshape(n).slice(a,r)},c.prototype.spaceToBatchND=function(t,e,r){Y([t],"spaceToBatchND");var n=e.reduce(function(t,e){return t*e}),o=[[0,0]];o.push.apply(o,r);for(var i=1+e.length;i<t.shape.length;++i)o.push([0,0]);var r=t.pad(o),a=Nn(r.shape,e,n,!1),s=Pn(a.length,e.length,!1),e=Mn(r.shape,e,n,!1);return r.reshape(a).transpose(s).reshape(e)},c.prototype.pool=function(t,e,r){Y(t,"pool");for(var n=e.strideHeight,o=e.strideWidth,i=e.dilationHeight,a=e.dilationWidth,s=e.effectiveFilterHeight,u=e.effectiveFilterWidth,c=e.padInfo.top,l=e.padInfo.left,h="max"===r?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,p=this.readSync(t.dataId),d=st(e.outShape,t.dtype),f=d.values,v=e.outShape[1]*e.outShape[2]*e.outShape[3],m=e.outShape[2]*e.outShape[3],g=e.outShape[3],y=0;y<e.batchSize;++y)for(var x=y*v,b=y*t.strides[0],w=0;w<e.inChannels;++w)for(var C=0;C<e.outHeight;++C)for(var E=C*n-c,S=Math.max(0,E),_=Math.min(e.inHeight,s+E),I=x+C*m,R=0;R<e.outWidth;++R){for(var k=R*o-l,T=Math.max(0,k),O=Math.min(e.inWidth,u+k),A=h,D=0,F=0,N=S;N<_;N+=i){for(var B=b+N*t.strides[1],P=T;P<O;P+=a){var M=p[B+P*t.strides[2]+w];"max"===r&&A<M?A=M:"avg"===r&&(D+=M,F++)}if(isNaN(A))break}f[I+R*g+w]="avg"===r?D/F:A}return d.toTensor()},c.prototype.maxPool=function(t,e){return this.pool(t,e,"max")},c.prototype.maxPoolPositions=function(t,e){for(var r=st(e.outShape,"int32"),n=e.strideHeight,o=e.strideWidth,i=e.dilationHeight,a=e.dilationWidth,s=e.effectiveFilterHeight,u=e.effectiveFilterWidth,c=e.padInfo.top,l=e.padInfo.left,h=this.bufferSync(t),p=0;p<e.batchSize;++p)for(var d=0;d<e.inChannels;++d)for(var f=0;f<e.outHeight;++f){for(var v=f*n-c,m=v;m<0;)m+=i;for(var g=Math.min(e.inHeight,s+v),y=0;y<e.outWidth;++y){for(var x=y*o-l,b=x;b<0;)b+=a;for(var w=Math.min(e.inWidth,u+x),C=Number.NEGATIVE_INFINITY,E=-1,S=m;S<g;S+=i)for(var _=S-v,I=b;I<w;I+=a){var R=I-x,k=h.get(p,S,I,d);C<k&&(C=k,E=_*u+R)}r.set(E,p,f,y,d)}}return r.toTensor()},c.prototype.maxPoolBackprop=function(t,e,r,n){Y([e,r],"maxPoolBackprop");for(var r=this.maxPoolPositions(e,n),o=n.strideHeight,i=n.strideWidth,a=n.dilationHeight,s=n.dilationWidth,u=n.effectiveFilterHeight,c=n.effectiveFilterWidth,l=c-1-n.padInfo.left,h=u-1-n.padInfo.top,p=st(e.shape,"float32"),d=this.bufferSync(r),f=this.bufferSync(t),v=0;v<n.batchSize;++v)for(var m=0;m<n.inChannels;++m)for(var g=0;g<n.inHeight;++g)for(var y=0;y<n.inWidth;++y){for(var x=g-h,b=y-l,w=0,C=0;C<u;C+=a){var E=(x+C)/o;if(!(E<0||E>=n.outHeight||Math.floor(E)!==E))for(var S=0;S<c;S+=s){var _,I=(b+S)/i;I<0||I>=n.outWidth||Math.floor(I)!==I||0!=(_=u*c-1-d.get(v,E,I,m)===C*c+S?1:0)&&(w+=f.get(v,E,I,m)*_)}}p.set(w,v,g,y,m)}return p.toTensor()},c.prototype.avgPoolBackprop=function(t,e,r){Y([t,e],"avgPoolBackprop");for(var n=r.strideHeight,o=r.strideWidth,i=r.filterHeight,a=r.filterWidth,s=r.dilationHeight,u=r.dilationWidth,c=r.effectiveFilterHeight,l=r.effectiveFilterWidth,h=l-1-r.padInfo.left,p=c-1-r.padInfo.top,d=st(e.shape,"float32"),f=1/(i*a),v=this.bufferSync(t),m=0;m<r.batchSize;++m)for(var g=0;g<r.inChannels;++g)for(var y=0;y<r.inHeight;++y)for(var x=0;x<r.inWidth;++x){for(var b=y-p,w=x-h,C=0,E=0;E<c;E+=s){var S=(b+E)/n;if(!(S<0||S>=r.outHeight||Math.floor(S)!==S))for(var _=0;_<l;_+=u){var I=(w+_)/o;I<0||I>=r.outWidth||Math.floor(I)!==I||(C+=v.get(m,S,I,g))}}d.set(C*f,m,y,x,g)}return d.toTensor()},c.prototype.pool3d=function(t,e,r){Y(t,"pool3d");for(var n=e.strideDepth,o=e.strideHeight,i=e.strideWidth,a=e.dilationDepth,s=e.dilationHeight,u=e.dilationWidth,c=e.effectiveFilterDepth,l=e.effectiveFilterHeight,h=e.effectiveFilterWidth,p=e.padInfo.front,d=e.padInfo.top,f=e.padInfo.left,v="max"===r?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,m=this.readSync(t.dataId),g=st(e.outShape,t.dtype),O=g.values,B=e.outShape[1]*e.outShape[2]*e.outShape[3]*e.outShape[4],L=e.outShape[2]*e.outShape[3]*e.outShape[4],z=e.outShape[3]*e.outShape[4],W=e.outShape[4],y=0;y<e.batchSize;++y)for(var U=y*B,V=y*t.strides[0],x=0;x<e.inChannels;++x)for(var b=0;b<e.outDepth;++b){for(var w=b*n-p,C=w;C<0;)C+=a;for(var G=Math.min(e.inDepth,c+w),H=U+b*L,E=0;E<e.outHeight;++E){for(var S=E*o-d,_=S;_<0;)_+=s;for(var q=Math.min(e.inHeight,l+S),j=H+E*z,I=0;I<e.outWidth;++I){for(var R=I*i-f,k=R;k<0;)k+=u;for(var K=Math.min(e.inWidth,h+R),R=j+I*W,T=v,A=0,D=0,F=C;F<G;F+=a){for(var X=V+F*t.strides[1],N=_;N<q;N+=s){for(var $=X+N*t.strides[2],P=k;P<K;P+=u){var M=m[$+P*t.strides[3]+x];if("max"===r&&T<M?T=M:"avg"===r&&(A+=M,D++),isNaN(T))break}if(isNaN(T))break}if(isNaN(T))break}O[R+x]="avg"===r?A/D:T}}}return g.toTensor()},c.prototype.avgPool3d=function(t,e){return Y(t,"avgPool3d"),this.pool3d(t,e,"avg").toFloat()},c.prototype.avgPool3dBackprop=function(t,e,r){Y([t,e],"avgPool3dBackprop");for(var n=r.strideDepth,o=r.strideHeight,i=r.strideWidth,a=r.filterDepth,s=r.filterHeight,u=r.filterWidth,c=r.dilationDepth,l=r.dilationHeight,h=r.dilationWidth,p=r.effectiveFilterDepth,d=r.effectiveFilterHeight,f=r.effectiveFilterWidth,v=p-1-r.padInfo.front,m=f-1-r.padInfo.left,g=d-1-r.padInfo.top,y=st(e.shape,"float32"),x=1/(a*s*u),b=this.bufferSync(t),w=0;w<r.batchSize;++w)for(var C=0;C<r.inChannels;++C)for(var E=0;E<r.inDepth;++E)for(var S=0;S<r.inHeight;++S)for(var _=0;_<r.inWidth;++_){for(var I=E-v,R=S-g,k=_-m,T=0,A=0;A<p;A+=c){var D=(I+A)/n;if(!(D<0||D>=r.outDepth||Math.floor(D)!==D))for(var F=0;F<d;F+=l){var N=(R+F)/o;if(!(N<0||N>=r.outHeight||Math.floor(N)!==N))for(var P=0;P<f;P+=h){var M=(k+P)/i;M<0||M>=r.outWidth||Math.floor(M)!==M||(T+=b.get(w,D,N,M,C))}}}y.set(T*x,w,E,S,_,C)}return y.toTensor()},c.prototype.maxPool3d=function(t,e){return Y(t,"maxPool3d"),this.pool3d(t,e,"max").toFloat()},c.prototype.maxPool3dPositions=function(t,e){for(var r=st(e.outShape,"int32"),n=e.strideDepth,o=e.strideHeight,i=e.strideWidth,a=e.dilationDepth,s=e.dilationHeight,u=e.dilationWidth,c=e.effectiveFilterDepth,l=e.effectiveFilterHeight,h=e.effectiveFilterWidth,p=e.padInfo.front,d=e.padInfo.top,f=e.padInfo.left,v=this.bufferSync(t),m=0;m<e.batchSize;++m)for(var g=0;g<e.inChannels;++g)for(var y=0;y<e.outDepth;++y){for(var x=y*n-p,b=x;b<0;)b+=a;for(var w=Math.min(e.inDepth,c+x),C=0;C<e.outHeight;++C){for(var E=C*o-d,S=E;S<0;)S+=s;for(var _=Math.min(e.inHeight,l+E),I=0;I<e.outWidth;++I){for(var R=I*i-f,k=R;k<0;)k+=u;for(var T=Math.min(e.inWidth,h+R),A=Number.NEGATIVE_INFINITY,D=-1,F=b;F<w;F+=a)for(var O=F-x,N=S;N<_;N+=s)for(var B=N-E,P=k;P<T;P+=u){var L=P-R,M=v.get(m,F,N,P,g);A<=M&&(A=M,D=O*l*h+B*l+L)}r.set(D,m,y,C,I,g)}}}return r.toTensor()},c.prototype.maxPool3dBackprop=function(t,e,r,n){Y([e,r],"maxPool3dBackprop");for(var r=this.maxPool3dPositions(e,n),o=n.strideDepth,i=n.strideHeight,a=n.strideWidth,s=n.dilationDepth,u=n.dilationHeight,c=n.dilationWidth,l=n.effectiveFilterDepth,h=n.effectiveFilterHeight,p=n.effectiveFilterWidth,d=l-1-n.padInfo.front,f=p-1-n.padInfo.left,v=h-1-n.padInfo.top,m=st(e.shape,"float32"),g=this.bufferSync(r),y=this.bufferSync(t),x=0;x<n.batchSize;++x)for(var b=0;b<n.inChannels;++b)for(var w=0;w<n.inDepth;++w)for(var C=0;C<n.inHeight;++C)for(var E=0;E<n.inWidth;++E){for(var S=w-d,_=C-v,I=E-f,R=0,k=0;k<l;k+=s){var T=(S+k)/o;if(!(T<0||T>=n.outDepth||Math.floor(T)!==T))for(var A=0;A<h;A+=u){var D=(_+A)/i;if(!(D<0||D>=n.outHeight||Math.floor(D)!==D))for(var F=0;F<p;F+=c){var N,P=(I+F)/a;P<0||P>=n.outWidth||Math.floor(P)!==P||0!=(N=l*h*p-1-g.get(x,T,D,P,b)===k*h*p+A*p+F?1:0)&&(R+=y.get(x,T,D,P,b)*N)}}}m.set(R,x,w,C,E,b)}return m.toTensor()},c.prototype.cast=function(t,e){return go(t,e,this)},c.prototype.reshape=yo,c.prototype.avgPool=function(t,e){return Y(t,"avgPool"),this.pool(t,e,"avg").toFloat()},c.prototype.resizeBilinear=function(t,e,r,n){Y(t,"resizeBilinear");for(var o=t.shape,i=o[0],a=o[1],s=o[2],u=o[3],c=this.readSync(t.dataId),l=new Float32Array(F([i,e,r,u])),o=[n&&1<e?a-1:a,n&&1<r?s-1:s],n=[n&&1<e?e-1:e,n&&1<r?r-1:r],h=0,p=o[0]/n[0],d=o[1]/n[1],f=0;f<i;f++)for(var v=0;v<e;v++)for(var m=p*v,g=Math.floor(m),y=m-g,m=Math.min(a-1,Math.ceil(m)),x=f*t.strides[0]+g*t.strides[1],b=f*t.strides[0]+m*t.strides[1],w=0;w<r;w++)for(var C=d*w,E=Math.floor(C),S=C-E,C=Math.min(s-1,Math.ceil(C)),_=x+E*t.strides[2],I=b+E*t.strides[2],R=x+C*t.strides[2],k=b+C*t.strides[2],T=0;T<u;T++){var A=c[_+T],D=c[I+T],A=A+(c[R+T]-A)*S,D=A+(D+(c[k+T]-D)*S-A)*y;l[h++]=D}return Lr(l,[i,e,r,u])},c.prototype.resizeBilinearBackprop=function(t,e,r){Y([t,e],"resizeBilinearBackprop");for(var n=e.shape,o=n[0],i=n[1],a=n[2],s=n[3],n=t.shape,u=n[1],c=n[2],l=new Float32Array(o*i*a*s),n=[r&&1<u?i-1:i,r&&1<c?a-1:a],r=[r&&1<u?u-1:u,r&&1<c?c-1:c],h=n[0]/r[0],p=n[1]/r[1],d=this.readSync(t.dataId),f=0,v=0;v<o;v++)for(var m=v*e.strides[0],g=0;g<u;g++)for(var y=g*h,x=Math.floor(y),b=Math.min(Math.ceil(y),i-1),w=m+x*e.strides[1],C=m+b*e.strides[1],E=y-x,S=1-E,_=0;_<c;_++)for(var I=_*p,R=Math.floor(I),k=Math.min(Math.ceil(I),a-1),I=I-R,T=1-I,A=w+R*e.strides[2],D=w+k*e.strides[2],F=C+R*e.strides[2],N=C+k*e.strides[2],O=S*T,B=S*I,L=E*T,z=E*I,P=0;P<s;P++){var M=d[f++];l[A+P]+=M*O,l[D+P]+=M*B,l[F+P]+=M*L,l[N+P]+=M*z}return Gr(l,[o,a,i,s],e.dtype)},c.prototype.resizeNearestNeighbor=function(t,e,r,n){Y(t,"resizeNearestNeighbor");for(var o=t.shape,i=o[0],a=o[1],s=o[2],u=o[3],c=this.readSync(t.dataId),l=new Float32Array(i*e*r*u),o=[n&&1<e?a-1:a,n&&1<r?s-1:s],h=[n&&1<e?e-1:e,n&&1<r?r-1:r],p=o[0]/h[0],d=o[1]/h[1],f=0,v=0;v<i;v++)for(var m=v*t.strides[0],g=0;g<e;g++)for(var y=p*g,x=m+Math.min(a-1,n?Math.round(y):Math.floor(y))*t.strides[1],b=0;b<r;b++)for(var w=d*b,C=x+Math.min(s-1,n?Math.round(w):Math.floor(w))*t.strides[2],E=0;E<u;E++){var S=c[C+E];l[f++]=S}return Lr(l,[i,e,r,u],t.dtype)},c.prototype.resizeNearestNeighborBackprop=function(t,e,r){Y([t,e],"resizeNearestNeighborBackprop");for(var n=e.shape,o=n[0],i=n[1],a=n[2],s=n[3],n=t.shape,u=n[1],c=n[2],l=new Float32Array(o*i*a*s),h=this.readSync(t.dataId),n=[r&&1<u?i-1:i,r&&1<c?a-1:a],p=[r&&1<u?u-1:u,r&&1<c?c-1:c],d=n[0]/p[0],f=n[1]/p[1],v=1/d,m=1/f,g=2*Math.ceil(v)+2,y=2*Math.ceil(m)+2,x=0;x<o;x++)for(var b=x*e.strides[0],w=0;w<i;w++)for(var C=b+w*e.strides[1],E=Math.floor(w*v),S=Math.floor(E-g/2),_=0;_<a;_++)for(var I=C+_*e.strides[2],R=Math.floor(_*m),k=Math.floor(R-y/2),T=0;T<s;T++){for(var A=0,D=0;D<g;D++){var F=D+S;if(!(F<0||u<=F)){var O=b+F*t.strides[1],F=F*d;if(w===Math.min(i-1,r?Math.round(F):Math.floor(F)))for(var N=0;N<y;N++){var P,M=N+k;M<0||c<=M||(P=O+M*t.strides[2],M=M*f,_===Math.min(a-1,r?Math.round(M):Math.floor(M))&&(A+=h[P+T]))}}}l[I+T]=A}return Gr(l,e.shape,e.dtype)},c.prototype.batchNormalization=function(t,e,r,n,o,i){Y([t,e,r,o,i],"batchNorm");for(var a=this.readSync(t.dataId),s=this.readSync(e.dataId),u=this.readSync(r.dataId),c=o?this.readSync(o.dataId):new Float32Array([1]),l=i?this.readSync(i.dataId):new Float32Array([0]),h=new Float32Array(a.length),p=l.length,d=c.length,f=u.length,v=s.length,m=0,g=0,y=0,x=0,b=0;b<a.length;++b)h[b]=l[m++]+(a[b]-s[g++])*c[y++]/Math.sqrt(u[x++]+n),p<=m&&(m=0),v<=g&&(g=0),d<=y&&(y=0),f<=x&&(x=0);return Gr(h,t.shape)},c.prototype.localResponseNormalization4D=function(t,a,e,r,n){Y(t,"localResponseNormalization4D");var s=t.shape[3],u=s-1,c=this.readSync(t.dataId),o=t.size,i=new Float32Array(o);for(var l=0;l<o;l++){var h=(t=>{for(var e=t%s,r=t-e+Math.max(0,e-a),n=t-e+Math.min(e+a,u),o=0;r<=n;r++){var i=c[r];o+=i*i}return o})(l),h=c[l]*Math.pow(e+r*h,-n);i[l]=h}return Gr(i,t.shape)},c.prototype.LRNGrad=function(t,e,r,n,o,i,a){Y(t,"LRNGrad");for(var s=t.shape[3],u=this.readSync(t.dataId),c=this.readSync(e.dataId),l=this.readSync(r.dataId),h=new Float32Array(t.size),p=t.size,d=0;d<p;d++){for(var f=d%s,v=d-f+Math.max(0,f-n),m=d-f+Math.min(s,f+n+1),g=0,y=v;y<m;y++)g+=Math.pow(c[y],2);for(g=i*g+o,y=v;y<m;y++){var x=-2*i*a*c[y]*l[d]/g;d===y&&(x+=Math.pow(g,-a)),x*=u[d],h[y]+=x}}return Gr(h,t.shape)},c.prototype.multinomial=function(t,e,r,n){Y(t,"multinomial");for(var e=e?t:Qn(t),o=e.shape[0],i=e.shape[1],t=g([o,r],"int32"),a=this.readSync(t.dataId),s=this.readSync(e.dataId),u=0;u<o;++u){var c=u*i,l=new Float32Array(i-1);l[0]=s[c];for(var h=1;h<l.length;++h)l[h]=l[h-1]+s[c+h];for(var p=an(n.toString()),d=u*r,f=0;f<r;++f){var v=p();a[d+f]=l.length;for(var m=0;m<l.length;m++)if(v<l[m]){a[d+f]=m;break}}}return t},c.prototype.oneHot=function(t,e,r,n){Y(t,"oneHot");var o=new Float32Array(t.size*e);o.fill(n);for(var i=this.readSync(t.dataId),a=0;a<t.size;++a)0<=i[a]&&i[a]<e&&(o[a*e+i[a]]=r);return Ur(o,[t.size,e],"int32")},c.prototype.nonMaxSuppression=function(t,e,r,n,o){return Y(t,"nonMaxSuppression"),So(this.readSync(t.dataId),this.readSync(e.dataId),r,n,o)},c.prototype.fft=function(t){return this.fftBatch(t,!1)},c.prototype.ifft=function(t){return this.fftBatch(t,!0)},c.prototype.fftBatch=function(t,e){for(var r=t.shape[0],n=t.shape[1],o=st(t.shape,"float32"),i=st(t.shape,"float32"),a=Or(t).as2D(r,n),s=Br(t).as2D(r,n),u=0;u<r;u++)for(var c=a.slice([u,0],[1,n]),l=s.slice([u,0],[1,n]),c=Mr(c,l),h=this.readSync(this.fftImpl(c,e).dataId),p=0;p<n;p++){var d=wo(h,p);o.values[u*n+p]=d.real,i.values[u*n+p]=d.imag}return Mr(o.toTensor(),i.toTensor()).as2D(r,n)},c.prototype.fftImpl=function(t,e){var r=t.as1D(),n=r.size;return this.isExponentOf2(n)?(r=this.fftRadix2(r,n,e).as2D(t.shape[0],t.shape[1]),e?Mr(Or(r).div(T(n)),Br(r).div(T(n))):r):(r=this.readSync(t.dataId),r=(t=>{for(var e=new Float32Array(t.length/2),r=new Float32Array(t.length/2),n=0;n<t.length;n+=2)e[n/2]=t[n],r[n/2]=t[n+1];return{real:e,imag:r}})(this.fourierTransformByMatmul(r,n,e)),Mr(r.real,r.imag).as2D(t.shape[0],t.shape[1]))},c.prototype.isExponentOf2=function(t){return 0==(t&t-1)},c.prototype.fftRadix2=function(t,e,r){var n,o;return 1===e?t:(n=e/2,o=(t=>{for(var e=Math.ceil(t.length/4),r=new Float32Array(e),n=new Float32Array(e),o=0;o<t.length;o+=4)r[Math.floor(o/4)]=t[o],n[Math.floor(o/4)]=t[o+1];return{real:r,imag:n}})(t=this.readSync(t.dataId)),o=Mr(o.real,o.imag).as1D(),t=(t=>{for(var e=Math.floor(t.length/4),r=new Float32Array(e),n=new Float32Array(e),o=2;o<t.length;o+=4)r[Math.floor(o/4)]=t[o],n[Math.floor(o/4)]=t[o+1];return{real:r,imag:n}})(t),t=Mr(t.real,t.imag).as1D(),o=this.fftRadix2(o,n,r),t=this.fftRadix2(t,n,r),n=((t,e)=>{for(var r=new Float32Array(t/2),n=new Float32Array(t/2),o=0;o<Math.ceil(t/2);o++){var i=(e?2:-2)*Math.PI*(o/t);r[o]=Math.cos(i),n[o]=Math.sin(i)}return{real:r,imag:n}})(e,r),e=Mr(n.real,n.imag).mul(t),r=o.add(e),n=o.sub(e),t=Or(r).concat(Or(n)),o=Br(r).concat(Br(n)),Mr(t,o).as1D())},c.prototype.fourierTransformByMatmul=function(t,e,r){for(var n,o,i,a,s=new Float32Array(2*e),u=0;u<e;u++){for(var c=0,l=0,h=0;h<e;h++){p=u*h,d=((d=r)?2:-2)*Math.PI*(p/e);var p={real:Math.cos(d),imag:Math.sin(d)},d=wo(t,h);c+=d.real*p.real-d.imag*p.imag,l+=d.real*p.imag+d.imag*p.real}r&&(c/=e,l/=e),o=c,i=l,(n=s)[2*(a=u)]=o,n[2*a+1]=i}return s},c.prototype.depthToSpace=function(t,e,r){k("NHWC"===r,function(){return"Only NHWC dataFormat supported on CPU for depthToSpace. Got "+r}),k(1<e,function(){return"blockSize should be > 1 for depthToSpace, but was: "+e});for(var n=t.shape[0],o=t.shape[1],i=t.shape[2],a=t.shape[3],s=o*e,u=i*e,c=a/(e*e),l=this.readSync(t.dataId),h=new Float32Array(n*s*u*c),p=0,d=0;d<n;++d)for(var f=0;f<s;++f)for(var v=Math.floor(f/e),m=f%e,g=0;g<u;++g)for(var y=Math.floor(g/e),x=(m*e+g%e)*c,b=0;b<c;++b)h[p++]=l[b+x+a*(y+i*(v+o*d))];return Gr(h,[n,s,u,c])},c.prototype.broadcastedBinaryOp=function(i,a,t,s){var e=_(i.shape,a.shape),u=st(e,t),c=this.readSync(i.dataId),l=this.readSync(a.dataId),h=ro(i.shape,e),p=ro(a.shape,e),d=u.values;if(h.length+p.length===0)for(var r=0;r<d.length;++r)d[r]=s(c[r%c.length],l[r%l.length]);else for(var f=this.bufferSync(i),v=this.bufferSync(a),r=0;r<d.length;++r)(t=>{var e=(o=u.indexToLoc(t)).slice(-i.rank),r=(h.forEach(function(t){return e[t]=0}),f.locToIndex(e)),n=o.slice(-a.rank),o=(p.forEach(function(t){return n[t]=0}),v.locToIndex(n));d[t]=s(c[r],l[o])})(r);return u.toTensor()},c.prototype.broadcastedBinaryComplexOp=function(i,a,s){var t=_(i.shape,a.shape),u=st(t,"float32"),e=st(t,"float32"),c=this.readSync(i.dataId),l=this.readSync(a.dataId),h=ro(i.shape,t),p=ro(a.shape,t),d=u.values,f=e.values;if(h.length+p.length===0)for(var r=0;r<d.length;r++){var n=r%c.length,o=r%l.length,n=s(c[2*n],c[2*n+1],l[2*o],l[2*o+1]);d[r]=n.real,f[r]=n.imag}else for(var v=this.bufferSync(this.data.get(i.dataId).complexTensors.real),m=this.bufferSync(this.data.get(a.dataId).complexTensors.real),r=0;r<d.length;r++)(t=>{var e=(o=u.indexToLoc(t)).slice(-i.rank),r=(h.forEach(function(t){return e[t]=0}),v.locToIndex(e)),n=o.slice(-a.rank),o=(p.forEach(function(t){return n[t]=0}),m.locToIndex(n)),r=s(c[2*r],c[2*r+1],l[2*o],l[2*o+1]);d[t]=r.real,f[t]=r.imag})(r);return this.complex(u.toTensor(),e.toTensor())},c.prototype.split=ko,c.prototype.dispose=function(){},c.prototype.floatPrecision=function(){return 32},c.prototype.epsilon=function(){return 1e-7},c.prototype.cropAndResize=function(t,e,O,r,B,n){for(var o=t.shape,L=o[0],i=o[1],a=o[2],s=o[3],u=e.shape[0],c=r[0],l=r[1],h=st([u,c,l,s],"float32"),p=this.readSync(e.dataId),z=this.readSync(O.dataId),d=this.readSync(t.dataId),f=t.strides,v=h.strides,m=0;m<u;m++){var g=4*m,y=p[g],x=p[1+g],b=p[2+g],w=p[3+g],C=z[m];if(!(L<=C))for(var W=1<c?(b-y)*(i-1)/(c-1):0,E=1<l?(w-x)*(a-1)/(l-1):0,S=0;S<c;S++){var _,I=1<c?y*(i-1)+S*W:.5*(y+b)*(i-1);if(I<0||i-1<I)for(var R=0;R<l;R++)for(var k=0;k<s;k++){var T=k+R*v[2]+S*v[1]+m*v[0];h.values[T]=n}else if("bilinear"===B)for(var A=Math.floor(I),D=Math.ceil(I),U=I-A,R=0;R<l;R++)if((_=1<l?x*(a-1)+R*E:.5*(x+w)*(a-1))<0||a-1<_)for(k=0;k<s;k++)T=k+R*v[2]+S*v[1]+m*v[0],h.values[T]=n;else for(var F=Math.floor(_),N=Math.ceil(_),V=_-F,k=0;k<s;k++){var P=d[T=k+F*f[2]+A*f[1]+C*f[0]],M=d[T=k+N*f[2]+A*f[1]+C*f[0]],G=d[T=k+F*f[2]+D*f[1]+C*f[0]],M=P+(M-P)*V,P=G+(d[T=k+N*f[2]+D*f[1]+C*f[0]]-G)*V,T=k+R*v[2]+S*v[1]+m*v[0];h.values[T]=M+(P-M)*U}else for(R=0;R<l;++R)if((_=1<l?x*(a-1)+R*E:.5*(x+w)*(a-1))<0||a-1<_)for(k=0;k<s;k++)T=k+R*v[2]+S*v[1]+m*v[0],h.values[T]=n;else{var H=Math.round(_),q=Math.round(I);for(k=0;k<s;k++){var j=k+H*f[2]+q*f[1]+C*f[0],K=k+R*v[2]+S*v[1]+m*v[0];h.values[K]=d[j]}}}}return h.toTensor()},c.prototype.sparseToDense=function(t,e,r,n){var o=Vn(0,t,r),i=o.sliceRank;return this.scatter(t,e,r,o.outputSize,o.sliceSize,o.numUpdates,i,o.strides,n,!1)},c.prototype.gatherND=function(t,e){var r=e.shape,n=r[r.length-1],r=Ln(t,e),o=r[0],i=r[1],a=r[2],s=r[3];if(0===i)return Lr([],o,t.dtype);for(var u=new Zt([i,a],t.dtype),c=this.readSync(e.dataId),l=this.readSync(t.dataId),h=0;h<i;h++){for(var p=[],d=0,f=0;f<n;f++){var v=c[h*n+f];d+=v*s[f],p.push(v)}if(d<0||d>=t.size/a)throw new Error("Invalid indices: "+p+" does not index into "+t.shape);for(var m=0;m<a;m++)u.values[h*a+m]=l[d*a+m]}return u.toTensor().reshape(o)},c.prototype.scatterND=function(t,e,r){var n=Vn(0,t,r),o=n.sliceRank,i=n.numUpdates,a=n.sliceSize,s=n.strides,n=n.outputSize,u=T(0);return this.scatter(t,e,r,n,a,i,o,s,u,!0)},c.prototype.fill=function(t,e,r){var n=bt(r=r||At(e),F(t));return n.fill(e),E.makeTensor(n,t,r,this)},c.prototype.onesLike=function(t){if("string"===t.dtype)throw new Error("onesLike is not supported for string tensors");return this.fill(t.shape,1,t.dtype)},c.prototype.zerosLike=function(t){var e=bt(t.dtype,F(t.shape));return this.makeOutput(e,t.shape,t.dtype)},c.prototype.linspace=xo,c.prototype.scatter=function(t,e,r,n,o,i,a,s,u,c){var l=[n/o,o],h=this.readSync(t.dataId),p=this.readSync(e.dataId);if(0===n)return Lr([],r,e.dtype);var d=new Zt(l,e.dtype);d.values.fill(this.readSync(u.dataId)[0]);for(var f=0;f<i;f++){for(var v=[],m=0,g=0;g<a;g++){var y=h[f*a+g];v.push(y),m+=y*s[g]}if(m<0||n/o<=m)throw new Error("Invalid indices: "+v+" does not index into "+r);for(var x=0;x<o;x++)c?d.values[m*o+x]+=p[f*o+x]:d.values[m*o+x]=0===e.rank?p[0]:p[f*o+x]}return d.toTensor().reshape(r)};var zl,Wl=c;function c(){var t=zl.call(this)||this;return t.blockSize=48,t.firstUse=!0,t.data=new Zn(t,E),t}for(E.registerBackend("cpu",function(){return new Wl},1),Ul=0,Vl=[{kernelName:"NonMaxSuppressionV5",backendName:"cpu",kernelFunc:function(t){var e=t.inputs,r=t.attrs,n=e.boxes,e=e.scores,o=r.maxOutputSize,i=r.iouThreshold,a=r.scoreThreshold,r=r.softNmsSigma,t=t.backend,n=(Y(n,"NonMaxSuppressionWithScore"),_o(t.data.get(n.dataId).values,t.data.get(e.dataId).values,o,i,a,r));return[n.selectedIndices,n.selectedScores]}},{kernelName:"Square",backendName:"cpu",kernelFunc:function(t){var e=t.inputs.x,t=t.backend;Y(e,"square");for(var r=t.data.get(e.dataId).values,n=new Float32Array(r.length),o=0;o<r.length;++o){var i=r[o];n[o]=i*i}return{dataId:t.write(n,e.shape,e.dtype),shape:e.shape,dtype:e.dtype}}},{kernelName:vs,backendName:"cpu",kernelFunc:function(t){var e=t.inputs,r=e.a,e=e.b,t=t.backend,n=(Y([r,e],vs),t.data.get(r.dataId).values),o=t.data.get(e.dataId).values,e=((t,e,i,a,r,s)=>{var n=_(t,e),u=n.length,c=Nt(n),l=xt(r,F(n)),h=t.length,p=e.length,d=Nt(t),f=Nt(e),v=ro(t,n),m=ro(e,n);if(v.length+m.length===0)for(var o=0;o<l.length;++o)l[o]=s(i[o%i.length],a[o%a.length]);else for(o=0;o<l.length;++o)(t=>{var e=(o=Gt(t,u,c)).slice(-h),r=(v.forEach(function(t){return e[t]=0}),Vt(e,h,d)),n=o.slice(-p),o=(m.forEach(function(t){return n[t]=0}),Vt(n,p,f));l[t]=s(i[r],a[o])})(o);return[l,n]})(r.shape,e.shape,n,o,r.dtype,function(t,e){t-=e;return t*t}),n=e[0],o=e[1];return{dataId:t.write(n,o,r.dtype),shape:o,dtype:r.dtype}}}];Ul<Vl.length;Ul++)et(Vl[Ul]);for(var Ul,Vl,Gl,Hl,ql,jl=function(t){this.variableNames=["A"];var e=Bo(),r=t[0],n=t[1];this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(`+n+".0, "+r+`.0);

        vec4 values = `+e.texture2D+`(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `},Kl=function(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;var e=Bo(),r=t[0],n=t[1];this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(`+n+".0, "+r+`.0);
            vec4 values = `+e.texture2D+`(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        `+e.output+` = result;
      }
    `},Xl=0,$l=[{kernelName:"FromPixels",backendName:"webgl",kernelFunc:function(t){var e=t.inputs,r=t.backend,e=e.pixels,t=t.attrs.numChannels,n=typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement,o=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,i=n?[e.videoWidth,e.videoHeight]:[e.width,e.height],a=i[0],i=i[1],s=[i,a],t=[i,a,t],o=((o||n)&&((Gl=null==Gl?document.createElement("canvas").getContext("2d"):Gl).canvas.width=a,Gl.canvas.height=i,Gl.drawImage(e,0,0,a,i),e=Gl.canvas),r.makeTensorInfo(s,"int32")),n=(r.texData.get(o.dataId).usage=we.PIXELS,r.gpgpu.uploadPixelDataToTexture(r.getTexture(o.dataId),e),new(x.getBool("WEBGL_PACK")?Kl:jl)(t)),a=r.runWebGLProgram(n,[o],"int32");return r.disposeData(o.dataId),a}},{kernelName:"NonMaxSuppressionV5",backendName:"webgl",kernelFunc:function(t){var e=t.inputs,r=t.backend,t=t.attrs;wr("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");var n=e.boxes,e=e.scores,o=t.maxOutputSize,i=t.iouThreshold,a=t.scoreThreshold,t=t.softNmsSigma,n=_o(r.readSync(n.dataId),r.readSync(e.dataId),o,i,a,t);return[n.selectedIndices,n.selectedScores]}},{kernelName:"Square",backendName:"webgl",kernelFunc:function(t){var e=t.inputs.x,t=t.backend,r=new f(e.shape,"return x * x;");return t.runWebGLProgram(r,[e],e.dtype)}},{kernelName:vs,backendName:"webgl",kernelFunc:function(t){var e=t.inputs,r=e.a,e=e.b,t=t.backend,n=new(x.getBool("WEBGL_PACK_BINARY_OPERATIONS")?Zo:Jo)("return (a - b) * (a - b);",r.shape,e.shape);return t.compileAndRun(n,[r,e])}}];Xl<$l.length;Xl++)et($l[Xl]);for(Yl=0,Ql=[{kernelName:"Square",gradFunc:function(t,e){var r=e[0];return{x:function(){return t.mul(r.toFloat().mul(2))}}}},{kernelName:vs,gradFunc:function(t,e){var r=e[0],n=e[1],o=T(2);return{a:function(){return Au(t,Au(o,Mu(r,n)))},b:function(){return Au(t,Au(o,Mu(n,r)))}}}}];Yl<Ql.length;Yl++)ql=void 0,ql=(Hl=Ql[Yl]).kernelName,J.has(ql)&&console.warn("Overriding the gradient for '"+ql+"'"),J.set(ql,Hl);Jl.prototype.fetch=function(t,e){return fetch(t,e)},Jl.prototype.now=function(){return performance.now()},Jl.prototype.encode=function(t,e){if("utf-8"!==e&&"utf8"!==e)throw new Error("Browser's encoder only supports utf-8, but got "+e);return null==this.textEncoder&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)},Jl.prototype.decode=function(t,e){return new TextDecoder(e).decode(t)};var Yl,Ql,_l=Jl;function Jl(){}x.get("IS_BROWSER")&&x.setPlatform("browser",new _l),th.prototype.fetch=function(t,e){return null!=x.global.fetch?x.global.fetch(t,e):(Zl=null==Zl?O():Zl)(t,e)},th.prototype.now=function(){var t=process.hrtime();return 1e3*t[0]+t[1]/1e6},th.prototype.encode=function(t,e){if("utf-8"!==e&&"utf8"!==e)throw new Error("Node built-in encoder only supports utf-8, but got "+e);return this.textEncoder.encode(t)},th.prototype.decode=function(t,e){return 0===t.length?"":new this.util.TextDecoder(e).decode(t)};var Zl,Il=th;function th(){this.util=B(),this.textEncoder=new this.util.TextEncoder}x.get("IS_NODE")&&x.setPlatform("node",new Il);var eh={float32:4,int32:4,uint16:2,uint8:1,bool:1};function rh(f,t){for(var v={},m=0,e=0,r=t;e<r.length;e++)(t=>{var e=t.name,r=t.dtype,n=t.shape,o=F(n),i=void 0;if("quantization"in t){var a=t.quantization;if("uint8"!==a.dtype&&"uint16"!==a.dtype)throw new Error("Weight "+t.name+" has unknown quantization dtype "+a.dtype+". Supported quantization dtypes are: 'uint8' and 'uint16'.");var s=eh[a.dtype],u=f.slice(m,m+o*s),c=new("uint8"===a.dtype?Uint8Array:Uint16Array)(u);if("float32"===r)i=Float32Array.from(c,function(t){return t*a.scale+a.min});else{if("int32"!==r)throw new Error("Unsupported dtype in weight '"+e+"': "+r);i=Int32Array.from(c,function(t){return Math.round(t*a.scale+a.min)})}m+=o*s}else if("string"===r)for(var l=F(t.shape),i=[],h=0;h<l;h++){var p=new Uint32Array(f.slice(m,m+4))[0],d=(m+=4,new Uint8Array(f.slice(m,m+p)));i.push(d),m+=p}else{c=eh[r],u=f.slice(m,m+o*c);if("float32"===r)i=new Float32Array(u);else if("int32"===r)i=new Int32Array(u);else{if("bool"!==r)throw new Error("Unsupported dtype in weight '"+e+"': "+r);i=new Uint8Array(u)}m+=o*c}v[e]=Lr(i,n,r)})(r[e]);return v}var nh=typeof Buffer<"u"&&("u"<typeof Blob||"u"<typeof atob||"u"<typeof btoa);function oh(t){return nh?Buffer.byteLength(t):new Blob([t]).size}function ih(t){var e=0,r=(t.forEach(function(t){e+=t.byteLength}),new Uint8Array(e)),n=0;return t.forEach(function(t){r.set(new Uint8Array(t),n),n+=t.byteLength}),r.buffer}function ah(t){for(t=t.trim();t.endsWith("/");)t=t.slice(0,t.length-1);var e=t.split("/");return e[e.length-1]}function sh(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:null==t.modelTopology?0:oh(JSON.stringify(t.modelTopology)),weightSpecsBytes:null==t.weightSpecs?0:oh(JSON.stringify(t.weightSpecs)),weightDataBytes:null==t.weightData?0:t.weightData.byteLength}}ph.getInstance=function(){return ph.instance=null==ph.instance?new ph:ph.instance},ph.registerSaveRouter=function(t){ph.getInstance().saveRouters.push(t)},ph.registerLoadRouter=function(t){ph.getInstance().loadRouters.push(t)},ph.getSaveHandlers=function(t){return ph.getHandlers(t,"save")},ph.getLoadHandlers=function(t,e){return ph.getHandlers(t,"load",e)},ph.getHandlers=function(e,t,r){var n=[];return("load"===t?ph.getInstance().loadRouters:ph.getInstance().saveRouters).forEach(function(t){t=t(e,r);null!==t&&n.push(t)}),n};var uh=ph,ch="://",lh=(hh.getInstance=function(){return hh.instance=null==hh.instance?new hh:hh.instance},hh.registerManager=function(t,e){k(null!=t,function(){return"scheme must not be undefined or null."}),k(0<(t=t.endsWith(ch)?t.slice(0,t.indexOf(ch)):t).length,function(){return"scheme must not be an empty string."});var r=hh.getInstance();k(null==r.managers[t],function(){return"A model store manager is already registered for scheme '"+t+"'."}),r.managers[t]=e},hh.getManager=function(t){var e=this.getInstance().managers[t];if(null==e)throw new Error("Cannot find model manager for scheme '"+t+"'");return e},hh.getSchemes=function(){return Object.keys(this.getInstance().managers)},hh);function hh(){this.managers={}}function ph(){this.saveRouters=[],this.loadRouters=[]}function dh(t){if(-1===t.indexOf(ch))throw new Error("The url string provided does not contain a scheme. Supported schemes are: "+lh.getSchemes().join(","));return{scheme:t.split(ch)[0],path:t.split(ch)[1]}}function fh(c,l,h){return void 0===h&&(h=!1),y(this,void 0,void 0,function(){var e,r,n,o,i,a,s,u;return w(this,function(t){switch(t.label){case 0:return k(c!==l,function(){return"Old path and new path are the same: '"+c+"'"}),k(0<(e=uh.getLoadHandlers(c)).length,function(){return"Copying failed because no load handler is found for source URL "+c+"."}),k(e.length<2,function(){return"Copying failed because more than one ("+e.length+") load handlers for source URL "+c+"."}),r=e[0],k(0<(n=uh.getSaveHandlers(l)).length,function(){return"Copying failed because no save handler is found for destination URL "+l+"."}),k(n.length<2,function(){return"Copying failed because more than one ("+e.length+") save handlers for destination URL "+l+"."}),n=n[0],o=dh(c).scheme,i=dh(c).path,a=o===dh(c).scheme,[4,r.load()];case 1:return s=t.sent(),h&&a?[4,lh.getManager(o).removeModel(i)]:[3,3];case 2:t.sent(),t.label=3;case 3:return[4,n.save(s)];case 4:return u=t.sent(),!h||a?[3,6]:[4,lh.getManager(o).removeModel(i)];case 5:t.sent(),t.label=6;case 6:return[2,u.modelArtifactsInfo]}})})}var vh="models_store",mh="model_info_store";function gh(){if(!x.getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");var t=window||self,t=t.indexedDB||t.mozIndexedDB||t.webkitIndexedDB||t.msIndexedDB||t.shimIndexedDB;if(null==t)throw new Error("The current browser does not appear to support IndexedDB.");return t}function yh(t){t=t.result;t.createObjectStore(vh,{keyPath:"modelPath"}),t.createObjectStore(mh,{keyPath:"modelPath"})}function xh(t){return x.getBool("IS_BROWSER")&&!Array.isArray(t)&&t.startsWith(bh.URL_SCHEME)?(t=t.slice(bh.URL_SCHEME.length),new bh(t)):null}wh.prototype.save=function(e){return y(this,void 0,void 0,function(){return w(this,function(t){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return[2,this.databaseAction(this.modelPath,e)]})})},wh.prototype.load=function(){return y(this,void 0,void 0,function(){return w(this,function(t){return[2,this.databaseAction(this.modelPath)]})})},wh.prototype.databaseAction=function(t,h){var p=this;return new Promise(function(u,c){var l=p.indexedDB.open("tensorflowjs",1);l.onupgradeneeded=function(){return yh(l)},l.onsuccess=function(){var t,e,n,o,i,a,r,s=l.result;null==h?(t=s.transaction(vh,"readonly"),(e=t.objectStore(vh).get(p.modelPath)).onsuccess=function(){if(null==e.result)return s.close(),c(new Error("Cannot find model with path '"+p.modelPath+"' in IndexedDB."));u(e.result.modelArtifacts)},e.onerror=function(t){return s.close(),c(e.error)},t.oncomplete=function(){return s.close()}):(o=sh(h),i=s.transaction(mh,"readwrite"),a=i.objectStore(mh),(r=a.put({modelPath:p.modelPath,modelArtifactsInfo:o})).onsuccess=function(){var r=(n=s.transaction(vh,"readwrite")).objectStore(vh).put({modelPath:p.modelPath,modelArtifacts:h,modelArtifactsInfo:o});r.onsuccess=function(){return u({modelArtifactsInfo:o})},r.onerror=function(t){var e=(a=i.objectStore(mh)).delete(p.modelPath);e.onsuccess=function(){return s.close(),c(r.error)},e.onerror=function(t){return s.close(),c(r.error)}}},r.onerror=function(t){return s.close(),c(r.error)},i.oncomplete=function(){null==n?s.close():n.oncomplete=function(){return s.close()}})},l.onerror=function(t){return c(l.error)}})},wh.URL_SCHEME="indexeddb://";var bh=wh;function wh(t){if(this.indexedDB=gh(),null==t||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}function Ch(){this.indexedDB=gh()}if(uh.registerSaveRouter(xh),uh.registerLoadRouter(xh),Ch.prototype.listModels=function(){return y(this,void 0,void 0,function(){var e=this;return w(this,function(t){return[2,new Promise(function(i,r){var n=e.indexedDB.open("tensorflowjs",1);n.onupgradeneeded=function(){return yh(n)},n.onsuccess=function(){var e=n.result,t=e.transaction(mh,"readonly"),o=t.objectStore(mh).getAll();o.onsuccess=function(){for(var t={},e=0,r=o.result;e<r.length;e++){var n=r[e];t[n.modelPath]=n.modelArtifactsInfo}i(t)},o.onerror=function(t){return e.close(),r(o.error)},t.oncomplete=function(){return e.close()}},n.onerror=function(t){return r(n.error)}})]})})},Ch.prototype.removeModel=function(u){return y(this,void 0,void 0,function(){var r=this;return w(this,function(t){var e;return u=(e=u).startsWith(bh.URL_SCHEME)?e.slice(bh.URL_SCHEME.length):e,[2,new Promise(function(a,s){var e=r.indexedDB.open("tensorflowjs",1);e.onupgradeneeded=function(){return yh(e)},e.onsuccess=function(){var r,n=e.result,t=n.transaction(mh,"readwrite"),o=t.objectStore(mh),i=o.get(u);i.onsuccess=function(){if(null==i.result)return n.close(),s(new Error("Cannot find model with path '"+u+"' in IndexedDB."));function e(){var t=(r=n.transaction(vh,"readwrite")).objectStore(vh).delete(u);t.onsuccess=function(){return a(i.result.modelArtifactsInfo)},t.onerror=function(t){return s(i.error)}}var t=o.delete(u);t.onsuccess=e,t.onerror=function(t){return e(),n.close(),s(i.error)}},i.onerror=function(t){return n.close(),s(i.error)},t.oncomplete=function(){null==r?n.close():r.oncomplete=function(){return n.close()}}},e.onerror=function(t){return s(e.error)}})]})})},kl=Ch,x.getBool("IS_BROWSER"))try{lh.registerManager(bh.URL_SCHEME,new kl)}catch{}var Eh="/",Sh="tensorflowjs_models",_h="info",Ih="model_topology",Rh="weight_specs",kh="weight_data",Th="model_metadata";function Ah(t){return{info:[Sh,t,_h].join(Eh),topology:[Sh,t,Ih].join(Eh),weightSpecs:[Sh,t,Rh].join(Eh),weightData:[Sh,t,kh].join(Eh),modelMetadata:[Sh,t,Th].join(Eh)}}function Dh(t){return x.getBool("IS_BROWSER")&&!Array.isArray(t)&&t.startsWith(Fh.URL_SCHEME)?(t=t.slice(Fh.URL_SCHEME.length),new Fh(t)):null}Nh.prototype.save=function(o){return y(this,void 0,void 0,function(){var e,r,n;return w(this,function(t){if(o.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");e=JSON.stringify(o.modelTopology),r=JSON.stringify(o.weightSpecs),n=sh(o);try{return this.LS.setItem(this.keys.info,JSON.stringify(n)),this.LS.setItem(this.keys.topology,e),this.LS.setItem(this.keys.weightSpecs,r),this.LS.setItem(this.keys.weightData,(t=>{if(nh)return Buffer.from(t).toString("base64");for(var e=new Uint8Array(t),r="",n=0,o=e.length;n<o;n++)r+=String.fromCharCode(e[n]);return btoa(r)})(o.weightData)),this.LS.setItem(this.keys.modelMetadata,JSON.stringify({format:o.format,generatedBy:o.generatedBy,convertedBy:o.convertedBy,userDefinedMetadata:o.userDefinedMetadata})),[2,{modelArtifactsInfo:n}]}catch{throw this.LS.removeItem(this.keys.info),this.LS.removeItem(this.keys.topology),this.LS.removeItem(this.keys.weightSpecs),this.LS.removeItem(this.keys.weightData),this.LS.removeItem(this.keys.modelMetadata),new Error("Failed to save model '"+this.modelPath+"' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes="+n.modelTopologyBytes+", weightSpecsBytes="+n.weightSpecsBytes+", weightDataBytes="+n.weightDataBytes+".")}return[2]})})},Nh.prototype.load=function(){return y(this,void 0,void 0,function(){var e,r;return w(this,function(t){if(null==(e=JSON.parse(this.LS.getItem(this.keys.info))))throw new Error("In local storage, there is no model with name '"+this.modelPath+"'");if("JSON"!==e.modelTopologyType)throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");if(e={},null==(r=JSON.parse(this.LS.getItem(this.keys.topology))))throw new Error("In local storage, the topology of model '"+this.modelPath+"' is missing.");if(e.modelTopology=r,null==(r=JSON.parse(this.LS.getItem(this.keys.weightSpecs))))throw new Error("In local storage, the weight specs of model '"+this.modelPath+"' are missing.");if(e.weightSpecs=r,null!=(r=this.LS.getItem(this.keys.modelMetadata))&&(r=JSON.parse(r),e.format=r.format,e.generatedBy=r.generatedBy,e.convertedBy=r.convertedBy,e.userDefinedMetadata=r.userDefinedMetadata),null==(r=this.LS.getItem(this.keys.weightData)))throw new Error("In local storage, the binary weight values of model '"+this.modelPath+"' are missing.");return e.weightData=(t=>{var e;if(nh)return(e=Buffer.from(t,"base64")).buffer.slice(e.byteOffset,e.byteOffset+e.byteLength);for(var r=atob(t),n=new Uint8Array(r.length),o=0;o<r.length;++o)n.set([r.charCodeAt(o)],o);return n.buffer})(r),[2,e]})})},Nh.URL_SCHEME="localstorage://";var Fh=Nh;function Nh(t){if(!x.getBool("IS_BROWSER")||"u"<typeof window||void 0===window.localStorage)throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,null==t||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=Ah(this.modelPath)}function Ph(){k(x.getBool("IS_BROWSER"),function(){return"Current environment is not a web browser"}),k("u"<typeof window||void 0!==window.localStorage,function(){return"Current browser does not appear to support localStorage"}),this.LS=window.localStorage}if(uh.registerSaveRouter(Dh),uh.registerLoadRouter(Dh),Ph.prototype.listModels=function(){return y(this,void 0,void 0,function(){var e,r,n,o,i,a;return w(this,function(t){for(e={},r=Sh+Eh,n=Eh+_h,o=0;o<this.LS.length;++o)(i=this.LS.key(o)).startsWith(r)&&i.endsWith(n)&&(a=(t=>{var e=t.split(Eh);if(e.length<3)throw new Error("Invalid key format: "+t);return e.slice(1,e.length-1).join(Eh)})(i),e[a]=JSON.parse(this.LS.getItem(i)));return[2,e]})})},Ph.prototype.removeModel=function(o){return y(this,void 0,void 0,function(){var r,n;return w(this,function(t){var e;if(o=(e=o).startsWith(Fh.URL_SCHEME)?e.slice(Fh.URL_SCHEME.length):e,r=Ah(o),null==this.LS.getItem(r.info))throw new Error("Cannot find model at path '"+o+"'");return n=JSON.parse(this.LS.getItem(r.info)),this.LS.removeItem(r.info),this.LS.removeItem(r.topology),this.LS.removeItem(r.weightSpecs),this.LS.removeItem(r.weightData),[2,n]})})},Tl=Ph,x.getBool("IS_BROWSER"))try{lh.registerManager(Fh.URL_SCHEME,new Tl)}catch{}function Mh(t){return new Promise(function(t){return setTimeout(t)}).then(t)}zh.prototype.save=function(i){return y(this,void 0,void 0,function(){var e,r,n,o;return w(this,function(t){switch(t.label){case 0:if("u"<typeof document)throw new Error("Browser downloads are not supported in this environment since `document` is not present");if(e=window.URL.createObjectURL(new Blob([i.weightData],{type:"application/octet-stream"})),i.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");return[3,1];case 1:return r=[{paths:["./"+this.weightDataFileName],weights:i.weightSpecs}],r={modelTopology:i.modelTopology,format:i.format,generatedBy:i.generatedBy,convertedBy:i.convertedBy,weightsManifest:r},r=window.URL.createObjectURL(new Blob([JSON.stringify(r)],{type:"application/json"})),(n=null==this.jsonAnchor?document.createElement("a"):this.jsonAnchor).download=this.modelTopologyFileName,n.href=r,[4,Mh(function(){return n.dispatchEvent(new MouseEvent("click"))})];case 2:return t.sent(),null==i.weightData?[3,4]:((o=null==this.weightDataAnchor?document.createElement("a"):this.weightDataAnchor).download=this.weightDataFileName,o.href=e,[4,Mh(function(){return o.dispatchEvent(new MouseEvent("click"))})]);case 3:t.sent(),t.label=4;case 4:return[2,{modelArtifactsInfo:sh(i)}]}})})},zh.URL_SCHEME="downloads://";var Oh=zh,Bh=(Lh.prototype.load=function(){return y(this,void 0,void 0,function(){var r,l,h=this;return w(this,function(t){return r=this.files[0],l=this.files.slice(1),[2,new Promise(function(u,c){var t=new FileReader;t.onload=function(t){var n=JSON.parse(t.target.result),o=n.modelTopology;if(null!=o){0===l.length&&u({modelTopology:o});var e,t=n.weightsManifest;if(null!=t){try{e=h.checkManifestAndWeightFiles(t,l)}catch(t){return void c(t)}var i=[],a=[],s=[];t.forEach(function(t){t.paths.forEach(function(t){a.push(t),s.push(null)}),i.push.apply(i,t.weights)}),t.forEach(function(t){t.paths.forEach(function(r){var t=new FileReader;t.onload=function(t){var t=t.target.result,e=a.indexOf(r);s[e]=t,-1===s.indexOf(null)&&u({modelTopology:o,weightSpecs:i,weightData:ih(s),format:n.format,generatedBy:n.generatedBy,convertedBy:n.convertedBy,userDefinedMetadata:n.userDefinedMetadata})},t.onerror=function(t){return c("Failed to weights data from file of path '"+r+"'.")},t.readAsArrayBuffer(e[r])})})}else c(new Error("weightManifest field is missing from file "+r.name))}else c(new Error("modelTopology field is missing from file "+r.name))},t.onerror=function(t){return c("Failed to read model topology and weights manifest JSON from file '"+r.name+"'. BrowserFiles supports loading Keras-style tf.Model artifacts only.")},t.readAsText(r)})]})})},Lh.prototype.checkManifestAndWeightFiles=function(t,r){for(var n=[],o=r.map(function(t){return ah(t.name)}),i={},e=0,a=t;e<a.length;e++)a[e].paths.forEach(function(t){var e=ah(t);if(-1!==n.indexOf(e))throw new Error("Duplicate file basename found in weights manifest: '"+e+"'");if(n.push(e),-1===o.indexOf(e))throw new Error("Weight file with basename '"+e+"' is not provided.");i[t]=r[o.indexOf(e)]});if(n.length!==r.length)throw new Error("Mismatch in the number of files in weights manifest ("+n.length+") and the number of weight files provided ("+r.length+").");return i},Lh);function Lh(t){if(null==t||t.length<1)throw new Error("When calling browserFiles, at least 1 file is required, but received "+t);this.files=t}function zh(t){if(!x.getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");null!=(t=t.startsWith(zh.URL_SCHEME)?t.slice(zh.URL_SCHEME.length):t)&&0!==t.length||(t="model"),this.modelTopologyFileName=t+".json",this.weightDataFileName=t+".weights.bin"}function Wh(r,n,o,i){k(null!=(a=r)&&Array.isArray(a)&&0<a.length,function(){return"promises must be a none empty array"}),t=o=o??0,e=i=i??1,k(0<=t&&t<=1,function(){return"Progress fraction must be in range [0, 1], but got startFraction "+t}),k(0<=e&&e<=1,function(){return"Progress fraction must be in range [0, 1], but got endFraction "+e}),k(t<=e,function(){return"startFraction must be no more than endFraction, but got startFraction "+t+" and endFraction "+e});var t,e,a,s=0;return Promise.all(r.map(function(t){return t.then(function(t){var e=o+ ++s/r.length*(i-o);return n(e),t}),t}))}function Uh(l,h){return y(this,void 0,void 0,function(){var e,r,n,o,i,a,s,u,c;return w(this,function(t){switch(t.label){case 0:return e=null==(h=null==h?{}:h).fetchFunc?x.platform.fetch:h.fetchFunc,r=l.map(function(t){return e(t,h.requestInit,{isBinary:!0})}),n=0,o=.5,null!=h.onProgress?[3,2]:[4,Promise.all(r)];case 1:return i=t.sent(),[3,4];case 2:return[4,Wh(r,h.onProgress,n,o)];case 3:i=t.sent(),t.label=4;case 4:return a=i.map(function(t){return t.arrayBuffer()}),s=.5,u=1,null!=h.onProgress?[3,6]:[4,Promise.all(a)];case 5:return c=t.sent(),[3,8];case 6:return[4,Wh(a,h.onProgress,s,u)];case 7:c=t.sent(),t.label=8;case 8:return[2,c]}})})}function Vh(i){var t=this;return function(d,o,f){return void 0===o&&(o=""),y(t,void 0,void 0,function(){var a,c,s,u,e,r,n,l,h,p;return w(this,function(t){switch(t.label){case 0:if(a=d.map(function(){return!1}),c={},s=null!=f?f.map(function(){return!1}):[],u=[],d.forEach(function(t,o){var i=0;t.weights.forEach(function(r){function n(){a[o]=!0,null==c[o]&&(c[o]=[]),c[o].push({manifestEntry:r,groupOffset:i,sizeBytes:e})}var t=("quantization"in r?r.quantization:r).dtype,e=eh[t]*F(r.shape);null!=f?f.forEach(function(t,e){t===r.name&&(n(),s[e]=!0)}):n(),u.push(r.name),i+=e})}),s.every(function(t){return t}))return r=a.reduce(function(t,e,r){return e&&t.push(r),t},[]),n=[],r.forEach(function(t){d[t].paths.forEach(function(t){t=o+(o.endsWith("/")?"":"/")+t;n.push(t)})}),[4,i(n)];throw e=f.filter(function(t,e){return!s[e]}),new Error("Could not find weights in manifest with names: "+e.join(", ")+`. 
Manifest JSON has weights with names: `+u.join(", ")+".");case 1:return l=t.sent(),h={},p=0,r.forEach(function(t){for(var e=d[t].paths.length,r=0,n=0;n<e;n++)r+=l[p+n].byteLength;for(var o=new ArrayBuffer(r),i=new Uint8Array(o),a=0,s=0;s<e;s++){var u=new Uint8Array(l[p+s]);i.set(u,a),a+=u.byteLength}c[t].forEach(function(t){var e,r=rh(o.slice(t.groupOffset,t.groupOffset+t.sizeBytes),[t.manifestEntry]);for(e in r)h[e]=r[e]}),p+=e}),[2,h]}})})}}uh.registerSaveRouter(function(t){return x.getBool("IS_BROWSER")&&!Array.isArray(t)&&t.startsWith(Oh.URL_SCHEME)?(t=t.slice(Oh.URL_SCHEME.length),new Oh(t=void 0===t?"model":t)):null}),Hh.prototype.save=function(n){return y(this,void 0,void 0,function(){var e,r;return w(this,function(t){switch(t.label){case 0:if(n.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");return(e=Object.assign({method:this.DEFAULT_METHOD},this.requestInit)).body=new FormData,r=[{paths:["./model.weights.bin"],weights:n.weightSpecs}],r={modelTopology:n.modelTopology,format:n.format,generatedBy:n.generatedBy,convertedBy:n.convertedBy,userDefinedMetadata:n.userDefinedMetadata,weightsManifest:r},e.body.append("model.json",new Blob([JSON.stringify(r)],{type:"application/json"}),"model.json"),null!=n.weightData&&e.body.append("model.weights.bin",new Blob([n.weightData],{type:"application/octet-stream"}),"model.weights.bin"),[4,this.fetch(this.path,e)];case 1:if((r=t.sent()).ok)return[2,{modelArtifactsInfo:sh(n),responses:[r]}];throw new Error("BrowserHTTPRequest.save() failed due to HTTP response status "+r.status+".")}})})},Hh.prototype.load=function(){return y(this,void 0,void 0,function(){var e,r,n,o,i,a,s,u,c,l;return w(this,function(t){switch(t.label){case 0:return[4,this.fetch(this.path,this.requestInit)];case 1:if(!(e=t.sent()).ok)throw new Error("Request to "+this.path+" failed with status code "+e.status+". Please verify this URL points to the model JSON of the model to load.");t.label=2;case 2:return t.trys.push([2,4,,5]),[4,e.json()];case 3:return r=t.sent(),[3,5];case 4:throw t.sent(),o="Failed to parse model JSON of response from "+this.path+".",this.path.endsWith(".pb")?o+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":o+=" Please make sure the server is serving valid JSON for this request.",new Error(o);case 5:if(n=r.modelTopology,o=r.weightsManifest,i=r.generatedBy,a=r.convertedBy,s=r.format,u=r.userDefinedMetadata,null==n&&null==o)throw new Error("The JSON from HTTP path "+this.path+" contains neither model topology or manifest for weights.");return null==o?[3,7]:[4,this.loadWeights(o)];case 6:l=t.sent(),c=l[0],l=l[1],t.label=7;case 7:return[2,{modelTopology:n,weightSpecs:c,weightData:l,userDefinedMetadata:u,generatedBy:i,convertedBy:a,format:s}]}})})},Hh.prototype.loadWeights=function(d){return y(this,void 0,void 0,function(){var o,i,a,s,u,c,l,h,p;return w(this,function(t){switch(t.label){case 0:for(p=Array.isArray(this.path)?this.path[1]:this.path,r=(e=p).lastIndexOf("/"),n=e.lastIndexOf("?"),p=[e.substring(0,r)+"/",r<n?e.substring(n):""],o=p[0],i=p[1],a=this.weightPathPrefix||o,s=[],u=0,c=d;u<c.length;u++)l=c[u],s.push.apply(s,l.weights);return h=[],d.forEach(function(t){t.paths.forEach(function(t){h.push(a+t+i)})}),[4,Uh(h,{requestInit:this.requestInit,fetchFunc:this.fetch,onProgress:this.onProgress})];case 1:return p=t.sent(),[2,[s,ih(p)]]}var e,r,n})})},Hh.URL_SCHEME_REGEX=/^https?:\/\//;var Gh=Hh;function Hh(t,e){if(this.DEFAULT_METHOD="POST",this.weightPathPrefix=(e=null==e?{}:e).weightPathPrefix,this.onProgress=e.onProgress,null!=e.fetchFunc?(k("function"==typeof e.fetchFunc,function(){return"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"}),this.fetch=e.fetchFunc):this.fetch=x.platform.fetch,k(null!=t&&0<t.length,function(){return"URL path for http must not be null, undefined or empty."}),Array.isArray(t)&&k(2===t.length,function(){return"URL paths for http must have a length of 2, (actual length is "+t.length+")."}),this.path=t,null!=e.requestInit&&null!=e.requestInit.body)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=e.requestInit||{}}function qh(t){return null!=t.match(Gh.URL_SCHEME_REGEX)}function jh(t,e){return!("u"<typeof fetch)&&(Array.isArray(t)?t.every(qh):qh(t))?Kh(t,{onProgress:e}):null}function Kh(t,e){return new Gh(t,e)}uh.registerSaveRouter(jh),uh.registerLoadRouter(jh),np.prototype.load=function(){return y(this,void 0,void 0,function(){return w(this,function(t){return[2,this.modelArtifacts]})})};var Xh,$h=np,Yh=(rp.prototype.save=function(e){return y(this,void 0,void 0,function(){return w(this,function(t){return[2,this.saveHandler(e)]})})},rp),Qh=Object.freeze({browserFiles:function(t){return new Bh(t)},browserHTTPRequest:Kh,concatenateArrayBuffers:ih,decodeWeights:rh,encodeWeights:function(s,u){return y(this,void 0,void 0,function(){var r,n,o,e,i,a=this;return w(this,function(t){switch(t.label){case 0:for(r=[],n=[],o=Array.isArray(s)?s.map(function(t){return t.name}):Object.keys(s),e=function(t){var e=o[t],c=Array.isArray(s)?s[t].tensor:s[e];if("float32"!==c.dtype&&"int32"!==c.dtype&&"bool"!==c.dtype&&"string"!==c.dtype)throw new Error("Unsupported dtype in weight '"+e+"': "+c.dtype);t={name:e,shape:c.shape,dtype:c.dtype};"string"===c.dtype?(e=new Promise(function(u){return y(a,void 0,void 0,function(){var e,r,n,o,i,a,s;return w(this,function(t){switch(t.label){case 0:return[4,c.bytes()];case 1:for(e=t.sent(),r=e.reduce(function(t,e){return t+e.length},0)+4*e.length,n=new Uint8Array(r),i=o=0;i<e.length;i++)a=e[i],s=new Uint8Array(new Uint32Array([a.length]).buffer),n.set(s,o),o+=4,n.set(a,o),o+=a.length;return u(n),[2]}})})}),n.push(e)):n.push(c.data()),null!=u&&(t.group=u),r.push(t)},i=0;i<o.length;++i)e(i);return[4,Promise.all(n)];case 1:return[2,{data:(t=>{if(null===t)throw new Error("Invalid input value: "+JSON.stringify(t));var e=0,r=[],n=(t.forEach(function(t){if(e+=t.byteLength,r.push(t.byteLength===t.buffer.byteLength?t:new t.constructor(t)),!(t instanceof Float32Array||t instanceof Int32Array||t instanceof Uint8Array))throw new Error("Unsupported TypedArray subtype: "+t.constructor.name)}),new Uint8Array(e)),o=0;return r.forEach(function(t){n.set(new Uint8Array(t.buffer),o),o+=t.byteLength}),n.buffer})(t.sent()),specs:r}]}})})},fromMemory:function(t,e,r,n){return 1===arguments.length?null!=t.modelTopology||null!=t.weightSpecs?new $h(t):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new $h({modelTopology:t})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new $h({modelTopology:t,weightSpecs:e,weightData:r,trainingConfig:n}))},getLoadHandlers:function(t,e){return uh.getLoadHandlers(t,e)},getModelArtifactsInfoForJSON:sh,getSaveHandlers:function(t){return uh.getSaveHandlers(t)},http:Kh,isHTTPScheme:qh,loadWeights:function(e,r,n,o){return void 0===r&&(r=""),y(this,void 0,void 0,function(){return w(this,function(t){return[2,Vh(function(t){return Uh(t,{requestInit:o})})(e,r,n)]})})},registerLoadRouter:function(t){return uh.registerLoadRouter(t)},registerSaveRouter:function(t){return uh.registerSaveRouter(t)},weightsLoaderFactory:Vh,withSaveHandler:function(t){return new Yh(t)},copyModel:function(e,r){return y(this,void 0,void 0,function(){return w(this,function(t){return[2,fh(e,r,!1)]})})},listModels:function(){return y(this,void 0,void 0,function(){var e,r,n,o,i,a;return w(this,function(t){switch(t.label){case 0:n=lh.getSchemes(),e={},r=0,n=n,t.label=1;case 1:return r<n.length?(o=n[r],[4,lh.getManager(o).listModels()]):[3,4];case 2:for(a in i=t.sent())e[o+ch+a]=i[a];t.label=3;case 3:return r++,[3,1];case 4:return[2,e]}})})},moveModel:function(e,r){return y(this,void 0,void 0,function(){return w(this,function(t){return[2,fh(e,r,!0)]})})},removeModel:function(r){return y(this,void 0,void 0,function(){var e;return w(this,function(t){return e=dh(r),[2,lh.getManager(e.scheme).removeModel(e.path)]})})}}),Rl=n({confusionMatrix_:function(t,e,r){var n=S(t,"labels","confusionMatrix"),o=S(e,"predictions","confusionMatrix"),t=(k(null==r||0<r&&Number.isInteger(r),function(){return"If provided, numClasses must be a positive integer, but got "+r}),k(1===n.rank,function(){return"Expected the rank of labels to be 1, but got "+n.rank}),k(1===o.rank,function(){return"Expected the rank of predictions to be 1, but got "+o.rank}),k(n.shape[0]===o.shape[0],function(){return"Mismatch in the number of examples: "+n.shape[0]+" vs. "+o.shape[0]+". Labels and predictions should have the same number of elements."}),k(0<r&&Number.isInteger(r),function(){return"numClasses is required to be a positive integer, but got "+r}),mn(n.asType("int32"),r)),e=mn(o.asType("int32"),r);return t.transpose().matMul(e).asType("int32")}}),Cl=(Object.freeze({confusionMatrix:Rl}),n({fromPixels_:function(t,e){if(4<(e=void 0===e?3:e))throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(null==t)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");var r=!1,n=!1,o=!1,i=!1,a=!1;if(t.data instanceof Uint8Array)r=!0;else if(typeof ImageData<"u"&&t instanceof ImageData)n=!0;else if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)o=!0;else if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement)i=!0;else{if(null==t.getContext)throw new Error("pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was "+t.constructor.name);a=!0}if(o&&t.readyState<2)throw new Error("The video element has not loaded data yet. Please wait for `loadeddata` event on the <video> element.");if(null!=Z("FromPixels",E.backendName))return E.runKernel("FromPixels",{pixels:t},{numChannels:e});var s,u=o?[t.videoWidth,t.videoHeight]:[t.width,t.height],c=u[0],u=u[1];if(a?s=t.getContext("2d").getImageData(0,0,c,u).data:n||r?s=t.data:(i||o)&&((Xh=null==Xh?document.createElement("canvas").getContext("2d"):Xh).canvas.width=c,Xh.canvas.height=u,Xh.drawImage(t,0,0,c,u),s=Xh.getImageData(0,0,c,u).data),4===e)h=new Int32Array(s);else for(var l=c*u,h=new Int32Array(l*e),p=0;p<l;p++)for(var d=0;d<e;++d)h[p*e+d]=s[4*p+d];return Vr(h,[u,c,e],"int32")}})),Jh=Object.freeze({toPixels:function(x,b){return y(this,void 0,void 0,function(){var e,r,n,o,i,a,s,u,c,l,h,p,d,f,v,m,g,y;return w(this,function(t){switch(t.label){case 0:if(e=S(x,"img","toPixels"),2!==(e=x instanceof re?e:e.toInt()).rank&&3!==e.rank)throw new Error("toPixels only supports rank 2 or 3 tensors, got rank "+e.rank+".");if(u=e.shape.slice(0,2),r=u[0],n=u[1],4<(o=2===e.rank?1:e.shape[2])||2===o)throw new Error("toPixels only supports depth of size 1, 3 or 4 but got "+o);return[4,e.data()];case 1:return i=t.sent(),a=e.min(),s=e.max(),[4,Promise.all([a.data(),s.data()])];case 2:if(u=t.sent(),g=u[0],y=u[1],g=g[0],y=y[0],a.dispose(),s.dispose(),"float32"===e.dtype){if(g<0||1<y)throw new Error("Tensor values for a float32 Tensor must be in the range [0 - 1] but got range ["+g+" - "+y+"].")}else{if("int32"!==e.dtype)throw new Error("Unsupported type for toPixels: "+e.dtype+". Please use float32 or int32 tensors.");if(g<0||255<y)throw new Error("Tensor values for a int32 Tensor must be in the range [0 - 255] but got range ["+g+" - "+y+"].")}for(c="float32"===e.dtype?255:1,l=new Uint8ClampedArray(n*r*4),h=0;h<r*n;++h)v=f=d=p=void 0,1===o?(p=i[h]*c,d=i[h]*c,f=i[h]*c,v=255):3===o?(p=i[3*h]*c,d=i[3*h+1]*c,f=i[3*h+2]*c,v=255):4===o&&(p=i[4*h]*c,d=i[4*h+1]*c,f=i[4*h+2]*c,v=i[4*h+3]*c),l[0+(m=4*h)]=Math.round(p),l[1+m]=Math.round(d),l[2+m]=Math.round(f),l[3+m]=Math.round(v);return null!=b&&(b.width=n,b.height=r,g=b.getContext("2d"),y=new ImageData(l,n,r),g.putImageData(y,0,0)),e!==x&&e.dispose(),[2,l]}})})},fromPixels:Cl}),ll=(ep.prototype.getClassName=function(){return this.constructor.className},ep.fromConfig=function(t,e){return new t(e)},ep),Zh=(tp.getMap=function(){return tp.instance=null==tp.instance?new tp:tp.instance},tp.register=function(t){tp.getMap().classNameMap[t.className]=[t,t.fromConfig]},tp);function tp(){this.classNameMap={}}function ep(){}function rp(t){this.saveHandler=t}function np(t){this.modelArtifacts=t}function op(t){k(null!=t.className,function(){return"Class being registered does not have the static className property defined."}),k("string"==typeof t.className,function(){return"className is required to be a string, but got type "+typeof t.className}),k(0<t.className.length,function(){return"Class being registered has an empty-string as its className, which is disallowed."}),Zh.register(t)}function ip(){return 32===E.backend.floatPrecision()?.001:.1}function ap(t,e,r){var n=!0;if((St(t)||St(e))&&(n=!1),n=St(t)&&St(e)?!0:n){var n=t.constructor.name,o=e.constructor.name;if(n!==o)throw new Error("Arrays are of different type. Actual: "+n+". Expected: "+o)}if(Array.isArray(t)&&Array.isArray(e)){n=Cr(t),o=Cr(e);if(!lt(n,o))throw new Error("Arrays have different shapes. Actual: ["+n+"]. Expected: ["+o+"]")}var i=St(t)?t:ct(t),a=St(e)?e:ct(e);if(i.length!==a.length)throw new Error("Arrays have different lengths actual: "+i.length+" vs expected: "+a.length+`.
Actual:   `+i+`.
Expected: `+a+".");for(var s=0;s<a.length;++s){var u=i[s],c=a[s];if(!r(u,c))throw new Error("Arrays differ: actual["+s+"] = "+u+", expected["+s+"] = "+c+`.
Actual:   `+i+`.
Expected: `+a+".")}}function sp(t,e,r){return!isFinite(t)&&!isFinite(e)||!(isNaN(t)||isNaN(e)||Math.abs(t-e)>r)}Object.freeze({Serializable:ll,SerializationMap:Zh,registerClass:op}),Object.freeze({TEST_EPSILON_FLOAT16:.1,expectArraysClose:function(t,e,r){return null==r&&(r=ip()),ap(t,e,function(t,e){return sp(t,e,r)})},testEpsilon:ip,expectPromiseToFail:function(t,e){t().then(function(){return e.fail()},function(){return e()})},expectArraysEqual:function(t,e){var r="string"==typeof e||"number"==typeof e||"boolean"==typeof e?[e]:e;return Rt(t)||Rt(t[0])||Rt(e)||Rt(e[0])?ap(t,r,function(t,e){return t==e}):ap(t,e,function(t,e){return sp(t,e,0)})},expectNumbersClose:function(t,e,r){if(!sp(t,e,r=null==r?ip():r))throw new Error("Numbers differ: actual === "+t+", expected === "+e)},expectValuesInRange:function(t,e,r){for(var n=0;n<t.length;n++)if(t[n]<e||t[n]>r)throw new Error("Value out of range:"+t[n]+" low: "+e+", high: "+r)},expectArrayBuffersEqual:function(t,e){expect(new Float32Array(t)).toEqual(new Float32Array(e))}}),Object.freeze({gpgpu_util:na,webgl_util:yr,forceHalfFloat:function(){x.set("WEBGL_FORCE_F16_TEXTURES",!0)},MathBackendWebGL:ds,setWebGLContext:_e,GPGPUContext:oa}),K(cp,up=ll),cp.prototype.minimize=function(t,e,r){void 0===e&&(e=!1);var t=this.computeGradients(t,r),n=t.value,o=t.grads;return null!=r?(t=r.map(function(t){return{name:t.name,tensor:o[t.name]}}),this.applyGradients(t)):this.applyGradients(o),br(o),e?n:(n.dispose(),null)},Object.defineProperty(cp.prototype,"iterations",{get:function(){return null==this.iterations_&&(this.iterations_=0),this.iterations_},enumerable:!0,configurable:!0}),cp.prototype.incrementIterations=function(){this.iterations_=this.iterations+1},cp.prototype.computeGradients=function(t,e){var r=e;if(k(Dt(t),function(){return"The f passed in variableGrads(f) must be a function"}),k(null==r||Array.isArray(r)&&r.every(function(t){return t instanceof ie}),function(){return"The varList passed in variableGrads(f, varList) must be an array of variables"}),!(e=null!=r))for(var n in r=[],E.registeredVariables)r.push(E.registeredVariables[n]);var e=e?r.filter(function(t){return!t.trainable}):null,o=r.length,i=(k(0<(r=r.filter(function(t){return t.trainable})).length,function(){return"variableGrads() expects at least one of the input variables to be trainable, but none of the "+o+" variables is trainable."}),(t=E.gradients(t,r,null,!0)).value),a=t.grads,s=(k(a.some(function(t){return null!=t}),function(){return"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."}),k(0===i.rank,function(){return"The f passed in variableGrads(f) must return a scalar, but it returned a rank-"+i.rank+" tensor"}),{});return r.forEach(function(t,e){null!=a[e]&&(s[t.name]=a[e])}),e?.forEach(function(t){return s[t.name]=null}),{value:i,grads:s}},cp.prototype.dispose=function(){null!=this.iterations_&&br(this.iterations_)},cp.prototype.saveIterations=function(){return y(this,void 0,void 0,function(){return w(this,function(t){return null==this.iterations_&&(this.iterations_=0),[2,{name:"iter",tensor:T(this.iterations_,"int32")}]})})},cp.prototype.getWeights=function(){return y(this,void 0,void 0,function(){return w(this,function(t){throw new Error("getWeights() is not implemented for this optimizer yet.")})})},cp.prototype.setWeights=function(t){return y(this,void 0,void 0,function(){return w(this,function(t){throw new Error("setWeights() is not implemented for this optimizer class "+this.getClassName())})})},cp.prototype.extractIterations=function(r){return y(this,void 0,void 0,function(){var e;return w(this,function(t){switch(t.label){case 0:return e=this,[4,r[0].tensor.data()];case 1:return e.iterations_=t.sent()[0],[2,r.slice(1)]}})})};var up,Al=cp;function cp(){return null!==up&&up.apply(this,arguments)||this}Object.defineProperty(Al,Symbol.hasInstance,{value:function(t){return null!=t.minimize&&null!=t.computeGradients&&null!=t.applyGradients}}),K(hp,lp=Al),hp.prototype.applyGradients=function(r){var s=this;(Array.isArray(r)?r.map(function(t){return t.name}):Object.keys(r)).forEach(function(t,e){var n,o,i=E.registeredVariables[t],a=(null==s.accumulatedGrads[e]&&(s.accumulatedGrads[e]={originalName:t+"/accum_grad",variable:R(function(){return h(i).variable(!1)})}),null==s.accumulatedUpdates[e]&&(s.accumulatedUpdates[e]={originalName:t+"/accum_var",variable:R(function(){return h(i).variable(!1)})}),Array.isArray(r)?r[e].tensor:r[t]);null!=a&&(n=s.accumulatedGrads[e].variable,o=s.accumulatedUpdates[e].variable,R(function(){var t=n.mul(s.rho).add(a.square().mul(1-s.rho)),e=o.add(s.epsilon).sqrt().div(n.add(s.epsilon).sqrt()).mul(a),r=o.mul(s.rho).add(e.square().mul(1-s.rho)),t=(n.assign(t),o.assign(r),e.mul(-s.learningRate).add(i));i.assign(t)}))}),this.incrementIterations()},hp.prototype.dispose=function(){null!=this.accumulatedUpdates&&(br(this.accumulatedGrads.map(function(t){return t.variable})),br(this.accumulatedUpdates.map(function(t){return t.variable})))},hp.prototype.getWeights=function(){return y(this,void 0,void 0,function(){var e;return w(this,function(t){switch(t.label){case 0:return e=this.accumulatedGrads.concat(this.accumulatedUpdates),[4,this.saveIterations()];case 1:return[2,[t.sent()].concat(e.map(function(t){return{name:t.originalName,tensor:t.variable}}))]}})})},hp.prototype.setWeights=function(r){return y(this,void 0,void 0,function(){var e;return w(this,function(t){switch(t.label){case 0:return[4,this.extractIterations(r)];case 1:return r=t.sent(),e=r.length/2,this.accumulatedGrads=r.slice(0,e).map(function(t){return{originalName:t.name,variable:t.tensor.variable(!1)}}),this.accumulatedUpdates=r.slice(e,2*e).map(function(t){return{originalName:t.name,variable:t.tensor.variable(!1)}}),[2]}})})},hp.prototype.getConfig=function(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}},hp.fromConfig=function(t,e){return new t(e.learningRate,e.rho,e.epsilon)},hp.className="Adadelta";var lp,Rc=hp;function hp(t,e,r){void 0===r&&(r=null);var n=lp.call(this)||this;return n.learningRate=t,n.rho=e,n.epsilon=r,n.accumulatedGrads=[],n.accumulatedUpdates=[],null==r&&(n.epsilon=E.backend.epsilon()),n}op(Rc),K(dp,pp=Al),dp.prototype.applyGradients=function(i){var a=this;(Array.isArray(i)?i.map(function(t){return t.name}):Object.keys(i)).forEach(function(t,e){var r,n=E.registeredVariables[t],o=(null==a.accumulatedGrads[e]&&(a.accumulatedGrads[e]={originalName:t+"/accumulator",variable:R(function(){return qr(n.shape,a.initialAccumulatorValue).variable(!1)})}),Array.isArray(i)?i[e].tensor:i[t]);null!=o&&(r=a.accumulatedGrads[e].variable,R(function(){var t=r.add(o.square()),t=(r.assign(t),o.div(t.add(E.backend.epsilon()).sqrt()).mul(-a.learningRate).add(n));n.assign(t)}))}),this.incrementIterations()},dp.prototype.dispose=function(){null!=this.accumulatedGrads&&br(this.accumulatedGrads.map(function(t){return t.variable}))},dp.prototype.getWeights=function(){return y(this,void 0,void 0,function(){return w(this,function(t){switch(t.label){case 0:return[4,this.saveIterations()];case 1:return[2,[t.sent()].concat(this.accumulatedGrads.map(function(t){return{name:t.originalName,tensor:t.variable}}))]}})})},dp.prototype.setWeights=function(e){return y(this,void 0,void 0,function(){return w(this,function(t){switch(t.label){case 0:return[4,this.extractIterations(e)];case 1:return e=t.sent(),this.accumulatedGrads=e.map(function(t){return{originalName:t.name,variable:t.tensor.variable(!1)}}),[2]}})})},dp.prototype.getConfig=function(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}},dp.fromConfig=function(t,e){return new t(e.learningRate,e.initialAccumulatorValue)},dp.className="Adagrad";var pp,Tc=dp;function dp(t,e){void 0===e&&(e=.1);var r=pp.call(this)||this;return r.learningRate=t,r.initialAccumulatorValue=e,r.accumulatedGrads=[],r}op(Tc),K(vp,fp=Al),vp.prototype.applyGradients=function(c){var l=this,t=Array.isArray(c)?c.map(function(t){return t.name}):Object.keys(c);R(function(){var s=Mu(1,l.accBeta1),u=Mu(1,l.accBeta2);t.forEach(function(t,e){var r,n,o,i,a=E.registeredVariables[t],t=(null==l.accumulatedFirstMoment[e]&&(l.accumulatedFirstMoment[e]={originalName:t+"/m",variable:R(function(){return h(a).variable(!1)})}),null==l.accumulatedSecondMoment[e]&&(l.accumulatedSecondMoment[e]={originalName:t+"/v",variable:R(function(){return h(a).variable(!1)})}),Array.isArray(c)?c[e].tensor:c[t]);null!=t&&(i=l.accumulatedFirstMoment[e].variable,e=l.accumulatedSecondMoment[e].variable,r=i.mul(l.beta1).add(t.mul(1-l.beta1)),t=e.mul(l.beta2).add(t.square().mul(1-l.beta2)),n=r.div(s),o=t.div(u),i.assign(r),e.assign(t),i=n.div(o.sqrt().add(l.epsilon)).mul(-l.learningRate).add(a),a.assign(i))}),l.accBeta1.assign(l.accBeta1.mul(l.beta1)),l.accBeta2.assign(l.accBeta2.mul(l.beta2))}),this.incrementIterations()},vp.prototype.dispose=function(){this.accBeta1.dispose(),this.accBeta2.dispose(),null!=this.accumulatedFirstMoment&&br(this.accumulatedFirstMoment.map(function(t){return t.variable})),null!=this.accumulatedSecondMoment&&br(this.accumulatedSecondMoment.map(function(t){return t.variable}))},vp.prototype.getWeights=function(){return y(this,void 0,void 0,function(){var e;return w(this,function(t){switch(t.label){case 0:return e=this.accumulatedFirstMoment.concat(this.accumulatedSecondMoment),[4,this.saveIterations()];case 1:return[2,[t.sent()].concat(e.map(function(t){return{name:t.originalName,tensor:t.variable}}))]}})})},vp.prototype.setWeights=function(n){return y(this,void 0,void 0,function(){var e,r=this;return w(this,function(t){switch(t.label){case 0:return[4,this.extractIterations(n)];case 1:return n=t.sent(),R(function(){r.accBeta1.assign(Fu(r.beta1,r.iterations_+1)),r.accBeta2.assign(Fu(r.beta2,r.iterations_+1))}),e=n.length/2,this.accumulatedFirstMoment=n.slice(0,e).map(function(t){return{originalName:t.name,variable:t.tensor.variable(!1)}}),this.accumulatedSecondMoment=n.slice(e,2*e).map(function(t){return{originalName:t.name,variable:t.tensor.variable(!1)}}),[2]}})})},vp.prototype.getConfig=function(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}},vp.fromConfig=function(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon)},vp.className="Adam";var fp,Ac=vp;function vp(t,e,r,n){void 0===n&&(n=null);var o=fp.call(this)||this;return o.learningRate=t,o.beta1=e,o.beta2=r,o.epsilon=n,o.accumulatedFirstMoment=[],o.accumulatedSecondMoment=[],R(function(){o.accBeta1=T(e).variable(),o.accBeta2=T(r).variable()}),null==n&&(o.epsilon=E.backend.epsilon()),o}op(Ac),K(gp,mp=Al),gp.prototype.applyGradients=function(u){var c=this,t=Array.isArray(u)?u.map(function(t){return t.name}):Object.keys(u);R(function(){var a=Mu(1,c.accBeta1),s=bu(-c.learningRate,c.iteration.mul(c.decay).add(1));t.forEach(function(t,e){var r,n,o,i=E.registeredVariables[t],t=(null==c.accumulatedFirstMoment[e]&&(c.accumulatedFirstMoment[e]={originalName:t+"/m",variable:h(i).variable(!1)}),null==c.accumulatedWeightedInfNorm[e]&&(c.accumulatedWeightedInfNorm[e]={originalName:t+"/v",variable:h(i).variable(!1)}),Array.isArray(u)?u[e].tensor:u[t]);null!=t&&(r=c.accumulatedFirstMoment[e].variable,e=c.accumulatedWeightedInfNorm[e].variable,n=r.mul(c.beta1).add(t.mul(1-c.beta1)),o=e.mul(c.beta2),t=t.abs(),o=o.maximum(t),r.assign(n),e.assign(o),t=s.div(a).mul(n.div(o.add(c.epsilon))).add(i),i.assign(t))}),c.iteration.assign(c.iteration.add(1)),c.accBeta1.assign(c.accBeta1.mul(c.beta1))}),this.incrementIterations()},gp.prototype.dispose=function(){this.accBeta1.dispose(),this.iteration.dispose(),null!=this.accumulatedFirstMoment&&br(this.accumulatedFirstMoment.map(function(t){return t.variable})),null!=this.accumulatedWeightedInfNorm&&br(this.accumulatedWeightedInfNorm.map(function(t){return t.variable}))},gp.prototype.getWeights=function(){return y(this,void 0,void 0,function(){return w(this,function(t){throw new Error("getWeights() is not implemented for Adamax yet.")})})},gp.prototype.setWeights=function(t){return y(this,void 0,void 0,function(){return w(this,function(t){throw new Error("setWeights() is not implemented for Adamax yet.")})})},gp.prototype.getConfig=function(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}},gp.fromConfig=function(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon,e.decay)},gp.className="Adamax";var mp,Fc=gp;function gp(t,e,r,n,o){void 0===n&&(n=null),void 0===o&&(o=0);var i=mp.call(this)||this;return i.learningRate=t,i.beta1=e,i.beta2=r,i.epsilon=n,i.decay=o,i.accumulatedFirstMoment=[],i.accumulatedWeightedInfNorm=[],R(function(){i.iteration=T(0).variable(),i.accBeta1=T(e).variable()}),null==n&&(i.epsilon=E.backend.epsilon()),i}op(Fc),K(xp,yp=Al),xp.prototype.applyGradients=function(o){var i=this;(Array.isArray(o)?o.map(function(t){return t.name}):Object.keys(o)).forEach(function(t,e){var r,n=Array.isArray(o)?o[e].tensor:o[t];null!=n&&(r=E.registeredVariables[t],R(function(){var t=i.c.mul(n).add(r);r.assign(t)}))}),this.incrementIterations()},xp.prototype.setLearningRate=function(t){this.learningRate=t,null!=this.c&&this.c.dispose(),this.c=(t=T(-t),E.keep(t))},xp.prototype.dispose=function(){this.c.dispose()},xp.prototype.getWeights=function(){return y(this,void 0,void 0,function(){return w(this,function(t){switch(t.label){case 0:return[4,this.saveIterations()];case 1:return[2,[t.sent()]]}})})},xp.prototype.setWeights=function(e){return y(this,void 0,void 0,function(){return w(this,function(t){switch(t.label){case 0:return[4,this.extractIterations(e)];case 1:if(0!==(e=t.sent()).length)throw new Error("SGD optimizer does not have settable weights.");return[2]}})})},xp.prototype.getConfig=function(){return{learningRate:this.learningRate}},xp.fromConfig=function(t,e){return new t(e.learningRate)},xp.className="SGD";var yp,gs=xp;function xp(t){var e=yp.call(this)||this;return e.learningRate=t,e.setLearningRate(t),e}op(gs),K(wp,bp=gs),wp.prototype.applyGradients=function(i){var a=this;(Array.isArray(i)?i.map(function(t){return t.name}):Object.keys(i)).forEach(function(t,e){var r=E.registeredVariables[t],n=(null==a.accumulations[e]&&(a.accumulations[e]={originalName:t+"/momentum",variable:R(function(){return h(r).variable(!1)})}),a.accumulations[e].variable),o=Array.isArray(i)?i[e].tensor:i[t];null!=o&&R(function(){var t=a.m.mul(n).add(o),e=(a.useNesterov?a.c.mul(o.add(t.mul(a.m))):a.c.mul(t)).add(r);n.assign(t),r.assign(e)})}),this.incrementIterations()},wp.prototype.dispose=function(){this.m.dispose(),null!=this.accumulations&&br(this.accumulations.map(function(t){return t.variable}))},wp.prototype.setMomentum=function(t){this.momentum=t},wp.prototype.getWeights=function(){return y(this,void 0,void 0,function(){return w(this,function(t){switch(t.label){case 0:return[4,this.saveIterations()];case 1:return[2,[t.sent()].concat(this.accumulations.map(function(t){return{name:t.originalName,tensor:t.variable}}))]}})})},wp.prototype.setWeights=function(e){return y(this,void 0,void 0,function(){return w(this,function(t){switch(t.label){case 0:return[4,this.extractIterations(e)];case 1:return e=t.sent(),this.accumulations=e.map(function(t){return{originalName:t.name,variable:t.tensor.variable(!1)}}),[2]}})})},wp.prototype.getConfig=function(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}},wp.fromConfig=function(t,e){return new t(e.learningRate,e.momentum,e.useNesterov)},wp.className="Momentum";var bp,ys=wp;function wp(t,e,r){void 0===r&&(r=!1);var n=bp.call(this,t)||this;return n.learningRate=t,n.momentum=e,n.useNesterov=r,n.accumulations=[],n.m=T(n.momentum),n}op(ys),K(Ep,Cp=Al),Ep.prototype.applyGradients=function(e){var c=this;(Array.isArray(e)?e.map(function(t){return t.name}):Object.keys(e)).forEach(function(t,o){var i,a,s=E.registeredVariables[t],u=(null==c.accumulatedMeanSquares[o]&&(c.accumulatedMeanSquares[o]={originalName:t+"/rms",variable:R(function(){return h(s).variable(!1)})}),null==c.accumulatedMoments[o]&&(c.accumulatedMoments[o]={originalName:t+"/momentum",variable:R(function(){return h(s).variable(!1)})}),null==c.accumulatedMeanGrads[o]&&c.centered&&(c.accumulatedMeanGrads[o]={originalName:t+"/mg",variable:R(function(){return h(s).variable(!1)})}),Array.isArray(e)?e[o].tensor:e[t]);null!=u&&(i=c.accumulatedMeanSquares[o].variable,a=c.accumulatedMoments[o].variable,R(function(){var t,e,r=i.mul(c.decay).add(u.square().mul(1-c.decay)),n=(c.centered?(t=(n=c.accumulatedMeanGrads[o].variable).mul(c.decay).add(u.mul(1-c.decay)),e=a.mul(c.momentum).add(u.mul(c.learningRate).div(r.sub(t.square().add(c.epsilon)).sqrt())),i.assign(r),n.assign(t)):(r=i.mul(c.decay).add(u.square().mul(1-c.decay)),e=a.mul(c.momentum).add(u.mul(c.learningRate).div(r.add(c.epsilon).sqrt())),i.assign(r)),a.assign(e),s.sub(e));s.assign(n)}))}),this.incrementIterations()},Ep.prototype.dispose=function(){null!=this.accumulatedMeanSquares&&br(this.accumulatedMeanSquares.map(function(t){return t.variable})),null!=this.accumulatedMeanGrads&&this.centered&&br(this.accumulatedMeanGrads.map(function(t){return t.variable})),null!=this.accumulatedMoments&&br(this.accumulatedMoments.map(function(t){return t.variable}))},Ep.prototype.getWeights=function(){return y(this,void 0,void 0,function(){var e;return w(this,function(t){switch(t.label){case 0:return e=this.accumulatedMeanSquares.concat(this.accumulatedMoments),this.centered&&e.push.apply(e,this.accumulatedMeanGrads),[4,this.saveIterations()];case 1:return[2,[t.sent()].concat(e.map(function(t){return{name:t.originalName,tensor:t.variable}}))]}})})},Ep.prototype.setWeights=function(r){return y(this,void 0,void 0,function(){var e;return w(this,function(t){switch(t.label){case 0:return[4,this.extractIterations(r)];case 1:return r=t.sent(),e=this.centered?r.length/3:r.length/2,this.accumulatedMeanSquares=r.slice(0,e).map(function(t){return{originalName:t.name,variable:t.tensor.variable(!1)}}),this.accumulatedMoments=r.slice(e,2*e).map(function(t){return{originalName:t.name,variable:t.tensor.variable(!1)}}),this.centered&&(this.accumulatedMeanGrads=r.slice(2*e,3*e).map(function(t){return{originalName:t.name,variable:t.tensor.variable(!1)}})),[2]}})})},Ep.prototype.getConfig=function(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}},Ep.fromConfig=function(t,e){return new t(e.learningRate,e.decay,e.momentum,e.epsilon,e.centered)},Ep.className="RMSProp";var Cp,xs=Ep;function Ep(t,e,r,n,o){void 0===e&&(e=.9),void 0===r&&(r=0),void 0===n&&(n=null),void 0===o&&(o=!1);var i=Cp.call(this)||this;if(i.learningRate=t,i.decay=e,i.momentum=r,i.epsilon=n,i.accumulatedMeanSquares=[],i.accumulatedMoments=[],i.accumulatedMeanGrads=[],i.centered=o,null==n&&(i.epsilon=E.backend.epsilon()),null==t)throw new Error("learningRate for RMSPropOptimizer must be defined.");return i}op(xs),re.prototype.squaredDifference=function(t){return ms(this,t)};var u=Sl,Sp=function(t,e){return(Sp=Object.setPrototypeOf||({__proto__:[]}instanceof Array?function(t,e){t.__proto__=e}:function(t,e){for(var r in e)e.hasOwnProperty(r)&&(t[r]=e[r])}))(t,e)};function p(t,e){function r(){this.constructor=t}Sp(t,e),t.prototype=null===e?Object.create(e):(r.prototype=e.prototype,new r)}var _p=function(){return(_p=Object.assign||function(t){for(var e,r=1,n=arguments.length;r<n;r++)for(var o in e=arguments[r])Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t}).apply(this,arguments)};function D(t,a,s,u){return new(s=s||Promise)(function(r,e){function n(t){try{i(u.next(t))}catch(t){e(t)}}function o(t){try{i(u.throw(t))}catch(t){e(t)}}function i(t){var e;t.done?r(t.value):((e=t.value)instanceof s?e:new s(function(t){t(e)})).then(n,o)}i((u=u.apply(t,a||[])).next())})}function N(n,o){var i,a,s,u={label:0,sent:function(){if(1&s[0])throw s[1];return s[1]},trys:[],ops:[]},t={next:e(0),throw:e(1),return:e(2)};return"function"==typeof Symbol&&(t[Symbol.iterator]=function(){return this}),t;function e(r){return function(t){var e=[r,t];if(i)throw new TypeError("Generator is already executing.");for(;u;)try{if(i=1,a&&(s=2&e[0]?a.return:e[0]?a.throw||((s=a.return)&&s.call(a),0):a.next)&&!(s=s.call(a,e[1])).done)return s;switch(a=0,(e=s?[2&e[0],s.value]:e)[0]){case 0:case 1:s=e;break;case 4:return u.label++,{value:e[1],done:!1};case 5:u.label++,a=e[1],e=[0];continue;case 7:e=u.ops.pop(),u.trys.pop();continue;default:if(!(s=0<(s=u.trys).length&&s[s.length-1])&&(6===e[0]||2===e[0])){u=0;continue}if(3===e[0]&&(!s||e[1]>s[0]&&e[1]<s[3]))u.label=e[1];else if(6===e[0]&&u.label<s[1])u.label=s[1],s=e;else{if(!(s&&u.label<s[2])){s[2]&&u.ops.pop(),u.trys.pop();continue}u.label=s[2],u.ops.push(e)}}e=o.call(n,u)}catch(t){e=[6,t],a=0}finally{i=s=0}if(5&e[0])throw e[1];return{value:e[0]?e[1]:void 0,done:!0}}}}function Ip(){for(var t=0,e=0,r=arguments.length;e<r;e++)t+=arguments[e].length;for(var n=Array(t),o=0,e=0;e<r;e++)for(var i=arguments[e],a=0,s=i.length;a<s;a++,o++)n[o]=i[a];return n}Object.defineProperty(kp.prototype,"width",{get:function(){return this._width},enumerable:!0,configurable:!0}),Object.defineProperty(kp.prototype,"height",{get:function(){return this._height},enumerable:!0,configurable:!0}),kp.prototype.reverse=function(){return new kp(1/this.width,1/this.height)};var Rp=kp;function kp(t,e){if(!Op(t)||!Op(e))throw new Error("Dimensions.constructor - expected width and height to be valid numbers, instead have "+JSON.stringify({width:t,height:e}));this._width=t,this._height=e}function Tp(t,e){return t instanceof re&&t.shape.length===e}function Ap(t){return Tp(t,3)}function Dp(t){return Tp(t,4)}function Fp(t){return t%2==0}function Np(t){return t&&t.width&&t.height}function Pp(t){return t.reduce(function(t,e){return t.add(e)},new P(0,0)).div(new P(t.length,t.length))}function Mp(t,r,n){return Array(t).fill(0).map(function(t,e){return r+e*n})}function Op(t){return!!t&&t!==1/0&&t!==-1/0&&!isNaN(t)||0===t}function Bp(t){return Op(t)&&0<=t&&t<=1}Object.defineProperty(Lp.prototype,"x",{get:function(){return this._x},enumerable:!0,configurable:!0}),Object.defineProperty(Lp.prototype,"y",{get:function(){return this._y},enumerable:!0,configurable:!0}),Lp.prototype.add=function(t){return new Lp(this.x+t.x,this.y+t.y)},Lp.prototype.sub=function(t){return new Lp(this.x-t.x,this.y-t.y)},Lp.prototype.mul=function(t){return new Lp(this.x*t.x,this.y*t.y)},Lp.prototype.div=function(t){return new Lp(this.x/t.x,this.y/t.y)},Lp.prototype.abs=function(){return new Lp(Math.abs(this.x),Math.abs(this.y))},Lp.prototype.magnitude=function(){return Math.sqrt(Math.pow(this.x,2)+Math.pow(this.y,2))},Lp.prototype.floor=function(){return new Lp(Math.floor(this.x),Math.floor(this.y))};var P=Lp;function Lp(t,e){this._x=t,this._y=e}d.isRect=function(t){return!!t&&[t.x,t.y,t.width,t.height].every(Op)},d.assertIsValidBox=function(t,e,r){if(void 0===r&&(r=!1),!d.isRect(t))throw new Error(e+" - invalid box: "+JSON.stringify(t)+", expected object with properties x, y, width, height");if(!r&&(t.width<0||t.height<0))throw new Error(e+" - width ("+t.width+") and height ("+t.height+") must be positive numbers")},Object.defineProperty(d.prototype,"x",{get:function(){return this._x},enumerable:!0,configurable:!0}),Object.defineProperty(d.prototype,"y",{get:function(){return this._y},enumerable:!0,configurable:!0}),Object.defineProperty(d.prototype,"width",{get:function(){return this._width},enumerable:!0,configurable:!0}),Object.defineProperty(d.prototype,"height",{get:function(){return this._height},enumerable:!0,configurable:!0}),Object.defineProperty(d.prototype,"left",{get:function(){return this.x},enumerable:!0,configurable:!0}),Object.defineProperty(d.prototype,"top",{get:function(){return this.y},enumerable:!0,configurable:!0}),Object.defineProperty(d.prototype,"right",{get:function(){return this.x+this.width},enumerable:!0,configurable:!0}),Object.defineProperty(d.prototype,"bottom",{get:function(){return this.y+this.height},enumerable:!0,configurable:!0}),Object.defineProperty(d.prototype,"area",{get:function(){return this.width*this.height},enumerable:!0,configurable:!0}),Object.defineProperty(d.prototype,"topLeft",{get:function(){return new P(this.left,this.top)},enumerable:!0,configurable:!0}),Object.defineProperty(d.prototype,"topRight",{get:function(){return new P(this.right,this.top)},enumerable:!0,configurable:!0}),Object.defineProperty(d.prototype,"bottomLeft",{get:function(){return new P(this.left,this.bottom)},enumerable:!0,configurable:!0}),Object.defineProperty(d.prototype,"bottomRight",{get:function(){return new P(this.right,this.bottom)},enumerable:!0,configurable:!0}),d.prototype.round=function(){var t=[this.x,this.y,this.width,this.height].map(function(t){return Math.round(t)});return new d({x:t[0],y:t[1],width:t[2],height:t[3]})},d.prototype.floor=function(){var t=[this.x,this.y,this.width,this.height].map(function(t){return Math.floor(t)});return new d({x:t[0],y:t[1],width:t[2],height:t[3]})},d.prototype.toSquare=function(){var t=this.x,e=this.y,r=this.width,n=this.height,o=Math.abs(r-n);return r<n&&(t-=o/2,r+=o),n<r&&(e-=o/2,n+=o),new d({x:t,y:e,width:r,height:n})},d.prototype.rescale=function(t){var e=Np(t)?t.width:t,t=Np(t)?t.height:t;return new d({x:this.x*e,y:this.y*t,width:this.width*e,height:this.height*t})},d.prototype.pad=function(t,e){t=[this.x-t/2,this.y-e/2,this.width+t,this.height+e];return new d({x:t[0],y:t[1],width:t[2],height:t[3]})},d.prototype.clipAtImageBorders=function(t,e){var r=this.x,n=this.y,o=this.right,i=this.bottom,r=Math.max(r,0),n=Math.max(n,0),i=i-n;return new d({x:r,y:n,width:Math.min(o-r,t-r),height:Math.min(i,e-n)}).floor()},d.prototype.shift=function(t,e){var r=this.width,n=this.height;return new d({x:this.x+t,y:this.y+e,width:r,height:n})},d.prototype.padAtBorders=function(t,e){var r=this.width+1,n=this.height+1,o=r,i=n,a=this.left,s=this.top,u=this.right,c=this.bottom;return e<u&&(o=-u+e+r,u=e),t<c&&(i=-c+t+n,c=t),a<1&&(i=2-a,a=1),s<1&&(i=2-s,s=1),{dy:1,edy:i,dx:1,edx:o,y:s,ey:c,x:a,ex:u,w:r,h:n}},d.prototype.calibrate=function(t){return new d({left:this.left+t.left*this.width,top:this.top+t.top*this.height,right:this.right+t.right*this.width,bottom:this.bottom+t.bottom*this.height}).toSquare().round()};var zp=d;function d(t,e){void 0===e&&(e=!0);var t=t||{},r=[t.left,t.top,t.right,t.bottom].every(Op),n=[t.x,t.y,t.width,t.height].every(Op);if(!n&&!r)throw new Error("Box.constructor - expected box to be IBoundingBox | IRect, instead have "+JSON.stringify(t));var r=n?[t.x,t.y,t.width,t.height]:[t.left,t.top,t.right-t.left,t.bottom-t.top],n=r[0],t=r[1],o=r[2],r=r[3];d.assertIsValidBox({x:n,y:t,width:o,height:r},"Box.constructor",e),this._x=n,this._y=t,this._width=o,this._height=r}p(Vp,Wp=zp);var Wp,Up=Vp;function Vp(t,e,r,n,o){return Wp.call(this,{left:t,top:e,right:r,bottom:n},o=void 0===o?!1:o)||this}Object.defineProperty(Hp.prototype,"score",{get:function(){return this._score},enumerable:!0,configurable:!0}),Object.defineProperty(Hp.prototype,"classScore",{get:function(){return this._classScore},enumerable:!0,configurable:!0}),Object.defineProperty(Hp.prototype,"className",{get:function(){return this._className},enumerable:!0,configurable:!0}),Object.defineProperty(Hp.prototype,"box",{get:function(){return this._box},enumerable:!0,configurable:!0}),Object.defineProperty(Hp.prototype,"imageDims",{get:function(){return this._imageDims},enumerable:!0,configurable:!0}),Object.defineProperty(Hp.prototype,"imageWidth",{get:function(){return this.imageDims.width},enumerable:!0,configurable:!0}),Object.defineProperty(Hp.prototype,"imageHeight",{get:function(){return this.imageDims.height},enumerable:!0,configurable:!0}),Object.defineProperty(Hp.prototype,"relativeBox",{get:function(){return new zp(this._box).rescale(this.imageDims.reverse())},enumerable:!0,configurable:!0}),Hp.prototype.forSize=function(t,e){return new Hp(this.score,this.classScore,this.className,this.relativeBox,{width:t,height:e})};var Gp=Hp;function Hp(t,e,r,n,o){this._imageDims=new Rp(o.width,o.height),this._score=t,this._classScore=e,this._className=r,this._box=new zp(n).rescale(this._imageDims)}p(Kp,qp=Gp),Kp.prototype.forSize=function(t,e){t=qp.prototype.forSize.call(this,t,e);return new Kp(t.score,t.relativeBox,t.imageDims)};var qp,jp=Kp;function Kp(t,e,r){return qp.call(this,t,t,"",e,r)||this}function Xp(u,t,c,l){void 0===l&&(l=!0);for(var h=t.map(function(t,e){return{score:t,boxIndex:e}}).sort(function(t,e){return t.score-e.score}).map(function(t){return t.boxIndex}),p=[],e=function(){var t=h.pop();p.push(t);for(var e,r,n=h,o=[],i=0;i<n.length;i++){var a=n[i],s=u[t];o.push((s=s,a=u[a],(r=void 0)===(e=l)&&(e=!0),r=Math.max(0,Math.min(s.right,a.right)-Math.max(s.left,a.left))*Math.max(0,Math.min(s.bottom,a.bottom)-Math.max(s.top,a.top)),e?r/(s.area+a.area-r):r/Math.min(s.area,a.area)))}h=h.filter(function(t,e){return o[e]<=c})};0<h.length;)e();return p}function $p(n,o){return R(function(){var t=o[0],e=o[1],r=o[2],t=qr(Ip(n.shape.slice(0,3),[1]),t),e=qr(Ip(n.shape.slice(0,3),[1]),e),r=qr(Ip(n.shape.slice(0,3),[1]),r),t=Xr([t,e,r],3);return Mu(n,t)})}function Yp(t){return 1/(1+Math.exp(-t))}p(Zp,Qp=zp);var Qp,Jp=Zp;function Zp(t,e,r,n,o){return Qp.call(this,{x:t,y:e,width:r,height:n},o=void 0===o?!1:o)||this}Object.defineProperty(ed.prototype,"shift",{get:function(){return new P(this._shift.x,this._shift.y)},enumerable:!0,configurable:!0}),Object.defineProperty(ed.prototype,"imageWidth",{get:function(){return this._imgDims.width},enumerable:!0,configurable:!0}),Object.defineProperty(ed.prototype,"imageHeight",{get:function(){return this._imgDims.height},enumerable:!0,configurable:!0}),Object.defineProperty(ed.prototype,"positions",{get:function(){return this._positions},enumerable:!0,configurable:!0}),Object.defineProperty(ed.prototype,"relativePositions",{get:function(){var e=this;return this._positions.map(function(t){return t.sub(e._shift).div(new P(e.imageWidth,e.imageHeight))})},enumerable:!0,configurable:!0}),ed.prototype.forSize=function(t,e){return new this.constructor(this.relativePositions,{width:t,height:e})},ed.prototype.shiftBy=function(t,e){return new this.constructor(this.relativePositions,this._imgDims,new P(t,e))},ed.prototype.shiftByPoint=function(t){return this.shiftBy(t.x,t.y)},ed.prototype.align=function(t,e){return void 0===e&&(e={}),t?(t=t instanceof jp?t.box.floor():new zp(t),this.shiftBy(t.x,t.y).align(null,e)):(e=(t=Object.assign({},{useDlibAlignment:!1,minBoxPadding:.2},e)).useDlibAlignment,t=t.minBoxPadding,e?this.alignDlib():this.alignMinBbox(t))},ed.prototype.alignDlib=function(){function t(t){return o.sub(t).magnitude()}var e=this.getRefPointsForAlignment(),r=e[0],n=e[1],o=e[2],r=(t(r)+t(n))/2,n=Math.floor(r/.45),r=Pp(e),e=Math.floor(Math.max(0,r.x-.5*n)),r=Math.floor(Math.max(0,r.y-.43*n));return new Jp(e,r,Math.min(n,this.imageWidth+e),Math.min(n,this.imageHeight+r))},ed.prototype.alignMinBbox=function(t){e=this.positions,r=e.map(function(t){return t.x}),e=e.map(function(t){return t.y}),o=r.reduce(function(t,e){return e<t?e:t},1/0),n=e.reduce(function(t,e){return e<t?e:t},1/0),r=r.reduce(function(t,e){return t<e?e:t},0),e=e.reduce(function(t,e){return t<e?e:t},0);var e,r,n,o=new Up(o,n,r,e);return o.pad(o.width*t,o.height*t)},ed.prototype.getRefPointsForAlignment=function(){throw new Error("getRefPointsForAlignment not implemented by base class")};var td=ed;function ed(t,e,r){void 0===r&&(r=new P(0,0));var n=e.width,o=e.height;this._imgDims=new Rp(n,o),this._shift=r,this._positions=t.map(function(t){return t.mul(new P(n,o)).add(r)})}p(od,rd=td),od.prototype.getRefPointsForAlignment=function(){var t=this.positions;return[t[0],t[1],Pp([t[3],t[4]])]};var rd,nd=od;function od(){return null!==rd&&rd.apply(this,arguments)||this}p(sd,id=td),sd.prototype.getJawOutline=function(){return this.positions.slice(0,17)},sd.prototype.getLeftEyeBrow=function(){return this.positions.slice(17,22)},sd.prototype.getRightEyeBrow=function(){return this.positions.slice(22,27)},sd.prototype.getNose=function(){return this.positions.slice(27,36)},sd.prototype.getLeftEye=function(){return this.positions.slice(36,42)},sd.prototype.getRightEye=function(){return this.positions.slice(42,48)},sd.prototype.getMouth=function(){return this.positions.slice(48,68)},sd.prototype.getRefPointsForAlignment=function(){return[this.getLeftEye(),this.getRightEye(),this.getMouth()].map(Pp)};var id,ad=sd;function sd(){return null!==id&&id.apply(this,arguments)||this}Object.defineProperty(cd.prototype,"label",{get:function(){return this._label},enumerable:!0,configurable:!0}),Object.defineProperty(cd.prototype,"distance",{get:function(){return this._distance},enumerable:!0,configurable:!0}),cd.prototype.toString=function(t){return""+this.label+((t=void 0===t?!0:t)?" ("+(t=this.distance,void 0===e&&(e=2),e=Math.pow(10,e),Math.floor(t*e)/e)+")":"");var e};var ud=cd;function cd(t,e){this._label=t,this._distance=e}p(pd,ld=zp),pd.assertIsValidLabeledBox=function(t,e){if(zp.assertIsValidBox(t,e),!Op(t.label))throw new Error(e+" - expected property label ("+t.label+") to be a number")},Object.defineProperty(pd.prototype,"label",{get:function(){return this._label},enumerable:!0,configurable:!0});var ld,hd=pd;function pd(t,e){t=ld.call(this,t)||this;return t._label=e,t}Object.defineProperty(md.prototype,"label",{get:function(){return this._label},enumerable:!0,configurable:!0}),Object.defineProperty(md.prototype,"descriptors",{get:function(){return this._descriptors},enumerable:!0,configurable:!0}),md.prototype.toJSON=function(){return{label:this.label,descriptors:this.descriptors.map(function(t){return Array.from(t)})}},md.fromJSON=function(t){var e=t.descriptors.map(function(t){return new Float32Array(t)});return new md(t.label,e)};var dd,fd,vd=md;function md(t,e){if("string"!=typeof t)throw new Error("LabeledFaceDescriptors - constructor expected label to be a string");if(!Array.isArray(e)||e.some(function(t){return!(t instanceof Float32Array)}))throw new Error("LabeledFaceDescriptors - constructor expected descriptors to be an array of Float32Array");this._label=t,this._descriptors=e}function gd(t,e,r,n){t=dd.call(this,t,e)||this;return t._score=r,t._classScore=n,t}function yd(t,e){return Object.assign({},t,{detection:e})}function xd(){var t=window.fetch||function(){throw new Error("fetch - missing fetch implementation for browser environment")};return{Canvas:HTMLCanvasElement,CanvasRenderingContext2D:CanvasRenderingContext2D,Image:HTMLImageElement,ImageData:ImageData,Video:HTMLVideoElement,createCanvasElement:function(){return document.createElement("canvas")},createImageElement:function(){return document.createElement("img")},fetch:t,readFile:function(){throw new Error("readFile - filesystem not available for browser environment")}}}function bd(e){var r="";if(!e)try{e=m("fs")}catch(t){r=t.toString()}return{readFile:e?function(t){return new Promise(function(r,n){e.readFile(t,function(t,e){return t?n(t):r(e)})})}:function(){throw new Error("readFile - failed to require fs in nodejs environment with error: "+r)}}}function wd(){var t=global.Canvas||global.HTMLCanvasElement,e=global.Image||global.HTMLImageElement,r=global.fetch||function(){throw new Error("fetch - missing fetch implementation for nodejs environment")},n=bd();return _p({Canvas:t||function(){},CanvasRenderingContext2D:global.CanvasRenderingContext2D||function(){},Image:e||function(){},ImageData:global.ImageData||function(){},Video:global.HTMLVideoElement||function(){},createCanvasElement:function(){if(t)return new t;throw new Error("createCanvasElement - missing Canvas implementation for nodejs environment")},createImageElement:function(){if(e)return new e;throw new Error("createImageElement - missing Image implementation for nodejs environment")},fetch:r},n)}function Cd(){return"object"==typeof window&&typeof document<"u"&&typeof HTMLImageElement<"u"&&typeof HTMLCanvasElement<"u"&&typeof HTMLVideoElement<"u"&&typeof ImageData<"u"&&typeof CanvasRenderingContext2D<"u"}function Ed(){return"object"==typeof global&&"function"==typeof m&&typeof module<"u"&&typeof process<"u"&&!!process.version}function Sd(t){fd=t}function _d(){Cd()&&Sd(xd()),Ed()&&Sd(wd())}p(gd,dd=hd),gd.assertIsValidPredictedBox=function(t,e){if(hd.assertIsValidLabeledBox(t,e),!Bp(t.score)||!Bp(t.classScore))throw new Error(e+" - expected properties score ("+t.score+") and ("+t.classScore+") to be a number between [0, 1]")},Object.defineProperty(gd.prototype,"score",{get:function(){return this._score},enumerable:!0,configurable:!0}),Object.defineProperty(gd.prototype,"classScore",{get:function(){return this._classScore},enumerable:!0,configurable:!0});var Id,Rd={getEnv:function(){if(fd)return fd;throw new Error("getEnv - environment is not defined, check isNodejs() and isBrowser()")},setEnv:Sd,initialize:_d,createBrowserEnv:xd,createFileSystem:bd,createNodejsEnv:wd,monkeyPatch:function(t){if(fd||_d(),!fd)throw new Error("monkeyPatch - environment is not defined, check isNodejs() and isBrowser()");var e=t.Canvas,r=void 0===e?fd.Canvas:e,n=void 0===(e=t.Image)?fd.Image:e;fd.Canvas=r,fd.Image=n,fd.createCanvasElement=t.createCanvasElement||function(){return new r},fd.createImageElement=t.createImageElement||function(){return new n},fd.ImageData=t.ImageData||fd.ImageData,fd.Video=t.Video||fd.Video,fd.fetch=t.fetch||fd.fetch,fd.readFile=t.readFile||fd.readFile},isBrowser:Cd,isNodejs:Ed};function kd(t){return Rd.isNodejs()||"string"!=typeof t?t:document.getElementById(t)}function Td(t){var e=Rd.getEnv(),r=e.Canvas;if(t instanceof e.CanvasRenderingContext2D)return t;e=kd(t);if(!(e instanceof r))throw new Error("resolveContext2d - expected canvas to be of instance of Canvas");t=e.getContext("2d");if(t)return t;throw new Error("resolveContext2d - canvas 2d context is null")}_d(),(wl=Id=Id||{}).TOP_LEFT="TOP_LEFT",wl.TOP_RIGHT="TOP_RIGHT",wl.BOTTOM_LEFT="BOTTOM_LEFT",wl.BOTTOM_RIGHT="BOTTOM_RIGHT";function Ad(t){var e=Rd.getEnv(),r=e.Image,e=e.Video;return t instanceof r&&t.complete||t instanceof e&&3<=t.readyState}function Dd(t){var e=Rd.getEnv(),r=e.Image,e=e.Video;return t instanceof r?new Rp(t.naturalWidth,t.naturalHeight):t instanceof e?new Rp(t.videoWidth,t.videoHeight):new Rp(t.width,t.height)}function Fd(t){var e=t.width,t=t.height,r=(0,Rd.getEnv().createCanvasElement)();return r.width=e,r.height=t,r}function Nd(t,e){var r,n,o=Rd.getEnv().ImageData;if(t instanceof o||Ad(t))return n=Fd({width:r=(e=e||Dd(t)).width,height:e=e.height}),t instanceof o?Td(n).putImageData(t,0,0):Td(n).drawImage(t,0,0,r,e),n;throw new Error("createCanvasFromMedia - media has not finished loading yet")}function Pd(t){var e=Rd.getEnv(),r=e.Image,n=e.Canvas,e=e.Video;return t instanceof r||t instanceof n||t instanceof e}Object.defineProperty(Od.prototype,"imageTensors",{get:function(){return this._imageTensors},enumerable:!0,configurable:!0}),Object.defineProperty(Od.prototype,"canvases",{get:function(){return this._canvases},enumerable:!0,configurable:!0}),Object.defineProperty(Od.prototype,"isBatchInput",{get:function(){return 1<this.batchSize||this._treatAsBatchInput},enumerable:!0,configurable:!0}),Object.defineProperty(Od.prototype,"batchSize",{get:function(){return this._batchSize},enumerable:!0,configurable:!0}),Object.defineProperty(Od.prototype,"inputDimensions",{get:function(){return this._inputDimensions},enumerable:!0,configurable:!0}),Object.defineProperty(Od.prototype,"inputSize",{get:function(){return this._inputSize},enumerable:!0,configurable:!0}),Object.defineProperty(Od.prototype,"reshapedInputDimensions",{get:function(){var r=this;return Mp(this.batchSize,0,1).map(function(t,e){return r.getReshapedInputDimensions(e)})},enumerable:!0,configurable:!0}),Od.prototype.getInput=function(t){return this.canvases[t]||this.imageTensors[t]},Od.prototype.getInputDimensions=function(t){return this._inputDimensions[t]},Od.prototype.getInputHeight=function(t){return this._inputDimensions[t][0]},Od.prototype.getInputWidth=function(t){return this._inputDimensions[t][1]},Od.prototype.getReshapedInputDimensions=function(t){if("number"!=typeof this.inputSize)throw new Error("getReshapedInputDimensions - inputSize not set, toBatchTensor has not been called yet");var e,r=this.getInputWidth(t),t=this.getInputHeight(t);return r={width:r,height:t},t=this.inputSize,e=r.width,r=r.height,t/=Math.max(r,e),new Rp(Math.round(e*t),Math.round(r*t))},Od.prototype.toBatchTensor=function(n,o){var s=this;return void 0===o&&(o=!0),this._inputSize=n,R(function(){var t=Mp(s.batchSize,0,1).map(function(t){var e,i,a,r=s.getInput(t);if(r instanceof re)return e=Dp(r)?r:r.expandDims(),i=e,void 0===(a=o)&&(a=!1),(e=(e=R(function(){var r,t,e,n=i.shape.slice(1),o=n[0],n=n[1];return o===n?i:(t=Math.abs(o-n),e=Math.round(t*(a?.5:1)),r=n<o?2:1,t=t-(o=(n=function(t){var e=i.shape.slice();return e[r]=t,qr(e,0)})(e)).shape[r],e=[a&&t?n(t):null,i,o].filter(function(t){return!!t}).map(function(t){return t.toFloat()}),Xr(e,r))})).shape[1]===n&&e.shape[2]===n?e:Bl.resizeBilinear(e,[n,n])).as3D(n,n,3);if(r instanceof Rd.getEnv().Canvas)return Jh.fromPixels(((t,e,r)=>{void 0===r&&(r=!1);var n,o,i=(a=Rd.getEnv()).Image,a=a.Canvas;if(t instanceof i||t instanceof a)return i=Dd(t),n=(o=e/Math.max(i.height,i.width))*i.width,o=o*i.height,i=Fd({width:e,height:e}),e=t instanceof a?t:Nd(t),a=Math.abs(n-o)/2,t=r&&n<o?a:0,r=r&&o<n?a:0,Td(i).drawImage(e,t,r,n,o),i;throw new Error("imageToSquare - expected arg0 to be HTMLImageElement | HTMLCanvasElement")})(r,n,o));throw new Error("toBatchTensor - at batchIdx "+t+", expected input to be instanceof tf.Tensor or instanceof HTMLCanvasElement, instead have "+r)});return Tn(t.map(function(t){return t.toFloat()})).as4D(s.batchSize,n,n,3)})};var Md=Od;function Od(t,e){var n=this;if(void 0===e&&(e=!1),this._imageTensors=[],this._canvases=[],this._treatAsBatchInput=!1,this._inputDimensions=[],!Array.isArray(t))throw new Error("NetInput.constructor - expected inputs to be an Array of TResolvedNetInput or to be instanceof tf.Tensor4D, instead have "+t);this._treatAsBatchInput=e,this._batchSize=t.length,t.forEach(function(t,e){if(Ap(t))n._imageTensors[e]=t,n._inputDimensions[e]=t.shape;else if(Dp(t)){var r=t.shape[0];if(1!==r)throw new Error("NetInput - tf.Tensor4D with batchSize "+r+" passed, but not supported in input array");n._imageTensors[e]=t,n._inputDimensions[e]=t.shape.slice(1)}else{r=t instanceof Rd.getEnv().Canvas?t:Nd(t);n._canvases[e]=r,n._inputDimensions[e]=[r.height,r.width,3]}})}function Bd(o){return D(this,void 0,void 0,function(){var r,n,e;return N(this,function(t){switch(t.label){case 0:if(o instanceof Md)return[2,o];if((r=Array.isArray(o)?o:[o]).length)return n=function(t){return Array.isArray(o)?" at input index "+t+":":""},(e=r.map(kd)).forEach(function(t,e){if(!Pd(t)&&!Ap(t)&&!Dp(t))throw"string"==typeof r[e]?new Error("toNetInput -"+n(e)+" string passed, but could not resolve HTMLElement for element id "+r[e]):new Error("toNetInput -"+n(e)+" expected media to be of type HTMLImageElement | HTMLVideoElement | HTMLCanvasElement | tf.Tensor3D, or to be an element id");if(Dp(t)){t=t.shape[0];if(1!==t)throw new Error("toNetInput -"+n(e)+" tf.Tensor4D with batchSize "+t+" passed, but not supported in input array")}}),[4,Promise.all(e.map(function(t){return Pd(t)&&(i=t,new Promise(function(e,r){if(i instanceof Rd.getEnv().Canvas||Ad(i))return e();function n(t){t.currentTarget&&(t.currentTarget.removeEventListener("load",n),t.currentTarget.removeEventListener("error",o),e(t))}function o(t){t.currentTarget&&(t.currentTarget.removeEventListener("load",n),t.currentTarget.removeEventListener("error",o),r(t))}i.addEventListener("load",n),i.addEventListener("error",o)}));var i}))];throw new Error("toNetInput - empty array passed as input");case 1:return t.sent(),[2,new Md(e,Array.isArray(o))]}})})}function Ld(a,s){return D(this,void 0,void 0,function(){var e,r,n,o,i;return N(this,function(t){switch(t.label){case 0:return e=Rd.getEnv().Canvas,(r=a)instanceof e?[3,5]:[4,Bd(a)];case 1:if(1<(n=t.sent()).batchSize)throw new Error("extractFaces - batchSize > 1 not supported");return(n=n.getInput(0))instanceof e?(o=n,[3,4]):[3,2];case 2:return[4,function(a,s){return D(this,void 0,void 0,function(){var e,r,n,o,i;return N(this,function(t){switch(t.label){case 0:return e=s||Rd.getEnv().createCanvasElement(),i=a.shape.slice(Dp(a)?1:0),r=i[0],n=i[1],o=i[2],i=R(function(){return a.as3D(r,n,o).toInt()}),[4,Jh.toPixels(i,e)];case 1:return t.sent(),i.dispose(),[2,e]}})})}(n)];case 3:o=t.sent(),t.label=4;case 4:r=o,t.label=5;case 5:return i=Td(r),[2,s.map(function(t){return t instanceof jp?t.forSize(r.width,r.height).box.floor():t}).map(function(t){return t.clipAtImageBorders(r.width,r.height)}).map(function(t){var e=t.x,r=t.y,n=t.width,t=t.height,o=Fd({width:n,height:t});return Td(o).putImageData(i.getImageData(e,r,n,t),0,0),o})]}})})}function zd(s,e){return D(this,void 0,void 0,function(){return N(this,function(t){if(!Ap(s)&&!Dp(s))throw new Error("extractFaceTensors - expected image tensor to be 3D or 4D");if(Dp(s)&&1<s.shape[0])throw new Error("extractFaceTensors - batchSize > 1 not supported");return[2,R(function(){var t=s.shape.slice(Dp(s)?1:0),o=t[0],i=t[1],a=t[2];return e.map(function(t){return t instanceof jp?t.forSize(i,o).box:t}).map(function(t){return t.clipAtImageBorders(i,o)}).map(function(t){var e=t.x,r=t.y,n=t.width,t=t.height;return Dc(s.as3D(o,i,a),[r,e,0],[t,n,a])})})]})})}function Wd(e){return D(this,void 0,void 0,function(){return N(this,function(t){switch(t.label){case 0:return[4,function(r,n){return D(this,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:return[4,(0,Rd.getEnv().fetch)(r,n)];case 1:if((e=t.sent()).status<400)return[2,e];throw new Error("failed to fetch: ("+e.status+") "+e.statusText+", from url: "+e.url)}})})}(e)];case 1:return[2,t.sent().json()]}})})}function Ud(t,e){var r,n,o,e=e+"-weights_manifest.json";return t?"/"===t?{modelBaseUri:"/",manifestUri:"/"+e}:(o=t.startsWith("http://")?"http://":t.startsWith("https://")?"https://":"",r=(t=t.replace(o,"")).split("/").filter(function(t){return t}),n=t.endsWith(".json")?r[r.length-1]:e,o=o+(t.endsWith(".json")?r.slice(0,r.length-1):r).join("/"),{modelBaseUri:o=t.startsWith("/")?"/"+o:o,manifestUri:"/"==o?"/"+n:o+"/"+n}):{modelBaseUri:"",manifestUri:e}}function Vd(t){this._name=t,this._params=void 0,this._paramMappings=[]}function Gd(e,r,n){return R(function(){var t=lc(e,r.depthwise_filter,r.pointwise_filter,n,"same");return A(t,r.bias)})}function Hd(n,o,i){return void 0===i&&(i=!1),R(function(){var t=Xc(i?A(nc(n,o.conv0.filters,[2,2],"same"),o.conv0.bias):Gd(n,o.conv0,[2,2])),e=Gd(t,o.conv1,[1,1]),r=Gd(Xc(A(t,e)),o.conv2,[1,1]);return Xc(A(t,A(e,r)))})}function qd(o,i,a,s){return void 0===a&&(a=!1),void 0===s&&(s=!0),R(function(){var t=Xc(a?A(nc(o,i.conv0.filters,s?[2,2]:[1,1],"same"),i.conv0.bias):Gd(o,i.conv0,s?[2,2]:[1,1])),e=Gd(t,i.conv1,[1,1]),r=Gd(Xc(A(t,e)),i.conv2,[1,1]),n=Gd(Xc(A(t,A(e,r))),i.conv3,[1,1]);return Xc(A(t,A(e,A(r,n))))})}function jd(e,r,n,o){return void 0===n&&(n="same"),void 0===o&&(o=!1),R(function(){var t=A(nc(e,r.filters,[1,1],n),r.bias);return o?Xc(t):t})}function Kd(t,r){Object.keys(t).forEach(function(e){r.some(function(t){return t.originalPath===e})||t[e].dispose()})}function Xd(o,i){return function(t,e,r,n){r=Gr(o(t*e*r*r),[r,r,t,e]),t=Wr(o(e));return i.push({paramPath:n+"/filters"},{paramPath:n+"/bias"}),{filters:r,bias:t}}}function $d(n,o){return function(t,e,r){t=Ur(n(t*e),[t,e]),e=Wr(n(e));return o.push({paramPath:r+"/weights"},{paramPath:r+"/bias"}),{weights:t,bias:e}}}Object.defineProperty(Vd.prototype,"params",{get:function(){return this._params},enumerable:!0,configurable:!0}),Object.defineProperty(Vd.prototype,"paramMappings",{get:function(){return this._paramMappings},enumerable:!0,configurable:!0}),Object.defineProperty(Vd.prototype,"isLoaded",{get:function(){return!!this.params},enumerable:!0,configurable:!0}),Vd.prototype.getParamFromPath=function(t){t=this.traversePropertyPath(t);return t.obj[t.objProp]},Vd.prototype.reassignParamFromPath=function(t,e){var t=this.traversePropertyPath(t),r=t.obj,t=t.objProp;r[t].dispose(),r[t]=e},Vd.prototype.getParamList=function(){var e=this;return this._paramMappings.map(function(t){t=t.paramPath;return{path:t,tensor:e.getParamFromPath(t)}})},Vd.prototype.getTrainableParams=function(){return this.getParamList().filter(function(t){return t.tensor instanceof ie})},Vd.prototype.getFrozenParams=function(){return this.getParamList().filter(function(t){return!(t.tensor instanceof ie)})},Vd.prototype.variable=function(){var r=this;this.getFrozenParams().forEach(function(t){var e=t.path,t=t.tensor;r.reassignParamFromPath(e,t.variable())})},Vd.prototype.freeze=function(){var n=this;this.getTrainableParams().forEach(function(t){var e=t.path,t=t.tensor,r=Lr(t.dataSync());t.dispose(),n.reassignParamFromPath(e,r)})},Vd.prototype.dispose=function(e){void 0===e&&(e=!0),this.getParamList().forEach(function(t){if(e&&t.tensor.isDisposed)throw new Error("param tensor has already been disposed for path "+t.path);t.tensor.dispose()}),this._params=void 0},Vd.prototype.serializeParams=function(){return new Float32Array(this.getParamList().map(function(t){t=t.tensor;return Array.from(t.dataSync())}).reduce(function(t,e){return t.concat(e)}))},Vd.prototype.load=function(e){return D(this,void 0,void 0,function(){return N(this,function(t){switch(t.label){case 0:return e instanceof Float32Array?(this.extractWeights(e),[2]):[4,this.loadFromUri(e)];case 1:return t.sent(),[2]}})})},Vd.prototype.loadFromUri=function(r){return D(this,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:if(r&&"string"!=typeof r)throw new Error(this._name+".loadFromUri - expected model uri");return[4,function(n,o){return D(this,void 0,void 0,function(){var e,r;return N(this,function(t){switch(t.label){case 0:return e=Ud(n,o),r=e.manifestUri,e=e.modelBaseUri,[4,Wd(r)];case 1:return r=t.sent(),[2,Qh.loadWeights(r,e)]}})})}(r,this.getDefaultModelName())];case 1:return e=t.sent(),this.loadFromWeightMap(e),[2]}})})},Vd.prototype.loadFromDisk=function(u){return D(this,void 0,void 0,function(){var e,r,n,o,i,a,s;return N(this,function(t){switch(t.label){case 0:if(u&&"string"!=typeof u)throw new Error(this._name+".loadFromDisk - expected model file path");return e=Rd.getEnv().readFile,r=Ud(u,this.getDefaultModelName()),o=r.manifestUri,r=r.modelBaseUri,n=function(t){return Promise.all(t.map(function(t){return e(t).then(function(t){return t.buffer})}))},n=Qh.weightsLoaderFactory(n),a=(i=JSON).parse,[4,e(o)];case 1:return o=a.apply(i,[t.sent().toString()]),[4,n(o,r)];case 2:return s=t.sent(),this.loadFromWeightMap(s),[2]}})})},Vd.prototype.loadFromWeightMap=function(t){var t=this.extractParamsFromWeigthMap(t),e=t.paramMappings,t=t.params;this._paramMappings=e,this._params=t},Vd.prototype.extractWeights=function(t){var t=this.extractParams(t),e=t.paramMappings,t=t.params;this._paramMappings=e,this._params=t},Vd.prototype.traversePropertyPath=function(r){if(!this.params)throw new Error("traversePropertyPath - model has no loaded params");var t=r.split("/").reduce(function(t,e){if(t.nextObj.hasOwnProperty(e))return{obj:t.nextObj,objProp:e,nextObj:t.nextObj[e]};throw new Error("traversePropertyPath - object does not have property "+e+", for path "+r)},{nextObj:this.params}),e=t.obj,t=t.objProp;if(e&&t&&e[t]instanceof re)return{obj:e,objProp:t};throw new Error("traversePropertyPath - parameter is not a tensor, for path "+r)};var Yd=function(t,e,r){this.depthwise_filter=t,this.pointwise_filter=e,this.bias=r};function Qd(o,i){return function(t,e,r){var n=Gr(o(9*t),[3,3,t,1]),t=Gr(o(t*e),[1,1,t,e]),e=Wr(o(e));return i.push({paramPath:r+"/depthwise_filter"},{paramPath:r+"/pointwise_filter"},{paramPath:r+"/bias"}),new Yd(n,t,e)}}function Jd(n){return function(t){var e=n(t+"/depthwise_filter",4),r=n(t+"/pointwise_filter",4),t=n(t+"/bias",1);return new Yd(e,r,t)}}function Zd(o,i){return function(t,e,r){var n=o[t];if(Tp(n,e))return i.push({originalPath:t,paramPath:r||t}),n;throw new Error("expected weightMap["+t+"] to be a Tensor"+e+"D, instead have "+n)}}function tf(t){var r=t;return{extractWeights:function(t){var e=r.slice(0,t);return r=r.slice(t),e},getRemainingWeights:function(){return r}}}function ef(t,e){var o=Xd(t,e),i=Qd(t,e);function a(t,e,r,n){return{conv0:(n=void 0===n?!1:n)?o(t,e,3,r+"/conv0"):i(t,e,r+"/conv0"),conv1:i(e,e,r+"/conv1"),conv2:i(e,e,r+"/conv2")}}return{extractDenseBlock3Params:a,extractDenseBlock4Params:function(t,e,r,n){return{conv0:(t=a(t,e,r,n=void 0===n?!1:n)).conv0,conv1:t.conv1,conv2:t.conv2,conv3:i(e,e,r+"/conv3")}}}}function rf(e){return function(t){return{filters:e(t+"/filters",4),bias:e(t+"/bias",1)}}}function nf(t,e){var t=Zd(t,e),r=rf(t),n=Jd(t);return{extractDenseBlock3Params:function(t,e){return{conv0:((e=void 0===e?!1:e)?r:n)(t+"/conv0"),conv1:n(t+"/conv1"),conv2:n(t+"/conv2")}},extractDenseBlock4Params:function(t,e){return{conv0:((e=void 0===e?!1:e)?r:n)(t+"/conv0"),conv1:n(t+"/conv1"),conv2:n(t+"/conv2"),conv3:n(t+"/conv3")}}}}p(sf,of=fs=Vd),sf.prototype.forwardInput=function(e){var r=this.params;if(r)return R(function(){var t=qd($p(e.toBatchTensor(112,!0),[122.782,117.001,104.298]).div(T(255)),r.dense0,!0),t=qd(t,r.dense1);return t=qd(t,r.dense2),t=qd(t,r.dense3),Sc(t,[7,7],[2,2],"valid")});throw new Error("FaceFeatureExtractor - load model before inference")},sf.prototype.forward=function(r){return D(this,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:return e=this.forwardInput,[4,Bd(r)];case 1:return[2,e.apply(this,[t.sent()])]}})})},sf.prototype.getDefaultModelName=function(){return"face_feature_extractor_model"},sf.prototype.extractParamsFromWeigthMap=function(t){return r={dense0:(r=nf(t=t,e=[]).extractDenseBlock4Params)("dense0",!0),dense1:r("dense1"),dense2:r("dense2"),dense3:r("dense3")},Kd(t,e),{params:r,paramMappings:e};var e,r},sf.prototype.extractParams=function(t){var e=[],r=(t=tf(t=t)).extractWeights,t=t.getRemainingWeights,n=(r=ef(r,e).extractDenseBlock4Params)(3,32,"dense0",!0),o=r(32,64,"dense1"),i=r(64,128,"dense2"),r=r(128,256,"dense3");if(0!==t().length)throw new Error("weights remaing after extract: "+t().length);return{paramMappings:e,params:{dense0:n,dense1:o,dense2:i,dense3:r}}};var of,af=sf;function sf(){return of.call(this,"FaceFeatureExtractor")||this}function uf(t,e){return R(function(){return A(dc(t,e.weights),e.bias)})}function cf(e){var r={},n={};return Object.keys(e).forEach(function(t){(t.startsWith("fc")?n:r)[t]=e[t]}),{featureExtractorMap:r,classifierMap:n}}p(hf,lf=fs),Object.defineProperty(hf.prototype,"faceFeatureExtractor",{get:function(){return this._faceFeatureExtractor},enumerable:!0,configurable:!0}),hf.prototype.runNet=function(e){var r=this,n=this.params;if(n)return R(function(){var t=e instanceof Md?r.faceFeatureExtractor.forwardInput(e):e;return uf(t.as2D(t.shape[0],-1),n.fc)});throw new Error(this._name+" - load model before inference")},hf.prototype.dispose=function(t){this.faceFeatureExtractor.dispose(t=void 0===t?!0:t),lf.prototype.dispose.call(this,t)},hf.prototype.loadClassifierParams=function(t){var t=this.extractClassifierParams(t),e=t.params,t=t.paramMappings;this._params=e,this._paramMappings=t},hf.prototype.extractClassifierParams=function(t){var e=this.getClassifierChannelsIn(),r=this.getClassifierChannelsOut(),n=[],o=(t=tf(t)).extractWeights,t=t.getRemainingWeights,o=$d(o,n)(e,r,"fc");if(0!==t().length)throw new Error("weights remaing after extract: "+t().length);return{paramMappings:n,params:{fc:o}}},hf.prototype.extractParamsFromWeigthMap=function(t){var e,r,t=cf(t),n=t.featureExtractorMap,t=t.classifierMap;return this.faceFeatureExtractor.loadFromWeightMap(n),r={fc:{weights:(r=Zd(n=t,t=[]))((e="fc")+"/weights",2),bias:r(e+"/bias",1)}},Kd(n,t),{params:r,paramMappings:t}},hf.prototype.extractParams=function(t){var e=this.getClassifierChannelsIn(),r=this.getClassifierChannelsOut(),e=r*e+r,r=t.slice(0,t.length-e),t=t.slice(t.length-e);return this.faceFeatureExtractor.extractWeights(r),this.extractClassifierParams(t)};var lf,rc=hf;function hf(t,e){t=lf.call(this,t)||this;return t._faceFeatureExtractor=e,t}var pf=["neutral","happy","sad","angry","fearful","disgusted","surprised"],df=(ff.prototype.asSortedArray=function(){var e=this;return pf.map(function(t){return{expression:t,probability:e[t]}}).sort(function(t,e){return e.probability-t.probability})},ff);function ff(r){var n=this;if(7!==r.length)throw new Error("FaceExpressions.constructor - expected probabilities.length to be 7, have: "+r.length);pf.forEach(function(t,e){n[t]=r[e]})}p(mf,vf=rc),mf.prototype.forwardInput=function(t){var e=this;return R(function(){return Qn(e.runNet(t))})},mf.prototype.forward=function(r){return D(this,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:return e=this.forwardInput,[4,Bd(r)];case 1:return[2,e.apply(this,[t.sent()])]}})})},mf.prototype.predictExpressions=function(i){return D(this,void 0,void 0,function(){var e,r,n,o=this;return N(this,function(t){switch(t.label){case 0:return[4,Bd(i)];case 1:return e=t.sent(),[4,this.forwardInput(e)];case 2:return r=t.sent(),[4,Promise.all(Fn(r).map(function(r){return D(o,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:return[4,r.data()];case 1:return e=t.sent(),r.dispose(),[2,e]}})})}))];case 3:return n=t.sent(),r.dispose(),n=n.map(function(t){return new df(t)}),[2,e.isBatchInput?n:n[0]]}})})},mf.prototype.getDefaultModelName=function(){return"face_expression_model"},mf.prototype.getClassifierChannelsIn=function(){return 256},mf.prototype.getClassifierChannelsOut=function(){return 7};var vf,oc=mf;function mf(t){return void 0===t&&(t=new af),vf.call(this,"FaceExpressionNet",t)||this}function gf(t,e){return Object.assign({},t,{expressions:e})}function yf(t){return t.detection instanceof jp&&t.landmarks instanceof td&&t.unshiftedLandmarks instanceof td&&t.alignedRect instanceof jp}function xf(t,e){var r=t.detection.box,r=e.shiftBy(r.x,r.y),n=r.align(),o=t.detection.imageDims,n=new jp(t.detection.score,n.rescale(o.reverse()),o);return Object.assign({},t,{landmarks:r,unshiftedLandmarks:e,alignedRect:n})}function bf(t,e){var n=Xd(t,e),o=Qd(t,e);return{extractConvParams:n,extractSeparableConvParams:o,extractReductionBlockParams:function(t,e,r){return{separable_conv0:o(t,e,r+"/separable_conv0"),separable_conv1:o(e,e,r+"/separable_conv1"),expansion_conv:n(t,e,1,r+"/expansion_conv")}},extractMainBlockParams:function(t,e){return{separable_conv0:o(t,t,e+"/separable_conv0"),separable_conv1:o(t,t,e+"/separable_conv1"),separable_conv2:o(t,t,e+"/separable_conv2")}}}}function wf(t,e){var t=Zd(t,e),r=rf(t),n=Jd(t);return{extractConvParams:r,extractSeparableConvParams:n,extractReductionBlockParams:function(t){return{separable_conv0:n(t+"/separable_conv0"),separable_conv1:n(t+"/separable_conv1"),expansion_conv:r(t+"/expansion_conv")}},extractMainBlockParams:function(t){return{separable_conv0:n(t+"/separable_conv0"),separable_conv1:n(t+"/separable_conv1"),separable_conv2:n(t+"/separable_conv2")}}}}function Cf(t,e,r){return A(nc(t,e.filters,r,"same"),e.bias)}function Ef(t,e,r){r=Gd((r=void 0===r?!0:r)?Xc(t):t,e.separable_conv0,[1,1]);return r=Gd(Xc(r),e.separable_conv1,[1,1]),r=Ec(r,[3,3],[2,2],"same"),A(r,Cf(t,e.expansion_conv,[2,2]))}p(Rf,Sf=fs),Rf.prototype.forwardInput=function(e){var r=this,o=this.params;if(o)return R(function(){var t=$p(e.toBatchTensor(112,!0),[122.782,117.001,104.298]).div(T(256)),n=Ef(n=Xc(Cf(t,o.entry_flow.conv_in,[2,2])),o.entry_flow.reduction_block_0,!1);return n=Ef(n,o.entry_flow.reduction_block_1),Mp(r._numMainBlocks,0,1).forEach(function(t){var e,r;e=n,t=o.middle_flow["main_block_"+t],r=Gd(Xc(e),t.separable_conv0,[1,1]),r=Gd(Xc(r),t.separable_conv1,[1,1]),r=Gd(Xc(r),t.separable_conv2,[1,1]),n=A(r,e)}),n=Ef(n,o.exit_flow.reduction_block),n=Xc(Gd(n,o.exit_flow.separable_conv,[1,1]))});throw new Error("TinyXception - load model before inference")},Rf.prototype.forward=function(r){return D(this,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:return e=this.forwardInput,[4,Bd(r)];case 1:return[2,e.apply(this,[t.sent()])]}})})},Rf.prototype.getDefaultModelName=function(){return"tiny_xception_model"},Rf.prototype.extractParamsFromWeigthMap=function(t){return t=t,e=this._numMainBlocks,n=(s=wf(t,r=[])).extractConvParams,o=s.extractSeparableConvParams,i=s.extractReductionBlockParams,a=s.extractMainBlockParams,s={conv_in:n("entry_flow/conv_in"),reduction_block_0:i("entry_flow/reduction_block_0"),reduction_block_1:i("entry_flow/reduction_block_1")},u={},Mp(e,0,1).forEach(function(t){u["main_block_"+t]=a("middle_flow/main_block_"+t)}),n={reduction_block:i("exit_flow/reduction_block"),separable_conv:o("exit_flow/separable_conv")},Kd(t,r),{params:{entry_flow:s,middle_flow:u,exit_flow:n},paramMappings:r};var e,r,n,o,i,a,s,u},Rf.prototype.extractParams=function(t){var e=this._numMainBlocks,r=[],n=(t=tf(t)).extractWeights,t=t.getRemainingWeights,o=(n=bf(n,r)).extractConvParams,i=n.extractSeparableConvParams,a=n.extractReductionBlockParams,s=n.extractMainBlockParams,n={conv_in:o(3,32,3,"entry_flow/conv_in"),reduction_block_0:a(32,64,"entry_flow/reduction_block_0"),reduction_block_1:a(64,128,"entry_flow/reduction_block_1")},u={};if(Mp(e,0,1).forEach(function(t){u["main_block_"+t]=s(128,"middle_flow/main_block_"+t)}),o={reduction_block:a(128,256,"exit_flow/reduction_block"),separable_conv:i(256,512,"exit_flow/separable_conv")},0!==t().length)throw new Error("weights remaing after extract: "+t().length);return{paramMappings:r,params:{entry_flow:n,middle_flow:u,exit_flow:o}}};var Sf,_f,If=Rf;function Rf(t){var e=Sf.call(this,"TinyXception")||this;return e._numMainBlocks=t,e}(hc=_f=_f||{}).FEMALE="female",hc.MALE="male",p(Af,kf=fs),Object.defineProperty(Af.prototype,"faceFeatureExtractor",{get:function(){return this._faceFeatureExtractor},enumerable:!0,configurable:!0}),Af.prototype.runNet=function(e){var r=this,n=this.params;if(n)return R(function(){var t=e instanceof Md?r.faceFeatureExtractor.forwardInput(e):e,t=Sc(t,[7,7],[2,2],"valid").as2D(t.shape[0],-1);return{age:uf(t,n.fc.age).as1D(),gender:uf(t,n.fc.gender)}});throw new Error(this._name+" - load model before inference")},Af.prototype.forwardInput=function(e){var r=this;return R(function(){var t=r.runNet(e);return{age:t.age,gender:Qn(t.gender)}})},Af.prototype.forward=function(r){return D(this,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:return e=this.forwardInput,[4,Bd(r)];case 1:return[2,e.apply(this,[t.sent()])]}})})},Af.prototype.predictAgeAndGender=function(i){return D(this,void 0,void 0,function(){var e,r,n,o,s=this;return N(this,function(t){switch(t.label){case 0:return[4,Bd(i)];case 1:return e=t.sent(),[4,this.forwardInput(e)];case 2:return r=t.sent(),o=Fn(r.age),n=Fn(r.gender),o=o.map(function(t,e){return{ageTensor:t,genderTensor:n[e]}}),[4,Promise.all(o.map(function(t){var i=t.ageTensor,a=t.genderTensor;return D(s,void 0,void 0,function(){var e,r,n,o;return N(this,function(t){switch(t.label){case 0:return[4,i.data()];case 1:return e=t.sent()[0],[4,a.data()];case 2:return r=t.sent()[0],n=(o=.5<r)?_f.MALE:_f.FEMALE,o=o?r:1-r,i.dispose(),a.dispose(),[2,{age:e,gender:n,genderProbability:o}]}})})}))];case 3:return o=t.sent(),r.age.dispose(),r.gender.dispose(),[2,e.isBatchInput?o:o[0]]}})})},Af.prototype.getDefaultModelName=function(){return"age_gender_model"},Af.prototype.dispose=function(t){this.faceFeatureExtractor.dispose(t=void 0===t?!0:t),kf.prototype.dispose.call(this,t)},Af.prototype.loadClassifierParams=function(t){var t=this.extractClassifierParams(t),e=t.params,t=t.paramMappings;this._params=e,this._paramMappings=t},Af.prototype.extractClassifierParams=function(t){var e=[],r=(t=tf(t=t)).extractWeights,t=t.getRemainingWeights,n=(r=$d(r,e))(512,1,"fc/age"),r=r(512,2,"fc/gender");if(0!==t().length)throw new Error("weights remaing after extract: "+t().length);return{paramMappings:e,params:{fc:{age:n,gender:r}}}},Af.prototype.extractParamsFromWeigthMap=function(t){var e,r,t=cf(t),n=t.featureExtractorMap,t=t.classifierMap;return this.faceFeatureExtractor.loadFromWeightMap(n),e=Zd(n=t,t=[]),r={fc:{age:o("fc/age"),gender:o("fc/gender")}},Kd(n,t),{params:r,paramMappings:t};function o(t){return{weights:e(t+"/weights",2),bias:e(t+"/bias",1)}}},Af.prototype.extractParams=function(t){var e=t.slice(0,t.length-1539),t=t.slice(t.length-1539);return this.faceFeatureExtractor.extractWeights(e),this.extractClassifierParams(t)};var kf,Tf,pc=Af;function Af(t){void 0===t&&(t=new If(2));var e=kf.call(this,"AgeGenderNet")||this;return e._faceFeatureExtractor=t,e}function Df(){return null!==Tf&&Tf.apply(this,arguments)||this}p(Df,Tf=rc),Df.prototype.postProcess=function(t,o,e){var i=e.map(function(t){var e=t.width,t=t.height,r=o/Math.max(t,e);return{width:e*r,height:t*r}}),a=i.length;return R(function(){function r(t,e){return Tn([qr([68],t),qr([68],e)],1).as2D(1,136).as1D()}function n(t,e){var r=(t=i[t]).width;return e(r,t=t.height)?Math.abs(r-t)/2:0}return t.mul(qr([a,136],o)).sub(Tn(Array.from(Array(a),function(t,e){return r(n(e,function(t,e){return t<e}),n(e,function(t,e){return e<t}))}))).div(Tn(Array.from(Array(a),function(t,e){return r(i[e].width,i[e].height)})))})},Df.prototype.forwardInput=function(e){var r=this;return R(function(){var t=r.runNet(e);return r.postProcess(t,e.inputSize,e.inputDimensions.map(function(t){return{height:t[0],width:t[1]}}))})},Df.prototype.forward=function(r){return D(this,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:return e=this.forwardInput,[4,Bd(r)];case 1:return[2,e.apply(this,[t.sent()])]}})})},Df.prototype.detectLandmarks=function(o){return D(this,void 0,void 0,function(){var u,e,r,n=this;return N(this,function(t){switch(t.label){case 0:return[4,Bd(o)];case 1:return u=t.sent(),e=R(function(){return Fn(n.forwardInput(u))}),[4,Promise.all(e.map(function(a,s){return D(n,void 0,void 0,function(){var e,r,n,o,i;return N(this,function(t){switch(t.label){case 0:return n=(r=Array).from,[4,a.data()];case 1:return e=n.apply(r,[t.sent()]),o=e.filter(function(t,e){return Fp(e)}),i=e.filter(function(t,e){return!Fp(e)}),[2,new ad(Array(68).fill(0).map(function(t,e){return new P(o[e],i[e])}),{height:u.getInputHeight(s),width:u.getInputWidth(s)})]}})})}))];case 2:return r=t.sent(),e.forEach(function(t){return t.dispose()}),[2,u.isBatchInput?r:r[0]]}})})},Df.prototype.getClassifierChannelsOut=function(){return 136},p(Nf,Ff=ou=Df),Nf.prototype.getDefaultModelName=function(){return"face_landmark_68_model"},Nf.prototype.getClassifierChannelsIn=function(){return 256};var Ff,iu=Nf;function Nf(t){return void 0===t&&(t=new af),Ff.call(this,"FaceLandmark68Net",t)||this}p(Of,Pf=fs),Of.prototype.forwardInput=function(e){var r=this.params;if(r)return R(function(){var t=Hd($p(e.toBatchTensor(112,!0),[122.782,117.001,104.298]).div(T(255)),r.dense0,!0),t=Hd(t,r.dense1);return t=Hd(t,r.dense2),Sc(t,[14,14],[2,2],"valid")});throw new Error("TinyFaceFeatureExtractor - load model before inference")},Of.prototype.forward=function(r){return D(this,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:return e=this.forwardInput,[4,Bd(r)];case 1:return[2,e.apply(this,[t.sent()])]}})})},Of.prototype.getDefaultModelName=function(){return"face_feature_extractor_tiny_model"},Of.prototype.extractParamsFromWeigthMap=function(t){return r={dense0:(r=nf(t=t,e=[]).extractDenseBlock3Params)("dense0",!0),dense1:r("dense1"),dense2:r("dense2")},Kd(t,e),{params:r,paramMappings:e};var e,r},Of.prototype.extractParams=function(t){var e=[],r=(t=tf(t=t)).extractWeights,t=t.getRemainingWeights,n=(r=ef(r,e).extractDenseBlock3Params)(3,32,"dense0",!0),o=r(32,64,"dense1"),r=r(64,128,"dense2");if(0!==t().length)throw new Error("weights remaing after extract: "+t().length);return{paramMappings:e,params:{dense0:n,dense1:o,dense2:r}}};var Pf,Mf=Of;function Of(){return Pf.call(this,"TinyFaceFeatureExtractor")||this}p(zf,Bf=ou),zf.prototype.getDefaultModelName=function(){return"face_landmark_68_tiny_model"},zf.prototype.getClassifierChannelsIn=function(){return 128};var Bf,Lf,au=zf;function zf(t){return void 0===t&&(t=new Mf),Bf.call(this,"FaceLandmark68TinyNet",t)||this}function Wf(){return null!==Lf&&Lf.apply(this,arguments)||this}function Uf(t,e,r,n,o){var i=e.conv,a=i.filters,i=i.bias,t=nc(t,a,r,o=void 0===o?"same":o),t=A(t,i);return a=e.scale,t=A(Au(t,a.weights),a.biases),n?Xc(t):t}function Vf(t,e){return Uf(t,e,[1,1],!1)}function Gf(t,e){return Uf(t,e,[2,2],!0,"valid")}function Hf(i,o){function a(t,e,r,n){t=((t,e,r)=>{var n=i(t),o=n.length/(e*r*r);if(o%1!=0)throw new Error("depth has to be an integer: "+o+", weights.length: "+n.length+", numFilters: "+e+", filterSize: "+r);return R(function(){return Qc(Gr(n,[e,o,r,r]),[2,3,1,0])})})(t,e,r),r=Wr(i(e));return o.push({paramPath:n+"/filters"},{paramPath:n+"/bias"}),{filters:t,bias:r}}function s(t,e,r,n){t=a(t,e,r,n+"/conv");return r=n+"/scale",e=Wr(i(n=e)),n=Wr(i(n)),o.push({paramPath:r+"/weights"},{paramPath:r+"/biases"}),{conv:t,scale:{weights:e,biases:n}}}return{extractConvLayerParams:s,extractResidualLayerParams:function(t,e,r,n,o){return{conv1:s(((o=void 0===o?!1:o)?.5:1)*t,e,r,n+"/conv1"),conv2:s(t,e,r,n+"/conv2")}}}}function qf(t,e){var r=Zd(t,e);function n(t){return{conv:{filters:r(t+"/conv/filters",4),bias:r(t+"/conv/bias",1)},scale:{weights:r((t=t)+"/scale/weights",1),biases:r(t+"/scale/biases",1)}}}return{extractConvLayerParams:n,extractResidualLayerParams:function(t){return{conv1:n(t+"/conv1"),conv2:n(t+"/conv2")}}}}function jf(t){var e=[],r=qf(t,e),n=r.extractConvLayerParams,r=r.extractResidualLayerParams,n=n("conv32_down"),o=r("conv32_1"),i=r("conv32_2"),a=r("conv32_3"),s=r("conv64_down"),u=r("conv64_1"),c=r("conv64_2"),l=r("conv64_3"),h=r("conv128_down"),p=r("conv128_1"),d=r("conv128_2"),f=r("conv256_down"),v=r("conv256_1"),m=r("conv256_2"),r=r("conv256_down_out"),g=t.fc;if(e.push({originalPath:"fc",paramPath:"fc"}),Tp(g,2))return n={conv32_down:n,conv32_1:o,conv32_2:i,conv32_3:a,conv64_down:s,conv64_1:u,conv64_2:c,conv64_3:l,conv128_down:h,conv128_1:p,conv128_2:d,conv256_down:f,conv256_1:v,conv256_2:m,conv256_down_out:r,fc:g},Kd(t,e),{params:n,paramMappings:e};throw new Error("expected weightMap[fc] to be a Tensor2D, instead have "+g)}function Kf(t,e){e=Vf(Uf(t,e.conv1,[1,1],!0),e.conv2);return e=A(e,t),Xc(e)}function Xf(t,e){var r,n=Gf(t,e.conv1),e=(n=Vf(n,e.conv2),Sc(t,2,2,"valid")),t=g(e.shape),o=e.shape[3]!==n.shape[3];return(e.shape[1]!==n.shape[1]||e.shape[2]!==n.shape[2])&&((r=Ip(n.shape))[1]=1,r=g(r),(r=Ip((n=Xr([n,r],1)).shape))[2]=1,r=g(r),n=Xr([n,r],2)),e=o?Xr([e,t],3):e,n=A(e,n),n=Xc(n)}p(Wf,Lf=iu),p(Yf,$f=fs),Yf.prototype.forwardInput=function(e){var r=this.params;if(r)return R(function(){var t=Gf($p(e.toBatchTensor(150,!0).toFloat(),[122.782,117.001,104.298]).div(T(256)),r.conv32_down),t=(t=Kf(t=Ec(t,3,2,"valid"),r.conv32_1),t=Kf(t,r.conv32_2),t=Kf(t,r.conv32_3),t=Kf(t=Xf(t,r.conv64_down),r.conv64_1),t=Kf(t,r.conv64_2),t=Kf(t,r.conv64_3),t=Kf(t=Xf(t,r.conv128_down),r.conv128_1),t=Kf(t,r.conv128_2),t=Kf(t=Xf(t,r.conv256_down),r.conv256_1),(t=Xf(t=Kf(t,r.conv256_2),r.conv256_down_out)).mean([1,2]));return dc(t,r.fc)});throw new Error("FaceRecognitionNet - load model before inference")},Yf.prototype.forward=function(r){return D(this,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:return e=this.forwardInput,[4,Bd(r)];case 1:return[2,e.apply(this,[t.sent()])]}})})},Yf.prototype.computeFaceDescriptor=function(i){return D(this,void 0,void 0,function(){var e,r,n,o=this;return N(this,function(t){switch(t.label){case 0:return[4,Bd(i)];case 1:return e=t.sent(),r=R(function(){return Fn(o.forwardInput(e))}),[4,Promise.all(r.map(function(t){return t.data()}))];case 2:return n=t.sent(),r.forEach(function(t){return t.dispose()}),[2,e.isBatchInput?n:n[0]]}})})},Yf.prototype.getDefaultModelName=function(){return"face_recognition_model"},Yf.prototype.extractParamsFromWeigthMap=jf,Yf.prototype.extractParams=function(t){var e=(t=tf(t=t)).extractWeights,t=t.getRemainingWeights,r=[],n=(o=Hf(e,r)).extractConvLayerParams,o=o.extractResidualLayerParams,n=n(4704,32,7,"conv32_down"),i=o(9216,32,3,"conv32_1"),a=o(9216,32,3,"conv32_2"),s=o(9216,32,3,"conv32_3"),u=o(36864,64,3,"conv64_down",!0),c=o(36864,64,3,"conv64_1"),l=o(36864,64,3,"conv64_2"),h=o(36864,64,3,"conv64_3"),p=o(147456,128,3,"conv128_down",!0),d=o(147456,128,3,"conv128_1"),f=o(147456,128,3,"conv128_2"),v=o(589824,256,3,"conv256_down",!0),m=o(589824,256,3,"conv256_1"),g=o(589824,256,3,"conv256_2"),o=o(589824,256,3,"conv256_down_out"),y=R(function(){return Qc(Ur(e(32768),[128,256]),[1,0])});if(r.push({paramPath:"fc"}),0!==t().length)throw new Error("weights remaing after extract: "+t().length);return{params:{conv32_down:n,conv32_1:i,conv32_2:a,conv32_3:s,conv64_down:u,conv64_1:c,conv64_2:l,conv64_3:h,conv128_down:p,conv128_1:d,conv128_2:f,conv256_down:v,conv256_1:m,conv256_2:g,conv256_down_out:o,fc:y},paramMappings:r}};var $f,su=Yf;function Yf(){return $f.call(this,"FaceRecognitionNet")||this}function Qf(t,e){return Object.assign({},t,{descriptor:e})}function Jf(t,e){return Object.assign({},t,{age:e})}function Zf(t,e,r){return Object.assign({},t,{gender:e,genderProbability:r})}Object.defineProperty(ev.prototype,"minFaceSize",{get:function(){return this._minFaceSize},enumerable:!0,configurable:!0}),Object.defineProperty(ev.prototype,"scaleFactor",{get:function(){return this._scaleFactor},enumerable:!0,configurable:!0}),Object.defineProperty(ev.prototype,"maxNumScales",{get:function(){return this._maxNumScales},enumerable:!0,configurable:!0}),Object.defineProperty(ev.prototype,"scoreThresholds",{get:function(){return this._scoreThresholds},enumerable:!0,configurable:!0}),Object.defineProperty(ev.prototype,"scaleSteps",{get:function(){return this._scaleSteps},enumerable:!0,configurable:!0});var tv=ev;function ev(t){var t=void 0===t?{}:t,e=t.minFaceSize,r=t.scaleFactor,n=t.maxNumScales,o=t.scoreThresholds,t=t.scaleSteps;if(this._name="MtcnnOptions",this._minFaceSize=e||20,this._scaleFactor=r||.709,this._maxNumScales=n||10,this._scoreThresholds=o||[.6,.7,.7],this._scaleSteps=t,"number"!=typeof this._minFaceSize||this._minFaceSize<0)throw new Error(this._name+" - expected minFaceSize to be a number > 0");if("number"!=typeof this._scaleFactor||this._scaleFactor<=0||1<=this._scaleFactor)throw new Error(this._name+" - expected scaleFactor to be a number between 0 and 1");if("number"!=typeof this._maxNumScales||this._maxNumScales<0)throw new Error(this._name+" - expected maxNumScales to be a number > 0");if(!Array.isArray(this._scoreThresholds)||3!==this._scoreThresholds.length||this._scoreThresholds.some(function(t){return"number"!=typeof t}))throw new Error(this._name+" - expected scoreThresholds to be an array of numbers of length 3");if(this._scaleSteps&&(!Array.isArray(this._scaleSteps)||this._scaleSteps.some(function(t){return"number"!=typeof t})))throw new Error(this._name+" - expected scaleSteps to be an array of numbers")}function rv(c,l){function o(t,e,r,n,o){r=Gr(c(t*e*r*r),[r,r,t,e]),t=Wr(c(e));return l.push({paramPath:n+"/filters"},{paramPath:n+"/"+(o?"batch_norm_offset":"bias")}),{filters:r,bias:t}}function h(t,e,r,n){t=o(t,e,r,n,!0);return{filters:t.filters,batch_norm_offset:t.bias}}function t(t,e,r){var n,o,i,a,s,u;return o=r+"/depthwise_conv",i=Gr(c(9*(n=t)),[3,3,n,1]),a=Wr(c(n)),s=Wr(c(n)),u=Wr(c(n)),n=Wr(c(n)),l.push({paramPath:o+"/filters"},{paramPath:o+"/batch_norm_scale"},{paramPath:o+"/batch_norm_offset"},{paramPath:o+"/batch_norm_mean"},{paramPath:o+"/batch_norm_variance"}),{depthwise_conv:{filters:i,batch_norm_scale:a,batch_norm_offset:s,batch_norm_mean:u,batch_norm_variance:n},pointwise_conv:h(t,e,1,r+"/pointwise_conv")}}return{extractMobilenetV1Params:function(){return{conv_0:h(3,32,3,"mobilenetv1/conv_0"),conv_1:t(32,64,"mobilenetv1/conv_1"),conv_2:t(64,128,"mobilenetv1/conv_2"),conv_3:t(128,128,"mobilenetv1/conv_3"),conv_4:t(128,256,"mobilenetv1/conv_4"),conv_5:t(256,256,"mobilenetv1/conv_5"),conv_6:t(256,512,"mobilenetv1/conv_6"),conv_7:t(512,512,"mobilenetv1/conv_7"),conv_8:t(512,512,"mobilenetv1/conv_8"),conv_9:t(512,512,"mobilenetv1/conv_9"),conv_10:t(512,512,"mobilenetv1/conv_10"),conv_11:t(512,512,"mobilenetv1/conv_11"),conv_12:t(512,1024,"mobilenetv1/conv_12"),conv_13:t(1024,1024,"mobilenetv1/conv_13")}},extractPredictionLayerParams:function(){return{conv_0:h(1024,256,1,"prediction_layer/conv_0"),conv_1:h(256,512,3,"prediction_layer/conv_1"),conv_2:h(512,128,1,"prediction_layer/conv_2"),conv_3:h(128,256,3,"prediction_layer/conv_3"),conv_4:h(256,128,1,"prediction_layer/conv_4"),conv_5:h(128,256,3,"prediction_layer/conv_5"),conv_6:h(256,64,1,"prediction_layer/conv_6"),conv_7:h(64,128,3,"prediction_layer/conv_7"),box_predictor_0:{box_encoding_predictor:o(512,12,1,"prediction_layer/box_predictor_0/box_encoding_predictor"),class_predictor:o(512,9,1,"prediction_layer/box_predictor_0/class_predictor")},box_predictor_1:{box_encoding_predictor:o(1024,24,1,"prediction_layer/box_predictor_1/box_encoding_predictor"),class_predictor:o(1024,18,1,"prediction_layer/box_predictor_1/class_predictor")},box_predictor_2:{box_encoding_predictor:o(512,24,1,"prediction_layer/box_predictor_2/box_encoding_predictor"),class_predictor:o(512,18,1,"prediction_layer/box_predictor_2/class_predictor")},box_predictor_3:{box_encoding_predictor:o(256,24,1,"prediction_layer/box_predictor_3/box_encoding_predictor"),class_predictor:o(256,18,1,"prediction_layer/box_predictor_3/class_predictor")},box_predictor_4:{box_encoding_predictor:o(256,24,1,"prediction_layer/box_predictor_4/box_encoding_predictor"),class_predictor:o(256,18,1,"prediction_layer/box_predictor_4/class_predictor")},box_predictor_5:{box_encoding_predictor:o(128,24,1,"prediction_layer/box_predictor_5/box_encoding_predictor"),class_predictor:o(128,18,1,"prediction_layer/box_predictor_5/class_predictor")}}}}}function nv(t){var o,e=[],r=(o=Zd(t,e),{extractMobilenetV1Params:function(){return{conv_0:a("MobilenetV1",0,"mobilenetv1/conv_0"),conv_1:s(1),conv_2:s(2),conv_3:s(3),conv_4:s(4),conv_5:s(5),conv_6:s(6),conv_7:s(7),conv_8:s(8),conv_9:s(9),conv_10:s(10),conv_11:s(11),conv_12:s(12),conv_13:s(13)}},extractPredictionLayerParams:function(){return{conv_0:a("Prediction",0,"prediction_layer/conv_0"),conv_1:a("Prediction",1,"prediction_layer/conv_1"),conv_2:a("Prediction",2,"prediction_layer/conv_2"),conv_3:a("Prediction",3,"prediction_layer/conv_3"),conv_4:a("Prediction",4,"prediction_layer/conv_4"),conv_5:a("Prediction",5,"prediction_layer/conv_5"),conv_6:a("Prediction",6,"prediction_layer/conv_6"),conv_7:a("Prediction",7,"prediction_layer/conv_7"),box_predictor_0:c(0),box_predictor_1:c(1),box_predictor_2:c(2),box_predictor_3:c(3),box_predictor_4:c(4),box_predictor_5:c(5)}}}),n=r.extractMobilenetV1Params,r=r.extractPredictionLayerParams,i=t["Output/extra_dim"];function a(t,e,r){return{filters:o(t+"/Conv2d_"+e+"_pointwise/weights",4,r+"/filters"),batch_norm_offset:o(t+"/Conv2d_"+e+"_pointwise/convolution_bn_offset",1,r+"/batch_norm_offset")}}function s(t){var e="mobilenetv1/conv_"+t,r="MobilenetV1/Conv2d_"+t+"_depthwise",n=e+"/depthwise_conv",e=e+"/pointwise_conv";return{depthwise_conv:{filters:o(r+"/depthwise_weights",4,n+"/filters"),batch_norm_scale:o(r+"/BatchNorm/gamma",1,n+"/batch_norm_scale"),batch_norm_offset:o(r+"/BatchNorm/beta",1,n+"/batch_norm_offset"),batch_norm_mean:o(r+"/BatchNorm/moving_mean",1,n+"/batch_norm_mean"),batch_norm_variance:o(r+"/BatchNorm/moving_variance",1,n+"/batch_norm_variance")},pointwise_conv:a("MobilenetV1",t,e)}}function u(t,e){return{filters:o(t+"/weights",4,e+"/filters"),bias:o(t+"/biases",1,e+"/bias")}}function c(t){return{box_encoding_predictor:u("Prediction/BoxPredictor_"+t+"/BoxEncodingPredictor","prediction_layer/box_predictor_"+t+"/box_encoding_predictor"),class_predictor:u("Prediction/BoxPredictor_"+t+"/ClassPredictor","prediction_layer/box_predictor_"+t+"/class_predictor")}}if(e.push({originalPath:"Output/extra_dim",paramPath:"output_layer/extra_dim"}),Ap(i))return n={mobilenetv1:n(),prediction_layer:r(),output_layer:{extra_dim:i}},Kd(t,e),{params:n,paramMappings:e};throw new Error("expected weightMap['Output/extra_dim'] to be a Tensor3D, instead have "+i)}function ov(e,r,n){return R(function(){var t=nc(e,r.filters,n,"same"),t=A(t,r.batch_norm_offset);return _s(t,0,6)})}var iv=.0010000000474974513;function av(t,e){return R(function(){var s=null,u=ov(t,e.conv_0,[2,2]);if([e.conv_1,e.conv_2,e.conv_3,e.conv_4,e.conv_5,e.conv_6,e.conv_7,e.conv_8,e.conv_9,e.conv_10,e.conv_11,e.conv_12,e.conv_13].forEach(function(t,e){var r,n,o,i,e=e+1,a=(r=e,[2,4,6,12].some(function(t){return t===r})?[2,2]:[1,1]);n=u,o=t.depthwise_conv,i=a,u=ov(u=R(function(){var t=sc(n,o.filters,i,"same"),t=uu(t,o.batch_norm_mean,o.batch_norm_variance,o.batch_norm_offset,o.batch_norm_scale,iv);return _s(t,0,6)}),t.pointwise_conv,[1,1]),11===e&&(s=u)}),null===s)throw new Error("mobileNetV1 - output of conv layer 11 is null");return{out:u,conv11:s}})}function sv(d,t,e,f,v){var r=d.shape[0],m=Math.min(e,r),e=t.map(function(t,e){return{score:t,boxIndex:e}}).filter(function(t){return t.score>v}).sort(function(t,e){return e.score-t.score}),g=[];return e.forEach(function(t){if(!(g.length>=m)){for(var e=t.score,r=g.length-1;0<=r;--r){n=d,o=t.boxIndex,i=g[r],p=h=l=c=u=s=a=void 0,n=n.arraySync(),a=Math.min(n[o][0],n[o][2]),s=Math.min(n[o][1],n[o][3]),u=Math.max(n[o][0],n[o][2]),o=Math.max(n[o][1],n[o][3]),c=Math.min(n[i][0],n[i][2]),l=Math.min(n[i][1],n[i][3]),h=Math.max(n[i][0],n[i][2]),n=Math.max(n[i][1],n[i][3]),p=(h-c)*(n-l);h=(i=(u-a)*(o-s))<=0||p<=0?0:(a=Math.max(a,c),c=Math.max(s,l),s=Math.min(u,h),l=Math.min(o,n),(u=Math.max(s-a,0)*Math.max(l-c,0))/(i+p-u));if(0!=h&&(t.score*=h<=f?1:0,t.score<=v))break}e===t.score&&g.push(t.boxIndex)}var n,o,i,a,s,u,c,l,h,p}),g}function uv(t,e){t=Fn(Qc(t=t,[1,0]));var t={sizes:r=[Mu(t[2],t[0]),Mu(t[3],t[1])],centers:[A(t[0],bu(r[0],T(2))),A(t[1],bu(r[1],T(2)))]},r=t.sizes,t=t.centers,e=Fn(Qc(e,[1,0])),n=bu(Au(Ts(bu(e[2],T(5))),r[0]),T(2)),o=A(Au(bu(e[0],T(10)),r[0]),t[0]),i=bu(Au(Ts(bu(e[3],T(5))),r[1]),T(2)),e=A(Au(bu(e[1],T(10)),r[1]),t[1]);return Qc(Tn([Mu(o,n),Mu(e,i),A(o,n),A(e,i)]),[1,0])}function cv(e,r){return R(function(){var t=e.shape[0];return{boxPredictionEncoding:In(jd(e,r.box_encoding_predictor),[t,-1,1,4]),classPrediction:In(jd(e,r.class_predictor),[t,-1,3])}})}Object.defineProperty(dv.prototype,"minConfidence",{get:function(){return this._minConfidence},enumerable:!0,configurable:!0}),Object.defineProperty(dv.prototype,"maxResults",{get:function(){return this._maxResults},enumerable:!0,configurable:!0});var lv,hv,pv=dv;function dv(t){var t=void 0===t?{}:t,e=t.minConfidence,t=t.maxResults;if(this._name="SsdMobilenetv1Options",this._minConfidence=e||.5,this._maxResults=t||100,"number"!=typeof this._minConfidence||this._minConfidence<=0||1<=this._minConfidence)throw new Error(this._name+" - expected minConfidence to be a number between 0 and 1");if("number"!=typeof this._maxResults)throw new Error(this._name+" - expected maxResults to be a number")}function fv(){return lv.call(this,"SsdMobilenetv1")||this}function vv(){return null!==hv&&hv.apply(this,arguments)||this}p(fv,lv=fs),fv.prototype.forwardInput=function(r){var c=this.params;if(c)return R(function(){var a,s,u,n,o,i,t=r.toBatchTensor(512,!1).toFloat(),t=av(Mu(Au(t,T(.007843137718737125)),T(1)),c.mobilenetv1),t=(a=t.out,s=t.conv11,u=c.prediction_layer,R(function(){var t=ov(a,u.conv_0,[1,1]),t=ov(t,u.conv_1,[2,2]),e=ov(t,u.conv_2,[1,1]),e=ov(e,u.conv_3,[2,2]),r=ov(e,u.conv_4,[1,1]),r=ov(r,u.conv_5,[2,2]),n=ov(r,u.conv_6,[1,1]),n=ov(n,u.conv_7,[2,2]),o=cv(s,u.box_predictor_0),i=cv(a,u.box_predictor_1),t=cv(t,u.box_predictor_2),e=cv(e,u.box_predictor_3),r=cv(r,u.box_predictor_4),n=cv(n,u.box_predictor_5);return{boxPredictions:Xr([o.boxPredictionEncoding,i.boxPredictionEncoding,t.boxPredictionEncoding,e.boxPredictionEncoding,r.boxPredictionEncoding,n.boxPredictionEncoding],1),classPredictions:Xr([o.classPrediction,i.classPrediction,t.classPrediction,e.classPrediction,r.classPrediction,n.classPrediction],1)}})),e=t.boxPredictions;return n=e,o=t.classPredictions,i=c.output_layer,R(function(){var t=n.shape[0],e=uv(In(An(i.extra_dim,[t,1,1]),[-1,4]),In(n,[-1,4])),e=In(e,[t,e.shape[0]/t,4]),r=zs(kc(o,[0,0,1],[-1,-1,-1])),r=kc(r,[0,0,0],[-1,-1,1]),r=In(r,[t,r.shape[1]]);return{boxes:Fn(e),scores:Fn(r)}})});throw new Error("SsdMobilenetv1 - load model before inference")},fv.prototype.forward=function(r){return D(this,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:return e=this.forwardInput,[4,Bd(r)];case 1:return[2,e.apply(this,[t.sent()])]}})})},fv.prototype.locateFaces=function(y,x){return void 0===x&&(x={}),D(this,void 0,void 0,function(){var e,r,i,n,o,a,s,u,c,l,h,p,d,f,v,m,g;return N(this,function(t){switch(t.label){case 0:return r=new pv(x),e=r.maxResults,r=r.minConfidence,[4,Bd(y)];case 1:for(i=t.sent(),a=this.forwardInput(i),n=a.boxes,o=a.scores,a=n[0],s=o[0],u=1;u<n.length;u++)n[u].dispose(),o[u].dispose();return h=(l=Array).from,[4,s.data()];case 2:return c=h.apply(l,[t.sent()]),p=sv(a,c,e,.5,r),d=i.getReshapedInputDimensions(0),g=i.inputSize,f=g/d.width,v=g/d.height,m=a.arraySync(),g=p.map(function(t){var e=[Math.max(0,m[t][0]),Math.min(1,m[t][2])].map(function(t){return t*v}),r=e[0],e=e[1],n=[Math.max(0,m[t][1]),Math.min(1,m[t][3])].map(function(t){return t*f}),o=n[0];return new jp(c[t],new Jp(o,r,n[1]-o,e-r),{height:i.getInputHeight(0),width:i.getInputWidth(0)})}),a.dispose(),s.dispose(),[2,g]}})})},fv.prototype.getDefaultModelName=function(){return"ssd_mobilenetv1_model"},fv.prototype.extractParamsFromWeigthMap=nv,fv.prototype.extractParams=function(t){var e=[],r=(t=tf(t=t)).extractWeights,t=t.getRemainingWeights,n=(o=rv(r,e)).extractMobilenetV1Params,o=o.extractPredictionLayerParams,n=n(),o=o(),r={extra_dim:Vr(r(20472),[1,5118,4])};if(e.push({paramPath:"output_layer/extra_dim"}),0!==t().length)throw new Error("weights remaing after extract: "+t().length);return{params:{mobilenetv1:n,prediction_layer:o,output_layer:r},paramMappings:e}},p(vv,hv=cu=fv);var mv=[new P(.738768,.874946),new P(2.42204,2.65704),new P(4.30971,7.04493),new P(10.246,4.59428),new P(12.6868,11.8741)],gv=[new P(1.603231,2.094468),new P(6.041143,7.080126),new P(2.882459,3.518061),new P(4.266906,5.178857),new P(9.041765,10.66308)],yv=[117.001,114.697,97.404],xv=function(t){return"number"==typeof t};function bv(e){return R(function(){var t=Au(e,T(.10000000149011612));return A(Xc(Mu(e,t)),t)})}function wv(e,r){return R(function(){var t=gn(e,[[0,0],[1,1],[1,1],[0,0]]),t=nc(t,r.conv.filters,[1,1],"valid");return t=Mu(t,r.bn.sub),t=Au(t,r.bn.truediv),bv(A(t,r.conv.bias))})}function Cv(e,r){return R(function(){var t=gn(e,[[0,0],[1,1],[1,1],[0,0]]),t=lc(t,r.depthwise_filter,r.pointwise_filter,[1,1],"valid");return bv(A(t,r.bias))})}function Ev(o,i){var a=Xd(o,i);var t=Qd(o,i);return{extractConvParams:a,extractConvWithBatchNormParams:function(t,e,r){var n,t=a(t,e,3,r+"/conv");return r=r+"/bn",n=Wr(o(e=e)),e=Wr(o(e)),i.push({paramPath:r+"/sub"},{paramPath:r+"/truediv"}),{conv:t,bn:{sub:n,truediv:e}}},extractSeparableConvParams:t}}function Sv(t,e){var r=Zd(t,e);function n(t){return{filters:r(t+"/filters",4),bias:r(t+"/bias",1)}}return{extractConvParams:n,extractConvWithBatchNormParams:function(t){return{conv:n(t+"/conv"),bn:{sub:r((t=t+"/bn")+"/sub",1),truediv:r(t+"/truediv",1)}}},extractSeparableConvParams:Jd(r)}}Object.defineProperty(Rv.prototype,"inputSize",{get:function(){return this._inputSize},enumerable:!0,configurable:!0}),Object.defineProperty(Rv.prototype,"scoreThreshold",{get:function(){return this._scoreThreshold},enumerable:!0,configurable:!0});var _v,Iv=Rv;function Rv(t){var t=void 0===t?{}:t,e=t.inputSize,t=t.scoreThreshold;if(this._name="TinyYolov2Options",this._inputSize=e||416,this._scoreThreshold=t||.5,"number"!=typeof this._inputSize||this._inputSize%32!=0)throw new Error(this._name+" - expected inputSize to be a number divisible by 32");if("number"!=typeof this._scoreThreshold||this._scoreThreshold<=0||1<=this._scoreThreshold)throw new Error(this._name+" - expected scoreThreshold to be a number between 0 and 1")}function kv(t){var e=_v.call(this,"TinyYolov2")||this,r=t;if(!r)throw new Error("invalid config: "+r);if("boolean"!=typeof r.withSeparableConvs)throw new Error("config.withSeparableConvs has to be a boolean, have: "+r.withSeparableConvs);if(!xv(r.iouThreshold)||r.iouThreshold<0||1<r.iouThreshold)throw new Error("config.iouThreshold has to be a number between [0, 1], have: "+r.iouThreshold);if(!Array.isArray(r.classes)||!r.classes.length||!r.classes.every(function(t){return"string"==typeof t}))throw new Error("config.classes has to be an array class names: string[], have: "+JSON.stringify(r.classes));if(!Array.isArray(r.anchors)||!r.anchors.length||!r.anchors.map(function(t){return t||{}}).every(function(t){return xv(t.x)&&xv(t.y)}))throw new Error("config.anchors has to be an array of { x: number, y: number }, have: "+JSON.stringify(r.anchors));if(!r.meanRgb||Array.isArray(r.meanRgb)&&3===r.meanRgb.length&&r.meanRgb.every(xv))return e._config=t,e;throw new Error("config.meanRgb has to be an array of shape [number, number, number], have: "+JSON.stringify(r.meanRgb))}p(kv,_v=fs),Object.defineProperty(kv.prototype,"config",{get:function(){return this._config},enumerable:!0,configurable:!0}),Object.defineProperty(kv.prototype,"withClassScores",{get:function(){return this.config.withClassScores||1<this.config.classes.length},enumerable:!0,configurable:!0}),Object.defineProperty(kv.prototype,"boxEncodingSize",{get:function(){return 5+(this.withClassScores?this.config.classes.length:0)},enumerable:!0,configurable:!0}),kv.prototype.runTinyYolov2=function(t,e){t=wv(t,e.conv0);return t=wv(Ec(t,[2,2],[2,2],"same"),e.conv1),t=wv(Ec(t,[2,2],[2,2],"same"),e.conv2),t=wv(Ec(t,[2,2],[2,2],"same"),e.conv3),t=wv(Ec(t,[2,2],[2,2],"same"),e.conv4),t=wv(Ec(t,[2,2],[2,2],"same"),e.conv5),t=wv(Ec(t,[2,2],[1,1],"same"),e.conv6),jd(wv(t,e.conv7),e.conv8,"valid",!1)},kv.prototype.runMobilenet=function(t,e){t=this.config.isFirstLayerConv2d?bv(jd(t,e.conv0,"valid",!1)):Cv(t,e.conv0);return t=Cv(Ec(t,[2,2],[2,2],"same"),e.conv1),t=Cv(Ec(t,[2,2],[2,2],"same"),e.conv2),t=Cv(Ec(t,[2,2],[2,2],"same"),e.conv3),t=Cv(Ec(t,[2,2],[2,2],"same"),e.conv4),t=Cv(Ec(t,[2,2],[2,2],"same"),e.conv5),t=Ec(t,[2,2],[1,1],"same"),t=e.conv6?Cv(t,e.conv6):t,jd(e.conv7?Cv(t,e.conv7):t,e.conv8,"valid",!1)},kv.prototype.forwardInput=function(e,r){var n=this,o=this.params;if(o)return R(function(){var t=e.toBatchTensor(r,!1).toFloat();return t=(t=n.config.meanRgb?$p(t,n.config.meanRgb):t).div(T(256)),n.config.withSeparableConvs?n.runMobilenet(t,o):n.runTinyYolov2(t,o)});throw new Error("TinyYolov2 - load model before inference")},kv.prototype.forward=function(r,n){return D(this,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:return e=this.forwardInput,[4,Bd(r)];case 1:return[4,e.apply(this,[t.sent(),n])];case 2:return[2,t.sent()]}})})},kv.prototype.detect=function(d,f){return void 0===f&&(f={}),D(this,void 0,void 0,function(){var e,r,n,o,i,a,s,u,c,l,h,p=this;return N(this,function(t){switch(t.label){case 0:return r=new Iv(f),e=r.inputSize,r=r.scoreThreshold,[4,Bd(d)];case 1:return n=t.sent(),[4,this.forwardInput(n,e)];case 2:return o=t.sent(),i=R(function(){return Fn(o)[0].expandDims()}),a={width:n.getInputWidth(0),height:n.getInputHeight(0)},[4,this.extractBoxes(i,n.getReshapedInputDimensions(0),r)];case 3:return h=t.sent(),o.dispose(),i.dispose(),s=h.map(function(t){return t.box}),u=h.map(function(t){return t.score}),c=h.map(function(t){return t.classScore}),l=h.map(function(t){return p.config.classes[t.label]}),h=Xp(s.map(function(t){return t.rescale(e)}),u,this.config.iouThreshold,!0),[2,h.map(function(t){return new Gp(u[t],c[t],l[t],s[t],a)})]}})})},kv.prototype.getDefaultModelName=function(){return""},kv.prototype.extractParamsFromWeigthMap=function(t){return t=t,e=this.config,o=(a=Sv(t,n=[])).extractConvParams,i=a.extractConvWithBatchNormParams,a=a.extractSeparableConvParams,e=e.withSeparableConvs?(r=e.filterSizes&&e.filterSizes.length||9,{conv0:(e.isFirstLayerConv2d?o:a)("conv0"),conv1:a("conv1"),conv2:a("conv2"),conv3:a("conv3"),conv4:a("conv4"),conv5:a("conv5"),conv6:7<r?a("conv6"):void 0,conv7:8<r?a("conv7"):void 0,conv8:o("conv8")}):{conv0:i("conv0"),conv1:i("conv1"),conv2:i("conv2"),conv3:i("conv3"),conv4:i("conv4"),conv5:i("conv5"),conv6:i("conv6"),conv7:i("conv7"),conv8:o("conv8")},Kd(t,n),{params:e,paramMappings:n};var e,r,n,o,i,a},kv.prototype.extractParams=function(t){var e=this.config.filterSizes||kv.DEFAULT_FILTER_SIZES,r=e?e.length:void 0;if(7!==r&&8!==r&&9!==r)throw new Error("TinyYolov2 - expected 7 | 8 | 9 convolutional filters, but found "+r+" filterSizes in config");var n,o,i,a,s,u,c,l,h,r=t,t=this.config,p=this.boxEncodingSize,d=(r=tf(r)).extractWeights,r=r.getRemainingWeights,f=[],v=(d=Ev(d,f)).extractConvParams,m=d.extractConvWithBatchNormParams,d=d.extractSeparableConvParams;if(t=t.withSeparableConvs?(n=e[0],o=e[1],i=e[2],a=e[3],s=e[4],u=e[5],c=e[6],l=e[7],h=e[8],{conv0:t.isFirstLayerConv2d?v(n,o,3,"conv0"):d(n,o,"conv0"),conv1:d(o,i,"conv1"),conv2:d(i,a,"conv2"),conv3:d(a,s,"conv3"),conv4:d(s,u,"conv4"),conv5:d(u,c,"conv5"),conv6:l?d(c,l,"conv6"):void 0,conv7:h?d(l,h,"conv7"):void 0,conv8:v(h||l||c,5*p,1,"conv8")}):(n=e[0],i=e[2],a=e[3],s=e[4],u=e[5],c=e[6],l=e[7],h=e[8],{conv0:m(n,o=e[1],"conv0"),conv1:m(o,i,"conv1"),conv2:m(i,a,"conv2"),conv3:m(a,s,"conv3"),conv4:m(s,u,"conv4"),conv5:m(u,c,"conv5"),conv6:m(c,l,"conv6"),conv7:m(l,h,"conv7"),conv8:v(h,5*p,1,"conv8")}),0!==r().length)throw new Error("weights remaing after extract: "+r().length);return{params:t,paramMappings:f}},kv.prototype.extractBoxes=function(S,_,I){return D(this,void 0,void 0,function(){var e,r,n,o,i,a,s,u,c,l,h,p,d,f,v,m,g,y,x,b,w,C,E=this;return N(this,function(t){switch(t.label){case 0:return e=_.width,s=_.height,r=Math.max(e,s),e=r/e,r=r/s,n=S.shape[1],o=this.config.anchors.length,s=R(function(){var t=S.reshape([n,n,o,E.boxEncodingSize]);return[t.slice([0,0,0,0],[n,n,o,4]),t.slice([0,0,0,4],[n,n,o,1]),E.withClassScores?Qn(t.slice([0,0,0,5],[n,n,o,E.config.classes.length]),3):T(0)]}),i=s[0],a=s[1],s=s[2],u=[],[4,a.array()];case 1:return c=t.sent(),[4,i.array()];case 2:l=t.sent(),h=0,t.label=3;case 3:if(!(h<n))return[3,12];p=0,t.label=4;case 4:if(!(p<n))return[3,11];d=0,t.label=5;case 5:return d<o?(f=Yp(c[h][p][d][0]),!I||I<f?(g=(p+Yp(l[h][p][d][0]))/n*e,y=(h+Yp(l[h][p][d][1]))/n*r,v=Math.exp(l[h][p][d][2])*this.config.anchors[d].x/n*e,m=Math.exp(l[h][p][d][3])*this.config.anchors[d].y/n*r,g=g-v/2,y=y-m/2,x={row:h,col:p,anchor:d},this.withClassScores?[4,this.extractPredictedClass(s,x)]:[3,7]):[3,9]):[3,10];case 6:return C=t.sent(),[3,8];case 7:C={classScore:1,label:0},t.label=8;case 8:b=(w=C).classScore,w=w.label,u.push(_p({box:new Up(g,y,g+v,y+m),score:f,classScore:f*b,label:w},x)),t.label=9;case 9:return d++,[3,5];case 10:return p++,[3,4];case 11:return h++,[3,3];case 12:return i.dispose(),a.dispose(),s.dispose(),[2,u]}})})},kv.prototype.extractPredictedClass=function(e,a){return D(this,void 0,void 0,function(){var r,n,o,i;return N(this,function(t){switch(t.label){case 0:return r=a.row,n=a.col,o=a.anchor,[4,e.array()];case 1:return i=t.sent(),[2,Array(this.config.classes.length).fill(0).map(function(t,e){return i[r][n][o][e]}).map(function(t,e){return{classScore:t,label:e}}).reduce(function(t,e){return t.classScore>e.classScore?t:e})]}})})},kv.DEFAULT_FILTER_SIZES=[3,16,32,64,128,256,512,1024,1024],p(Av,Tv=lu=kv),Object.defineProperty(Av.prototype,"withSeparableConvs",{get:function(){return this.config.withSeparableConvs},enumerable:!0,configurable:!0}),Object.defineProperty(Av.prototype,"anchors",{get:function(){return this.config.anchors},enumerable:!0,configurable:!0}),Av.prototype.locateFaces=function(e,r){return D(this,void 0,void 0,function(){return N(this,function(t){switch(t.label){case 0:return[4,this.detect(e,r)];case 1:return[2,t.sent().map(function(t){return new jp(t.score,t.relativeBox,{width:t.imageWidth,height:t.imageHeight})})]}})})},Av.prototype.getDefaultModelName=function(){return this.withSeparableConvs?"tiny_yolov2_separable_conv_model":"tiny_yolov2_model"},Av.prototype.extractParamsFromWeigthMap=function(t){return Tv.prototype.extractParamsFromWeigthMap.call(this,t)};var Tv,hu=Av;function Av(t){void 0===t&&(t=!0);t=Object.assign({},{withSeparableConvs:t,iouThreshold:.4,classes:["face"]},t?{anchors:gv,meanRgb:yv}:{anchors:mv,withClassScores:!0});return Tv.call(this,t)||this}p(Nv,Dv=Iv);var Dv,Fv=Nv;function Nv(){var t=null!==Dv&&Dv.apply(this,arguments)||this;return t._name="TinyFaceDetectorOptions",t}function Pv(){}function Mv(a,s,u,c,l){return void 0===l&&(l=function(t){return t.alignedRect}),D(this,void 0,void 0,function(){var e,r,n,o,i;return N(this,function(t){switch(t.label){case 0:return e=a.map(function(t){return yf(t)?l(t):t.detection}),(n=c)?[3,5]:s instanceof re?[4,zd(s,e)]:[3,2];case 1:return o=t.sent(),[3,4];case 2:return[4,Ld(s,e)];case 3:o=t.sent(),t.label=4;case 4:n=o,t.label=5;case 5:return[4,u(r=n)];case 6:return i=t.sent(),r.forEach(function(t){return t instanceof re&&t.dispose()}),[2,i]}})})}function Ov(e,n,o,i,a){return D(this,void 0,void 0,function(){var r=this;return N(this,function(t){return[2,Mv([e],n,function(e){return D(r,void 0,void 0,function(){return N(this,function(t){return[2,o(e[0])]})})},i,a)]})})}Pv.prototype.then=function(r){return D(this,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:return e=r,[4,this.run()];case 1:return[2,e.apply(void 0,[t.sent()])]}})})},Pv.prototype.run=function(){return D(this,void 0,void 0,function(){return N(this,function(t){throw new Error("ComposableTask - run is not implemented")})})},$r=Pv;var Bv=2,Lv=12;function zv(r,n){var u=Xd(r,n),c=$d(r,n);function l(t,e){t=Wr(r(t));return n.push({paramPath:e}),t}function h(t,e,r){return void 0===r&&(r=!1),{conv1:u(t[0],t[1],3,e+"/conv1"),prelu1_alpha:l(t[1],e+"/prelu1_alpha"),conv2:u(t[1],t[2],3,e+"/conv2"),prelu2_alpha:l(t[2],e+"/prelu2_alpha"),conv3:u(t[2],t[3],r?2:3,e+"/conv3"),prelu3_alpha:l(t[3],e+"/prelu3_alpha")}}return{extractPNetParams:function(){var t=h([3,10,16,32],"pnet"),e=u(32,2,1,"pnet/conv4_1"),r=u(32,4,1,"pnet/conv4_2");return _p(_p({},t),{conv4_1:e,conv4_2:r})},extractRNetParams:function(){var t=h([3,28,48,64],"rnet",!0),e=c(576,128,"rnet/fc1"),r=l(128,"rnet/prelu4_alpha"),n=c(128,2,"rnet/fc2_1"),o=c(128,4,"rnet/fc2_2");return _p(_p({},t),{fc1:e,prelu4_alpha:r,fc2_1:n,fc2_2:o})},extractONetParams:function(){var t=h([3,32,64,64],"onet"),e=u(64,128,2,"onet/conv4"),r=l(128,"onet/prelu4_alpha"),n=c(1152,256,"onet/fc1"),o=l(256,"onet/prelu5_alpha"),i=c(256,2,"onet/fc2_1"),a=c(256,4,"onet/fc2_2"),s=c(256,10,"onet/fc2_3");return _p(_p({},t),{conv4:e,prelu4_alpha:r,fc1:n,prelu5_alpha:o,fc2_1:i,fc2_2:a,fc2_3:s})}}}function Wv(t,e){var r=Zd(t,e);function u(t){return{filters:r(t+"/weights",4,t+"/filters"),bias:r(t+"/bias",1)}}function c(t){return{weights:r(t+"/weights",2),bias:r(t+"/bias",1)}}function l(t){return r(t,1)}function h(t){return{conv1:u(t+"/conv1"),prelu1_alpha:l(t+"/prelu1_alpha"),conv2:u(t+"/conv2"),prelu2_alpha:l(t+"/prelu2_alpha"),conv3:u(t+"/conv3"),prelu3_alpha:l(t+"/prelu3_alpha")}}return{extractPNetParams:function(){var t=h("pnet"),e=u("pnet/conv4_1"),r=u("pnet/conv4_2");return _p(_p({},t),{conv4_1:e,conv4_2:r})},extractRNetParams:function(){var t=h("rnet"),e=c("rnet/fc1"),r=l("rnet/prelu4_alpha"),n=c("rnet/fc2_1"),o=c("rnet/fc2_2");return _p(_p({},t),{fc1:e,prelu4_alpha:r,fc2_1:n,fc2_2:o})},extractONetParams:function(){var t=h("onet"),e=u("onet/conv4"),r=l("onet/prelu4_alpha"),n=c("onet/fc1"),o=l("onet/prelu5_alpha"),i=c("onet/fc2_1"),a=c("onet/fc2_2"),s=c("onet/fc2_3");return _p(_p({},t),{conv4:e,prelu4_alpha:r,fc1:n,prelu5_alpha:o,fc2_1:i,fc2_2:a,fc2_3:s})}}}function Uv(t,e){var r=e[0],e=e[1];return{height:Math.floor(r*t),width:Math.floor(e*t)}}p(Hv,Vv=zp);var Vv,Gv=Hv;function Hv(t,e,r,n){return Vv.call(this,{left:t,top:e,right:r,bottom:n},!0)||this}function qv(t){return R(function(){return Au(Mu(t,T(127.5)),T(.0078125))})}function jv(t,e){return R(function(){return A(Xc(t),Au(e,Ms(Xc(Ms(t)))))})}function Kv(e,r,n){return void 0===n&&(n=!1),R(function(){var t=jv(jd(e,r.conv1,"valid"),r.prelu1_alpha);return t=jv(jd(Ec(t,n?[2,2]:[3,3],[2,2],"same"),r.conv2,"valid"),r.prelu2_alpha),jv(jd(n?t:Ec(t,[3,3],[2,2],"valid"),r.conv3,"valid"),r.prelu3_alpha)})}function Xv(c,t,i,l,a){a.stage1=[];var e,r,n=t.map(function(u){return R(function(){var n,o,r,i,t={scale:u},e=(r=c,i=u,R(function(){var t=Uv(i,r.shape.slice(1)),e=t.height,e=qv(Bl.resizeBilinear(r,[e,t.width]));return Qc(e,[0,2,1,3])})),a=Date.now(),e=(n=e,o=l,R(function(){var t=Kv(n,o,!0),e=jd(t,o.conv4_1,"valid"),r=fn(zc(e,3),3);return{prob:Qn(Mu(e,r),3),regions:jd(t,o.conv4_2,"valid")}})),s=e.prob,e=e.regions;return t.pnet=Date.now()-a,{scoresTensor:Fn(Fn(s,3)[1])[0],regionsTensor:Fn(e)[0],scale:u,statsForScale:t}})}).map(function(t){var e=t.scoresTensor,r=t.regionsTensor,n=t.statsForScale,o=((t,o,i,e)=>{for(var r=[],a=t.arraySync(),n=0;n<t.shape[0];n++)for(var s=0;s<t.shape[1];s++)a[n][s]>=e&&r.push(new P(s,n));return r.map(function(t){var e=new Up(Math.round((t.y*Bv+1)/i),Math.round((t.x*Bv+1)/i),Math.round((t.y*Bv+Lv)/i),Math.round((t.x*Bv+Lv)/i)),r=a[t.y][t.x],n=o.arraySync();return{cell:e,score:r,region:new Gv(n[t.y][t.x][0],n[t.y][t.x][1],n[t.y][t.x][2],n[t.y][t.x][3])}})})(e,r,t.scale,i);return e.dispose(),r.dispose(),o.length?(t=Date.now(),e=Xp(o.map(function(t){return t.cell}),o.map(function(t){return t.score}),.5),n.nms=Date.now()-t,n.numBoxes=e.length,a.stage1.push(n),e.map(function(t){return o[t]})):(a.stage1.push(n),[])}).reduce(function(t,e){return t.concat(e)},[]),t=[],o=[];return 0<n.length&&(e=Date.now(),r=Xp(n.map(function(t){return t.cell}),n.map(function(t){return t.score}),.7),a.stage1_nms=Date.now()-e,o=r.map(function(t){return n[t].score}),t=r.map(function(t){return n[t]}).map(function(t){var e=t.cell,t=t.region;return new Up(e.left+t.left*e.width,e.top+t.top*e.height,e.right+t.right*e.width,e.bottom+t.bottom*e.height).toSquare().round()})),{boxes:t,scores:o}}function $v(s,n,t){var u=t.width,c=t.height;return D(this,void 0,void 0,function(){var a,e,i,r=this;return N(this,function(t){switch(t.label){case 0:return a=Td(s),[4,Promise.all(n.map(function(i){return D(r,void 0,void 0,function(){var e,r,n,o;return N(this,function(t){return r=i.padAtBorders(s.height,s.width),n=r.y,e=r.ey,o=r.ex,r=r.x-1,n=n-1,o=a.getImageData(r,n,o-r,e-n),[2,(Rd.isNodejs()?Nd:createImageBitmap)(o)]})})}))];case 1:return e=t.sent(),i=[],e.forEach(function(t){var e=Td(Fd({width:u,height:c}));e.drawImage(t,0,0,u,c);for(var r=e.getImageData(0,0,u,c).data,n=[],o=0;o<r.length;o+=4)n.push(r[o+2]),n.push(r[o+1]),n.push(r[o]);i.push(n)}),[2,i.map(function(t){return R(function(){return qv(Qc(Gr(t,[1,u,c,3]),[0,2,1,3]).toFloat())})})]}})})}function Yv(f,v,m,g,y){return D(this,void 0,void 0,function(){var e,r,n,o,i,a,s,u,c,l,h,p,d;return N(this,function(t){switch(t.label){case 0:return e=Date.now(),[4,$v(f,v,{width:24,height:24})];case 1:return n=t.sent(),y.stage2_extractImagePatches=Date.now()-e,e=Date.now(),r=n.map(function(t){n=t,o=g;var n,o,e=R(function(){var t=Kv(n,o),t=jv(uf(In(t,[t.shape[0],o.fc1.weights.shape[0]]),o.fc1),o.prelu4_alpha),e=uf(t,o.fc2_1),r=fn(zc(e,1),1),e=Qn(Mu(e,r),1),r=uf(t,o.fc2_2);return{scores:Fn(e,1)[1],regions:r}});return t.dispose(),e}),y.stage2_rnet=Date.now()-e,n=1<r.length?Xr(r.map(function(t){return t.scores})):r[0].scores,a=(i=Array).from,[4,n.data()];case 2:return o=a.apply(i,[t.sent()]),n.dispose(),s=o.map(function(t,e){return{score:t,idx:e}}).filter(function(t){return t.score>m}).map(function(t){return t.idx}),u=s.map(function(t){return v[t]}),c=s.map(function(t){return o[t]}),l=[],h=[],0<u.length&&(e=Date.now(),p=Xp(u,c,.7),y.stage2_nms=Date.now()-e,d=p.map(function(t){t=r[s[t]].regions.arraySync();return new Gv(t[0][0],t[0][1],t[0][2],t[0][3])}),h=p.map(function(t){return c[t]}),l=p.map(function(t,e){return u[t].calibrate(d[e])})),r.forEach(function(t){t.regions.dispose(),t.scores.dispose()}),[2,{boxes:l,scores:h}]}})})}function Qv(f,v,m,g,y){return D(this,void 0,void 0,function(){var e,i,r,n,o,a,s,u,c,l,h,p,d;return N(this,function(t){switch(t.label){case 0:return e=Date.now(),[4,$v(f,v,{width:48,height:48})];case 1:return r=t.sent(),y.stage3_extractImagePatches=Date.now()-e,e=Date.now(),i=r.map(function(t){n=t,o=g;var n,o,e=R(function(){var t=Kv(n,o);t=jv(jd(Ec(t,[2,2],[2,2],"same"),o.conv4,"valid"),o.prelu4_alpha);var t=jv(uf(In(t,[t.shape[0],o.fc1.weights.shape[0]]),o.fc1),o.prelu5_alpha),e=uf(t,o.fc2_1),r=fn(zc(e,1),1),e=Qn(Mu(e,r),1),r=uf(t,o.fc2_2),t=uf(t,o.fc2_3);return{scores:Fn(e,1)[1],regions:r,points:t}});return t.dispose(),e}),y.stage3_onet=Date.now()-e,r=1<i.length?Xr(i.map(function(t){return t.scores})):i[0].scores,a=(o=Array).from,[4,r.data()];case 2:return n=a.apply(o,[t.sent()]),r.dispose(),h=n.map(function(t,e){return{score:t,idx:e}}).filter(function(t){return t.score>m}).map(function(t){return t.idx}),s=h.map(function(t){t=i[t].regions.arraySync();return new Gv(t[0][0],t[0][1],t[0][2],t[0][3])}),u=h.map(function(t,e){return v[t].calibrate(s[e])}),c=h.map(function(t){return n[t]}),l=[],h=[],p=[],0<u.length&&(e=Date.now(),d=Xp(u,c,.7,!1),y.stage3_nms=Date.now()-e,l=d.map(function(t){return u[t]}),h=d.map(function(t){return c[t]}),p=d.map(function(n,o){return Array(5).fill(0).map(function(t,e){var r=i[n].points.arraySync();return new P(r[0][e]*(l[o].width+1)+l[o].left,r[0][e+5]*(l[o].height+1)+l[o].top)})})),i.forEach(function(t){t.regions.dispose(),t.scores.dispose(),t.points.dispose()}),[2,{boxes:l,scores:h,points:p}]}})})}p(Zv,Jv=fs),Zv.prototype.load=function(e){return D(this,void 0,void 0,function(){return N(this,function(t){return console.warn("mtcnn is deprecated and will be removed soon"),[2,Jv.prototype.load.call(this,e)]})})},Zv.prototype.loadFromDisk=function(e){return D(this,void 0,void 0,function(){return N(this,function(t){return console.warn("mtcnn is deprecated and will be removed soon"),[2,Jv.prototype.loadFromDisk.call(this,e)]})})},Zv.prototype.forwardInput=function(v,m){return void 0===m&&(m={}),D(this,void 0,void 0,function(){var e,r,n,o,i,a,s,u,c,l,h,p,d,f;return N(this,function(t){switch(t.label){case 0:if(!(e=this.params))throw new Error("Mtcnn - load model before inference");if(r=v.canvases[0])return n={},o=Date.now(),i=R(function(){return t=fn(Jh.fromPixels(r)).toFloat(),R(function(){return Tn(Fn(t,3).reverse(),3)});var t}),a=function(t){return i.dispose(),n.total=Date.now()-o,t},f=i.shape.slice(1),s=f[0],u=f[1],f=new tv(m),l=f.minFaceSize,h=f.scaleFactor,p=f.maxNumScales,c=f.scoreThresholds,f=(f.scaleSteps||((t,e,r)=>{for(var n=r[0],o=Lv/t,i=[],a=Math.min(n,r[1])*o,s=0;12<=a;)i.push(o*Math.pow(e,s)),a*=e,s+=1;return i})(l,h,[s,u])).filter(function(t){t=Uv(t,[s,u]);return Math.min(t.width,t.height)>Lv}).slice(0,p),n.scales=f,n.pyramid=f.map(function(t){return Uv(t,[s,u])}),l=Date.now(),[4,Xv(i,f,c[0],e.pnet,n)];throw new Error("Mtcnn - inputCanvas is not defined, note that passing tensors into Mtcnn.forwardInput is not supported yet.");case 1:return h=t.sent(),n.total_stage1=Date.now()-l,h.boxes.length?(n.stage2_numInputBoxes=h.boxes.length,l=Date.now(),[4,Yv(r,h.boxes,c[1],e.rnet,n)]):[2,a({results:[],stats:n})];case 2:return p=t.sent(),n.total_stage2=Date.now()-l,p.boxes.length?(n.stage3_numInputBoxes=p.boxes.length,l=Date.now(),[4,Qv(r,p.boxes,c[2],e.onet,n)]):[2,a({results:[],stats:n})];case 3:return d=t.sent(),n.total_stage3=Date.now()-l,f=d.boxes.map(function(e,t){return xf(yd({},new jp(d.scores[t],new Jp(e.left/u,e.top/s,e.width/u,e.height/s),{height:s,width:u})),new nd(d.points[t].map(function(t){return t.sub(new P(e.left,e.top)).div(new P(e.width,e.height))}),{width:e.width,height:e.height}))}),[2,a({results:f,stats:n})]}})})},Zv.prototype.forward=function(r,n){return void 0===n&&(n={}),D(this,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:return e=this.forwardInput,[4,Bd(r)];case 1:return[4,e.apply(this,[t.sent(),n])];case 2:return[2,t.sent().results]}})})},Zv.prototype.forwardWithStats=function(r,n){return void 0===n&&(n={}),D(this,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:return e=this.forwardInput,[4,Bd(r)];case 1:return[2,e.apply(this,[t.sent(),n])]}})})},Zv.prototype.getDefaultModelName=function(){return"mtcnn_model"},Zv.prototype.extractParamsFromWeigthMap=function(t){return r=(o=Wv(t=t,e=[])).extractPNetParams,n=o.extractRNetParams,o=o.extractONetParams,r=r(),n=n(),o=o(),Kd(t,e),{params:{pnet:r,rnet:n,onet:o},paramMappings:e};var e,r,n,o},Zv.prototype.extractParams=function(t){var e=(t=tf(t=t)).extractWeights,t=t.getRemainingWeights,r=[],n=(e=zv(e,r)).extractPNetParams,o=e.extractRNetParams,e=e.extractONetParams,n=n(),o=o(),e=e();if(0!==t().length)throw new Error("weights remaing after extract: "+t().length);return{params:{pnet:n,rnet:o,onet:e},paramMappings:r}};var Jv,X=Zv;function Zv(){return Jv.call(this,"Mtcnn")||this}var tm,em=[new P(1.603231,2.094468),new P(6.041143,7.080126),new P(2.882459,3.518061),new P(4.266906,5.178857),new P(9.041765,10.66308)],rm=[117.001,114.697,97.404],me=(p(nm,tm=lu),Object.defineProperty(nm.prototype,"anchors",{get:function(){return this.config.anchors},enumerable:!0,configurable:!0}),nm.prototype.locateFaces=function(e,r){return D(this,void 0,void 0,function(){return N(this,function(t){switch(t.label){case 0:return[4,this.detect(e,r)];case 1:return[2,t.sent().map(function(t){return new jp(t.score,t.relativeBox,{width:t.imageWidth,height:t.imageHeight})})]}})})},nm.prototype.getDefaultModelName=function(){return"tiny_face_detector_model"},nm.prototype.extractParamsFromWeigthMap=function(t){return tm.prototype.extractParamsFromWeigthMap.call(this,t)},nm);function nm(){return tm.call(this,{withSeparableConvs:!0,iouThreshold:.4,classes:["face"],anchors:em,meanRgb:rm,isFirstLayerConv2d:!0,filterSizes:[3,16,32,64,128,256,512]})||this}var om,im={ssdMobilenetv1:new cu,tinyFaceDetector:new me,tinyYolov2:new hu,mtcnn:new X,faceLandmark68Net:new iu,faceLandmark68TinyNet:new au,faceRecognitionNet:new su,faceExpressionNet:new oc,ageGenderNet:new pc},Yr=(p(am,om=$r),am);function am(t,e,r){var n=om.call(this)||this;return n.parentTask=t,n.input=e,n.extractedFaces=r,n}p(cm,sm=Yr),cm.prototype.run=function(){return D(this,void 0,void 0,function(){var e,r,n=this;return N(this,function(t){switch(t.label){case 0:return[4,this.parentTask];case 1:return[4,Mv(e=t.sent(),this.input,function(e){return D(n,void 0,void 0,function(){return N(this,function(t){switch(t.label){case 0:return[4,Promise.all(e.map(function(t){return im.faceExpressionNet.predictExpressions(t)}))];case 1:return[2,t.sent()]}})})},this.extractedFaces)];case 2:return r=t.sent(),[2,e.map(function(t,e){return gf(t,r[e])})]}})})},cm.prototype.withAgeAndGender=function(){return new Cm(this,this.input)};var sm,um=cm;function cm(){return null!==sm&&sm.apply(this,arguments)||this}p(pm,lm=Yr),pm.prototype.run=function(){return D(this,void 0,void 0,function(){var e,r;return N(this,function(t){switch(t.label){case 0:return[4,this.parentTask];case 1:return(e=t.sent())?[4,Ov(e,this.input,function(t){return im.faceExpressionNet.predictExpressions(t)},this.extractedFaces)]:[2];case 2:return r=t.sent(),[2,gf(e,r)]}})})},pm.prototype.withAgeAndGender=function(){return new _m(this,this.input)};var lm,hm=pm;function pm(){return null!==lm&&lm.apply(this,arguments)||this}p(vm,dm=um),vm.prototype.withAgeAndGender=function(){return new km(this,this.input)},vm.prototype.withFaceDescriptors=function(){return new Om(this,this.input)};var dm,fm=vm;function vm(){return null!==dm&&dm.apply(this,arguments)||this}p(xm,mm=hm),xm.prototype.withAgeAndGender=function(){return new Fm(this,this.input)},xm.prototype.withFaceDescriptor=function(){return new Wm(this,this.input)};var mm,gm,ym=xm;function xm(){return null!==mm&&mm.apply(this,arguments)||this}function bm(t,e,r){var n=gm.call(this)||this;return n.parentTask=t,n.input=e,n.extractedFaces=r,n}p(bm,gm=$r),p(Em,wm=fc=bm),Em.prototype.run=function(){return D(this,void 0,void 0,function(){var e,n,r=this;return N(this,function(t){switch(t.label){case 0:return[4,this.parentTask];case 1:return[4,Mv(e=t.sent(),this.input,function(e){return D(r,void 0,void 0,function(){return N(this,function(t){switch(t.label){case 0:return[4,Promise.all(e.map(function(t){return im.ageGenderNet.predictAgeAndGender(t)}))];case 1:return[2,t.sent()]}})})},this.extractedFaces)];case 2:return n=t.sent(),[2,e.map(function(t,e){var e=n[e],r=e.age;return Jf(Zf(t,e.gender,e.genderProbability),r)})]}})})},Em.prototype.withFaceExpressions=function(){return new um(this,this.input)};var wm,Cm=Em;function Em(){return null!==wm&&wm.apply(this,arguments)||this}p(Im,Sm=fc),Im.prototype.run=function(){return D(this,void 0,void 0,function(){var e,r,n;return N(this,function(t){switch(t.label){case 0:return[4,this.parentTask];case 1:return(e=t.sent())?[4,Ov(e,this.input,function(t){return im.ageGenderNet.predictAgeAndGender(t)},this.extractedFaces)]:[2];case 2:return r=t.sent(),n=r.age,[2,Jf(Zf(e,r.gender,r.genderProbability),n)]}})})},Im.prototype.withFaceExpressions=function(){return new hm(this,this.input)};var Sm,_m=Im;function Im(){return null!==Sm&&Sm.apply(this,arguments)||this}p(Tm,Rm=Cm),Tm.prototype.withFaceExpressions=function(){return new fm(this,this.input)},Tm.prototype.withFaceDescriptors=function(){return new Om(this,this.input)};var Rm,km=Tm;function Tm(){return null!==Rm&&Rm.apply(this,arguments)||this}p(Nm,Am=_m),Nm.prototype.withFaceExpressions=function(){return new ym(this,this.input)},Nm.prototype.withFaceDescriptor=function(){return new Wm(this,this.input)};var Am,Dm,Fm=Nm;function Nm(){return null!==Am&&Am.apply(this,arguments)||this}function Pm(t,e){var r=Dm.call(this)||this;return r.parentTask=t,r.input=e,r}p(Pm,Dm=$r),p(Bm,Mm=vc=Pm),Bm.prototype.run=function(){return D(this,void 0,void 0,function(){var r;return N(this,function(t){switch(t.label){case 0:return[4,this.parentTask];case 1:return[4,Mv(r=t.sent(),this.input,function(t){return Promise.all(t.map(function(t){return im.faceRecognitionNet.computeFaceDescriptor(t)}))},null,function(t){return t.landmarks.align(null,{useDlibAlignment:!0})})];case 2:return[2,t.sent().map(function(t,e){return Qf(r[e],t)})]}})})},Bm.prototype.withFaceExpressions=function(){return new fm(this,this.input)},Bm.prototype.withAgeAndGender=function(){return new km(this,this.input)};var Mm,Om=Bm;function Bm(){return null!==Mm&&Mm.apply(this,arguments)||this}p(Um,Lm=vc),Um.prototype.run=function(){return D(this,void 0,void 0,function(){var e,r;return N(this,function(t){switch(t.label){case 0:return[4,this.parentTask];case 1:return(e=t.sent())?[4,Ov(e,this.input,function(t){return im.faceRecognitionNet.computeFaceDescriptor(t)},null,function(t){return t.landmarks.align(null,{useDlibAlignment:!0})})]:[2];case 2:return r=t.sent(),[2,Qf(e,r)]}})})},Um.prototype.withFaceExpressions=function(){return new ym(this,this.input)},Um.prototype.withAgeAndGender=function(){return new Fm(this,this.input)};var Lm,zm,Wm=Um;function Um(){return null!==Lm&&Lm.apply(this,arguments)||this}function Vm(t,e,r){var n=zm.call(this)||this;return n.parentTask=t,n.input=e,n.useTinyLandmarkNet=r,n}p(Vm,zm=$r),Object.defineProperty(Vm.prototype,"landmarkNet",{get:function(){return this.useTinyLandmarkNet?im.faceLandmark68TinyNet:im.faceLandmark68Net},enumerable:!0,configurable:!0}),p(qm,Gm=gc=Vm),qm.prototype.run=function(){return D(this,void 0,void 0,function(){var e,r,n,o,i,a=this;return N(this,function(t){switch(t.label){case 0:return[4,this.parentTask];case 1:return e=t.sent(),r=e.map(function(t){return t.detection}),this.input instanceof re?[4,zd(this.input,r)]:[3,3];case 2:return o=t.sent(),[3,5];case 3:return[4,Ld(this.input,r)];case 4:o=t.sent(),t.label=5;case 5:return n=o,[4,Promise.all(n.map(function(t){return a.landmarkNet.detectLandmarks(t)}))];case 6:return i=t.sent(),n.forEach(function(t){return t instanceof re&&t.dispose()}),[2,e.map(function(t,e){return xf(t,i[e])})]}})})},qm.prototype.withFaceExpressions=function(){return new fm(this,this.input)},qm.prototype.withAgeAndGender=function(){return new km(this,this.input)},qm.prototype.withFaceDescriptors=function(){return new Om(this,this.input)};var Gm,Hm=qm;function qm(){return null!==Gm&&Gm.apply(this,arguments)||this}p($m,jm=gc),$m.prototype.run=function(){return D(this,void 0,void 0,function(){var e,r,n,o,i;return N(this,function(t){switch(t.label){case 0:return[4,this.parentTask];case 1:return(e=t.sent())?(r=e.detection,this.input instanceof re?[4,zd(this.input,[r])]:[3,3]):[2];case 2:return o=t.sent(),[3,5];case 3:return[4,Ld(this.input,[r])];case 4:o=t.sent(),t.label=5;case 5:return n=o,[4,this.landmarkNet.detectLandmarks(n[0])];case 6:return i=t.sent(),n.forEach(function(t){return t instanceof re&&t.dispose()}),[2,xf(e,i)]}})})},$m.prototype.withFaceExpressions=function(){return new ym(this,this.input)},$m.prototype.withAgeAndGender=function(){return new Fm(this,this.input)},$m.prototype.withFaceDescriptor=function(){return new Wm(this,this.input)};var jm,Km,Xm=$m;function $m(){return null!==jm&&jm.apply(this,arguments)||this}function Ym(t,e){void 0===e&&(e=new pv);var r=Km.call(this)||this;return r.input=t,r.options=e,r}p(Ym,Km=$r),p(tg,Qm=yc=Ym),tg.prototype.run=function(){return D(this,void 0,void 0,function(){var e,r,n;return N(this,function(t){switch(t.label){case 0:return e=(n=this).input,(r=n.options)instanceof tv?[4,im.mtcnn.forward(e,r)]:[3,2];case 1:return[2,t.sent().map(function(t){return t.detection})];case 2:if(n=r instanceof Fv?function(t){return im.tinyFaceDetector.locateFaces(t,r)}:r instanceof pv?function(t){return im.ssdMobilenetv1.locateFaces(t,r)}:r instanceof Iv?function(t){return im.tinyYolov2.locateFaces(t,r)}:null)return[2,n(e)];throw new Error("detectFaces - expected options to be instance of TinyFaceDetectorOptions | SsdMobilenetv1Options | MtcnnOptions | TinyYolov2Options")}})})},tg.prototype.runAndExtendWithFaceDetections=function(){var t=this;return new Promise(function(r){return D(t,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:return[4,this.run()];case 1:return e=t.sent(),[2,r(e.map(function(t){return yd({},t)}))]}})})})},tg.prototype.withFaceLandmarks=function(t){return void 0===t&&(t=!1),new Hm(this.runAndExtendWithFaceDetections(),this.input,t)},tg.prototype.withFaceExpressions=function(){return new um(this.runAndExtendWithFaceDetections(),this.input)},tg.prototype.withAgeAndGender=function(){return new Cm(this.runAndExtendWithFaceDetections(),this.input)};var Qm,Jm,Zm=tg;function tg(){return null!==Qm&&Qm.apply(this,arguments)||this}function eg(){return null!==Jm&&Jm.apply(this,arguments)||this}function rg(t,e){return void 0===e&&(e=new pv),new Zm(t,e)}function ng(t,e){this._distanceThreshold=e=void 0===e?.6:e;e=Array.isArray(t)?t:[t];if(!e.length)throw new Error("FaceRecognizer.constructor - expected atleast one input");function r(){return"person "+n++}var n=1;this._labeledDescriptors=e.map(function(t){if(t instanceof vd)return t;if(t instanceof Float32Array)return new vd(r(),[t]);if(t.descriptor&&t.descriptor instanceof Float32Array)return new vd(r(),[t.descriptor]);throw new Error("FaceRecognizer.constructor - expected inputs to be of type LabeledFaceDescriptors | WithFaceDescriptor<any> | Float32Array | Array<LabeledFaceDescriptors | WithFaceDescriptor<any> | Float32Array>")})}p(eg,Jm=yc),eg.prototype.run=function(){return D(this,void 0,void 0,function(){var e,r;return N(this,function(t){switch(t.label){case 0:return[4,new Zm(this.input,this.options)];case 1:return e=t.sent(),r=e[0],e.forEach(function(t){t.score>r.score&&(r=t)}),[2,r]}})})},eg.prototype.runAndExtendWithFaceDetection=function(){var t=this;return new Promise(function(r){return D(t,void 0,void 0,function(){var e;return N(this,function(t){switch(t.label){case 0:return[4,this.run()];case 1:return e=t.sent(),[2,r(e?yd({},e):void 0)]}})})})},eg.prototype.withFaceLandmarks=function(t){return void 0===t&&(t=!1),new Xm(this.runAndExtendWithFaceDetection(),this.input,t)},eg.prototype.withFaceExpressions=function(){return new hm(this.runAndExtendWithFaceDetection(),this.input)},eg.prototype.withAgeAndGender=function(){return new _m(this.runAndExtendWithFaceDetection(),this.input)},Object.defineProperty(ng.prototype,"labeledDescriptors",{get:function(){return this._labeledDescriptors},enumerable:!0,configurable:!0}),Object.defineProperty(ng.prototype,"distanceThreshold",{get:function(){return this._distanceThreshold},enumerable:!0,configurable:!0}),ng.prototype.computeMeanDistance=function(n,t){return t.map(function(t){var e=n;if((t=t).length!==e.length)throw new Error("euclideanDistance: arr1.length !== arr2.length");var t=Array.from(t),r=Array.from(e);return Math.sqrt(t.map(function(t,e){return t-r[e]}).reduce(function(t,e){return t+Math.pow(e,2)},0))}).reduce(function(t,e){return t+e},0)/(t.length||1)},ng.prototype.matchDescriptor=function(r){var n=this;return this.labeledDescriptors.map(function(t){var e=t.descriptors;return new ud(t.label,n.computeMeanDistance(r,e))}).reduce(function(t,e){return t.distance<e.distance?t:e})},ng.prototype.findBestMatch=function(t){t=this.matchDescriptor(t);return t.distance<this.distanceThreshold?t:new ud("unknown",t.distance)},ng.prototype.toJSON=function(){return{distanceThreshold:this.distanceThreshold,labeledDescriptors:this.labeledDescriptors.map(function(t){return t.toJSON()})}},ng.fromJSON=function(t){return new ng(t.labeledDescriptors.map(function(t){return vd.fromJSON(t)}),t.distanceThreshold)};var og=new Fv({inputSize:320,scoreThreshold:.4}),xc=class bg{includeInsights=!1;static detectorPromise=null;static insightsPromise=null;start(s,u,e,c){let l=!0,t=0,r=async()=>{if(l){var t=s instanceof HTMLVideoElement?s.videoWidth:s instanceof HTMLImageElement?s.naturalWidth:s.width,e=s instanceof HTMLVideoElement?s.videoHeight:s instanceof HTMLImageElement?s.naturalHeight:s.height;if(t&&e){var r,n,o=[];if(this.includeInsights)for(r of await rg(s,og).withFaceExpressions().withAgeAndGender()){var i=Object.entries(r.expressions).sort((t,e)=>e[1]-t[1])[0];o.push({bounds:[r.detection.box.x/t,r.detection.box.y/e,(r.detection.box.x+r.detection.box.width)/t,(r.detection.box.y+r.detection.box.height)/e],confidence:r.detection.score,approximateAge:Math.round(r.age),...i?{expressionGuess:{label:i[0],confidence:i[1]}}:{}})}else for(n of await rg(s,og))o.push({bounds:[n.box.x/t,n.box.y/e,(n.box.x+n.box.width)/t,(n.box.y+n.box.height)/e],confidence:n.score});if(l){o.sort((t,e)=>e.confidence-t.confidence);var a=o.slice(0,4);u("uFaceCount",a.length);for(let t=0;t<4;t++)u("uFace"+t,a[t]?.bounds??[0,0,0,0]);c?.({faces:a}),h()}}else h()}},h=()=>{l&&s instanceof HTMLVideoElement&&(t=window.setTimeout(()=>{n()},220))},n=async()=>{try{await r()}catch(t){l&&e(t)}};return this.loadModels().then(()=>{l&&n()}).catch(t=>{l&&e(t)}),()=>{l=!1,window.clearTimeout(t)}}loadModels(){var t=new URL("./models/",window.location.href).toString();return bg.detectorPromise||(bg.detectorPromise=im.tinyFaceDetector.loadFromUri(t).catch(t=>{throw bg.detectorPromise=null,t})),this.includeInsights?(bg.insightsPromise||(bg.insightsPromise=Promise.all([im.ageGenderNet.loadFromUri(t),im.faceExpressionNet.loadFromUri(t)]).then(()=>{}).catch(t=>{throw bg.insightsPromise=null,t})),Promise.all([bg.detectorPromise,bg.insightsPromise]).then(()=>{})):bg.detectorPromise}},ig=[q,{id:"face-detect",name:"Face Detect",description:"Outlines faces and shows rough age and expression guesses.",category:"analysis",analyzer:class extends xc{includeInsights=!0},uniforms:bc={uFaceCount:"int",uFace0:"vec4",uFace1:"vec4",uFace2:"vec4",uFace3:"vec4"},values:_c={uFaceCount:0,uFace0:[0,0,0,0],uFace1:[0,0,0,0],uFace2:[0,0,0,0],uFace3:[0,0,0,0]},body:`
    ${Ic=`
    vec4 faceBounds = uFace0;
    bool insideFace = false;
    if (uFaceCount > 0 && all(greaterThanEqual(vUv, uFace0.xy)) && all(lessThanEqual(vUv, uFace0.zw))) {
      faceBounds = uFace0;
      insideFace = true;
    }
    if (uFaceCount > 1 && all(greaterThanEqual(vUv, uFace1.xy)) && all(lessThanEqual(vUv, uFace1.zw))) {
      faceBounds = uFace1;
      insideFace = true;
    }
    if (uFaceCount > 2 && all(greaterThanEqual(vUv, uFace2.xy)) && all(lessThanEqual(vUv, uFace2.zw))) {
      faceBounds = uFace2;
      insideFace = true;
    }
    if (uFaceCount > 3 && all(greaterThanEqual(vUv, uFace3.xy)) && all(lessThanEqual(vUv, uFace3.zw))) {
      faceBounds = uFace3;
      insideFace = true;
    }
`}
    if (insideFace) {
      vec2 resolution = vec2(textureSize(uTexture, 0));
      vec2 edge = min(vUv - faceBounds.xy, faceBounds.zw - vUv) * resolution;
      float line = 1.0 - smoothstep(1.0, 2.8, min(edge.x, edge.y));
      color.rgb = mix(color.rgb, vec3(0.15, 1.0, 0.72), line);
    }
  `},{id:"pseudo-depth",name:"Pseudo Depth",description:"Creates a depth-style map from image brightness.",category:"analysis",functions:["luma","turbo"],uniforms:{uSmooth:"float",uFocus:"float",uPosition:"float",uContrast:"float",uColormap:"bool",uInvert:"bool"},values:{uSmooth:3,uFocus:.35,uPosition:.2,uContrast:1.4,uColormap:!0,uInvert:!1},controls:{uSmooth:{type:"range",label:"Smoothing",min:1,max:12,step:.5,unit:"px"},uFocus:{type:"range",label:"Focus cue",min:0,max:1,step:.01},uPosition:{type:"range",label:"Bottom = near",min:0,max:1,step:.01},uContrast:{type:"range",label:"Contrast",min:.5,max:3,step:.05},uColormap:{type:"toggle",label:"Color map"},uInvert:{type:"toggle",label:"Invert"}},body:`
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
  `},{id:"box-blur",name:"Box Blur",description:"Softens the image with a basic blur.",category:"blur",uniforms:{uSize:"float"},values:{uSize:3},controls:{uSize:{type:"range",label:"Size",min:0,max:20,step:.5,unit:"px"}},body:`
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
  `},{id:"directional-blur",name:"Directional Blur",description:"Smears the image in one direction.",category:"blur",uniforms:{uLength:"float",uAngle:"float"},values:{uLength:30,uAngle:0},controls:{uLength:{type:"range",label:"Length",min:0,max:120,step:1,unit:"px"},uAngle:{type:"range",label:"Angle",min:0,max:180,step:1,unit:"°"}},body:`
    vec2 texel = 1.0 / vec2(textureSize(uTexture, 0));
    float a = radians(uAngle);
    vec2 line = vec2(cos(a), sin(a)) * texel * uLength;
    vec4 sum = vec4(0.0);
    for (int i = 0; i < 32; i++) {
      float t = float(i) / 31.0 - 0.5;
      sum += texture(uTexture, vUv + line * t);
    }
    color = sum / 32.0;
  `},{id:"gaussian-blur",name:"Gaussian Blur",description:"Applies a smooth, soft blur.",category:"blur",uniforms:{uRadius:"float"},values:{uRadius:8},controls:{uRadius:{type:"range",label:"Radius",min:0,max:40,step:.5,unit:"px"}},body:`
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
  `},{id:"disposable-cam",name:"Disposable Cam",description:"Adds warm film colors, faded shadows, and light around the edges.",category:"color",uniforms:{uWarmth:"float",uFade:"float",uLightLeak:"float"},values:{uWarmth:.45,uFade:.35,uLightLeak:.4},controls:{uWarmth:{type:"range",label:"Warmth",min:0,max:1,step:.02},uFade:{type:"range",label:"Shadow Fade",min:0,max:1,step:.02},uLightLeak:{type:"range",label:"Light Leak",min:0,max:1,step:.02}},body:`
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
  `},{id:"duotone",name:"Duotone",description:"Recolors the shadows and highlights with two colors you choose.",category:"color",uniforms:{uShadow:"vec3",uHighlight:"vec3",uMix:"float"},values:{uShadow:[.1,.05,.3],uHighlight:[1,.6,.3],uMix:1},controls:{uShadow:{type:"color",label:"Shadows"},uHighlight:{type:"color",label:"Highlights"},uMix:{type:"range",label:"Strength",min:0,max:1,step:.01}},body:`
    float lum = dot(color.rgb, vec3(0.299, 0.587, 0.114));
    vec3 mapped = mix(uShadow, uHighlight, lum);
    color.rgb = mix(color.rgb, mapped, uMix);
  `},{id:"invert",name:"Invert",description:"Reverses the colors for a photo-negative look.",category:"color",body:`
      color.rgb = 1.0 - color.rgb;
    `},{id:"polaroid",name:"Polaroid SX-70",description:"Adds faded colors for a vintage instant-photo look.",category:"color",uniforms:{uTint:"float",uFade:"float",uVignette:"float"},values:{uTint:.55,uFade:.4,uVignette:.35},controls:{uTint:{type:"range",label:"SX-70 Tint",min:0,max:1,step:.02},uFade:{type:"range",label:"Creamy Fade",min:0,max:1,step:.02},uVignette:{type:"range",label:"Edge Falloff",min:0,max:1,step:.02}},body:`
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
  `},{id:"posterize",name:"Posterize",description:"Simplifies colors into bold, flat areas.",category:"color",uniforms:{uLevels:"float"},values:{uLevels:4},controls:{uLevels:{type:"range",label:"Levels",min:2,max:32,step:1}},body:`
    vec4 texColor = texture(uTexture, vUv);
    float steps = max(2.0, uLevels) - 1.0;
    vec3 posterized = floor(texColor.rgb * steps + 0.5) / steps;
    color = vec4(posterized, texColor.a);
  `},{id:"sepia",name:"Sepia",description:"Adds a warm brown tone like an old photograph.",category:"color",body:`
    vec3 tone = vec3(
      dot(color.rgb, vec3(0.393, 0.769, 0.189)),
      dot(color.rgb, vec3(0.349, 0.686, 0.168)),
      dot(color.rgb, vec3(0.272, 0.534, 0.131))
    );
    color.rgb = clamp(tone, 0.0, 1.0);
  `},{id:"threshold",name:"Threshold",description:"Turns the image into stark black and white.",category:"color",uniforms:{threshold:"float",noise:"float",invert:"bool"},values:{threshold:.5,noise:0,invert:!1},controls:{threshold:{type:"range",label:"Threshold",min:0,max:1,step:.01},noise:{type:"range",label:"Noise",min:0,max:1,step:.01},invert:{type:"toggle",label:"Invert"}},body:`
      vec2 px = 1.0 / vec2(textureSize(uTexture, 0));
      float lum = dot(color.rgb, vec3(0.2126, 0.7152, 0.0722));
      float frame = mod(floor(uTime * 24.0), 1024.0);
      float n = fract(sin(dot(floor(vUv / px), vec2(123.9898, 78.233)) + frame * 37.0) * 143758.5453);
      n *= n;
      lum += (n * 2.0 - 1.0) * noise;
      int val = lum <= threshold ? 0 : 1;
      if(invert) val = 1 - val;
      color.rgb = vec3(val);
    `},{id:"data-mosh",name:"Data Mosh",description:"Adds glitchy blocks and smears, like corrupted video.",category:"noise",uniforms:{uBlockSize:"float",uAmount:"float",uSmear:"float",uSpeed:"float"},values:{uBlockSize:32,uAmount:.3,uSmear:.5,uSpeed:6},controls:{uBlockSize:{type:"range",label:"Block size",min:8,max:96,step:1,unit:"px"},uAmount:{type:"range",label:"Amount",min:0,max:1,step:.01},uSmear:{type:"range",label:"Smear",min:0,max:1,step:.01},uSpeed:{type:"range",label:"Speed",min:0,max:20,step:.5,unit:"/s"}},body:`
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
    `},{id:"film-grain",name:"Film Grain",description:"Adds moving film grain to your image.",category:"noise",uniforms:{uAmount:"float",uSize:"float"},values:{uAmount:.25,uSize:1.5},controls:{uAmount:{type:"range",label:"Amount",min:0,max:1,step:.01},uSize:{type:"range",label:"Grain size",min:1,max:6,step:.1,unit:"px"}},body:`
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
`},{id:"jpeg-artifacts",name:"JPEG Artifacts",description:"Adds blocky artifacts like a low-quality JPEG.",category:"noise",functions:["dct8","rgbToYcbcr","ycbcrToRgb"],uniforms:{uQuality:"int",uBlockSize:"int"},values:{uQuality:8,uBlockSize:8},controls:{uQuality:{type:"range",label:"Quality",min:1,max:100,step:1},uBlockSize:{type:"range",label:"Block size",min:2,max:64,step:2,unit:"px"}},body:`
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
    `},{id:"angel-core",name:"Angel Core",description:"Soft pastel colors, a gentle glow, and tiny sparkles.",category:"stylize",uniforms:{uHalo:"float",uPastel:"float",uGlint:"float"},values:{uHalo:.55,uPastel:.4,uGlint:.5},controls:{uHalo:{type:"range",label:"Halo Glow",min:0,max:1,step:.02},uPastel:{type:"range",label:"Pastel Lift",min:0,max:1,step:.02},uGlint:{type:"range",label:"Star Glint",min:0,max:1,step:.02}},body:`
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
`},{id:"digi-cam",name:"2004 DigiCam",description:"A bright flash look with cool shadows, like an early digital camera.",category:"stylize",uniforms:{uFlash:"float",uSharpness:"float",uCoolShadows:"float"},values:{uFlash:.35,uSharpness:.6,uCoolShadows:.4},controls:{uFlash:{type:"range",label:"Flash Punch",min:0,max:1,step:.02},uSharpness:{type:"range",label:"CCD Sharpen",min:0,max:1.5,step:.05},uCoolShadows:{type:"range",label:"Cool Shadows",min:0,max:1,step:.02}},body:`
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
  `},{id:"face-glow",name:"Face Glow",description:"Adds a bright neon outline around detected faces.",category:"stylize",analyzer:xc,uniforms:{...bc,uGlow:"float"},values:{..._c,uGlow:.8},controls:{uGlow:{type:"range",label:"Glow",min:.2,max:1,step:.05}},body:`
    ${Ic}
    if (insideFace) {
      vec2 resolution = vec2(textureSize(uTexture, 0));
      vec2 edge = min(vUv - faceBounds.xy, faceBounds.zw - vUv) * resolution;
      float distanceToEdge = min(edge.x, edge.y);
      float frame = 1.0 - smoothstep(1.0, 5.0, distanceToEdge);
      float halo = exp(-max(distanceToEdge - 3.0, 0.0) * 0.12) * (1.0 - frame);
      color.rgb = mix(color.rgb, vec3(0.1, 0.95, 1.0), frame * uGlow);
      color.rgb += vec3(0.03, 0.22, 0.3) * halo * uGlow;
    }
  `},{id:"face-pixelate",name:"Face Pixelate",description:"Turns detected faces into chunky pixels.",category:"stylize",analyzer:xc,uniforms:{...bc,uBlocks:"int"},values:{..._c,uBlocks:12},controls:{uBlocks:{type:"range",label:"Blocks across face",min:5,max:28,step:1}},body:`
    ${Ic}
    if (insideFace) {
      vec2 resolution = vec2(textureSize(uTexture, 0));
      vec2 facePixels = max((faceBounds.zw - faceBounds.xy) * resolution, vec2(1.0));
      float blockSize = max(2.0, facePixels.x / float(uBlocks));
      vec2 localPixels = (vUv - faceBounds.xy) * resolution;
      vec2 sampleUv = faceBounds.xy +
        (floor(localPixels / blockSize) + 0.5) * blockSize / resolution;
      color.rgb = texture(uTexture, clamp(sampleUv, faceBounds.xy, faceBounds.zw)).rgb;
    }
  `},{id:"face-spotlight",name:"Portrait Spotlight",description:"Keeps detected faces bright and darkens the background.",category:"stylize",analyzer:xc,uniforms:{...bc,uDim:"float"},values:{..._c,uDim:.48},controls:{uDim:{type:"range",label:"Background dim",min:.15,max:.8,step:.05}},body:`
    ${Ic}
    color.rgb *= insideFace ? 1.06 : uDim;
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
  `},{id:"hex-pixelate",name:"Hex Pixelate",description:"Breaks the image into colorful hexagon-shaped tiles.",category:"stylize",uniforms:{uSize:"float",uAngle:"float"},values:{uSize:20,uAngle:0},controls:{uSize:{type:"range",label:"Size",min:4,max:120,step:1,unit:"px"},uAngle:{type:"range",label:"Rotation",min:-180,max:180,step:1,unit:"deg"}},body:`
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
  `},{id:"kuwahara",name:"Kuwahara",description:"Makes your photo look like a soft oil painting.",category:"stylize",uniforms:{uRadius:"int",uOffset:"vec3"},values:{uRadius:4,uOffset:[0,0,0]},controls:{uRadius:{type:"range",label:"Radius",min:1,max:16,step:1,unit:"px"}},body:`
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
  `},{id:"oil-painting",name:"Oil Painting",description:"Turns your photo into a painting with visible brush strokes.",category:"stylize",functions:["luma"],uniforms:{uRadius:"int",uLevels:"int"},values:{uRadius:4,uLevels:14},controls:{uRadius:{type:"range",label:"Brush size",min:1,max:8,step:1,unit:"px"},uLevels:{type:"range",label:"Detail levels",min:4,max:24,step:1}},body:`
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
  `},{id:"pixelate",name:"Pixelate",description:"Breaks the image into square pixel blocks.",category:"stylize",uniforms:{uSize:"float",uAngle:"float"},values:{uSize:16,uAngle:0},controls:{uSize:{type:"range",label:"Size",min:1,max:120,step:1,unit:"px"},uAngle:{type:"range",label:"Rotation",min:-180,max:180,step:1,unit:"deg"}},body:`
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
    `},{id:"retro-16bit",name:"16-Bit Retro",description:"Gives your image chunky pixels and a retro game color palette.",category:"stylize",uniforms:{uPixelSize:"float",uColorDepth:"float",uScanlines:"float"},values:{uPixelSize:3,uColorDepth:16,uScanlines:.25},controls:{uPixelSize:{type:"range",label:"Pixel Size",min:1,max:12,step:1,unit:"px"},uColorDepth:{type:"range",label:"Color Levels",min:4,max:32,step:1},uScanlines:{type:"range",label:"Scanlines",min:0,max:.8,step:.02}},body:`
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
  `},{id:"triangle-pixelate",name:"Triangle Pixelate",description:"Breaks the image into a mosaic of triangle-shaped tiles.",category:"stylize",uniforms:{uSize:"float",uAngle:"float"},values:{uSize:24,uAngle:0},controls:{uSize:{type:"range",label:"Size",min:4,max:120,step:1,unit:"px"},uAngle:{type:"range",label:"Rotation",min:-180,max:180,step:1,unit:"deg"}},body:`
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
  `}],ag=["stylize","analysis","blur","noise","color"],sg=new class{filters=new Map;nativeLoaded=!1;register(t){if(this.filters.has(t.id))throw new Error(`Filter "${t.id}" is already registered`);return this.filters.set(t.id,t),this}loadNative(){if(!this.nativeLoaded){this.nativeLoaded=!0;for(var t of ig)this.register(t)}return this}get(t){return this.filters.get(t)}has(t){return this.filters.has(t)}list(){return[...this.filters.values()]}},ug=(sg.loadNative(),160);async function cg(t,o){var i,a,s,u,c,l=new Map;if(0!==o.length){let e=new Map,r=document.createElement("canvas"),n=null;for(var h of t){var p=o[Math.floor(Math.random()*o.length)];try{let t=e.get(p);t||(t=(i=await(n=>new Promise((t,e)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>e(new Error("Could not load "+n)),r.src=n}))(p),c=u=s=a=void 0,(a=document.createElement("canvas")).width=ug,a.height=ug,s=Math.min(i.naturalWidth,i.naturalHeight),u=(i.naturalWidth-s)/2,c=(i.naturalHeight-s)/2,a.getContext("2d").drawImage(i,u,c,s,s,0,0,ug,ug),a),e.set(p,t)),n?n.setSource(t):n=new V(r,t),n.setFilter(h);for(var[d,f]of Object.entries(h.values??{}))n.setUniform(d,f);n.renderOnce(),l.set(h.id,r.toDataURL("image/jpeg",.85))}catch(t){console.warn(`Preview for "${h.id}" failed:`,t)}}r.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext()}return l}var lg="peekaboo_gallery";function hg(){try{var t=localStorage.getItem(lg);return t?JSON.parse(t):[]}catch{return[]}}function pg(t){try{var e=JSON.stringify(t);return!(20971520<new Blob([e]).size)&&(localStorage.setItem(lg,e),1)}catch{}}function dg(t,e){try{var r=t.toDataURL("image/jpeg",.9);return n=r,o=e,50<=(i=hg()).length&&i.splice(0,i.length-50+1),n={id:Date.now()+"-"+Math.random().toString(36).slice(2,7),dataUrl:n,timestamp:Date.now(),filterId:o},i.push(n),pg(i)?n:null}catch{}var n,o,i}var fg=["img/cat.jpg"],vg=[{id:"1:1",label:"1:1",ratio:1},{id:"full",label:"Full",ratio:null},{id:"4:3",label:"4:3",ratio:4/3},{id:"3:4",label:"3:4",ratio:.75},{id:"16:9",label:"16:9",ratio:16/9},{id:"9:16",label:"9:16",ratio:9/16}],mg={stylize:"Stylize",analysis:"Analysis",blur:"Blur",noise:"Noise",color:"Color"};function gg(t,e){var r=(String(t.step).split(".")[1]??"").length;return""+e.toFixed(r)+(t.unit??"")}var yg="peekaboo:format";function v(t){var e=document.getElementById(t);if(e)return e;throw new Error(`Element #${t} not found`)}function xg(t){return new Date(t).toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}(new class{canvas=v("preview-canvas");captureBtn=v("capture-btn");clearFilterBtn=v("clear-filter-btn");galleryBtn=v("gallery-btn");galleryModal=v("gallery-modal");galleryGrid=v("gallery-grid");galleryClose=v("gallery-close");galleryClear=v("gallery-clear");galleryEmpty=v("gallery-empty");galleryCount=v("gallery-count");cameraOverlay=v("camera-overlay");overlayLoading=v("overlay-loading");overlayError=v("overlay-error");cameraStatus=v("camera-status");faceReadout=v("face-readout");mobileSearchBtn=v("mobile-search-btn");retryBtn=v("retry-btn");captureFlash=v("capture-flash");fullscreenBtn=v("fullscreen-btn");mirrorBtn=v("mirror-btn");cameraSelect=v("camera-select");cameraSelectStatus=v("camera-select-status");fullscreenHint=v("fullscreen-hint");aspectList=v("aspect-list");formatList=v("download-format");statsEl=v("stats");searchInput=v("filter-search");searchHint=v("search-hint");filterEmpty=v("filter-empty");categoryBtn=v("category-btn");categoryLabel=v("category-label");categoryPanel=v("category-panel");categoryList=v("category-list");categorySelectAll=v("category-select-all");settingsPanel=v("settings-panel");settingsList=v("settings-list");settingsTitle=v("settings-title");settingsReset=v("settings-reset");settingsClose=v("settings-close");video;webcam;pipeline;filters=(t=>[...t].sort((t,e)=>ag.indexOf(t.category)-ag.indexOf(e.category)||t.name.localeCompare(e.name)))(sg.list());visibleFilters=this.filters;selectedCategories=new Set(ag);categoryRows=new Map;filterValues=new Map;settingsFilter=null;filterButtons=new Map;previewImages=new Map;aspectButtons=new Map;aspectId="full";cameraStartSequence=0;hintTimer=0;statsTimer=0;settingsIdleTimer=0;settingsFadeTimer=0;format=(()=>{try{return"png"===localStorage.getItem(yg)?"png":"jpg"}catch{return"jpg"}})();formatButtons=new Map;constructor(){this.video=document.createElement("video"),this.video.playsInline=!0,this.video.muted=!0,this.webcam=new L(this.video),this.pipeline=new H(this.video,this.canvas),this.pipeline.setAnalysisHandler(t=>{t?(t=t.faces,this.faceReadout.textContent=t.length?["Approximate local guesses · may be wrong",...t.map((t,e)=>{t=[void 0===t.approximateAge?"":`~${t.approximateAge} years`,t.expressionGuess?t.expressionGuess.label+" guess":""].filter(Boolean);return"Face "+(e+1)+(t.length?" · "+t.join(" · "):"")}),"Gender not shown"].join(`
`):"No faces detected",this.faceReadout.classList.remove("hidden")):this.faceReadout.classList.add("hidden")}),this.buildFilterPanel(),this.highlightFilter(null),this.buildCategoryPanel(),this.refreshFilterList(),this.buildAspectPanel(),this.buildFormatPanel(),this.bindEvents(),this.updateGalleryCount(),this.applyAspect(),this.loadPreviews()}async init(){await this.startCamera()}async startCamera(e){var r=++this.cameraStartSequence;this.showLoading();try{this.pipeline.start(),await this.webcam.start(e),r===this.cameraStartSequence&&(this.hideOverlay(),this.captureBtn.disabled=!1,await this.refreshCameraList(r))}catch(t){r===this.cameraStartSequence&&(this.pipeline.stop(),this.webcam.stop(),e=t instanceof Error?t.message:"Could not access camera",this.showError(e))}}async refreshCameraList(e){try{var r=await navigator.mediaDevices.enumerateDevices();if(e===this.cameraStartSequence){let t=r.filter(t=>"videoinput"===t.kind),e=this.webcam.settings?.deviceId??"";this.cameraSelect.replaceChildren();for(var[n,o]of t.entries()){var i=document.createElement("option");i.value=o.deviceId,i.textContent=o.label||"Camera "+(n+1),this.cameraSelect.appendChild(i)}e&&t.some(t=>t.deviceId===e)&&(this.cameraSelect.value=e),this.cameraSelect.disabled=t.length<2,this.cameraSelectStatus.textContent=0===t.length?"No cameras found":""}}catch(t){e===this.cameraStartSequence&&(console.error("Could not list cameras:",t),this.cameraSelect.disabled=!0,this.cameraSelectStatus.textContent="Could not list cameras")}}showLoading(){this.cameraOverlay.classList.remove("hidden"),this.overlayLoading.classList.remove("hidden"),this.overlayError.classList.add("hidden"),this.overlayError.classList.remove("flex"),this.captureBtn.disabled=!0}showError(t){this.cameraStatus.textContent=t,this.cameraOverlay.classList.remove("hidden"),this.overlayLoading.classList.add("hidden"),this.overlayError.classList.remove("hidden"),this.overlayError.classList.add("flex")}hideOverlay(){this.cameraOverlay.classList.add("hidden")}buildFilterPanel(){var t,e=v("filter-list"),r=document.createElement("button");r.type="button",r.className="mobile-default-filter hidden",r.setAttribute("aria-label","No filter"),r.innerHTML=`
      <img src="${fg[0]}" alt="" />
      <span>No filter</span>
    `,r.addEventListener("click",()=>this.clearFilter()),e.appendChild(r),this.filterButtons.set("none",r);for(t of this.filters)e.appendChild(this.createFilterButton(t))}createFilterButton(t){let e=document.createElement("button");e.dataset.filterId=t.id,e.className=["text-left px-3 py-2.5 rounded-lg border transition-colors","border-neutral-800 hover:border-neutral-700 hover:bg-neutral-800/50","focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"].join(" "),e.innerHTML=`
      <img alt="" class="block w-full aspect-square object-cover rounded-md bg-neutral-800 mb-2 opacity-0 transition-opacity duration-300" />
      <span class="block text-sm text-neutral-200 leading-snug">${t.name}</span>
      <span class="block text-xs text-neutral-500 leading-snug mt-0.5">${t.description}</span>
    `;var r=e.querySelector("img");return r&&this.previewImages.set(t.id,r),e.addEventListener("click",()=>{this.selectFilter(t),e.blur()}),this.filterButtons.set(t.id,e),e}selectFilter(t){this.pipeline.currentFilter?.id===t.id?this.clearFilter():this.applyFilter(t)}applyFilter(e){try{this.pipeline.setFilter(e)}catch(t){return console.error(`Filter "${e.id}" failed:`,t),this.highlightFilter(null),void this.hideSettings()}this.highlightFilter(e.id),this.pushValues(e),this.showSettings(e),this.hint(e.name)}stepFilter(r){var n=this.visibleFilters;if(0!==n.length){let t=n.findIndex(t=>t.id===this.pipeline.currentFilter?.id),e;e=-1===t?1===r?0:n.length-1:(t+r+n.length)%n.length,this.applyFilter(n[e])}}clearFilter(){this.pipeline.setFilter(null),this.highlightFilter(null),this.hideSettings(),this.hint("No filter")}highlightFilter(t){for(var[e,r]of this.filterButtons){e=e===t||"none"===e&&null===t;r.classList.toggle("border-rose-600",e),r.classList.toggle("bg-rose-950/30",e),r.classList.toggle("border-neutral-800",!e),e&&r.scrollIntoView({block:"nearest"})}}valuesFor(t){let e=this.filterValues.get(t.id);return e||(e=(t=>{var e,r,n={};for([e,r]of Object.entries(t))n[e]=Array.isArray(r)?[...r]:r;return n})(t.values??{}),this.filterValues.set(t.id,e)),e}pushValues(t){for(var[e,r]of Object.entries(this.valuesFor(t)))this.pipeline.setUniform(e,r)}hideSettings(){window.clearTimeout(this.settingsIdleTimer),window.clearTimeout(this.settingsFadeTimer),this.settingsFilter=null,this.settingsPanel.classList.remove("settings-fading"),this.settingsPanel.classList.add("hidden"),this.settingsList.innerHTML=""}scheduleSettingsFade(){window.clearTimeout(this.settingsIdleTimer),window.clearTimeout(this.settingsFadeTimer),this.settingsFilter&&!this.settingsPanel.classList.contains("hidden")&&(this.settingsPanel.classList.remove("settings-fading"),this.settingsIdleTimer=window.setTimeout(()=>{this.settingsPanel.classList.add("settings-fading"),this.settingsFadeTimer=window.setTimeout(()=>this.hideSettings(),200)},5e3))}showSettings(t){var e=Object.entries(t.controls??{});if(0===e.length)this.hideSettings();else{this.settingsFilter=t,this.settingsTitle.textContent=t.name,this.settingsList.innerHTML="";var r,n,o=this.valuesFor(t);for([r,n]of e){let t;t="range"===n.type?this.createRangeRow(r,n,o):"color"===n.type?this.createColorRow(r,n,o):this.createToggleRow(r,n,o),this.settingsList.appendChild(t)}this.settingsPanel.classList.remove("hidden"),this.scheduleSettingsFade()}}createRangeRow(e,r,n){var t=document.createElement("div"),o=(t.className="flex flex-col gap-1.5",document.createElement("div")),i=(o.className="flex items-baseline justify-between",document.createElement("span"));i.className="text-sm text-neutral-300",i.textContent=r.label;let a=document.createElement("span");a.className="text-xs text-neutral-500 tabular-nums",o.append(i,a);i=Number(n[e]??r.min);a.textContent=gg(r,i);let s=document.createElement("input"),u=(s.type="range",s.min=String(r.min),s.max=String(r.max),s.step=String(r.step),s.value=String(i),s.className="peek-range",s.setAttribute("aria-label",r.label),()=>{var t=r.max-r.min||1,t=(Number(s.value)-r.min)/t*100;s.style.setProperty("--fill",t+"%")});return u(),s.addEventListener("input",()=>{var t=Number(s.value);n[e]=t,this.pipeline.setUniform(e,t),a.textContent=gg(r,t),u()}),s.addEventListener("pointerup",()=>s.blur()),t.append(o,s),t}createColorRow(e,t,r){var n=document.createElement("div"),o=(n.className="flex items-center justify-between",document.createElement("span"));o.className="text-sm text-neutral-300",o.textContent=t.label;let i=r[e],a=document.createElement("input");return a.type="color",a.value="#"+(Array.isArray(i)?i:[0,0,0]).slice(0,3).map(t=>Math.round(255*Math.min(1,Math.max(0,t))).toString(16).padStart(2,"0")).join(""),a.className="peek-swatch",a.setAttribute("aria-label",t.label),a.addEventListener("input",()=>{t=a.value;var t=[((t=parseInt(t.slice(1),16))>>16&255)/255,(t>>8&255)/255,(255&t)/255];r[e]=t,this.pipeline.setUniform(e,t)}),a.addEventListener("change",()=>a.blur()),n.append(o,a),n}createToggleRow(r,t,n){var e=document.createElement("div"),o=(e.className="flex items-center justify-between",document.createElement("span"));o.className="text-sm text-neutral-300",o.textContent=t.label;let i=document.createElement("button");return i.type="button",i.className="peek-switch",i.setAttribute("role","switch"),i.setAttribute("aria-label",t.label),i.setAttribute("aria-checked",String(!!n[r])),i.addEventListener("click",t=>{var e="true"!==i.getAttribute("aria-checked");i.setAttribute("aria-checked",String(e)),n[r]=e,this.pipeline.setUniform(r,e),0<t.detail&&i.blur()}),e.append(o,i),e}resetSettings(){var t=this.settingsFilter;t&&(this.filterValues.delete(t.id),this.pushValues(t),this.showSettings(t))}matchScore(t,r){let n=t.name.toLowerCase(),o=t.description.toLowerCase(),i=n.split(/[^a-z0-9]+/),a=o.split(/[^a-z0-9]+/),s=0;for(let e of r){let t=0;if(n.startsWith(e)?t=100:i.some(t=>t.startsWith(e))?t=60:n.includes(e)?t=30:a.some(t=>t.startsWith(e))?t=15:o.includes(e)&&(t=5),0===t)return 0;s+=t}return s}refreshFilterList(){let t=this.searchInput.value.toLowerCase().split(/\s+/).filter(Boolean),r=0<t.length,e=new Map,n=[];for(var o of this.filters){var i,a=r?this.matchScore(o,t):1;0===a?this.filterButtons.get(o.id)?.classList.add("hidden"):(e.set(o.category,(e.get(o.category)??0)+1),i=this.selectedCategories.has(o.category),this.filterButtons.get(o.id)?.classList.toggle("hidden",!i),i&&n.push({filter:o,score:a}))}r&&n.sort((t,e)=>e.score-t.score),this.visibleFilters=n.map(t=>t.filter),n.forEach(({filter:t},e)=>{t=this.filterButtons.get(t.id);t&&(t.style.order=r?String(e):"")}),this.filterEmpty.classList.toggle("hidden",0<n.length),this.updateCategoryPanel(e)}buildCategoryPanel(){for(let t of ag){var e=document.createElement("button"),r=(e.type="button",e.setAttribute("role","checkbox"),e.className=["w-full flex items-center gap-3 py-2 text-left rounded-md","focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500","disabled:cursor-default"].join(" "),document.createElement("span")),n=(r.className="flex items-center justify-center w-6 h-6 rounded-md bg-neutral-800 text-neutral-100 shrink-0 transition-colors",document.createElement("span")),o=(n.className="flex items-baseline gap-1.5",document.createElement("span")),i=(o.className="text-sm",o.textContent=mg[t],document.createElement("span"));i.className="text-xs text-neutral-500",n.append(o,i),e.append(r,n),e.addEventListener("click",()=>{this.selectedCategories.has(t)?this.selectedCategories.delete(t):this.selectedCategories.add(t),this.refreshFilterList()}),this.categoryRows.set(t,{button:e,box:r,label:o,count:i}),this.categoryList.appendChild(e)}}updateCategoryPanel(t){let e=0,r=0;for(var[n,o]of this.categoryRows){var i=t.get(n)??0,a=0===i,n=!a&&this.selectedCategories.has(n);o.button.disabled=a,o.button.setAttribute("aria-checked",String(n)),o.button.classList.toggle("opacity-40",a),o.label.classList.toggle("text-neutral-200",!a),o.label.classList.toggle("text-neutral-500",a),o.count.textContent=`(${i})`,o.box.innerHTML=n?'<svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>':"",a||(e++,n&&r++)}var s=0<e&&r===e,s=(this.categorySelectAll.textContent=s?"Clear all":"Select all",this.categorySelectAll.disabled=0===e,ag.filter(t=>this.selectedCategories.has(t)));this.categoryLabel.textContent=s.length===ag.length?"All categories":0===s.length?"No categories":s.map(t=>mg[t]).join(", ")}toggleAllCategories(){var t=ag.every(t=>this.selectedCategories.has(t));this.selectedCategories=new Set(t?[]:ag),this.refreshFilterList()}get isCategoryPanelOpen(){return!this.categoryPanel.classList.contains("hidden")}setCategoryPanel(t){this.categoryPanel.classList.toggle("hidden",!t),this.categoryBtn.setAttribute("aria-expanded",String(t)),t?([...this.categoryRows.values()].find(t=>!t.button.disabled)?.button??this.categorySelectAll).focus():(t=document.activeElement)&&this.categoryPanel.parentElement?.contains(t)&&t.blur()}focusSearch(){this.searchInput.focus(),this.searchInput.select()}async loadPreviews(){try{var t,e;for([t,e]of await cg(sg.list(),fg)){var r=this.previewImages.get(t);r&&(r.src=e,r.classList.remove("opacity-0"))}}catch(t){console.warn("Could not build filter previews:",t)}}buildAspectPanel(){for(let e of vg){let t=document.createElement("button");t.type="button",t.textContent=e.label,t.className=["text-xs text-neutral-300 px-3 py-1.5 rounded-lg border transition-colors","hover:bg-neutral-800/50","focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"].join(" "),t.addEventListener("click",()=>{this.aspectId=e.id,this.applyAspect(),t.blur()}),this.aspectButtons.set(e.id,t),this.aspectList.appendChild(t)}}applyAspect(){var t,e,r=vg.find(t=>t.id===this.aspectId)??vg[0];this.pipeline.setAspect(r.ratio??screen.width/screen.height);for([t,e]of this.aspectButtons){var n=t===r.id;e.classList.toggle("border-rose-600",n),e.classList.toggle("bg-rose-950/30",n),e.classList.toggle("border-neutral-800",!n)}}buildFormatPanel(){for(let t of["jpg","png"]){var e=document.createElement("button");e.type="button",e.textContent=t.toUpperCase(),e.className=["text-xs text-neutral-300 px-2.5 py-1 rounded-md border transition-colors","hover:bg-neutral-800/50","focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"].join(" "),e.addEventListener("click",()=>{this.format=t;try{localStorage.setItem(yg,t)}catch{}this.highlightFormat()}),this.formatButtons.set(t,e),this.formatList.appendChild(e)}this.highlightFormat()}highlightFormat(){for(var[t,e]of this.formatButtons){t=t===this.format;e.classList.toggle("border-rose-600",t),e.classList.toggle("bg-rose-950/30",t),e.classList.toggle("border-neutral-800",!t)}}async downloadCapture(t){let e="png"===this.format?"image/png":"image/jpeg",r=t.dataUrl,n=null;try{t.dataUrl.startsWith("data:"+e)||(n=URL.createObjectURL((o=t.dataUrl,i=e,await new Promise((e,r)=>{let n=new Image;n.onload=()=>{var t=document.createElement("canvas");t.width=n.naturalWidth,t.height=n.naturalHeight,t.getContext("2d").drawImage(n,0,0),t.toBlob(t=>t?e(t):r(new Error("Could not convert image")),i,.95)},n.onerror=()=>r(new Error("Could not read image")),n.src=o}))),r=n)}catch(t){return void console.error(t)}var o,i,a=document.createElement("a");if(a.href=r,a.download=`peekaboo-${t.id}.`+this.format,document.body.appendChild(a),a.click(),a.remove(),n){let t=n;setTimeout(()=>URL.revokeObjectURL(t),1e4)}}toggleStats(){var t=this.statsEl.classList.contains("hidden");this.statsEl.classList.toggle("hidden",!t),window.clearInterval(this.statsTimer),t&&(this.updateStats(),this.statsTimer=window.setInterval(()=>this.updateStats(),500))}updateStats(){var t=vg.find(t=>t.id===this.aspectId),e=this.webcam.settings,e=e?`${e.width??"?"}×${e.height??"?"} @ `+(Math.round(e.frameRate??0)||"?"):"-";this.statsEl.textContent=["FPS     "+Math.round(this.pipeline.fps),"Camera  "+e,`Frames  ${Math.round(this.pipeline.sourceFps)||"-"} in / ${Math.round(this.pipeline.fps)} drawn`,`Draw    ${this.pipeline.drawMs.toFixed(1)}ms`,`Size    ${this.canvas.width}×`+this.canvas.height,"Ratio   "+(t?.label??"-"),"Filter  "+(this.pipeline.currentFilter?.name??"none")].join(`
`)}get isFullLayout(){return document.body.classList.contains("booth-full")}toggleFullLayout(){this.isFullLayout?this.exitFullLayout():this.enterFullLayout()}enterFullLayout(){document.body.classList.add("booth-full"),document.documentElement.requestFullscreen?.()?.catch(()=>{}),this.hint("Esc to exit · Space to capture · ← → filters")}exitFullLayout(){document.body.classList.remove("booth-full"),document.fullscreenElement&&document.exitFullscreen()}toggleMirror(){var t=this.canvas.classList.toggle("mirrored");this.mirrorBtn.setAttribute("aria-pressed",String(t)),this.hint(t?"Mirror on":"Mirror off")}hint(t){this.isFullLayout&&(this.fullscreenHint.textContent=t,this.fullscreenHint.classList.remove("hidden"),window.clearTimeout(this.hintTimer),this.hintTimer=window.setTimeout(()=>this.fullscreenHint.classList.add("hidden"),2500))}onKey(t){if(!(t.ctrlKey||t.metaKey||t.altKey)){var e=t.target;if(!e?.closest("input, textarea, select, [contenteditable]")){var r=!this.galleryModal.classList.contains("hidden");if("Escape"===t.key)this.isCategoryPanelOpen?this.setCategoryPanel(!1):r?this.closeGallery():this.isFullLayout&&this.exitFullLayout();else if(!r&&!e?.closest("#category-panel, #settings-panel"))switch(t.key){case"/":this.isFullLayout||(t.preventDefault(),this.focusSearch());break;case" ":t.preventDefault(),t.repeat||this.captureBtn.disabled||this.capture();break;case"ArrowLeft":case"ArrowUp":t.preventDefault(),this.stepFilter(-1);break;case"ArrowRight":case"ArrowDown":t.preventDefault(),this.stepFilter(1);break;case"f":case"F":t.repeat||this.toggleFullLayout();break;case"m":case"M":t.repeat||this.toggleMirror();break;case"n":case"N":t.repeat||this.toggleStats()}}}}async capture(){dg(this.canvas,this.pipeline.currentFilter?.id??null)?(this.flashCapture(),this.updateGalleryCount(),this.hint("Saved to gallery")):this.cameraStatus.textContent="Storage full — delete some captures first"}flashCapture(){this.captureFlash.classList.remove("hidden"),this.captureFlash.style.opacity="0.7",requestAnimationFrame(()=>{this.captureFlash.style.transition="opacity 300ms ease",this.captureFlash.style.opacity="0",setTimeout(()=>{this.captureFlash.classList.add("hidden"),this.captureFlash.style.transition="",this.captureFlash.style.opacity=""},300)})}updateGalleryCount(){var t=hg().length;0<t?(this.galleryCount.textContent=String(t),this.galleryCount.classList.remove("hidden")):this.galleryCount.classList.add("hidden")}openGallery(){this.galleryModal.classList.remove("hidden"),this.renderGallery(),document.body.style.overflow="hidden",document.body.classList.add("gallery-open")}closeGallery(){this.galleryModal.classList.add("hidden"),document.body.style.overflow="",document.body.classList.remove("gallery-open")}renderGallery(){var t=hg().slice().reverse();if(this.galleryGrid.innerHTML="",0===t.length)this.galleryEmpty.classList.remove("hidden"),this.galleryEmpty.classList.add("flex"),this.galleryClear.disabled=!0;else{this.galleryEmpty.classList.add("hidden"),this.galleryEmpty.classList.remove("flex"),this.galleryClear.disabled=!1;for(var e of t)this.galleryGrid.appendChild(this.createCaptureTile(e))}}createCaptureTile(t){let r=document.createElement("div");r.className="relative group rounded-lg overflow-hidden bg-neutral-900 aspect-video";var e=document.createElement("img"),n=(e.src=t.dataUrl,e.alt=xg(t.timestamp),e.className="w-full h-full object-cover",e.loading="lazy",document.createElement("div")),o=(n.className=["gallery-tile-overlay absolute inset-0 bg-neutral-950/70 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100","transition-opacity flex flex-col items-end justify-between p-2"].join(" "),document.createElement("span")),i=(o.className="text-xs text-neutral-300 w-full text-left leading-snug",o.textContent=xg(t.timestamp),document.createElement("div")),a=(i.className="flex gap-1",document.createElement("button")),s=(a.type="button",a.addEventListener("click",()=>{this.downloadCapture(t)}),a.className="p-1.5 rounded-md bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors",a.setAttribute("aria-label","Download photo"),a.innerHTML='<svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',document.createElement("button"));return s.type="button",s.className="p-1.5 rounded-md bg-neutral-800 hover:bg-rose-700 text-neutral-300 hover:text-white transition-colors",s.setAttribute("aria-label","Delete photo"),s.innerHTML='<svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',s.addEventListener("click",()=>{var e;e=t.id,pg(hg().filter(t=>t.id!==e)),r.remove(),this.updateGalleryCount(),0===hg().length&&(this.galleryEmpty.classList.remove("hidden"),this.galleryEmpty.classList.add("flex"),this.galleryClear.disabled=!0)}),i.appendChild(a),i.appendChild(s),n.appendChild(o),n.appendChild(i),r.appendChild(e),r.appendChild(n),r}bindEvents(){this.captureBtn.addEventListener("click",()=>{this.capture()}),this.clearFilterBtn.addEventListener("click",()=>this.clearFilter()),this.settingsReset.addEventListener("click",()=>{this.resetSettings(),this.settingsReset.blur()}),this.settingsClose.addEventListener("click",()=>this.hideSettings());var t=()=>this.scheduleSettingsFade();document.addEventListener("pointermove",t),document.addEventListener("pointerdown",t),document.addEventListener("keydown",t),document.addEventListener("wheel",t,{passive:!0}),document.addEventListener("input",t),document.addEventListener("change",t),this.searchInput.addEventListener("input",()=>this.refreshFilterList()),this.searchInput.addEventListener("focus",()=>this.searchHint.classList.add("hidden")),this.searchInput.addEventListener("blur",()=>{this.searchHint.classList.toggle("hidden",""!==this.searchInput.value),document.body.classList.remove("mobile-search-open")}),this.mobileSearchBtn.addEventListener("click",()=>{document.body.classList.toggle("mobile-search-open")?this.focusSearch():this.searchInput.blur()}),this.searchInput.addEventListener("keydown",t=>{"Escape"===t.key?(t.stopPropagation(),this.searchInput.value?(this.searchInput.value="",this.refreshFilterList()):this.searchInput.blur()):"Enter"===t.key&&((t=this.visibleFilters[0])&&this.applyFilter(t),this.searchInput.blur())}),this.categoryBtn.addEventListener("click",()=>this.setCategoryPanel(!this.isCategoryPanelOpen)),this.categorySelectAll.addEventListener("click",()=>this.toggleAllCategories()),document.addEventListener("pointerdown",t=>{this.isCategoryPanelOpen&&(t=t.target,this.categoryPanel.contains(t)||this.categoryBtn.contains(t)||this.setCategoryPanel(!1))}),this.galleryBtn.addEventListener("click",()=>this.openGallery()),this.galleryClose.addEventListener("click",()=>this.closeGallery()),this.galleryClear.addEventListener("click",()=>{confirm("Delete all captures?")&&(localStorage.removeItem(lg),this.updateGalleryCount(),this.renderGallery())}),this.retryBtn.addEventListener("click",()=>{this.startCamera()}),this.cameraSelect.addEventListener("change",()=>{var t=this.cameraSelect.value;t&&this.startCamera(t)}),document.addEventListener("keydown",t=>this.onKey(t)),document.addEventListener("keyup",t=>{" "!==t.key||t.target?.closest("input, textarea, select, #category-panel, #settings-panel")||t.preventDefault()}),this.fullscreenBtn.addEventListener("click",()=>this.toggleFullLayout()),this.mirrorBtn.addEventListener("click",()=>this.toggleMirror()),document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||document.body.classList.remove("booth-full")}),window.addEventListener("resize",()=>{"full"===this.aspectId&&this.applyAspect()}),this.galleryModal.addEventListener("click",t=>{t.target===this.galleryModal&&this.closeGallery()})}}).init();})()