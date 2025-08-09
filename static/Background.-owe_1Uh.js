/* empty css                       */import{r as x}from"./index.RH_Wq4ov.js";var R={exports:{}},l={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T;function q(){if(T)return l;T=1;var p=Symbol.for("react.transitional.element"),d=Symbol.for("react.fragment");function f(v,t,n){var u=null;if(n!==void 0&&(u=""+n),t.key!==void 0&&(u=""+t.key),"key"in t){n={};for(var c in t)c!=="key"&&(n[c]=t[c])}else n=t;return t=n.ref,{$$typeof:p,type:v,key:u,ref:t!==void 0?t:null,props:n}}return l.Fragment=d,l.jsx=f,l.jsxs=f,l}var A;function J(){return A||(A=1,R.exports=q()),R.exports}var m=J();const Y=`
  attribute vec4 a_position;
  void main() {
    gl_Position = a_position;
  }
`,G=`
precision mediump float;
uniform vec2 iResolution; // Canvas resolution (width, height)
uniform float iTime;       // Time in seconds since the animation started
uniform vec2 iMouse;      // Mouse coordinates (x, y)
uniform vec3 u_color;     // Custom color uniform

void mainImage(out vec4 fragColor, in vec2 fragCoord){
    vec2 uv = (1.0 * fragCoord - iResolution.xy) / min(iResolution.x, iResolution.y);
    float t = iTime * 0.5;

    vec2 mouse_uv = (4.0 * iMouse - iResolution.xy) / min(iResolution.x, iResolution.y);

    float mouseInfluence = 0.0;
    if (length(iMouse) > 0.0) {
        float dist_to_mouse = distance(uv, mouse_uv);
        mouseInfluence = smoothstep(0.8, 0.0, dist_to_mouse);
    }

    for(float i = 8.0; i < 20.0; i++) {
        uv.x += 0.6 / i * cos(i * 2.5 * uv.y + t);
        uv.y += 0.6 / i * cos(i * 1.5 * uv.x + t);
    }

    float wave = abs(sin(t - uv.y - uv.x + mouseInfluence * 8.0));
    float glow = smoothstep(0.9, 0.0, wave);

    vec3 color = glow * u_color; // Use the custom color here

    fragColor = vec4(color, 1.0);
}

void main() {
    mainImage(gl_FragColor, gl_FragCoord.xy);
}
`,k={none:"backdrop-blur-none",sm:"backdrop-blur-sm",md:"backdrop-blur-md",lg:"backdrop-blur-lg",xl:"backdrop-blur-xl","2xl":"backdrop-blur-2xl","3xl":"backdrop-blur-3xl"};function W({backdropBlurAmount:p="sm",color:d="#07eae6ff",className:f=""}){const v=x.useRef(null),[t,n]=x.useState({x:0,y:0}),[u,c]=x.useState(!1),C=o=>{const e=parseInt(o.substring(1,3),16)/255,g=parseInt(o.substring(3,5),16)/255,h=parseInt(o.substring(5,7),16)/255;return[e,g,h]};x.useEffect(()=>{const o=v.current;if(!o)return;const e=o.getContext("webgl");if(!e){console.error("WebGL not supported");return}const g=(a,i)=>{const s=e.createShader(a);return s?(e.shaderSource(s,i),e.compileShader(s),e.getShaderParameter(s,e.COMPILE_STATUS)?s:(console.error("Shader compilation error:",e.getShaderInfoLog(s)),e.deleteShader(s),null)):null},h=g(e.VERTEX_SHADER,Y),b=g(e.FRAGMENT_SHADER,G);if(!h||!b)return;const r=e.createProgram();if(!r)return;if(e.attachShader(r,h),e.attachShader(r,b),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS)){console.error("Program linking error:",e.getProgramInfoLog(r));return}e.useProgram(r);const M=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,M),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),e.STATIC_DRAW);const S=e.getAttribLocation(r,"a_position");e.enableVertexAttribArray(S),e.vertexAttribPointer(S,2,e.FLOAT,!1,0,0);const P=e.getUniformLocation(r,"iResolution"),I=e.getUniformLocation(r,"iTime"),F=e.getUniformLocation(r,"iMouse"),j=e.getUniformLocation(r,"u_color");let B=Date.now();const[U,N,D]=C(d);e.uniform3f(j,U,N,D);const _=()=>{const a=o.clientWidth,i=o.clientHeight;o.width=a,o.height=i,e.viewport(0,0,a,i);const s=(Date.now()-B)/1e3;e.uniform2f(P,a,i),e.uniform1f(I,s),e.uniform2f(F,u?t.x:0,u?i-t.y:0),e.drawArrays(e.TRIANGLES,0,6),requestAnimationFrame(_)},E=a=>{const i=o.getBoundingClientRect();n({x:a.clientX-i.left,y:a.clientY-i.top})},w=()=>{c(!0)},L=()=>{c(!1),n({x:0,y:0})};function H(){o&&(o.width=window.innerWidth,o.height=window.innerHeight)}return o.addEventListener("mousemove",E),o.addEventListener("mouseenter",w),o.addEventListener("mouseleave",L),window.addEventListener("resize",H),_(),()=>{o.removeEventListener("mousemove",E),o.removeEventListener("mouseenter",w),o.removeEventListener("mouseleave",L)}},[u,t,d]);const y=k[p]||k.sm;return m.jsxs("div",{className:`container-canvas w-full max-w-screen h-full overflow-hidden ${f}`,children:[m.jsx("canvas",{ref:v,className:"absolute inset-0 w-full max-w-screen h-full overflow-hidden",style:{display:"block"},width:1920,height:1080}),m.jsx("div",{className:`absolute inset-0 ${y}`})]})}const O=()=>m.jsxs("div",{className:"background-effect",children:[m.jsx(W,{}),";"]});export{O as Background};
