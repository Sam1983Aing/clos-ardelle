import*as d from"three";import{H as ce}from"./layout.js";import{CUT_U as le}from"./soil.js";import{SECTION as q,surfaceAt as H,sectionStrokes as pe,rasterSection as fe,sectionTexture as ue,surfaceTexture as me,sectionFace as de,bedTexture as ve}from"./soil-section.js";import{NOISE as he,INK as xe,PAPER as we,INKC as ge}from"../passes.js";import{createPit as be}from"./soil-pit.js";import{createVisit as ke}from"./soil-visit.js";import{clamp as U,lerp as y,smoothstep as Te}from"../util.js";const ae=new URLSearchParams(location.search),se=ae.get("soil"),De=["a","b","c"].includes(se)?se:se==="now"?null:"visit",h=Te,w=(r,a,C)=>new d.Vector3(r,a,C),_=(r,a,C=0)=>ce(r,a)+C;function E(r,a,C=!1){const f=r.length,e=[],z=[];for(let c=0;c<f-1;c++)e.push((a[c+1]-a[c])/(r[c+1]-r[c]));z[0]=C?0:e[0],z[f-1]=C?0:e[f-2];for(let c=1;c<f-1;c++)z[c]=e[c-1]*e[c]<=0?0:2/(1/e[c-1]+1/e[c]);return c=>{if(c<=r[0])return a[0];if(c>=r[f-1])return a[f-1];let s=0;for(;s<f-2&&c>r[s+1];)s++;const L=r[s+1]-r[s],M=U((c-r[s])/L),A=M*M,D=A*M;return(2*D-3*A+1)*a[s]+(D-2*A+M)*L*z[s]+(-2*D+3*A)*a[s+1]+(D-A)*L*z[s+1]}}function G(r){const a=r.map(s=>s.p),C=r.length,f=new d.CatmullRomCurve3(r.map(s=>s.pos),!1,"centripetal"),e=new d.CatmullRomCurve3(r.map(s=>s.tgt),!1,"centripetal"),z=E(a,r.map((s,L)=>L/(C-1)),!0),c=E(a,r.map(s=>s.fov),!0);return(s,L,M)=>{const A=z(s);return f.getPoint(U(A),L),e.getPoint(U(A),M),c(s)}}function ne({post:r,tex:a,res:C,beds:f,win:e,top:z,mode:c,hatch:s,visit:L=!1}){const M=Array.from({length:48},(A,D)=>{const F=f.beds[Math.min(D,f.beds.length-1)];return new d.Vector4(F.top,F.bot,F.band,Math.max(1,Math.round(F.th/s)))});return new d.ShaderMaterial({uniforms:{...r.gradeUniforms,tColor:{value:r.hdrTexture},tDepth:{value:r.depthTexture},tSec:{value:a},tRes:{value:C},tTop:{value:z.tex},uTopAB:{value:new d.Vector2(z.a,z.b)},tBeds:{value:f.tex},uBedAB:{value:new d.Vector2(f.a,f.b)},uNB:{value:f.NB},uBed:{value:M},uWin:{value:new d.Vector4(e.u0,e.u1,e.v0,e.v1)},uInvProj:{value:new d.Matrix4},uCamWorld:{value:new d.Matrix4},uCamPos:{value:new d.Vector3},uNear:{value:.25},uFar:{value:2400},uTime:{value:0},uBoil:{value:0},uZp:{value:q.z},uUnder:{value:0},uDraw:{value:0},uAlpha:{value:1},uMode:{value:c},uFadeV:{value:new d.Vector2(8.3,9.3)},uWashT:{value:new d.Vector2(.72,0)},uToneT:{value:new d.Vector3(.5,.037,.05)},uHatch:{value:s},uDeepFade:{value:.5},uToneK:{value:.5},uBandW:{value:.15},uKeep:{value:.94},uReserve:{value:new d.Vector4(0,0,0,0)},uReserveOn:{value:0},uFrame:{value:new d.Vector4(0,0,1,1)},uArtRes:{value:new d.Vector2(1200,800)},uPaperBoost:{value:1},uLine:{value:new d.Vector3(-1e3,-1e3,0)},uPaper:{value:we.clone()},uInkCol:{value:ge.clone()},uWash:{value:new d.Color(.5,.18,.085)},uLime:{value:new d.Color(.86,.87,.86)},uRootCol:{value:new d.Color("#3a2419")}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`
      ${he}${xe}${r.GRADE_GLSL}
      varying vec2 vUv;
      uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tSec; uniform sampler2D tRes; uniform sampler2D tTop; uniform sampler2D tBeds;
      uniform vec2 uTopAB; uniform vec2 uBedAB; uniform float uNB; uniform vec4 uBed[48];
      uniform vec4 uWin; uniform mat4 uInvProj; uniform mat4 uCamWorld; uniform vec3 uCamPos;
      uniform float uZp; uniform float uDraw; uniform float uAlpha; uniform float uMode; uniform float uUnder;
      uniform vec2 uFadeV; uniform vec2 uWashT; uniform vec3 uToneT; uniform float uHatch; uniform float uDeepFade; uniform float uToneK; uniform float uBandW; uniform vec4 uReserve; uniform float uReserveOn; uniform float uKeep;
      uniform vec4 uFrame; uniform vec2 uArtRes; uniform float uPaperBoost;
      uniform vec3 uLine; uniform vec3 uWash; uniform vec3 uLime; uniform vec3 uRootCol;
      float surf(float x){ return texture2D(tTop, vec2(clamp((x - uTopAB.x)/(uTopAB.y - uTopAB.x), 0., 1.), .5)).r; }
      float bAt(float bx, float k){ return texture2D(tBeds, vec2(bx, (k + .5)/uNB)).r; }
      float burin(float d, float hw, float aa){ return (1. - smoothstep(hw - aa, hw + aa, d))*clamp(2.*hw/max(aa, 1e-5), 0., 1.); }
      void main(){
        vec4 vf = uInvProj * vec4(vUv*2. - 1., 1., 1.);
        vec3 dir = normalize(mat3(uCamWorld) * (vf.xyz/vf.w));
        float depth = texture2D(tDepth, vUv).r;
        vec4 vp = uInvProj * vec4(vUv*2. - 1., depth*2. - 1., 1.); vp /= vp.w;
        vec3 Pd = (uCamWorld * vp).xyz;
        float dd = depth >= 0.999999 ? 1e9 : length(Pd - uCamPos);
        float t = dir.z < -1e-4 ? (uZp - uCamPos.z)/dir.z : -1.;
        vec3 P = uCamPos + dir*max(t, 0.);
        float v = surf(P.x) - P.y;
        float aa = max(fwidth(v), 1e-4);
        float onPlane = t > 0. && (dd > t - 0.06 || uUnder > 0.5) ? smoothstep(-aa, aa, v) : 0.;
        if (onPlane <= 0.001) {
          if (uMode > 0.5 && uLine.z > 0.001 && dd < 1e8) {
            float w = 0.011 + fwidth(Pd.z)*0.8;
            float on = (1. - smoothstep(w*0.5, w, abs(Pd.z - uZp))) * step(abs(Pd.y - surf(Pd.x)), 0.25);
            float run = smoothstep(uLine.y + 0.06, uLine.y - 0.02, Pd.x) * step(uLine.x, Pd.x);
            float ink = on*run*uLine.z*(0.78 + 0.22*vnoise(Pd.xz*vec2(40., 9.)));
            if (ink < 0.004) discard;
            gl_FragColor = vec4(gradeColor(uInkCol), ink*0.92);
            #include <colorspace_fragment>
            return;
          }
          discard;
        }
        vec2 sc = uMode < 0.5 ? (vUv - uFrame.xy)/uFrame.zw*uArtRes : vec2(P.x, -v)*170.;
        vec3 paper = paperAt(sc);
        vec2 suv = vec2((P.x - uWin.x)/(uWin.y - uWin.x), (v - uWin.z)/(uWin.w - uWin.z));
        float inside = step(0., suv.x)*step(suv.x, 1.)*step(0., suv.y)*step(suv.y, 1.);
        vec4 s = inside > 0.5 ? texture2D(tSec, suv) : vec4(0., 0., 0., 1.);
        vec2 rzs = inside > 0.5 ? texture2D(tRes, suv).rg : vec2(0.);
        float rz = rzs.x;
        float arr = s.a*(255./254.);
        float shown = smoothstep(arr - 0.006, arr + 0.002, uDraw);
        float wet = shown*(1. - smoothstep(0., 0.05, uDraw - arr));
        float low = 1. - smoothstep(uFadeV.x, uFadeV.y, v + (vnoise(vec2(P.x*0.9, 3.1)) - .5)*0.9);
        float side = smoothstep(0.0, 0.03, min(suv.x, 1. - suv.x));
        float keep = 0.;
        if (uReserveOn > 0.5) {
          vec2 q = vUv;
          float n = (vnoise(q*vec2(11., 8.)) - .5)*0.03 + (vnoise(q*vec2(41., 33.)) - .5)*0.012;
          float dist = max(max(uReserve.x - q.x, q.x - uReserve.z), max(uReserve.y - q.y, q.y - uReserve.w)) + n;
          keep = 1. - smoothstep(-0.012, 0.035, dist);
        }
        float bx = clamp((P.x - uBedAB.x)/(uBedAB.y - uBedAB.x), 0., 1.);
        float lo = 0., hi = uNB - 1.;
        for (int i = 0; i < 7; i++) { float mid = floor((lo + hi)*.5); if (mid <= lo) break; if (bAt(bx, mid) <= v) lo = mid; else hi = mid; }
        float b0 = bAt(bx, lo), b1 = bAt(bx, lo + 1.);
        vec4 bd = uBed[int(lo)];
        float th = max(b1 - b0, 1e-3), sb = clamp((v - b0)/th, 0., 1.);
        float tone = mix(bd.x, bd.y, pow(sb, 1.3));
        tone += bd.z*(1. - smoothstep(0.0, uBandW, v - b0));
        tone += rzs.y*0.6;
        tone *= 0.78 + 0.44*vnoise(vec2(P.x*0.5, v*0.8) + lo*3.7);
        tone *= 1. - uDeepFade*smoothstep(4.5, 8.6, v);
        tone = clamp(tone, 0., 1.)*(1. - rz)*(1. - keep*uKeep);
        float clayish = lo < 1.5 ? 1. : clamp(s.b*1.3, 0., 1.);
        float sp = uHatch;
        float nL = bd.w;
        float ph = sb*nL + (vnoise(vec2(P.x*0.7, lo*3.1)) - .5)*0.22;
        float dl = abs(fract(ph + .5) - .5), aal = fwidth(ph)*0.7;
        float lift = smoothstep(0.16, 0.4, vnoise(vec2(P.x/sp*0.045, floor(ph + .5)*7.31 + lo*13.)));
        float lines = burin(dl, smoothstep(0.08, 1.0, tone)*uToneK*lift, aal);
        float ph2 = (P.x*0.6 - v*0.8)/(sp*1.25);
        float d2 = abs(fract(ph2 + .5) - .5), aa2 = fwidth(ph2)*0.7;
        float lift2 = smoothstep(0.3, 0.5, vnoise(vec2(floor(ph2 + .5)*5.13, (P.x*0.8 + v*0.6)/sp*0.06)));
        float xh = burin(d2, clamp((tone - 0.42)*0.75, 0., 0.3)*lift2, aa2);
        vec2 q = vec2(P.x, v)/(sp*0.66), c = floor(q), f = fract(q);
        vec2 j = vec2(hash12(c), hash12(c + 17.17))*0.5 + 0.25;
        float dots = burin(length(f - j), sqrt(clamp(tone*1.15, 0., 1.))*0.36, fwidth(q.x)*0.7);
        float engr = mix(max(lines, xh), dots, clayish);
        float toneT = uToneT.x + uToneT.y*v + (vnoise(vec2(P.x*0.35, v*0.5)) - .5)*uToneT.z;
        engr *= smoothstep(toneT, toneT + 0.045, uDraw)*low*side;
        float washT = uWashT.x + uWashT.y*v;
        float wa = s.b*smoothstep(washT, washT + 0.06, uDraw)*low*(1. - keep*uKeep*0.95);
        float gran = 0.82 + 0.3*vnoise(sc*0.33)*vnoise(sc*0.071 + 3.);
        float rim = clamp(fwidth(s.b)*0.9, 0., 0.5);
        paper *= mix(vec3(1.), uWash, clamp(wa*(0.84*gran + rim), 0., 1.));
        float limeW = step(1.5, lo)*(1. - clamp(s.b*1.5, 0., 1.))*smoothstep(toneT, toneT + 0.08, uDraw)*low*side*(1. - keep)*0.55;
        paper *= mix(vec3(1.), uLime, limeW);
        float ink = pow(clamp(s.r*1.12, 0., 1.), 0.9)*shown*low*side*(1. - keep*uKeep*0.94);
        float root = smoothstep(0.08, 0.7, s.g)*shown*low*side*(1. - keep*uKeep*0.94);
        vec3 inkC = mix(uInkCol, uInkCol*0.55, wet);
        ${L?`
        float ledge = v - (6.015 + .021*(vnoise(vec2(P.x*4.6,12.4))-.5)
          + .009*(vnoise(vec2(P.x*27.,7.8))-.5));
        float shoreAA = max(.0008,fwidth(ledge));
        float wetBed = smoothstep(-.063,.014,ledge) * (1.-smoothstep(.045,.36,ledge));
        float meniscus = 1.-smoothstep(.001, .0028+shoreAA, abs(ledge));
        float ripple=1.-smoothstep(.0008,.0015+shoreAA,abs(ledge-.017));
        float bank = smoothstep(.16,.54,vnoise(vec2(P.x*17.5,45.)));
        float tide = (wetBed * .28 + meniscus*.64 + ripple*bank*.33) * low*side*(1.-keep)*(1.-rz);
        paper = mix(paper, vec3(.08,.18,.18),clamp(tide,0.,.84));
        engr *= (1.-.61*wetBed)*(1.-.88*smoothstep(.001,.21,s.g));
        ink *= mix(.86,1.,root);
        `:""}
        vec3 col = mix(paper, uInkCol, engr*0.86);
        col = mix(col, inkC, ink*0.94);
        col = mix(col, mix(uRootCol, uInkCol, wet*0.6), root*0.92);
        col *= 0.985 + 0.03*vnoise(sc*0.21);
        gl_FragColor = vec4(gradeColor(col*uPaperBoost), onPlane*uAlpha);
        #include <colorspace_fragment>
      }`,transparent:!0,depthTest:!1,depthWrite:!1})}async function Re(r,a){const{post:C}=a,f=a.small,e={w:0,soak:0,open:0,draw:0,under:0,fov:46};let z=null,c=null,s=null,L=null;const M=new d.Vector3,A=new d.Vector3,D=new d.Group;D.name="soil-option",a.scene.add(D);const F={};let j;async function ee({win:o,labels:R=()=>[],scale:g=null,timeFn:P=null,seed:$=1958,wMul:K=1,rootMul:N=1,shadeW:I=.03,follow:Z=null}){const x=pe({seed:$,scale:g,follow:Z});for(const W of R(x))x.strokes.push({k:"text",pts:[[W.u,W.v]],text:W.text,size:W.size,t:[W.t,W.t+(W.dt??.05)],lead:W.lead||null,roman:!!W.roman});await new Promise(W=>setTimeout(W,0));const n=(getComputedStyle(document.documentElement).getPropertyValue("--font-display").split(",")[0]||"Gambetta").trim().replace(/"/g,""),p=fe(x.strokes,o,{timeFn:P&&P(x),font:`${n}, Georgia, serif`,wMul:K,rootMul:N,shadeW:I}),l=p.finish(x.clayV,x.rockV);ae.has("soilDebug")&&`${r}${o.W}${o.H}${p.ms().toFixed(0)}${x.strokes.length}`,L=o;const m=ue(l.ink,o.W,o.H),B=ue(l.reserve,o.W,o.H);m.anisotropy=B.anisotropy=a.renderer.capabilities.getMaxAnisotropy();const S=me(),b=ve(x.bounds,x.beds);return c=de(new d.MeshBasicMaterial({color:3811870})),D.add(c),{out:x,tex:m,res:B,beds:b,top:S}}function Q(o,R){o&&le.uCutBox.value.set(o.xa,o.xb,o.zc,o.zn),le.uCutOpen.value=R}function te(o,R){const g=a.camera;o.uInvProj.value.copy(g.projectionMatrixInverse),o.uCamWorld.value.copy(g.matrixWorld),o.uCamPos.value.setFromMatrixPosition(g.matrixWorld),o.uNear.value=g.near,o.uFar.value=g.far,o.uTime.value=R,o.tColor.value=C.hdrTexture,o.tDepth.value=C.depthTexture;const P=a.restFrame();o.uFrame.value.set(P[0],P[1],P[2],P[3]),o.uArtRes.value.set(a.artRes[0],a.artRes[1]),o.uPaperBoost.value=a.paperBoost()}const oe=document.querySelector(".ch--coteau .copy");function re(o,R){const g=oe?.getBoundingClientRect(),P=oe&&getComputedStyle(oe),$=P&&P.visibility!=="hidden"?Number(P.opacity):0;if(g&&g.width>0&&$>.01){const K=innerWidth,N=innerHeight,I=26;o.uReserve.value.set((g.left-I)/K,1-(g.bottom+I)/N,(g.right+I)/K,1-(g.top-I)/N),o.uReserveOn.value=1,o.uKeep.value=R*$}else o.uReserveOn.value=0}const V={overSoil:!1,light:!1,paper:!1};if(r==="a"){const o=n=>n?{pos:w(1.5,_(1.5,-47,-4.2),-38),tgt:w(1.5,_(1.5,-47,-4.25),-60),fov:50}:{pos:w(-1.2,_(-1.2,-47,-1.95),-35.8),tgt:w(-.9,_(-.9,-47,-1.98),-60),fov:50},R=n=>{const p=o(n),l=a.estate,m=n?w(.05,-.04,-.28):w(.18,-.05,-.45);return[{p:2,pos:l.pos.clone(),tgt:l.target.clone(),fov:l.fov},{p:2.09,pos:w(y(l.pos.x,p.pos.x,.62),y(l.pos.y,p.pos.y,.55),y(l.pos.z,p.pos.z,.6)),tgt:w(y(l.target.x,p.tgt.x,.7),y(l.target.y,p.tgt.y,.62),-80),fov:y(l.fov,p.fov,.6)},{p:2.18,pos:p.pos.clone(),tgt:p.tgt.clone(),fov:p.fov},{p:2.45,pos:p.pos.clone().add(m),tgt:p.tgt.clone().add(m),fov:p.fov},{p:2.56,pos:p.pos.clone().add(m).add(w(-.6,4.2,-1.5)),tgt:w(-12,_(-12,-110,6),-120),fov:47}]},g={d:G(R(!1)),m:G(R(!0))};z={xa:-16,xb:19,zc:q.z,zn:-24};const P={u0:-11.5,u1:14.5,v0:0,v1:9.6,W:4096,H:1536},{out:$,tex:K,res:N,beds:I,top:Z}=await ee({win:P,wMul:3.2,rootMul:1,labels:n=>{const l=n.fissures.filter(m=>m.x===0||m.x===3).map(m=>m.pts[m.pts.length-1]).sort((m,B)=>B[1]-m[1])[0]||[0,6.4];return f?[{u:3.3,v:.31,text:"red clay",size:.25,t:.88},{u:3.3,v:.84,text:"rubble",size:.25,t:.9},{u:3.3,v:2,text:"limestone",size:.25,t:.92},{u:l[0]+.3,v:l[1]+.1,text:"six metres",size:.25,t:.95,lead:[l[0]+.04,l[1]-.04]}]:[{u:3.45,v:.31,text:"red clay, forty centimetres",size:.27,t:.88},{u:3.45,v:.86,text:"limestone rubble",size:.27,t:.9},{u:3.45,v:2,text:"limestone, in beds",size:.27,t:.92},{u:l[0]+.4,v:l[1]+.12,text:"the 1958 roots, six metres down",size:.27,t:.95,lead:[l[0]+.04,l[1]-.04]}]}});s=ne({post:C,tex:K,res:N,beds:I,win:P,top:Z,mode:0,hatch:f?.06:.042}),s.uniforms.uKeep.value=f?.72:.94,s.uniforms.uFadeV.value.set(7.3,8.7),s.uniforms.uWashT.value.set(.66,0),s.uniforms.uToneT.value.set(.48,.034,.06);const x=n=>{e.w=n>2&&n<2.64?1-h(2.5,2.63,n):0,e.soak=h(2.02,2.12,n)*(1-h(2.46,2.58,n)),e.open=h(2.095,2.165,n)*(1-h(2.45,2.53,n));{const p=U((n-2.125)/.2250000000000001);e.draw=1.04*(1-Math.pow(1-p,1.6))}return e.under=e.soak,e};j={state:x,pose(n,p,l,m){if(x(n),e.w<=0)return{w:0};const B=(m<1?g.m:g.d)(n,M,A);return p.lerp(M,e.w),l.lerp(A,e.w),{w:e.w,fov:B}},set(n){return x(n),Q(z,e.open),c.visible=e.open>0,e},grade(n,p){x(p);const l=e.soak;if(l<=0)return;const m=a.STATES[1];n.gTemp=y(n.gTemp,m.gTemp,l),n.gSat=y(n.gSat,m.gSat,l),n.gContrast=y(n.gContrast??1,1,l),l>.5&&(n.fstop=64)},draw(n,p){if(x(n),e.soak<=0)return!1;const l=h(2.02,2.12,n),m=h(2.46,2.58,n),B=m>0?1-m:l,S=Math.exp(y(Math.log(1800),Math.log(.7),Math.pow(B,.8)));if(a.drawInk({scan:S,scanW:Math.max(2.5,S*.22),skyReveal:1-h(0,.3,B),etch:1,time:p}),e.open>0){const b=s.uniforms;te(b,p),b.uDraw.value=e.draw,b.uAlpha.value=1,re(b,f?.72:.94),a.quad.draw(a.renderer,s,null,!1)}return!0},classes(n){return x(n),V.paper=e.soak>.55,V.light=V.paper,V.overSoil=!1,V}}}if(r==="c"){const o={u0:-4.4,u1:5.2,v0:0,v1:7.6,W:2880,H:2280},R=7.6;let g=()=>0;const{out:P,tex:$,res:K,beds:N,top:I}=await ee({win:o,wMul:1.25,rootMul:1.25,shadeW:.012,timeFn:()=>(t,u)=>{if(!t.hero)return 0;const i=t.pts.length,v=Math.min(i-1,Math.round(u*(i-1)));return U(.02+t.pts[v][1]/R)},labels:t=>{const u=t.fissures.find(k=>k.x===0),i=u?u.pts[u.pts.length-1]:[0,6.4],v=f?i[0]-.62:i[0]+.24;return[{u:f?.3:.36,v:.27,text:"red clay, forty centimetres",size:.064,t:0},{u:f?.3:.36,v:.8,text:"limestone rubble",size:.064,t:0},{u:f?.3:.42,v:1.62,text:"then limestone, in beds",size:.064,t:0},{u:i[0]+.22,v:3.55,text:"the root keeps to the cracks",size:.064,t:0},{u:v,v:i[1]+.16,text:"six metres down: water, in August",size:.064,t:0,lead:[i[0]+.015,i[1]-.01]}]}});{const t=P.fissures.find(u=>u.x===0);if(t){const u=t.pts.map(k=>k[1]),i=t.pts.map(k=>k[0]),v=E([0,...u.map(k=>k+.001)],[i[0],...i]);g=k=>{let O=0;for(let T=-4;T<=4;T++)O+=v(U(k+T*.3,0,u[u.length-1]));return O/9}}}s=ne({post:C,tex:$,res:K,beds:N,win:o,top:I,mode:1,hatch:.0135}),s.uniforms.uFadeV.value.set(7.05,7.6),s.uniforms.uBandW.value=.08,s.uniforms.uDeepFade.value=.08,s.uniforms.uToneK.value=.6,s.uniforms.uToneT.value.set(-1,0,0),s.uniforms.uWashT.value.set(-1,0),z={xa:-16,xb:19,zc:q.z,zn:-36};const Z=t=>t?3.4:3.1,x=t=>t?0:-.6,n=6,p=E([2.165,2.2,2.24,2.37],[-1.4,.35,.75,n],!0),l=t=>{const u=a.estate,i=q.z+Z(t),v=[{p:2,pos:u.pos.clone(),tgt:u.target.clone(),fov:u.fov},{p:2.07,pos:w(.2,_(.2,-30,5.5),-30),tgt:w(1,_(1,-75,1.5),-75),fov:48},{p:2.125,pos:w(1.5,_(1.5,-41.5,2),-41.5),tgt:w(1.4,H(1.4)+.2,q.z-4),fov:50}];for(let T=2.165;T<=2.371;T+=.0103){const X=p(T),J=t&&X>0?X*1.08:X,Y=y(1.5,g(Math.max(0,J))+x(t),h(-.6,1.2,J)),ie=y(-41.5,i,h(2.125,2.2,T));v.push({p:T,pos:w(Y,H(Y)-J,ie),tgt:w(Y,H(Y)-J-.03+.2*(1-h(2.165,2.21,T)),q.z-6),fov:50})}const k=g(n)+x(t),O=H(k)-n*(t?1.08:1);return v.push({p:2.44,pos:w(k-x(t)*.8,O-.07,i+.05),tgt:w(k-x(t)*.8,O-.1,q.z-6),fov:50}),v.push({p:2.5,pos:w(1.5,H(1.5)+.9,i+1.2),tgt:w(.5,H(.5)+2,q.z-10),fov:49}),v.push({p:2.57,pos:w(-1.5,_(-1.5,-38,5.5),-38),tgt:w(-10,_(-10,-110,4),-120),fov:47}),v},m={d:G(l(!1)),m:G(l(!0))};let B=-1;const S=t=>(e.w=t>2&&t<2.64?1-h(2.53,2.63,t):0,e.soak=h(2.085,2.15,t)*(1-h(2.5,2.59,t)),e.line=h(2.14,2.17,t)*(1-h(2.19,2.21,t)),e.open=h(2.16,2.19,t)*(1-h(2.47,2.505,t)),e),b=document.createElement("div");b.className="soil-gauge",b.setAttribute("aria-hidden","true"),b.style.position="fixed",b.style.opacity="0",b.innerHTML=`<span class="soil-gauge__label">Depth</span><span class="soil-gauge__rule">${Array.from({length:7},(t,u)=>`<i style="top:${u/6*100}%"><b>${u}</b></i>`).join("")}<em></em></span><span class="soil-gauge__num">0.0 m</span>`,document.body.appendChild(b),F.gauge=b,F.mark=b.querySelector("em"),F.num=b.querySelector(".soil-gauge__num");let W="";j={state:S,pose(t,u,i,v){if(S(t),e.w<=0)return{w:0};const k=(v<1?m.m:m.d)(t,M,A);return u.lerp(M,e.w),i.lerp(A,e.w),{w:e.w,fov:k}},set(t){S(t),Q(z,e.open),c.visible=e.open>0;const u=a.camera.position;return B=H(u.x)-u.y,e.under=e.soak,e},grade(t,u){const i=e.soak;if(e.w>0&&(t.focus=U(Math.abs(a.camera.position.z-q.z)+.4,1.5,40)),i<=0)return;const v=a.STATES[1];t.gTemp=y(t.gTemp,v.gTemp,i),t.gSat=y(t.gSat,v.gSat,i),t.gContrast=y(t.gContrast??1,1,i),i>.5&&(t.fstop=64)},draw(t,u){if(S(t),e.soak<=0)return!1;const i=h(2.085,2.15,t),v=h(2.5,2.59,t),k=v>0?1-v:i,O=Math.exp(y(Math.log(1800),Math.log(.7),Math.pow(k,.8)));if(a.drawInk({scan:O,scanW:Math.max(2.5,O*.22),skyReveal:1-h(0,.3,k),etch:1,time:u}),e.open<=0&&e.line<=0)return!0;const T=s.uniforms;te(T,u);const X=a.camera.aspect<1?-.55:.45;return T.uDraw.value=Math.max(5e-4,(Math.max(0,B)+X)/R+.02,h(2.37,2.4,t)*1.05),T.uAlpha.value=1,T.uLine.value.set(-3,y(-3,5,h(2.14,2.17,t)),e.line>0?1:0),T.uUnder.value=e.open,re(T,f?.8:.9),a.quad.draw(a.renderer,s,null,!1),!0},classes(t){return S(t),V.paper=e.soak>.55,V.light=V.paper,V.overSoil=!1,V},frame(t){const u=e.w>0&&e.open>.5&&B>.05&&t<2.47;if(b.classList.toggle("is-on",u),b.classList.toggle("is-ink",e.soak>.5),!u)return;const i=U(B,0,6.5);F.mark.style.top=`${(U(i/6)*100).toFixed(2)}%`;const v=`${i.toFixed(1)} m`;v!==W&&(W=v,F.num.textContent=v)}}}if(r==="b"&&(j=await be(a,{group:D,st:e,keyPath:G,monotone:E,setClip:Q,classes:V,dom:F})),r==="visit"&&(j=await ke(a,{group:D,st:e,keyPath:G,monotone:E,setClip:Q,classes:V,dom:F,buildSection:ee,sectionPassMaterial:ne,passUniforms:te})),!document.querySelector("link[data-soil-css]")){const o=document.createElement("link");o.rel="stylesheet",o.href="soil-options.css",o.dataset.soilCss="1",document.head.appendChild(o)}return document.documentElement.dataset.soil=r,ae.has("soilDebug")&&(window.__soil={group:D,scene:a.scene,camera:a.camera,st:e}),{id:r,...j,hideHarvest:o=>r!=="b"&&r!=="visit"&&j.state(o).open>0}}export{De as SOIL_OPTION,Re as createSoilOption};
