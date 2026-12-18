import*as l from"three";import{H_NOISE as B}from"./glsl.js";import{labelSpec as re,makeLabelTexture as le,drawBackLabel as ne,BACK_LABEL as K}from"../label.js";const w={Rb:.037,heel:.007,yb:.171,yn:.236,Rn:.0149,bS:3,yg:.2868,Rg:.0155,Rt:.01425},ye=w,y={height:.3018,wall:.0032,level:.2515,capY:.2505,R(o){const t=w;if(o<0||o>.3006)return 0;if(o<t.heel)return t.Rb-t.heel+Math.sqrt(Math.max(0,t.heel*t.heel-(t.heel-o)**2));if(o<t.yb)return t.Rb;if(o<t.yn){const s=(o-t.yb)/(t.yn-t.yb);return t.Rn+(t.Rb-t.Rn)*Math.pow(Math.max(1-Math.pow(s,2.6),0),t.bS)}if(o<t.yg-.0016)return t.Rn+(t.Rt-t.Rn)*(o-t.yn)/(t.yg-.0016-t.yn);if(o<t.yg){const s=(o-t.yg+.0016)/.0016;return t.Rt+(t.Rg-t.Rt)*s*s*(3-2*s)}if(o<.2992)return t.Rg;const e=Math.min(1,Math.max(0,(o-.2992)/.0014));return t.Rg-.0012*e*e*(3-2*e)}},V={"grand-vin":{glass:[.32,.31,.1],wine:[100,470,190],men:[.7,.62,.5],cap:{color:[.165,.028,.026],roughness:.24,clearcoat:.22,print:[.874,.644,.304]}},murets:{glass:[.32,.31,.1],wine:[72,400,150],men:[.75,.6,.52],cap:{color:[.2,.13,.07],roughness:.28,clearcoat:.2,print:[.8,.75,.62]}},blanc:{glass:[.7,.84,.58],wine:[2,4.5,20],men:[1.6,1.5,1.2],cap:{color:[.8,.6,.28],roughness:.3,clearcoat:.2,print:[.22,.15,.08]}},rose:{glass:[.96,.97,.955],wine:[4,16,22],men:[1.6,1.4,1.3],cap:{color:[.86,.74,.66],roughness:.3,clearcoat:.25,print:[.62,.36,.28]}}},q={r:.0373,height:.118,y0:.048,thetaL:2.4,thetaA:.9,winV:[.3,.86],res:[1536,2024]},P={s:.0215,w:.0285,h:.0325,relief:5e-4,res:[570,650]};function se(){const o=[];[[0,.0262],[.006,.0256],[.012,.0236],[.0175,.0198],[.0222,.0146],[.0262,.0088],[.0288,.004],[.0298,.0016],[.0302,3e-4]].forEach(([e,s])=>o.push(new l.Vector2(e,s)));const t=[];for(let e=4e-4;e<.007;e+=5e-4)t.push(e);t.push(.007,.02,w.yb-4e-4,w.yb);for(let e=w.yb+95e-5;e<w.yn;e+=95e-5)t.push(e);t.push(w.yn,w.yg-.0016);for(let e=1;e<=8;e++)t.push(w.yg-.0016+e*2e-4);t.push(.2992);for(let e=1;e<7;e++)t.push(.2992+e*2e-4);for(const e of t)o.push(new l.Vector2(y.R(e),e));return[[.0134,.3006],[.011,.30035],[.0094,.3],[.0094,.296]].forEach(([e,s])=>o.push(new l.Vector2(e,s))),o}function ie(o,t){const e=new l.LatheGeometry(o,t),s=[0];for(let i=1;i<o.length;i++)s.push(s[i-1]+o[i].distanceTo(o[i-1]));const n=o.length,a=new Float32Array((t+1)*n);for(let i=0;i<=t;i++)for(let r=0;r<n;r++)a[i*n+r]=s[r];return e.setAttribute("arc",new l.BufferAttribute(a,1)),{g:e,arcAt:i=>{let r=0;for(;r<n-1&&o[r+1].y<i;)r++;return s[r]}}}function he(){const o=[],e=y.capY;o.push(new l.Vector2(y.R(e)+5e-5,e-15e-5)),o.push(new l.Vector2(y.R(e)+4e-4+12e-5,e+25e-5)),o.push(new l.Vector2(y.R(e)+4e-4+6e-5,e+8e-4));const s=[e+.0014,e+.003,e+.006,e+.01,e+.016,e+.026,w.yg-.0016];for(let n=1;n<=8;n++)s.push(w.yg-.0016+n*2e-4);s.push(.292,.297,.2985,.2992,.2995,.2998);for(const n of s)o.push(new l.Vector2(y.R(n)+4e-4,n));return[[.0157+4e-4-1e-4,.3004],[.0156,.30115],[.015,.30165],[.0141,.30185],[.012,.3016],[.006,.30145],[0,.3014]].forEach(([n,a])=>o.push(new l.Vector2(n,a))),o}function ce(){const o=he(),t=new l.LatheGeometry(o,192),e=t.attributes.position,s=new Float32Array(e.count);for(let r=0;r<e.count;r++){const c=e.getX(r),d=e.getY(r),m=e.getZ(r),h=Math.hypot(c,m);if(h<.008)continue;const u=Math.atan2(c,m),f=d-y.capY,p=Math.exp(-Math.max(0,f)/.009),b=Math.exp(-Math.abs(d-.3005)/.0018),_=Math.exp(-Math.abs(d-w.yg)/.0022),v=Math.sin(u*5+46*f)*.5+Math.sin(u*13-21*f)*.25,N=u*32+Math.sin(u*3)*.8+26*f+v,L=.5+.5*Math.cos(N),z=L*L*(1+.45*v),W=Math.sin(u*9+65*f)+.6*Math.sin(u*19-29*f),D=1+((12e-5*p+17e-5*b+55e-6*_+14e-6)*z+12e-6*W)/h;e.setXYZ(r,c*D,d,m*D),s[r]=.037*v+.012*W-.034*z*(p+_+b)}t.setAttribute("finish",new l.BufferAttribute(s,1)),t.computeVertexNormals();const n=t.attributes.normal,a=new l.Vector3,i=new l.Vector3;for(let r=0;r<o.length;r++){const c=e.count-o.length+r;a.fromBufferAttribute(n,r).add(i.fromBufferAttribute(n,c)).normalize(),n.setXYZ(r,a.x,a.y,a.z),n.setXYZ(c,a.x,a.y,a.z)}return t}const H="varying vec3 vHLocal; varying vec3 vHTan; varying vec3 vHWorld; varying float vHNy; varying float vHArc;",X=`
  vHLocal = position;
  { float ph = atan(position.x, position.z);
    vHTan = normalize(normalMatrix*vec3(cos(ph), 0.0, -sin(ph))); }
  vHNy = normal.y;
  vHWorld = (modelMatrix*vec4(position, 1.0)).xyz;`,F=8,U=`
#define H_NCARD ${F}
uniform vec4 uCardP[H_NCARD];   
uniform vec4 uCardX[H_NCARD];   
uniform vec4 uCardY[H_NCARD];   
uniform vec4 uCardC[H_NCARD];   
vec3 h_cards(vec3 O, vec3 D, float blur, float mode){
  vec3 acc = vec3(0.0);
  for (int i = 0; i < H_NCARD; i++){
    vec4 P = uCardP[i];
    if (P.w <= 0.0) continue;
    float fl = uCardC[i].w;
    float want = mode < 1.5 ? mod(fl, 2.0) : step(1.5, fl);
    if (want < 0.5) continue;
    vec3 ax = uCardX[i].xyz, ay = uCardY[i].xyz;
    vec3 n = cross(ax, ay);
    float dn = dot(D, n);
    if (abs(dn) < 1e-9) continue;
    float t = dot(P.xyz - O, n)/dn;
    if (t <= 0.0) continue;
    vec3 h = O + D*t - P.xyz;
    float hx = length(ax), hy = length(ay);
    float u = dot(h, ax)/(hx*hx), v = dot(h, ay)/(hy*hy);
    float sx = max(uCardX[i].w + blur*t/hx, 0.002), sy = max(uCardX[i].w*hx/hy + blur*t/hy, 0.002);
    float m = (1.0 - smoothstep(1.0 - sx, 1.0 + sx, abs(u)))*(1.0 - smoothstep(1.0 - sy, 1.0 + sy, abs(v)));
    float g = max(1.0 + uCardY[i].w*clamp(v, -1.0, 1.0), 0.0);
    acc += uCardC[i].rgb*P.w*m*g;
  }
  return acc;
}`,G={cards:[{pos:[1.148,.3,-.61],size:[.42,1.8],color:[1,.93,.82],intensity:22,soft:.45,grad:.3},{pos:[.529,.3,-1.188],size:[.09,1.8],color:[1,.95,.88],intensity:16,soft:.3,grad:.1},{pos:[-.61,.3,-1.148],size:[.1,1.8],color:[1,.95,.88],intensity:14,soft:.3,grad:.1},{pos:[-1,.35,.72],size:[.42,2.6],color:[.86,.93,1],intensity:12,soft:.35,grad:.3,look:[0,.35,0]},{pos:[0,1.05,.8],size:[1,.55],color:[1,.97,.93],intensity:9,soft:.6,look:[0,.2,0]},{pos:[-.983,.22,-.688],size:[.7,1],color:[1,.86,.66],intensity:30,soft:.5,reflect:!1,through:!0},{pos:[.983,.22,-.688],size:[.7,1],color:[1,.86,.66],intensity:30,soft:.5,reflect:!1,through:!0}],envGain:.14,bgDist:.8},ue={pos:[0,1,.68],size:[.7,.34],color:[1,.98,.95],intensity:6,soft:.6,look:[0,.2,0]};function fe(){const o=()=>Array.from({length:F},()=>new l.Vector4);return{uCardP:{value:o()},uCardX:{value:o()},uCardY:{value:o()},uCardC:{value:o()},uBgDist:{value:.8},uThruEnv:{value:null},uThruGain:{value:1}}}function me(o){const t=[],e=new l.Vector3,s=new l.Vector3,n=new l.Vector3,a=new l.Vector3,i=new l.Quaternion;for(const r of(o||[]).slice(0,F)){const c=new l.Vector3().fromArray(r.pos||[0,.15,1]),d=new l.Vector3().fromArray(r.look||[0,.15,0]);s.subVectors(d,c).normalize(),e.set(0,1,0),Math.abs(s.y)>.95&&e.set(0,0,-1),n.crossVectors(e,s).normalize(),a.crossVectors(s,n).normalize(),r.roll&&(i.setFromAxisAngle(s,r.roll),n.applyQuaternion(i),a.applyQuaternion(i));const[m,h]=r.size||[.3,1.2],u=new l.Color().setRGB(...r.color||[1,1,1],l.LinearSRGBColorSpace),f=(r.reflect===!1?0:1)+(r.through?2:0);t.push({pos:c,ax:n.clone().multiplyScalar(m/2),ay:a.clone().multiplyScalar(h/2),intensity:r.intensity??10,soft:r.soft??.3,grad:r.grad??0,col:u,flags:f})}return t}function Z(){const[o,t]=P.res,e=document.createElement("canvas");e.width=o,e.height=t;const s=e.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,o,t);const n=2e4,a=document.createElement("canvas");a.width=o,a.height=t;const i=a.getContext("2d"),r=(h,u,f)=>{i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.clearRect(0,0,o,t),i.save(),i.shadowColor="#fff",i.shadowBlur=u,i.shadowOffsetX=-n,i.translate(n,0),i.fillStyle="#fff",i.strokeStyle="#fff",f(i),i.restore(),s.save(),s.globalCompositeOperation="lighter",s.globalAlpha=h/255,s.drawImage(a,0,0),s.restore()},c=70,d=(h,u)=>{const f=c+u,p=o-c-u,b=c+u,_=t-c-u,v=o/2;h.beginPath(),h.moveTo(f,b+8),h.quadraticCurveTo(f,b,f+8,b),h.lineTo(p-8,b),h.quadraticCurveTo(p,b,p,b+8),h.lineTo(p,b+(_-b)*.44),h.bezierCurveTo(p,b+(_-b)*.8,v+(p-v)*.42,_-14,v,_),h.bezierCurveTo(v-(v-f)*.42,_-14,f,b+(_-b)*.8,f,b+(_-b)*.44),h.closePath()};r(92,11,h=>{d(h,0),h.fill()});for(let h=1;h<=5;h++)r(9,24,u=>{d(u,12+h*16),u.fill()});r(26,5,h=>{d(h,16),h.lineWidth=6,h.stroke()}),r(34,5,h=>{h.textAlign="center",h.textBaseline="alphabetic",h.font='500 112px Georgia, "Times New Roman", serif',h.fillText("C",o*.5-30,t*.47),h.fillText("A",o*.5+30,t*.47)}),r(26,4,h=>{h.lineCap="round",h.lineWidth=7;const u=o/2,f=t*.62;for(let p=0;p<2;p++)h.beginPath(),h.moveTo(u-96+p*10,f+p*22),h.bezierCurveTo(u-40,f-34+p*22,u+30,f-30+p*22,u+92-p*10,f+8+p*22),h.stroke()});const m=new l.CanvasTexture(e);return m.colorSpace=l.NoColorSpace,m.generateMipmaps=!0,m.minFilter=l.LinearMipmapLinearFilter,m.magFilter=l.LinearFilter,m.wrapS=m.wrapT=l.ClampToEdgeWrapping,m}function de(o,t,e,s,n,a){const i=new l.MeshPhysicalMaterial({color:16777215,metalness:0,roughness:.035,transmission:1,thickness:.007,ior:1.52,attenuationColor:new l.Color(1,1,1),attenuationDistance:1/0,specularIntensity:1,envMap:o,envMapIntensity:G.envGain}),r=n(w.yb)+P.s;return i.onBeforeCompile=c=>{i.userData.shader=c,Object.assign(c.uniforms,t,e,{uSkim:t.uSkim||{value:0},uMorning:t.uMorning||{value:new l.Vector4(0,0,0,0)},uCrest:{value:s},uReverse:{value:a},uCrestBox:{value:new l.Vector4(0,r,P.w,P.h)},uCrestRes:{value:P.res[1]},uCrestRelief:{value:P.relief},uDbg:{value:0}}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
${H}
attribute float arc;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${X}
  vHArc = arc;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
${H}
        uniform vec4 uMorning;
        uniform float uSkim;
        uniform float uLevel; uniform float uWall; uniform vec3 uWineSigma; uniform vec3 uMenCol;
        uniform vec3 uGlassAtt; uniform float uGlassAttD; uniform vec4 uLabelBox; uniform float uBgDist;
        uniform sampler2D uCrest; uniform vec4 uCrestBox; uniform float uCrestRes; uniform float uCrestRelief;
        uniform sampler2D uThruEnv; uniform float uThruGain;
        ${a?"uniform sampler2D uReverse;":""}
        float h_dome(vec3 p, vec3 d, float len, float radius, float height){
          float k = radius*radius/height;
          float a = max(dot(d.xz,d.xz), 1e-6);
          float b = dot(p.xz,d.xz) + 0.5*k*d.y;
          float c = dot(p.xz,p.xz) + k*(p.y-height);
          float h = sqrt(max(0.0, b*b - a*c));
          return clamp((-b+h)/a, 0.0, len) - clamp((-b-h)/a, 0.0, len);
        }
        vec2 h_shoulder(float y){
          float t = clamp((y - 0.171)/0.065, 0.0, 1.0);
          float u = pow(t, 1.6), a = 1.0 - t*u;
          return vec2(0.0149 + 0.0221*a*a*a, 0.0221*7.8/0.065*u*a*a);
        }
        ${B}
        ${U}
        float h_crestH = 0.0; vec2 h_dbg = vec2(0.0); uniform float uDbg;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          float rho = length(vHLocal.xz);
          float ph = atan(vHLocal.x, vHLocal.z);
          float y = vHLocal.y;
          vec3 Tv = normalize(vHTan);                       
          vec3 Bv = normalize(cross(normal, Tv));           
          float sd = (ph - sign(ph)*1.5708)*rho;
          float w = 0.00045, A = 0.000055;
          float seam = (2.0*A*sd/(w*w))*exp(-sd*sd/(w*w))*(1.0 - step(0.2865, y));
          float wv = (h_vnoise(vec2(ph*6.0, y*38.0)) - 0.5) + 0.45*(h_vnoise(vec2(ph*17.0, y*120.0)) - 0.5);
          float wh = (h_vnoise(vec2(ph*6.0 + 31.0, y*38.0)) - 0.5);
          float sh = 1.0 + 1.2*smoothstep(0.17, 0.235, y);
          normal = normalize(normal + Tv*(wv*0.006*sh + seam) + Bv*(wh*0.005*sh));
          vec2 cuv = vec2(ph*rho/uCrestBox.z + 0.5, (vHArc - uCrestBox.y)/uCrestBox.w + 0.5);
          vec2 cdx = dFdx(cuv), cdy = dFdy(cuv);
          float fp = clamp(max(length(cdx), length(cdy)), 1e-5, 0.2);
          float lod = max(log2(fp*uCrestRes), 0.0);
          float e = max(fp*0.75, 0.6/uCrestRes);
          float front = step(abs(ph), 1.2)*step(abs(cuv.x - 0.5), 0.5)*step(abs(cuv.y - 0.5), 0.5);
          if (front > 0.5) {                                 
            float hL = textureLod(uCrest, cuv - vec2(e, 0.0), lod).r, hR = textureLod(uCrest, cuv + vec2(e, 0.0), lod).r;
            float hD = textureLod(uCrest, cuv - vec2(0.0, e), lod).r, hU = textureLod(uCrest, cuv + vec2(0.0, e), lod).r;
            vec2 gr = vec2((hR - hL)/(2.0*e*uCrestBox.z), (hU - hD)/(2.0*e*uCrestBox.w))*uCrestRelief;
            gr *= min(1.0, 0.48/max(length(gr), 1e-5));        
            float dHdx = gr.x, dHds = gr.y;
            h_crestH = 0.25*(hL + hR + hU + hD)*uCrestRelief;
            h_dbg = vec2(dHdx, dHds);
            normal = normalize(normal - Tv*dHdx - Bv*dHds);
          }
        }`).replace("#include <transmission_fragment>",`
#ifdef USE_TRANSMISSION
  material.transmission = transmission;
  material.transmissionAlpha = 1.0;
  {
  vec3 h_pos = vWorldPosition;
  vec3 h_v = normalize(cameraPosition - h_pos);
  vec3 h_nW = inverseTransformDirection(normal, viewMatrix);
  mat3 h_R = mat3(modelMatrix);
  mat3 h_Rt = transpose(h_R);
  vec3 P = vHLocal;
  vec3 I = normalize(h_Rt*(-h_v));
  vec3 N = normalize(h_Rt*h_nW);
  float gy = clamp(vHNy, -0.98, 0.98), hz = sqrt(1.0 - gy*gy);   
  float Ro = max(length(P.xz), 1e-4);
  float wt = uWall*mix(1.0, 1.3, smoothstep(0.17, 0.24, P.y))/max(hz, 0.4);
  float Ri = max(Ro - wt, 0.004);
  float cosI = clamp(dot(-I, N), 0.0, 1.0);
  float F1 = 0.0426 + 0.9574*pow(1.0 - cosI, 5.0);
  vec3 D = refract(I, N, 1.0/1.52);
  if (dot(D, D) < 0.5) D = I;
  float Lg = 0.0, Lw = 0.0, men = 0.0, tir = 0.0;
  vec3 Pe = P, De = D;
  vec3 h_backP = P, h_backR = D; float h_backK = 0.0;   
  float h_inF = 0.0;                                       
  bool h_hid = abs(P.y - 0.5*(uLabelBox.x + uLabelBox.y)) < 0.5*(uLabelBox.y - uLabelBox.x) - 0.003 && abs(atan(P.x, P.z)) < uLabelBox.z - 0.08;
  vec2 p2 = P.xz, d2 = D.xz;
  float a = max(dot(d2, d2), 1e-6), b = dot(p2, d2);
  float disc = b*b - a*(dot(p2, p2) - Ri*Ri);
  if (h_hid) {
  } else if (disc > 0.0 && P.y > 0.0068 && P.y < 0.2865) {
    float t1 = max((-b - sqrt(disc))/a, 0.0);
    Lg += t1;
    vec3 P1 = P + D*t1;
    vec3 n1 = vec3(P1.x/Ri*hz, gy, P1.z/Ri*hz);
    bool wet1 = P1.y < uLevel;
    vec3 D2 = refract(D, n1, 1.52/(wet1 ? 1.345 : 1.0));
    if (dot(D2, D2) < 0.5) {
      D2 = reflect(D, n1);
      vec2 q = P1.xz, e2 = D2.xz;
      float aa = max(dot(e2, e2), 1e-6), bb = dot(q, e2);
      float tt = (-bb + sqrt(max(bb*bb - aa*(dot(q, q) - Ro*Ro), 0.0)))/aa;
      Lg += tt; Pe = P1 + D2*tt; De = D2; tir = 1.0;
    } else {
      if (!wet1) {
        float c1 = abs(dot(D, n1)), st = 1.52*sqrt(max(1.0 - c1*c1, 0.0)), ct = sqrt(max(1.0 - st*st, 0.0));
        h_inF = 0.04 + 0.96*pow(1.0 - ct, 5.0);
      } else {
        float ct = clamp(-dot(D2, n1), 0.0, 1.0);
        h_inF = (0.00373 + 0.99627*pow(1.0 - ct, 5.0))*smoothstep(0.153, 0.182, P.y);
      }
      vec2 q = P1.xz, e2 = D2.xz;
      float a2 = max(dot(e2, e2), 1e-6), b2 = dot(q, e2);
      float t2 = max((-b2 + sqrt(max(b2*b2 - a2*(dot(q, q) - Ri*Ri), 0.0)))/a2, 0.0);
      float slope = gy/hz;
      if (P.y > 0.155 && P.y < 0.236) {
        vec3 farPoint = P1 + D2*t2;
        vec2 section = h_shoulder(farPoint.y);
        slope = section.y;
        float shell = uWall*mix(1.0, 1.3, smoothstep(0.17, 0.24, farPoint.y));
        float innerR = section.x - shell*sqrt(1.0 + slope*slope);
        float radial = max(length(farPoint.xz), 1e-5);
        float dr = dot(farPoint.xz, D2.xz)/radial + slope*D2.y;
        t2 += clamp((innerR-radial)/max(dr,0.4), -0.35*t2, 0.55*t2);
      }
      float tl = abs(D2.y) > 1e-5 ? (uLevel - P1.y)/D2.y : -1.0;
      float wet = wet1 ? ((tl > 0.0) ? min(t2, tl) : t2) : ((tl > 0.0 && tl < t2) ? t2 - tl : 0.0);
      if (!wet1 && tl > 0.0 && tl < t2) { float cs = abs(D2.y)/length(D2); wet *= 1.0 - (0.02 + 0.98*pow(1.0 - cs, 5.0)); }
      if (tl > 0.0 && tl < t2) { float rl = length(q + e2*tl); men = exp(-pow((Ri - 0.0008 - rl)/0.0011, 2.0)); }
      if (wet > 0.0 && min(P1.y, P1.y + D2.y*t2) < 0.0306) {
        float dome = h_dome(P1, D2, t2, 0.0335, 0.0306);
        float cavity = h_dome(P1, D2, t2, 0.0305, 0.0262);
        wet = max(wet - dome, 0.0);
        Lg += max(dome - cavity, 0.0);
      }
      Lw = wet;
      vec3 P2 = P1 + D2*t2;
      vec3 n2 = normalize(vec3(P2.x, slope*length(P2.xz), P2.z));
      bool wet2 = P2.y < uLevel;
      if (!wet2 && !wet1) {
        float c2 = abs(dot(normalize(D2), n2));
        h_backP = P2; h_backR = reflect(normalize(D2), -n2);
        h_backK = (0.04 + 0.96*pow(1.0 - c2, 5.0));
      }
      vec3 D3 = refract(D2, -n2, (wet2 ? 1.345 : 1.0)/1.52);
      if (dot(D3, D3) < 0.5) D3 = D2;
      vec2 r2 = P2.xz, f2 = D3.xz;
      float a4 = max(dot(f2, f2), 1e-6), b4 = dot(r2, f2);
      float t4 = max((-b4 + sqrt(max(b4*b4 - a4*(dot(r2, r2) - Ro*Ro), 0.0)))/a4, 0.0);
      if (P.y > 0.155 && P.y < 0.236) {
        float shell = uWall*mix(1.0, 1.3, smoothstep(0.17, 0.24, P2.y));
        t4 = shell/max(dot(D3, n2), 0.4);
      }
      Lg += t4;
      vec3 P3 = P2 + D3*t4;
      vec3 n3 = normalize(vec3(P3.x, slope*length(P3.xz), P3.z));
      vec3 D4 = refract(D3, -n3, 1.52);
      if (dot(D4, D4) < 0.5) { D4 = reflect(D3, -n3); tir = 1.0; }
      Pe = P3; De = D4;
    }
  } else {
    float tt = max((-b + sqrt(max(b*b - a*(dot(p2, p2) - Ro*Ro), 0.0)))/a, 0.0);
    Lg += tt + (P.y < 0.0068 ? 0.012 : 0.0);
    vec3 P3 = P + D*tt;
    float R3 = max(length(P3.xz), 1e-4);
    vec3 n3 = vec3(P3.x/R3*hz, gy, P3.z/R3*hz);
    vec3 D4 = refract(D, -n3, 1.52);
    if (dot(D4, D4) < 0.5) { D4 = reflect(D, -n3); tir = 1.0; }
    Pe = P3; De = D4;
  }
  Lg += h_crestH*1.5;                                       
  vec3 PeW = (modelMatrix*vec4(Pe, 1.0)).xyz;
  vec3 DeW = normalize(h_R*De);
  vec4 h_clipL = projectionMatrix*viewMatrix*vec4(PeW + DeW*uBgDist, 1.0);
  vec4 h_clipS = projectionMatrix*viewMatrix*vec4(PeW + DeW*0.05, 1.0);
  vec2 h_uvL = h_clipL.xy/max(abs(h_clipL.w), 1e-4)*0.5 + 0.5, h_uvS = h_clipS.xy/max(abs(h_clipS.w), 1e-4)*0.5 + 0.5;
  vec2 h_inL = smoothstep(vec2(0.0), vec2(0.04), h_uvL)*(1.0 - smoothstep(vec2(0.96), vec2(1.0), h_uvL));
  float h_longOK = step(0.0, h_clipL.w)*h_inL.x*h_inL.y;
  vec4 h_clip = mix(h_clipS, h_clipL, h_longOK);
  vec2 h_uv = mix(h_uvS, h_uvL, h_longOK);
  vec2 h_fw = mix(fwidth(h_uvS), fwidth(h_uvL), h_longOK);
  float h_lod = clamp(log2(max(max(h_fw.x, h_fw.y)*transmissionSamplerSize.x, 1.0)), 0.0, 3.0);   
  float onScr = step(0.0, h_clip.w)*smoothstep(0.0, 0.03, h_uv.x)*(1.0 - smoothstep(0.97, 1.0, h_uv.x))*smoothstep(0.0, 0.03, h_uv.y)*(1.0 - smoothstep(0.97, 1.0, h_uv.y));
  vec3 h_r = reflect(-h_v, h_nW);
  vec4 h_rc = projectionMatrix*viewMatrix*vec4(h_pos + h_r*0.05, 1.0);         
  vec2 h_ruv = h_rc.xy/max(abs(h_rc.w), 1e-4)*0.5 + 0.5;
  vec2 h_rfw = fwidth(h_ruv);
  float h_rlod = clamp(log2(max(max(h_rfw.x, h_rfw.y)*transmissionSamplerSize.x, 1.0)) + 1.0, 0.0, 3.5);
  float h_rw = step(0.0, h_rc.w)*smoothstep(0.0, 0.03, h_ruv.x)*(1.0 - smoothstep(0.97, 1.0, h_ruv.x))*smoothstep(0.0, 0.03, h_ruv.y)*(1.0 - smoothstep(0.97, 1.0, h_ruv.y))
             *smoothstep(0.15, 0.75, dot(h_r, -h_v));
  float edgeSpan=clamp(fwidth(cosI),.013,.36);
  vec3 h_bg = vec3(0.0), transmitted = vec3(0.0);
  ${a?`
  vec2 h_rear = vec2(0.5 + atan(-Pe.x, -Pe.z)*${(q.r/K.arc).toFixed(6)},
                     (Pe.y - 0.052)/${K.height.toFixed(4)});
  vec2 h_rearFW = max(fwidth(h_rear), vec2(0.001));
  `:""}
  if (!h_hid) {
  vec3 sigG = -log(max(uGlassAtt, vec3(1e-4)))/uGlassAttD;
  vec3 Tr = exp(-sigG*Lg - uWineSigma*Lw)*(1.0 - F1)*0.955;   
  if (max(Tr.r, max(Tr.g, Tr.b)) > 2e-5) {                 
    h_bg = textureBicubic(transmissionSamplerMap, clamp(h_uv, 0.0, 1.0), h_lod).rgb;   
    #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
      h_bg = mix(textureCubeUV(uThruEnv, DeW, 0.12).rgb*uThruGain, h_bg, onScr);   
    #else
      h_bg *= onScr;
    #endif
    h_bg += h_cards(PeW, DeW, 0.002, 2.0);
    ${a?`
    if (Pe.z < 0.0 && Pe.y > 0.050 && Pe.y < 0.138) {
      vec2 edge = smoothstep(vec2(0.0), h_rearFW, 0.5 - abs(h_rear - 0.5));
      float lod = max(1.0, log2(max(256.0*h_rearFW.x, 347.0*h_rearFW.y)));
      vec3 printThrough = textureLod(uReverse, h_rear, lod).rgb;
      h_bg *= mix(vec3(1.0), vec3(0.18,0.16,0.13) + 0.17*printThrough, edge.x*edge.y);
    }`:""}
  }
  transmitted = h_bg*Tr;
  float h_grazing = 1.0 - smoothstep(0.035, 0.16, abs(dot(h_nW, h_v)));
  if (h_grazing > 0.0) {
    vec3 sweepRim = texture2D(transmissionSamplerMap, clamp(h_ruv, 0.0, 1.0)).rgb;
    transmitted += sweepRim * exp(-sigG * 0.0027) * (1.0 - F1) * h_grazing * 0.24 * h_rw;
  }
  if (h_inF > 0.0) {
    vec3 near = textureBicubic(transmissionSamplerMap, clamp(h_uv, 0.0, 1.0), 3.5).rgb;
    transmitted = mix(transmitted, near*exp(-sigG*(Lg + 0.012))*(1.0 - F1), h_inF);
  }
  transmitted += men*uMenCol*exp(-sigG*Lg*0.5)*0.35;
  {
    float dyl = P.y - uLevel;
    float mL = exp(-pow((dyl - 0.0005)/0.00035, 2.0)), mD = exp(-pow((dyl + 0.0006)/0.0006, 2.0));
    vec3 lum = vec3(dot(h_bg, vec3(0.3, 0.55, 0.15)));
    transmitted = transmitted*(1.0 - 0.45*mD) + mL*uMenCol*(0.15 + 0.6*lum)*exp(-sigG*uWall*2.0);
  }
  if (h_backK > 0.0) {
    vec3 bP = (modelMatrix*vec4(h_backP, 1.0)).xyz, bR = normalize(h_R*h_backR);
    vec3 bL = h_cards(bP, bR, 0.003, 1.0);
    #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
      bL += textureCubeUV(envMap, bR, 0.08).rgb*envMapIntensity;
    #endif
    transmitted += bL*h_backK*(1.0 - F1)*exp(-sigG*uWall*1.3*2.0);   
  }
  {
    float phL = atan(P.x, P.z);
    float inArc = 1.0 - smoothstep(uLabelBox.z - 0.03, uLabelBox.z, abs(phL));
    float dy = min(abs(P.y - uLabelBox.x), abs(P.y - uLabelBox.y));
    float occ = 1.0 - 0.55*inArc*exp(-dy/0.00035);
    transmitted *= occ; totalSpecular *= mix(1.0, occ, 0.6);
  }
  float Fr = 0.0426 + 0.9574*pow(1.0 - clamp(dot(h_nW, h_v), 0.0, 1.0), 5.0);
  totalSpecular += h_cards(h_pos, h_r, 0.005 + edgeSpan*.07, 1.0)*Fr*smoothstep(0.0, 0.05, dot(h_nW, h_v))*(1.0 - h_rw);
  #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
    if (h_r.y < -0.05) totalSpecular += textureCubeUV(uThruEnv, h_r, 0.06).rgb*uThruGain*Fr*0.6*smoothstep(-0.05, -0.45, h_r.y)*(1.0 - h_rw);
  #endif
  if (h_rw > 0.001) totalSpecular = mix(totalSpecular, textureBicubic(transmissionSamplerMap, clamp(h_ruv, 0.0, 1.0), h_rlod).rgb*Fr, h_rw);
  if(uMorning.w>0.){
    vec3 sunDir=normalize(uMorning.xyz-h_pos);
    float gleam=max(dot(h_r,sunDir),0.);
    float fillet=pow(gleam,42.)*.86+pow(gleam,420.)*6.;
    float rim=pow(1.-clamp(dot(h_nW,h_v),0.,1.),3.);
    float right=smoothstep(.10,.78,h_nW.x);
    totalSpecular+=uMorning.w*vec3(1.,.724,.395)*right*(Fr*fillet+.83*rim)
                  *smoothstep(.05,.19,h_pos.y);
  }
  if(uSkim>0. && h_pos.y>.154){
    vec3 windowDir=normalize(uMorning.xyz-h_pos);
    float azimuth=atan(h_r.x,h_r.z);
    float approach=1.-smoothstep(.78,3.35,length(cameraPosition));
    float jamb=atan(windowDir.x,windowDir.z)-mix(.57,1.06,approach);
    float angle=azimuth-jamb;
    float soft=exp(-angle*angle*11.);
    float line=exp(-angle*angle*300.);
    float crown=exp(-pow(abs(h_pos.y-mix(.175,.208,approach))/.027,2.));
    float bounce=exp(-pow(abs(h_r.y-.42)/.34,2.));
    float gloss=(.5*soft+2.05*line)*(.23+.77*bounce)*(.16+.84*crown);
    totalSpecular+=vec3(1.,.80,.55)*uSkim*gloss*(.38+Fr)*smoothstep(.154,.18,h_pos.y);
  }
  float heelProfile=P.y-.0048-.0035*hz;
  float heelMix=smoothstep(-.002,.007,heelProfile);
  float lobe=length(vec2(P.x*.84,P.y*1.76));
  vec3 heelLight=exp(-sigG*.019-uWineSigma*(.018+.16*lobe))
      *vec3(.53,.32,.26)*smoothstep(.001,.011,P.y)*(1.-smoothstep(.027,.037,lobe));
  ${a?"":`
  if (P.y<.052) {
    float base=1.-smoothstep(.015,.052,P.y);
    vec2 dx=vec2(.018,.006)*base;
    vec3 adjacent=(textureLod(transmissionSamplerMap,clamp(h_uv-dx,0.,1.),3.).rgb+
                   textureLod(transmissionSamplerMap,clamp(h_uv+dx,0.,1.),3.).rgb)*.5;
    transmitted=mix(transmitted,adjacent*Tr*.57,base*.61);
    transmitted*=1.-.27*base;
    totalSpecular*=1.-.51*base;
    heelLight*=.46;
  }`}
  transmitted=mix(heelLight,transmitted,heelMix);
  totalSpecular*=mix(.056,1.,smoothstep(.0012,.008,P.y));
  totalSpecular*=mix(.37,1.,smoothstep(.016,.12+edgeSpan*.46,cosI));
  }
  totalDiffuse = transmitted;
  vec3 h_specKeep = totalSpecular;
  if (uDbg > 0.5) {
    totalSpecular = vec3(0.0);
    if (uDbg < 1.5) totalDiffuse = vec3(abs(h_dbg.x)*4.0, abs(h_dbg.y)*4.0, h_crestH*1500.0);
    else if (uDbg < 2.5) totalDiffuse = vec3(Lg*40.0, Lw*12.0, tir);
    else if (uDbg < 3.5) totalDiffuse = h_bg;
    else if (uDbg < 4.5) totalDiffuse = vec3(h_lod/6.0, onScr, 0.0);
    else if (uDbg < 5.5) totalDiffuse = h_specKeep;            
    else if (uDbg < 6.5) totalDiffuse = transmitted;           
    else if (uDbg < 7.5) totalDiffuse = vec3(h_rw, dot(h_r, -h_v)*0.5 + 0.5, dot(h_nW, h_v)*0.5 + 0.5);   
    else if (uDbg < 8.5) totalDiffuse = vec3(0.0);                                 
    else if (uDbg < 9.5) totalDiffuse = vec3(4.0, 0.0, 4.0);                       
    else totalDiffuse = vec3(h_specKeep.g, transmitted.r, transmitted.g)*40.0;     
  }
  }
#endif`)},i.customProgramCacheKey=()=>a?"ardelle-glass-back":"ardelle-glass-range",i}function Q(){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,512,512),e.translate(512/2,512/2),e.strokeStyle="#fff",e.fillStyle="#fff",e.lineWidth=9,e.beginPath(),e.arc(0,0,512*.4,0,Math.PI*2),e.stroke(),e.lineWidth=3,e.beginPath(),e.arc(0,0,512*.355,0,Math.PI*2),e.stroke(),e.font='600 150px Georgia, "Times New Roman", serif',e.textAlign="center",e.textBaseline="middle",e.fillText("C",-52,6),e.fillText("A",52,6),e.lineWidth=4,e.beginPath(),e.moveTo(-14,84),e.lineTo(14,84),e.stroke(),e.font="500 26px Georgia, serif";const s="CLOS ARDELLE  ·  COTEAUX DE L’ARDELLE  ·  ",n=512*.378,a=Math.PI*2/s.length;for(let r=0;r<s.length;r++)e.save(),e.rotate(r*a),e.translate(0,-n+6),e.fillText(s[r],0,0),e.restore();const i=new l.CanvasTexture(t);return i.colorSpace=l.NoColorSpace,i.generateMipmaps=!0,i.minFilter=l.LinearMipmapLinearFilter,i}function pe(o,t,e,s=V["grand-vin"].cap){const n=new l.MeshPhysicalMaterial({color:new l.Color().setRGB(...s.color,l.LinearSRGBColorSpace),metalness:1,roughness:s.roughness+.065,envMap:o,envMapIntensity:.27,clearcoat:s.clearcoat*.55,clearcoatRoughness:.26}),a={value:new l.Vector3(...s.print)},i=.3014;return n.onBeforeCompile=r=>{n.userData.shader=r,Object.assign(r.uniforms,t,{uCapTop:{value:e},uPrint:a}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
${H}
attribute float finish; varying float vFinish;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${X}
vFinish = finish;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
${H}
${U}
        uniform sampler2D uCapTop; uniform vec3 uPrint;
        varying float vFinish;
        float h_rule(float y, float lo, float hi, float pixelMM) {
          return clamp(0.5 + (y - lo)/pixelMM, 0.0, 1.0)
               - clamp(0.5 + (y - hi)/pixelMM, 0.0, 1.0);
        }
        float h_band(float y, float pixelMM) {
          return h_rule(y, 2.625, 3.325, pixelMM) + h_rule(y, 3.95, 4.30, pixelMM);
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        float h_above = (vHLocal.y - ${y.capY.toFixed(4)})*1000.0;
        float h_dy = fwidth(h_above);
        float h_pixelMM = max(h_dy, 0.115);
        float h_isTop = smoothstep(${(i-4e-4).toFixed(4)}, ${(i-5e-5).toFixed(5)}, vHLocal.y)*(1.0 - smoothstep(0.0138, 0.0146, length(vHLocal.xz)));
        vec2 h_tuv = vHLocal.xz/0.0156*0.5 + 0.5;
        float h_print = texture2D(uCapTop, vec2(h_tuv.x, 1.0 - h_tuv.y)).r*h_isTop;
        float h_gold = max(h_band(h_above, h_pixelMM)*(1.0 - h_isTop), h_print);
        diffuseColor.rgb = mix(diffuseColor.rgb, uPrint, h_gold);   `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float h_spin = sin(h_above*25.0)*(1.0 - smoothstep(0.045, 0.12, h_dy));
        float finishR = roughnessFactor + vFinish + 0.016*h_spin;
        roughnessFactor = mix(clamp(finishR, 0.2, 0.5), 0.215 + 0.28*vFinish, h_gold);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          vec3 Bv = normalize(cross(normal, normalize(vHTan)));
          float e = h_pixelMM*0.5;
          float bevel = (h_band(h_above + e, h_pixelMM) - h_band(h_above - e, h_pixelMM))*0.016/h_pixelMM;
          normal = normalize(normal - Bv*bevel*(1.0 - h_isTop));
        }`).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
        clearcoatNormal = normal;    `).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        {
          vec3 nW = inverseTransformDirection(normal, viewMatrix);
          vec3 vW = normalize(cameraPosition - vHWorld);
          vec3 rW = reflect(-vW, nW);
          float cosv = clamp(dot(nW, vW), 0.0, 1.0);
          vec3 Fm = material.specularColor + (1.0 - material.specularColor)*pow(1.0 - cosv, 5.0);
          float a = material.roughness*material.roughness;
          vec3 cardsM = h_cards(vHWorld, rW, 0.025 + a*2.25, 1.0);
          reflectedLight.indirectSpecular += cardsM*Fm*(1.0 - 1.25*a)*0.43*smoothstep(0.0, 0.14, cosv);      
          #ifdef USE_CLEARCOAT
            float Fc = 0.04 + 0.96*pow(1.0 - cosv, 5.0);
            clearcoatSpecularIndirect += h_cards(vHWorld, rW, 0.13, 1.0)*Fc*smoothstep(0.0, 0.14, cosv);
          #endif
        }`)},n.customProgramCacheKey=()=>"ardelle-foil-spun",n}function ge(o,t="CLOS ARDELLE"){const s=Math.round(1024*o.res[1]/o.res[0]),n=document.createElement("canvas");n.width=1024,n.height=s;const a=n.getContext("2d");a.fillStyle="#000",a.fillRect(0,0,1024,s);const i=(1-.953)*s;if(a.fillStyle="#fff",a.textAlign="center",a.textBaseline="middle",a.font='500 30px Alpino, "Avenir Next", system-ui, sans-serif',"letterSpacing"in a&&(a.letterSpacing="12px"),t){a.fillText(t,1024/2,i);const m=a.measureText(t).width/2+24;a.fillRect(1024/2-m-60,i-1,52,2.6),a.fillRect(1024/2+m+8,i-1,52,2.6)}const r=document.createElement("canvas");r.width=1024,r.height=s;const c=r.getContext("2d");c.filter="blur(1.6px)",c.drawImage(n,0,0);const d=new l.CanvasTexture(r);return d.colorSpace=l.NoColorSpace,d.generateMipmaps=!0,d.minFilter=l.LinearMipmapLinearFilter,d}const J=`
  vec4 h_cotton(vec2 q, float widthMM){
    vec2 uv = q/134.8;
    vec2 warp = 0.014*(vec2(h_gnoise(uv*6.0), h_gnoise(uv*6.0 + 13.3)) - 0.5);
    float t = (h_gnoise(uv*2.1 + 9.0) - 0.5)*1.25;
    vec2 w = mat2(cos(t), -sin(t), sin(t), cos(t))*(uv + warp);
    float fa = h_ridged(w*vec2(28.0, 66.0));
    float fb = h_ridged(w*vec2(76.0, 23.0) + 7.7);
    float fibres = max(smoothstep(0.87, 0.995, fa), 0.7*smoothstep(0.88, 0.995, fb));
    float form = h_fbm(uv*37.0) - 0.5;
    float felt = h_gnoise(q*0.75)*0.65 + h_gnoise(q*1.8 + 3.0)*0.35 - 0.5;
    float tooth = h_gnoise(uv*430.0) - 0.5;
    float height = 0.5 + 0.33*form + 0.92*felt;
    float tone = 0.5 + 0.68*form + 0.61*felt + 0.22*tooth;
    float fine = 0.34 + 0.47*fibres + 0.56*tooth;
    float edge = min(q.x, widthMM - q.x);
    if (edge < 6.0) {
      float side = step(0.5*widthMM, q.x);
      edge -= 0.5 + 1.5*h_fbm(vec2(q.y*0.05, 3.1 + 6.2*side))
              + 0.5*(h_vnoise(vec2(q.y*0.45, 7.7 - 6.4*side)) - 0.5);
      float fray = smoothstep(0.68, 0.97, h_ridged(vec2(q.y*1.6, edge*0.25)));
      edge += 0.23*fray;
    }
    return clamp(vec4(height, tone, fine, (edge + 2.5)/6.0), 0.0, 1.0);
  }`,ee=new WeakMap;function ve(o,t){let e=ee.get(o);e||ee.set(o,e=new Map);const s=[t.r,t.thetaL,t.height].join("/");let n=e.get(s);n||(n={target:xe(o,t),users:0},e.set(s,n)),n.users++;let a=!1;return{texture:n.target.texture,dispose(){a||(a=!0,--n.users===0&&(n.target.dispose(),e.delete(s)))}}}function xe(o,t){const e=performance.now(),s=1024,n=t.r*t.thetaL,a=Math.round(s*t.height/n),i=new l.WebGLRenderTarget(s,a,{type:l.UnsignedByteType,format:l.RGBAFormat,samples:0,depthBuffer:!1,minFilter:l.LinearMipmapLinearFilter,magFilter:l.LinearFilter,generateMipmaps:!0});i.texture.name="cotton-label",i.texture.anisotropy=Math.min(4,o.capabilities.getMaxAnisotropy());const r=new l.ShaderMaterial({uniforms:{uSheetMM:{value:new l.Vector2(n*1e3,t.height*1e3)}},vertexShader:"varying vec2 vSheet; void main(){ vSheet=uv; gl_Position=vec4(position.xy,0.0,1.0); }",fragmentShader:B+J+`
      varying vec2 vSheet;
      uniform vec2 uSheetMM;
      void main(){ gl_FragColor=h_cotton(vSheet*uSheetMM,uSheetMM.x); }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),c=new l.Mesh(new l.PlaneGeometry(2,2),r);c.frustumCulled=!1;const d=o.getRenderTarget();try{o.setRenderTarget(i),o.render(c,new l.OrthographicCamera(-1,1,1,-1,0,1));const m=window.__ardelleTex?.timeGPU;m&&o.readRenderTargetPixels(i,0,0,1,1,new Uint8Array(4));const h=performance.now()-e;let u=0;for(let f=s,p=a;u+=4*f*p,!(f===1&&p===1);f=Math.max(1,f>>1),p=Math.max(1,p>>1));window.__ardelleTex?.bakes?.push({id:"cotton-label",timing:m?"gpu-fence":"submission",ms:h,bytes:u})}catch(m){throw i.dispose(),m}finally{o.setRenderTarget(d),c.geometry.dispose(),r.dispose()}return i}function te(o,t,e,s,{emboss:n="CLOS ARDELLE",art:a=null,cotton:i=null}={}){const r=new l.MeshPhysicalMaterial({map:t,roughness:.9,metalness:0,sheen:.08,sheenRoughness:.8,sheenColor:new l.Color(1,.96,.9),specularIntensity:.07,envMap:o,envMapIntensity:.3,transparent:!0,depthWrite:!0}),c=e.r*e.thetaL,d=ge(e,n);r.userData.emboss=d,i&&r.addEventListener("dispose",()=>i.dispose());const m={value:a},h={value:a?1:0};return r.userData.art={uArt:m,uArtOn:h},r.onBeforeCompile=u=>{Object.assign(u.uniforms,s,{uPrintLight:s.uFrame||{value:new l.Vector4},uArc:{value:c},uH:{value:e.height},uThetaL:{value:e.thetaL},uThetaA:{value:e.thetaA},uWinV:{value:new l.Vector2(e.winV[0],e.winV[1])},uEmboss:{value:d},uArt:m,uArtOn:h,uCotton:{value:i?.texture??null}}),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec4 uPrintLight; uniform float uFlat; uniform float uRelief; uniform float uLabelFill; uniform sampler2D uEmboss; uniform sampler2D uArt; uniform float uArtOn; uniform float uArc; uniform float uH; uniform float uThetaL; uniform float uThetaA; uniform vec2 uWinV;
        ${i?"uniform sampler2D uCotton;":B+J}
        vec3 h_bump(vec3 pos, vec3 N, float H){
          vec3 sX = dFdx(pos), sY = dFdy(pos);
          vec3 R1 = cross(sY, N), R2 = cross(N, sX);
          float det = dot(sX, R1);
          vec3 grad = sign(det)*(dFdx(H)*R1 + dFdy(H)*R2);
          return normalize(abs(det)*N - grad);
        }`).replace("#include <map_fragment>",`
        vec4 sampledDiffuseColor = texture2D( map, vMapUv, -0.7*(1.0 - uFlat) );   
        if (uArtOn > 0.5) {
          float tha = (vMapUv.x - 0.5)*uThetaL;
          vec2 au = vec2(0.5 + 0.5*sin(tha)/sin(uThetaA), (vMapUv.y - uWinV.x)/(uWinV.y - uWinV.x));
          if (abs(tha) < uThetaA && au.y > 0.0 && au.y < 1.0) {
            vec4 art = texture2D(uArt, au, -0.5);
            sampledDiffuseColor.rgb = mix(sampledDiffuseColor.rgb, art.rgb, art.a);
          }
        }
        if(uArtOn>.5) {
          vec3 coat=clamp(sampledDiffuseColor.rgb/vec3(.897,.838,.737),.0001,1.);
          sampledDiffuseColor.rgb*=pow(coat,vec3(.72));
        }
        diffuseColor *= sampledDiffuseColor;
        vec3 h_texel = sampledDiffuseColor.rgb;          
        vec2 q = vec2(vMapUv.x*uArc, vMapUv.y*uH)*1000.0; 
        float fw = max(length(dFdx(q)), length(dFdy(q)));    
        vec4 stock = ${i?"texture2D(uCotton, vMapUv)":"h_cotton(q, uArc*1000.0)"};
        float e = stock.a*6.0 - 2.5;
        float aa = max(fw*0.7, 0.025);
        float deckle = smoothstep(-aa, aa, e);
        float cut = smoothstep(0.0, aa, q.y - 0.06)*smoothstep(0.0, aa, uH*1000.0 - q.y - 0.06);
        diffuseColor.a *= deckle*cut;
        float feather = 1.0 - smoothstep(0.0, 1.1, e);
        float tornLight = exp(-pow((e - 0.36) / max(0.24, fw*0.55), 2.0));
        diffuseColor.rgb *= 1.0 + tornLight*0.18*uRelief;
        diffuseColor.rgb *= (1.0 + 0.05*feather)*mix(1.0, 0.95, 1.0 - smoothstep(0.0, 3.0, e));
        float dCut = min(q.y, uH*1000.0 - q.y);
        diffuseColor.rgb *= 1.0 + (0.06*exp(-pow((dCut - 0.12)/0.09, 2.0)) - 0.025*exp(-pow((dCut - 0.32)/0.16, 2.0)))*(1.0 - uFlat)*smoothstep(0.35, 0.12, fw);
        float rag = uRelief*(2.0 - uRelief);
        float fine = (stock.b - 0.365)*(1.0 - smoothstep(0.080, 0.215, fw));
        float felt = stock.r - 0.5;
        float H = (felt*0.000049 + fine*0.000046)*rag;
        diffuseColor.rgb *= 1.0 + rag*(0.21*(stock.g - 0.5) + 0.065*fine);
        float th = (vMapUv.x - 0.5)*uThetaL;
        float inWin = step(abs(th), uThetaA)*step(uWinV.x, vMapUv.y)*step(vMapUv.y, uWinV.y);
        float lightness = dot(h_texel, vec3(0.2126, 0.7152, 0.0722));
        float ink = clamp((0.755 - lightness)*1.42, 0.0, 1.0);
        diffuseColor.rgb*=1.-.72*uPrintLight.z*ink;
        float press = mix(1.0 - smoothstep(0.08, 0.55, lightness), ink, inWin);
        float wick = ink*(1.0 - ink)*clamp(0.52 + fine + 0.5*(0.5 - stock.g), 0.0, 1.0);
        H *= 1.0 - 0.38*press;
        H -= press*mix(0.000035, 0.000012, inWin)*rag;
        diffuseColor.rgb *= 1.0 - (0.12*press + 0.34*wick)*(1.0 - uFlat);
        H *= (1.0 - 0.6*feather);
        float em0 = texture2D(uEmboss, vMapUv).r;
        H += em0*0.00010*uRelief;                                    
        float emL = texture2D(uEmboss, vMapUv + vec2(-0.0011, 0.0009)).r;
        diffuseColor.rgb *= (1.0 + 0.6*(em0 - emL)*uRelief)*(1.0 - 0.2*smoothstep(0.15, 0.6, em0));   
        `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor - rag*(0.16*press + 0.095*fine), 0.62, 0.98);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal = h_bump(-vViewPosition, normal, H);`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        {
          float nv = clamp(dot(nonPerturbedNormal, geometryViewDir), 0.0, 1.0);
          float sheetAngle = (vMapUv.x - 0.5)*uThetaL;
          float windowFalloff = 0.89 + 0.29*cos(sheetAngle + 0.67);
          float wrap = mix(1.0, (0.54 + 0.46*pow(nv, 0.85))*windowFalloff, uRelief);
          reflectedLight.indirectDiffuse *= wrap;
          reflectedLight.directDiffuse *= mix(1.0, (0.78 + 0.22*nv)*windowFalloff, uRelief);
          reflectedLight.indirectDiffuse += diffuseColor.rgb*uLabelFill*wrap;   
        }`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
        gl_FragColor.rgb = mix(gl_FragColor.rgb, h_texel, uFlat);`)},r.customProgramCacheKey=()=>i?"ardelle-label-cotton-baked":"ardelle-label-cotton",r}function _e({env:o,glassEnv:t,renderer:e=null,labelTexture:s=null,LABEL:n=q,U:a=null,studio:i=null,variant:r=null,art:c=null,spec:d=null}){const m=t||o,h=new l.Group,u=V[r||"grand-vin"]||V["grand-vin"],f=!!r||!a;h.name=f?`bottle-${r||"grand-vin"}`:"bottle";const p={...re(r||"grand-vin"),...d||{}};f&&(a=Object.assign({},a||{},{uWall:{value:0},uLevel:{value:0},uCapY:{value:0},uGlassAtt:{value:new l.Vector3},uGlassAttD:{value:.007},uWineSigma:{value:new l.Vector3},uMenCol:{value:new l.Vector3},uLabelBox:{value:new l.Vector4},uFlat:{value:0},uRelief:{value:1},uLabelFill:{value:0}})),a.uWall??={value:0},a.uWall.value=y.wall,a.uLevel??={value:0},a.uLevel.value=y.level,a.uCapY??={value:0},a.uCapY.value=y.capY,a.uGlassAtt??={value:new l.Vector3},a.uGlassAtt.value.set(...u.glass),a.uGlassAttD??={value:.007},a.uGlassAttD.value=.007,a.uWineSigma??={value:new l.Vector3},a.uWineSigma.value.set(...u.wine),a.uMenCol??={value:new l.Vector3},a.uMenCol.value.set(...u.men),a.uLabelBox??={value:new l.Vector4},a.uLabelBox.value.set(n.y0,n.y0+n.height,n.thetaL/2,0),a.uFlat??={value:0},a.uRelief??={value:1},a.uLabelFill??={value:0};const _=!s;_&&(s=le({variant:r||"grand-vin",spec:p,LABEL:n}));const v=fe(),N=(x,g)=>x&&g&&x.image&&g.image&&x.image.height===g.image.height&&x.image.width===g.image.width;v.uThruEnv.value=N(o,m)?o:m;const L=Z(),{g:z,arcAt:W}=ie(se(),192),C=f?null:new l.CanvasTexture(ne({W:256,H:347}));C&&(C.colorSpace=l.SRGBColorSpace,C.generateMipmaps=!0,C.minFilter=l.LinearMipmapLinearFilter);const D=new l.Mesh(z,de(m,a,v,L,W,C));D.castShadow=!0,D.receiveShadow=!1,D.renderOrder=1,h.add(D);const E=Q(),O=ce(),k=new l.Mesh(O,pe(m,v,E,u.cap));k.castShadow=!0,k.receiveShadow=!0,h.add(k);const I=new l.CylinderGeometry(n.r,n.r,n.height,288,1,!0,-n.thetaL/2,n.thetaL),ae=e?ve(e,n):null,R=te(o,s,n,a,{emboss:p.emboss||"",art:c,cotton:ae}),S=new l.Mesh(I,R);S.position.y=n.y0+n.height/2,S.castShadow=!0,S.receiveShadow=!0,S.renderOrder=2,h.add(S);let Y=[],M=null;const A=new l.Vector3;function j(x=G){M={...G,...x};const g=M.kick===!1?[]:[{...ue,...typeof M.kick=="object"?M.kick:{}}];Y=me([...(M.cards||[]).slice(0,F-g.length),...g]),D.material.envMapIntensity=M.envGain,v.uBgDist.value=M.bgDist,v.uThruGain.value=M.thruGain??1,M.thruEnv&&(v.uThruEnv.value=M.thruEnv),$()}function $(){h.getWorldPosition(A);for(let x=0;x<F;x++){const g=Y[x];if(!g){v.uCardP.value[x].set(0,0,0,0);continue}v.uCardP.value[x].set(A.x+g.pos.x,A.y+g.pos.y,A.z+g.pos.z,g.intensity),v.uCardX.value[x].set(g.ax.x,g.ax.y,g.ax.z,g.soft),v.uCardY.value[x].set(g.ay.x,g.ay.y,g.ay.z,g.grad),v.uCardC.value[x].set(g.col.r,g.col.g,g.col.b,g.flags)}}D.onBeforeRender=(x,g,oe)=>{T._renderer=x,T._camera=oe,T._target=x.getRenderTarget(),$()},j(i||G);const T={group:h,glass:D,capsule:k,label:S,labelMat:R,materials:[D.material,k.material,R],textures:[R.userData.emboss,L,E,..._?[s]:[],...C?[C]:[]],geometries:[z,O,I],setStudio:j,get studio(){return M},shape:{...w,level:y.level,capY:y.capY,height:y.height},variant:r||"grand-vin",spec:p,uniforms:a,setArt(x){R.userData.art.uArt.value=x||null,R.userData.art.uArtOn.value=x?1:0}};return typeof window<"u"&&(window.__ardelleBottles||=[]).push(T),T}function De({env:o,texture:t,U:e,spec:s,r:n=q.r}){const a=s.arc/n,i={r:n,height:s.height,y0:s.y0,thetaL:a,thetaA:1e-4,winV:[2,2],res:[t.image.width,t.image.height]},r=new l.CylinderGeometry(n,n,i.height,160,1,!0,Math.PI-a/2,a),c=te(o,t,i,e,{emboss:""}),d=new l.Mesh(r,c);return d.name="back-label",d.position.y=i.y0+i.height/2,d.renderOrder=2,{mesh:d,geometry:r,material:c,textures:[t,c.userData.emboss]}}const Me={crestTexture:Z,capTopTexture:Q,CREST:P,SHAPE:w,VARIANTS:V};export{y as BOTTLE,ue as KICK,ye as SHOULDER,G as STUDIO_SILL,V as VARIANTS,Me as _bottleDebug,De as buildBackLabel,_e as buildBottle};
