import{proceduralTour as Zt}from"../tour-settings.js";import*as v from"three";import{woodShade as Kt}from"./distant-woods.js";import{eastWall as Xt,calcite as Jt,chaiGround as Qt}from"./chai-bank.js";import{buildCourt as te,yardChips as ee,walkSurface as oe}from"./clos-court.js";import{H as lt,SITES as At,PARCELS as Gt,ROAD_PTS as St,roadDist as ut,siteWeight as _t,CH as Lt,CAMS as Et}from"./layout.js";import{fbm as Q,vnoise as dt,rng as H,clamp as J,smoothstep as L,lerp as E}from"../util.js";import{CUT_U as Bt,cutClipVS as Ct,cutClipFS as Tt,createSoilCut as ae}from"./soil.js";const P=Zt,kt={value:1},It=-4,jt=-56,se=`
uniform vec4 uParcelR[5];
uniform vec4 uParcelI[5];
uniform vec4 uSiteR[2];
uniform sampler2D tRoad;
uniform vec4 uRoadBox;
float gHash(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float gNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(gHash(i), gHash(i + vec2(1.0, 0.0)), u.x), mix(gHash(i + vec2(0.0, 1.0)), gHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float gFbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * gNoise(p); p = p * 2.03 + vec2(17.1, -9.3); a *= 0.5; } return s / 0.9375; }
float gPlatform(vec2 p) {
  float w = 0.0;
  for (int i = 0; i < 2; i++) { vec4 S = uSiteR[i]; vec2 e = max(abs(p - S.xy) - S.zw, 0.0); w = max(w, 1.0 - smoothstep(0.0, 3.0, length(e))); }
  return w;
}
vec2 gRoad2(vec2 p) {
  vec2 uv = (p - uRoadBox.xy) * uRoadBox.zw;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return vec2(99.0);
  return texture(tRoad, uv).rg * 15.9375;
}
float gRoad(vec2 p) { return gRoad2(p).x; }
vec2 gAcross, gBermAxis; float gA0; float gSp;
vec2 gRowBow(float x, float z) {
  float w = smoothstep(4.5,16.5,abs(x-1.5)) * smoothstep(0.0,12.0,min(x+66.0,36.0-x));
  float s = 2.0 * clamp((z+91.0)/119.0,0.0,1.0) - 1.0;
  float b = 1.0-s*s, a = 0.27 - 0.35*s + 0.03*x/66.0;
  ${P?`
  float phase=sin(17.34*x+.21)*4.0;
  float theta=phase+z*.081;
  float drift=.19*sin(phase*2.)+.17*sin(theta);
  return w*b*vec2(b*(a+drift),(-4.*s*(a+drift)-.35*b)*(2./119.)+b*.01377*cos(theta));`:"return w*b*vec2(b*a, (-4.0*s*a - 0.35*b)*(2.0/119.0));"}
}
vec4 gVineyard(vec2 p) {
  vec4 r = vec4(0.0, 9.0, 0.0, 0.0); gAcross = gBermAxis = vec2(1.0, 0.0); gA0 = 0.0; gSp = 3.0;
  for (int i = 0; i < 5; i++) {
    vec4 R = uParcelR[i]; vec4 I = uParcelI[i];
    bool alongZ = I.x < 0.5;
    float across = alongZ ? p.x : p.y, along = alongZ ? p.y : p.x;
    float a0 = alongZ ? R.x : R.z, a1 = alongZ ? R.y : R.w;
    float l0 = alongZ ? R.z : R.x, l1 = alongZ ? R.w : R.y;
    float oA = max(max(a0 - across, across - a1), 0.0);
    float oL = max(max(l0 - along, along - l1), 0.0);
    float inA = 1.0 - smoothstep(I.y * 0.5 - 0.2, I.y * 0.5 + 0.7, oA);
    float inside = inA * (1.0 - smoothstep(0.1, 0.9, oL));
    float head = inA * (1.0 - smoothstep(4.5, 7.0, oL)) * (1.0 - inside);
    if (inside > r.x) {
      float u = (across - a0) / I.y;
      vec2 bow = vec2(0.0);
      if (I.z > 0.5) {
        bow = gRowBow(a0 + floor(u+0.5)*I.y, along);
        u -= bow.x / I.y;
      }
      r.xyz = vec3(inside, abs(fract(u + 0.5) - 0.5) * I.y, along);
      gAcross = alongZ ? vec2(1.0, 0.0) : vec2(0.0, 1.0); gA0 = a0 + bow.x; gSp = I.y;
      gBermAxis = gAcross - vec2(0.0, bow.y);
    }
    r.w = max(r.w, head);
  }
  return r;
}
uniform sampler2D tNoise;
uniform sampler2D tEco;
uniform vec4 uEcoBox;
vec4 gEco(vec2 p) { return texture(tEco, (p - uEcoBox.xy) * uEcoBox.z); }
vec4 gT(vec2 p, float f) { return texture(tNoise, p * (f / 32.0)); }
float gWoods(vec2 p) { return smoothstep(0.5, 0.6, texture(tNoise, p * (0.0065 / 32.0) + vec2(0.11, 0.53)).r + (texture(tNoise, p * (0.045 / 32.0) + 0.4).g - 0.5) * 0.18); }
float gRowD(float across) { float u = (across - gA0) / gSp; return abs(fract(u + 0.5) - 0.5) * gSp; }
float gBerm(float d) { return 0.07 * (1.0 - smoothstep(0.0, 1.15, d)) - 0.028 * (1.0 - smoothstep(0.07, 0.22, abs(d - 0.86))); }
`,bt=256;let Dt=null;function Wt(){if(Dt)return Dt;const e=bt,r=new Uint8Array(e*e*4),t=new Float32Array(e*e*4);for(let o=0;o<4;o++)[[8,.5],[4,.3],[2,.2]].forEach(([l,a],i)=>{const h=e/l,s=H(101+o*17+i*5),n=new Float32Array(h*h);for(let g=0;g<n.length;g++)n[g]=s();for(let g=0;g<e;g++)for(let p=0;p<e;p++){const u=p/l,b=g/l,c=Math.floor(u),w=Math.floor(b);let m=u-c,f=b-w;m=m*m*(3-2*m),f=f*f*(3-2*f);const d=n[w%h*h+c%h],y=n[w%h*h+(c+1)%h],A=n[(w+1)%h*h+c%h],M=n[(w+1)%h*h+(c+1)%h];t[(g*e+p)*4+o]+=a*E(E(d,y,m),E(A,M,m),f)}});for(let o=0;o<r.length;o++)r[o]=Math.round(J(t[o])*255);return Dt=r,r}function re(){const e=new v.DataTexture(Wt(),bt,bt,v.RGBAFormat,v.UnsignedByteType);return e.wrapS=e.wrapT=v.RepeatWrapping,e.magFilter=v.LinearFilter,e.minFilter=v.LinearMipmapLinearFilter,e.generateMipmaps=!0,e.needsUpdate=!0,e}function gt(e,r,t){const o=Wt(),l=bt,a=e*l-.5,i=r*l-.5,h=Math.floor(a),s=Math.floor(i),n=a-h,g=i-s,p=(u,b)=>o[((b%l+l)%l*l+(u%l+l)%l)*4+t]/255;return E(E(p(h,s),p(h+1,s),n),E(p(h,s+1),p(h+1,s+1),n),g)}const ne=(e,r)=>L(.5,.6,gt(e*.0065/32+.11,r*.0065/32+.53,0)+(gt(e*.045/32+.4,r*.045/32+.4,1)-.5)*.18);function Ge(e,r,t=4){const o=(_(e+t,r)-_(e-t,r))/(2*t),l=(_(e,r+t)-_(e,r-t))/(2*t),a=Math.hypot(o,1,l);return{x:-o/a,y:1/a,z:-l/a}}const st={x0:It-1600,z0:jt-1600,size:3200,n:160};let Rt=null;function Ut(){if(Rt)return Rt;const{x0:e,z0:r,size:t,n:o}=st,l=t/o,a=new Uint8Array(o*o*4);for(let i=0;i<o;i++)for(let h=0;h<o;h++){const s=e+(h+.5)*l,n=r+(i+.5)*l,g=_(s,n),p=30,u=_(s+p,n),b=_(s-p,n),c=_(s,n-p),w=_(s,n+p),m=(u+b+c+w)/4-g,f=(u-b)/(2*p),d=(w-c)/(2*p),y=Math.hypot(f,1,d),A=d/y,M=1-1/y,z=.42*gt(s*.0065/32+.11,n*.0065/32+.53,0)+.38*J(m/4,-1,1)+.25*A-.3*L(.45,.8,M)+.3,S=(i*o+h)*4;a[S]=Math.round(J(z)*255),a[S+1]=Math.round(J(-m/4)*255),a[S+2]=Math.round(J(A*2+.5)*255),a[S+3]=Math.round(J(M*2)*255)}return Rt=a,a}function ce(){const e=new v.DataTexture(Ut(),st.n,st.n,v.RGBAFormat,v.UnsignedByteType);return e.wrapS=e.wrapT=v.ClampToEdgeWrapping,e.magFilter=v.LinearFilter,e.minFilter=v.LinearFilter,e.generateMipmaps=!1,e.needsUpdate=!0,e}function ie(e,r){const t=Ut(),o=st.n,l=(e-st.x0)/st.size*o-.5,a=(r-st.z0)/st.size*o-.5,i=J(Math.floor(l),0,o-2),h=J(Math.floor(a),0,o-2),s=J(l-i),n=J(a-h),g=(p,u,b)=>t[((h+u)*o+(i+p))*4+b]/255;return[0,1,2,3].map(p=>E(E(g(0,0,p),g(1,0,p),s),E(g(0,1,p),g(1,1,p),s),n))}function _e(e,r){const t=Math.hypot(e-It,r-jt),o=L(110,460,t),l=(gt(e*.03/32+.7,r*.03/32+.2,3)-.5)*.22+(gt(e*.11/32,r*.11/32,1)-.5)*.08,a=ie(e,r)[0]+l,i=.6-.06*o;return Math.max(ne(e,r),o*L(i-.04,i+.04,a))}const wt=e=>e-Math.floor(e);function yt(e,r){let t=wt(e*.1031),o=wt(r*.1031),l=wt(e*.1031);const a=t*(o+33.33)+o*(l+33.33)+l*(t+33.33);return t+=a,o+=a,l+=a,wt((t+o)*l)}function le(e,r){const t=Math.floor(e),o=Math.floor(r),l=e-t,a=r-o,i=l*l*(3-2*l),h=a*a*(3-2*a);return E(E(yt(t,o),yt(t+1,o),i),E(yt(t,o+1),yt(t+1,o+1),i),h)}function Le(e,r){let t=0,o=.5;for(let l=0;l<4;l++)t+=o*le(e,r),e=e*2.03+17.1,r=r*2.03-9.3,o*=.5;return t/.9375}const xt=Gt.map(e=>e.hero?{...e,z0:-91}:e);function Mt(e,r){const t=L(4.5,16.5,Math.abs(e-1.5))*L(0,12,Math.min(e+66,36-e)),o=2*J((r+91)/119)-1,l=1-o*o,a=Math.sin(17.34*e+.21)*4,i=P?.19*Math.sin(a*2)+.17*Math.sin(a+.081*r):0;return t*l*l*(.27-.35*o+.03*e/66+i)}function mt(e,r){let t={inside:0,d:9,along:0,head:0,P:null};for(const o of xt){const l=o.dir==="z",a=l?e:r,i=l?r:e,h=l?o.x0:o.z0,s=l?o.x1:o.z1,n=l?o.z0:o.x0,g=l?o.z1:o.x1,p=Math.max(h-a,a-s,0),u=Math.max(n-i,i-g,0),b=1-L(o.sp*.5-.2,o.sp*.5+.7,p),c=b*(1-L(.1,.9,u)),w=b*(1-L(4.5,7,u))*(1-c);if(c>t.inside){let m=(a-h)/o.sp;o.hero&&(m-=Mt(h+Math.round(m)*o.sp,i)/o.sp),t={...t,inside:c,d:Math.abs(m-Math.round(m))*o.sp,along:i,P:o}}t.head=Math.max(t.head,w)}return t}const Ot=(e,r)=>{let t=0;for(const o of Object.values(At)){const l=Math.max(Math.abs(e-o.cx)-o.hx,0),a=Math.max(Math.abs(r-o.cz)-o.hz,0);t=Math.max(t,1-L(0,3,Math.hypot(l,a)))}return t},rt=-68.7,tt=37.9,nt=31.6,it=-93.6,vt={x0:14,z0:-126,w:124,h:216,res:.5},fe=[[62.5,-38],[61,-46],[59.2,-52],[58.2,-57.5]];function he(){const{x0:e,z0:r,w:t,h:o,res:l}=vt,a=Math.round(t/l),i=Math.round(o/l),h=new Uint8Array(a*i*2),s=St,n=s.length-1,g=(f,d,y)=>{let A=1e9;for(let M=0;M<y.length-1;M++){const[x,z]=y[M],[S,C]=y[M+1],T=S-x,N=C-z,G=J(((f-x)*T+(d-z)*N)/(T*T+N*N));A=Math.min(A,Math.hypot(f-x-G*T,d-z-G*N))}return A},p=new Float32Array(n),u=new Float32Array(n),b=new Float32Array(n),c=new Float32Array(n),w=new Float32Array(n);for(let f=0;f<n;f++)p[f]=s[f].x,u[f]=s[f].z,b[f]=s[f+1].x-s[f].x,c[f]=s[f+1].z-s[f].z,w[f]=b[f]*b[f]+c[f]*c[f]||1e-6;for(let f=0;f<i;f++){const d=r+(f+.5)*l;for(let y=0;y<a;y++){const A=e+(y+.5)*l;let M=1e9;for(let x=0;x<n;x++){const z=A-p[x],S=d-u[x];if(Math.abs(S)>30&&Math.abs(S-c[x])>30)continue;const C=Math.min(1,Math.max(0,(z*b[x]+S*c[x])/w[x])),T=z-C*b[x],N=S-C*c[x],G=T*T+N*N;G<M&&(M=G)}h[(f*a+y)*2]=Math.min(255,Math.round(Math.sqrt(M)*16)),h[(f*a+y)*2+1]=Math.min(255,Math.round(g(A,d,fe)*16))}}const m=new v.DataTexture(h,a,i,v.RGFormat,v.UnsignedByteType);return m.unpackAlignment=2,m.minFilter=m.magFilter=v.LinearFilter,m.generateMipmaps=!1,m.wrapS=m.wrapT=v.ClampToEdgeWrapping,m.needsUpdate=!0,m}function pe(e){const r=Object.values(At);return{uParcelR:{value:xt.map(t=>new v.Vector4(t.x0,t.x1,t.z0,t.z1))},uParcelI:{value:xt.map(t=>new v.Vector4(t.dir==="z"?0:1,t.sp,t.hero?1:0,0))},uSiteR:{value:r.map(t=>new v.Vector4(t.cx,t.cz,t.hx,t.hz))},tRoad:{value:e},uRoadBox:{value:new v.Vector4(vt.x0,vt.z0,1/vt.w,1/vt.h)}}}const U={cx:-4,cz:-56},Yt=300,$t={x:6.6,z:-116.2};function ue(e,r){let t=0,o=.5,l=1;for(let a=0;a<4;a++){const i=1-Math.abs(2*dt(e*l+a*13.1,r*l-a*7.7)-1);t+=o*i*i,o*=.5,l*=2.13}return t/.9375}function de(e,r){let t=1e9;for(const o of Gt){const l=Math.max(o.x0-e,e-o.x1,0),a=Math.max(o.z0-r,r-o.z1,0);t=Math.min(t,Math.hypot(l,a))}return t}function _(e,r){const t=lt(e,r),o=Math.hypot(e-U.cx,r-U.cz);if(o<260)return t;let l=L(260,420,o)*L(12,40,de(e,r))*(1-_t(e,r));l>0&&o<420&&(l*=L(10,30,ut(e,r)));let a=0;if(l>0){const b=e+(Q(e*.004,r*.004,2)-.5)*140,c=r+(Q(e*.004+9,r*.004-4,2)-.5)*140,w=E(9,26,L(300,900,o))*(.6+.4*L(-5,40,t));a=(ue(b*.0042,c*.0042)-.42)*w*l}if(o<650)return t+a;const i=25;let h=t>i?i+Yt*(1-Math.exp(-(t-i)/Yt)):t;h+=a;const s=e-$t.x,n=r-$t.z,g=Math.hypot(s,n),p=(Math.atan2(s,-n)*180/Math.PI+360)%360,u=(1-L(16,34,Math.abs(p-236)))*L(700,1e3,g);if(u>0){const b=Lt.y+1.8+Math.tan(4.5*Math.PI/180)*g-8,c=40,w=b-c*Math.log(1+Math.exp((b-h)/c))+c*Math.log(2);h=E(h,Math.min(h,w)+a*.8,u)}return E(t+a,h,L(650,1e3,o))}const ht=[{half:96,step:1},{half:288,step:4},{half:864,step:16},{half:2592,step:48}];function me(){const e=new Map;function r(t,o){const l=(t+3e3)*6e3+o;return e.has(l)||e.set(l,Math.fround(_(t,o))),e.get(l)}return(t,o)=>{const l=t-U.cx,a=o-U.cz,i=ht.findIndex(w=>Math.max(Math.abs(l),Math.abs(a))<=w.half);if(i<1)return _(t,o);const{step:h,half:s}=ht[i],n=ht[i+1]?.step,g=Math.floor(l/h)*h,p=Math.floor(a/h)*h,u=(l-g)/h,b=(a-p)/h;function c(w,m){const f=g+w*h,d=p+m*h;if(n&&Math.abs(f)===s){const y=n*Math.floor(d/n);return E(r(f+U.cx,y+U.cz),r(f+U.cx,y+U.cz+n),(d-y)/n)}if(n&&Math.abs(d)===s){const y=n*Math.floor(f/n);return E(r(y+U.cx,d+U.cz),r(y+U.cx+n,d+U.cz),(f-y)/n)}return r(f+U.cx,d+U.cz)}return u+b<=1?c(0,0)*(1-u-b)+c(1,0)*u+c(0,1)*b:c(1,1)*(u+b-1)+c(1,0)*(1-b)+c(0,1)*(1-u)}}function ge(e,r,t,o,l){const{half:a,step:i}=ht[e],h=e>0?ht[e-1].half:-1,s=e<ht.length-1?ht[e+1].step/i:0,n=2*a/i,g=U.cx-a,p=U.cz-a,u=t-r+1,b=l-o+1,c=u+2,w=new Float32Array(c*(b+2)),m=e>=1?_:lt;for(let M=0;M<b+2;M++)for(let x=0;x<c;x++)w[M*c+x]=m(g+(r+x-1)*i,p+(o+M-1)*i);const f=new Float32Array(u*b*3),d=new Float32Array(u*b*3);for(let M=0;M<b;M++)for(let x=0;x<u;x++){const z=r+x,S=o+M,C=M*u+x,T=(M+1)*c+(x+1);let N=w[T];if(s){if((z===0||z===n)&&S%s){const D=S-S%s;N=E(m(g+z*i,p+D*i),m(g+z*i,p+(D+s)*i),S%s/s)}if((S===0||S===n)&&z%s){const D=z-z%s;N=E(m(g+D*i,p+S*i),m(g+(D+s)*i,p+S*i),z%s/s)}}f[C*3]=g+z*i,f[C*3+1]=N,f[C*3+2]=p+S*i;const G=(w[T+1]-w[T-1])/(2*i),W=(w[T+c]-w[T-c])/(2*i),O=Math.hypot(G,1,W);d[C*3]=-G/O,d[C*3+1]=1/O,d[C*3+2]=-W/O}const y=[];for(let M=0;M<b-1;M++)for(let x=0;x<u-1;x++){const z=r+x,S=o+M;if(h>0){const T=g+z*i-U.cx,N=p+S*i-U.cz;if(T>=-h&&T+i<=h&&N>=-h&&N+i<=h)continue}const C=M*u+x;y.push(C,C+u,C+1,C+1,C+u,C+u+1)}const A=new v.BufferGeometry;return A.setAttribute("position",new v.BufferAttribute(f,3)),A.setAttribute("normal",new v.BufferAttribute(d,3)),A.setIndex(u*b>65535?new v.Uint32BufferAttribute(y,1):new v.Uint16BufferAttribute(y,1)),A.computeBoundingSphere(),A.computeBoundingBox(),A}const xe=e=>e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4);function ve(e){if(e.userData.avgLinear)return e.userData.avgLinear;try{const r=document.createElement("canvas");r.width=r.height=24;const t=r.getContext("2d",{willReadFrequently:!0});t.drawImage(e.image,0,0,24,24);const o=t.getImageData(0,0,24,24).data,l=[0,0,0];for(let a=0;a<o.length;a+=4)for(let i=0;i<3;i++)l[i]+=xe(o[a+i]/255);return l.map(a=>a/(o.length/4))}catch{return[.2,.2,.2]}}function Ht(e,r,t=1){const o=ve(e),l=new v.Color(r),a=[l.r,l.g,l.b];return new v.Vector3(...a.map((i,h)=>J(E(1,i/Math.max(o[h],.001),t),.35,2.6)))}const Nt=[{id:"red_mud_stones",size:1.5,target:"#796053"},{id:"withered_grass",size:2,target:"#a8946a"},{id:"gravel_floor_02",size:2,target:"#9f937f"},{id:"dry_ground_rocks",size:4,target:"#ab9774"}];async function be(e,r){const t=await Promise.all(Nt.map(a=>e.polyTextures(a.id,{maps:["Diffuse","nor_gl"],res:a.res||"1k"}))),o={...pe(r),tD0:{value:t[0].map},tN0:{value:t[0].normalMap},tD1:{value:t[1].map},tN1:{value:t[1].normalMap},tD2:{value:t[2].map},tN2:{value:t[2].normalMap},tD3:{value:t[3].map},tN3:{value:t[3].normalMap},uTint:{value:t.map((a,i)=>Ht(a.map,Nt[i].target))},uSize:{value:new v.Vector4(...Nt.map(a=>a.size))},tNoise:{value:re()},tEco:{value:ce()},tWoods:{value:P?Kt(e):null},uEcoBox:{value:new v.Vector4(st.x0,st.z0,1/st.size,0)},uDebug:{value:Number(new URLSearchParams(location.search).get("terrainDebug"))||0},uYear:kt,uLune:{value:0},...Bt},l=new v.MeshStandardMaterial({color:16777215,roughness:.95,metalness:0});return l.name="ardelle-terrain",l.userData.uniforms=o,l.onBeforeCompile=a=>{Object.assign(a.uniforms,o),a.vertexShader=`varying vec3 vWPos;
varying vec3 vWN;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
      vWN = normalize(mat3(modelMatrix) * objectNormal);`),a.fragmentShader=`
      varying vec3 vWPos; varying vec3 vWN;
      ${P?"uniform sampler2D tWoods;":""}
      uniform sampler2D tD0, tN0, tD1, tN1, tD2, tN2, tD3, tN3;
      uniform vec3 uTint[4]; uniform vec4 uSize; uniform float uDebug; uniform float uYear;uniform float uLune;
      ${se}
      float gFar;
      void gSample(sampler2D tD, sampler2D tN, vec2 p, float size, float seed, vec2 dxp, vec2 dyp, out vec3 col, out vec2 nxy) {
        vec2 uv = p / size, dx = dxp / size, dy = dyp / size;
        float k = texture(tNoise, p * (0.8 / size / 32.0) + seed * 0.137).a * 6.0 + seed;
        float i = floor(k), f = fract(k);
        vec2 oa = fract(sin(vec2(3.1, 7.7) * i) * 43.758);
        vec3 ca = textureGrad(tD, uv + oa, dx, dy).rgb;
        if (gFar > 0.5) {
          vec3 cf = textureGrad(tD, uv * 0.27 + oa.yx, dx * 0.27, dy * 0.27).rgb;
          col = mix(ca, cf, 0.55); nxy = vec2(0.0); return;
        }
        vec2 ob = fract(sin(vec2(3.1, 7.7) * (i + 1.0)) * 43.758);
        vec3 cb = textureGrad(tD, uv + ob, dx, dy).rgb;
        vec2 na = textureGrad(tN, uv + oa, dx, dy).xy, nb = textureGrad(tN, uv + ob, dx, dy).xy;
        float b = smoothstep(0.2, 0.8, f - 0.6 * dot(ca - cb, vec3(0.333)));
        col = mix(ca, cb, b); nxy = mix(na, nb, b) * 2.0 - 1.0;
      }
      vec3 gViewN; float gRough; float gCrown;
      float gCrownH(vec2 p) { return gT(p, 0.16).r * 0.6 + gT(p, 0.05).g * 0.4; }
    `+a.fragmentShader.replace("#include <map_fragment>",`
      {
        vec3 P = vWPos; vec2 p = P.xz;
        vec3 Ng = normalize(vWN);
        float camD = distance(cameraPosition, P);
        float slope = 1.0 - Ng.y;
        vec2 dxp = dFdx(p), dyp = dFdy(p);
        float fw = max(length(vec2(dxp.x, dyp.x)), length(vec2(dxp.y, dyp.y)));
        float aa = 1.0 - smoothstep(0.05, 0.3, fw);
        gFar = step(90.0, camD);
        vec4 tA = gT(p, 1.3), tC = gT(p, 0.045);
        float nA = tA.r, nB = gT(p, 5.7).g, nC = tC.b, nD = gT(p, 0.21).a;
        float plat = gPlatform(p);
        float gS = smoothstep(0.3, 0.75, plat + (nA - 0.5) * 0.4 + (nB - 0.5) * 0.15);
        ${P?`
        float east=smoothstep(97.,101.,-p.y)*(1.-smoothstep(124.,130.,-p.y))
                   *(1.-smoothstep(30.,35.,p.x));
        float fall=p.x+1.17*slope+2.43*(nA-.5)+3.3*(nD-.5)+1.22*(nB-.5);
        gS*=1.-east*smoothstep(22.97,27.03,fall);
        if(p.x>38. && p.y> -49. && p.y< -28.){
          float spread=(nD-.5)*.44+(nA-.5)*.35+(nB-.5)*.26;
          float lip=smoothstep(.03,.76,plat);
          gS=mix(gS,smoothstep(.12,.85,plat+spread),lip*(1.-smoothstep(.6,1.,plat)));
        }
        `:""}
        float rC = length(p - vec2(-4.0, -56.0));
        vec2 rs = gRoad2(p);
        float rd = rs.x + (nA - 0.5) * 0.7 + (nB - 0.5) * 0.3;
        float road = 1.0 - smoothstep(2.05, 2.5, rd);
        float verge = (1.0 - smoothstep(2.5, 5.5, rd)) * (1.0 - road);
        float wGr = max(gS, road);
        vec4 vy = gVineyard(p);
        float inV = vy.x * (1.0 - wGr);
        float d = vy.y;
        float strip = 0.0, rut = 0.0;
        if (inV > 0.0) {
          float n1 = gNoise(vec2(vy.z * 1.1, d * 2.5 + 3.0));
          float n1b = gNoise(vec2(vy.z * 4.3, d * 9.0 - 2.0));
          strip = 1.0 - smoothstep(0.14, 0.5, d + (n1 - 0.5) * 0.36 + (n1b - 0.5) * 0.2);
          rut = 1.0 - smoothstep(0.08, 0.22, abs(d - 0.86 + (gNoise(vec2(vy.z * 0.3, 5.0)) - 0.5) * 0.12));
        }
        ${P?`
        float fieldRow=floor(p.x/3.+.5);
        float mown=gNoise(vec2(fieldRow*5.68, .081*p.y+fieldRow*.43));
        float chipBand=smoothstep(.21,.71,mown+.21*(nA-.5)+.42*(nB-.5));
        strip *= mix(.21,1.32,chipBand);
        strip=clamp(strip,0.,1.);
        rut*=.21+.76*gNoise(vec2(fieldRow*7.19,.165*vy.z));`:""}
        strip = mix(0.3, strip, aa); rut *= aa;
        float o = max(0.0, 1.0 - wGr - inV);
        float head = min(vy.w, o);
        float og = o - head;
        float bank = 1.0 - smoothstep(110.0, 170.0, rC);
        float grassOut = smoothstep(0.30, 0.66, nC + (nD - 0.5) * 0.25) * mix(1.0 - smoothstep(0.16, 0.4, slope), 1.0 - smoothstep(0.55, 0.95, slope), bank);
        grassOut = max(grassOut, bank * 0.55);
        grassOut = max(grassOut, verge * 0.85);
        ${P?`vec2 fieldEdge=abs(p-vec2(46.5,-116.))-vec2(9.8,9.8);
        float pasture=1.-smoothstep(-1.7,3.1,max(fieldEdge.x,fieldEdge.y)+nD);
        grassOut=mix(grassOut,.92+.08*nD,pasture);`:""}
        float scree = smoothstep(0.42, 0.68, gT(p, 0.5).r + (nA - 0.5) * 0.2) * 0.5;
        vec4 w = vec4(inV * (1.0 - strip * 0.72) * (1.0 - scree) + head * 0.45,
                      inV * strip * 0.72 + head * 0.55 + og * grassOut,
                      wGr,
                      og * (1.0 - grassOut) + inV * (1.0 - strip * 0.72) * scree);
        vec3 c0 = vec3(0.0), c1 = vec3(0.0), c2 = vec3(0.0), c3 = vec3(0.0);
        vec2 n0 = vec2(0.0), n1v = vec2(0.0), n2 = vec2(0.0), n3 = vec2(0.0);
        if (w.x > 0.002) gSample(tD0, tN0, p, uSize.x, 1.0, dxp, dyp, c0, n0);
        ${P?`
        float chaiSlope=smoothstep(37.9,39.,p.x)*(1.-smoothstep(74.,92.,p.x))*(1.-smoothstep(-7.,14.,p.y))*smoothstep(-57.,-37.,p.y);
        vec2 dry=p;
        dry.y+=chaiSlope*max(0.,${At.chai.y.toFixed(4)}-P.y)*.43;
        dry.x+=east*smoothstep(21.,25.,p.x)*max(0.,${Lt.y.toFixed(4)}-P.y)*.56;
        vec2 dryDx=dFdx(dry), dryDy=dFdy(dry);
        if (w.y > 0.002) gSample(tD1, tN1, dry, uSize.y, 7.0, dryDx, dryDy, c1, n1v);
        `:`
        if (w.y > 0.002) gSample(tD1, tN1, p, uSize.y, 7.0, dxp, dyp, c1, n1v);
        `}
        if (w.z > 0.002) gSample(tD2, tN2, p, uSize.z, 13.0, dxp, dyp, c2, n2);
        if (w.w > 0.002) gSample(tD3, tN3, p, uSize.w, 19.0, dxp, dyp, c3, n3);
        vec4 hgt = vec4(dot(c0, vec3(0.33)), dot(c1, vec3(0.33)), dot(c2, vec3(0.33)), dot(c3, vec3(0.33)));
        vec4 live = step(0.002, w);
        vec4 hw = (w + hgt * 0.6) * live;
        float mx = max(max(hw.x, hw.y), max(hw.z, hw.w)) - 0.22;
        vec4 bw = max(hw - mx, 0.0) * live;
        bw /= max(dot(bw, vec4(1.0)), 1e-4);
        vec3 alb = bw.x * c0 * uTint[0] + bw.y * c1 * uTint[1] + bw.z * c2 * uTint[2] + bw.w * c3 * uTint[3];
        alb *= mix(1.0, 0.9, rut * bw.x);
        alb *= mix(1.0, mix(0.7, 1.0, smoothstep(0.0, 0.42, d)), inV * aa);
        float mac = gT(p, 0.011).g;
        float oxide = smoothstep(0.31,0.68,0.67*gT(p,0.095).r+0.33*gT(p,0.53).b);
        alb *= mix(vec3(1.0),mix(vec3(1.06,0.86,0.78),vec3(0.89,0.94,0.96),oxide),bw.x*0.72);
        ${P?`
          vec2 chipsUV=mat2(.69,.41,-.41,.69)*p;
          vec3 chips=texture2D(tD3,chipsUV).rgb*uTint[3];
          vec2 chipN=texture2D(tN3,chipsUV).xy*2.-1.;
          float drift=smoothstep(.26,.72,.51*nA+.27*nB+.22*nD+.18*(mown-.5));
          float banked=inV*(1.-rut*.69)*(.17+.75*drift)*(.57+.43*smoothstep(.03,.63,d));
          float dryFine = smoothstep(.24,.77,(nB*.29+nD*.34+nC*.37)+.21*(nA-.5));
          float crown = inV * (.74+.26*aa);
          alb *= mix(vec3(1.),mix(vec3(.73,.67,.61),vec3(1.17,1.16,1.11),dryFine),crown);
          alb *= 1.+crown*(.34*(mown-.5)+.28*(nA-.5));
          float calcium=smoothstep(.21,.48,dot(chips,vec3(.43,.45,.12)));
          alb=mix(alb,chips*vec3(1.09,1.,1.02),banked*(.24+.54*calcium));
          alb*=1.+banked*clamp((chips.r-.39)*1.02,-.27,.36);
          float shade=1.-smoothstep(.03,.77,d+.16*(nA-.5)+.13*(nD-.5));
          float acrossRow=fract((dot(gAcross,p)-gA0)/gSp+.5)-.5;
          float underLeaf=abs(acrossRow*gSp-.19+.21*(nD-.5));
          float lower=inV*smoothstep(15.,30.,-p.y)*(1.-smoothstep(51.,82.,-p.y))
                       *(1.-smoothstep(8.,17.,abs(p.x)));
          float turfBand=1.-smoothstep(.15,.77,abs(acrossRow*gSp)+.26*(nA-.5));
          float herbs=turfBand*lower*smoothstep(.31,.72,.44*nB+.27*nC+.29*nD+.11*(nA-.5));
          vec3 plant=mix(vec3(.065,.080,.026),vec3(.24,.248,.067),mown);
          alb=mix(alb,plant*(.52+.88*nA),herbs*(.64+.28*aa));
          alb*=1.+lower*(.67*(chips.g-.26)+.51*(nB-.5))*.46;
          alb*=mix(vec3(1.),vec3(1.09,.92,.81),lower*(1.-turfBand)*smoothstep(.37,.72,nC));
          float hill=inV*smoothstep(50.,59.,-p.y)*(1.-smoothstep(86.,92.,-p.y))
                     *(1.-smoothstep(17.,32.,abs(p.x)));
          vec2 gravelN=vec2(0.);
          if(hill>.001) {
            mat2 grainAxis=mat2(.9397,.342,-.342,.9397);
            vec2 uv=grainAxis*p*.46+vec2(.23,.51);
            vec3 grit=texture2D(tD2,uv).rgb*uTint[2];
            vec2 bump=texture2D(tN2,uv).rg*2.-1.;
            float scrape=abs(d-.86+.09*(nD-.5)+.056*(nB-.5));
            float vergeDust=smoothstep(.053,.175,scrape)*(1.-smoothstep(.19,.36,scrape));
            float fanMask=smoothstep(.26,.72,nB*.29+nC*.35+chips.r*.43+.21*drift);
            float scatter=hill*(.26+.52*fanMask+.20*vergeDust)*(1.-.58*rut);
            gravelN=bump*grainAxis*scatter*1.36;
            float pale=smoothstep(.27,.51,grit.r);
            alb=mix(alb,grit*vec3(1.02,.88,.76),scatter*(.19+.36*pale));
            alb*=1.+scatter*clamp((grit.r-.34)*1.75,-.53,.56);
            float compressed=1.-smoothstep(.04,.13,scrape);
            alb*=1.+hill*(vergeDust*.14-compressed*.15)*(.15+.85*mown);
            float mulch=1.-smoothstep(.08,.54,abs(acrossRow*gSp+.035)+.32*(nC-.5));
            alb*=1.-hill*mulch*(.41+.41*fanMask);
            if (abs(p.x-1.5)<1.65 && p.y<-54. && p.y>-69.) {
              vec2 seat=p.y>-57.4?vec2(2.3,-55.2):p.y>-61.7?vec2(.7,-59.6):
                        p.y>-65.7?vec2(2.22,-63.8):vec2(.78,-67.5);
              vec2 gap=abs(p-seat)-vec2(.158,.225);
              float contact=length(max(gap,vec2(0.)));
              alb*=.24+.76*smoothstep(.0,.134,contact);
              vec2 pen=abs(p-seat-vec2(.097,-.044))-vec2(.236,.218);
              alb*=.57+.43*smoothstep(.0,.2,length(max(pen,vec2(0.))));
            }
          }
          float soft=1.-smoothstep(.16,.82,underLeaf+.3*(nA-.5));
          float distant=smoothstep(11.,32.,distance(p,cameraPosition.xz));
          alb*=1.-distant*inV*soft*(.18+.41*nB);
          alb*=1.-inV*(.28*shade+.096*rut)*(.47+.53*nB);
          alb += crown*vec3(.043,.04,.023)*smoothstep(.66,.9,nB+.15*nD)*aa;
        `:""}
        alb *= 0.78 + 0.39 * mac;
        alb = mix(alb, alb * vec3(1.08, 0.97, 0.88), smoothstep(0.4, 0.7, gT(p, 0.02).b) * 0.6);
        float trk = max(1.0 - smoothstep(0.1, 0.42, abs(rs.x - 0.85 + (nB - 0.5) * 0.12)), 1.0 - smoothstep(0.1, 0.42, abs(rs.y - 0.85 + (nB - 0.5) * 0.12))) * bw.z * aa;
        alb *= mix(1.0, 0.80, trk);
        {
          float yard = bw.z * (1.0 - road);
          float kerb = 0.0, gut = 0.0, weed = 0.0;
          for (int i = 0; i < 2; i++) {
            vec4 Sr = uSiteR[i];
            vec2 a = abs(p - Sr.xy) - Sr.zw;
            float de = length(max(a, 0.0)), di = -max(a.x, a.y);
            float jag = (gT(p, 0.9).r - 0.5) * 0.25;
            kerb = max(kerb, (1.0 - smoothstep(0.32, 0.42, di + jag)) * step(0.0, di + 0.05) * smoothstep(0.25, 0.75, fract(dot(p, vec2(0.7071)) / 0.55 + gT(p, 2.0).g)));
            gut = max(gut, smoothstep(0.35, 0.5, di) * (1.0 - smoothstep(0.6, 1.8, di)));
            weed = max(weed, smoothstep(0.0, 0.5, de) * (1.0 - smoothstep(1.2, 3.2, de + (gT(p, 0.4).b - 0.5) * 2.0)));
          }
          vec2 shoe = (p-vec2(0.0,-115.0))*vec2(0.35,0.19);
          vec2 boot = (p-vec2(58.0,-52.5))*vec2(0.31,0.16);
          float walked=max(exp(-dot(shoe,shoe)),exp(-dot(boot,boot))) * yard;
          alb *= 1.0-walked*(0.16+0.08*nA);
          float patchG = gT(p, 0.3).g * 0.6 + gT(p, 1.1).b * 0.4;
          alb *= mix(1.0, mix(0.68, 1.08, patchG) * (1.0 - 0.18 * gut), yard);
          ${P?"if(p.y < -94. && p.x < 32.) kerb=0.;":""}
          alb = mix(alb, vec3(0.4, 0.38, 0.34) * (0.75 + 0.45 * gT(p, 3.0).a), kerb * aa * 0.85);
          float weedP = smoothstep(0.35, 0.7, gT(p, 0.7).g + (nC - 0.5) * 0.4);
          alb = mix(alb, mix(vec3(0.075, 0.085, 0.04), vec3(0.17, 0.15, 0.085), gT(p, 1.6).r), weed * weedP * 0.8 * (1.0 - road));
          ${P?Qt:""}
          ${P?oe:""}
        }
        vec2 galNT = vec2(0.0);
        float galW = inV * (1.0 - strip * 0.7) * (1.0 - rut * 0.8) * bw.x;
        ${P?`
          galW=inV*(.93-.33*strip)*(.98-.67*rut);
          galNT=mat2(.86,-.51,.51,.86)*chipN*banked*.59 + gravelN;
        `:""}
        if (galW > 0.01) {
          float galD = smoothstep(0.4, 0.8, gT(p, 0.06).r + (nA - 0.5) * 0.5) * 0.4 + 0.1;
          float galFar = smoothstep(0.012, 0.05, fw);
          ${P?`
            galFar=smoothstep(.024+.013*hill,.074+.052*hill,fw);
            galD=clamp(.27+galD*.53+drift*.46,.17,.94);
          `:""}
          if (galFar < 0.999) {
            vec2 gp = p / 0.12, gi = floor(gp), gf = fract(gp);
            float best = 9.0, bh = 0.0; vec2 bc = vec2(0.0);
            for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
              vec2 o = vec2(float(i), float(j));
              vec2 h = fract(sin(vec2(dot(gi + o, vec2(127.1, 311.7)), dot(gi + o, vec2(269.5, 183.3)))) * 43758.5453);
              vec2 c = o + 0.2 + 0.6 * h - gf;
              float r = dot(c, c);
              if (r < best) { best = r; bc = c; bh = h.x; }
            }
            ${P?`
            float size=(.08+.264*pow(fract(bh*7.31),1.23))*(1.+hill*(.14+.28*drift));
            vec2 axis=vec2(cos(31.*bh),sin(31.*bh));
            float dd=length(vec2(dot(bc,axis),dot(bc,vec2(axis.y,-axis.x))*(1.05+.92*fract(bh*4.38))))/size;
            dd=max(dd,.78*max(abs(bc.x),abs(bc.y))/size+.18*abs(axis.x));
            dd=max(dd,abs(dot(bc,vec2(.74,-.84))+.21*bc.x)/size+.11);
            dd+=.57*(nB-.5)+.32*(nA-.5)+.34*(chips.r-.31);
            `:"float size = 0.18 + 0.18 * fract(bh * 7.31), dd = sqrt(best) / size;"}
            float here = step(fract(bh * 13.17), galD);
            float stone = here * (1.0 - smoothstep(0.82, 1.0, dd));
            float ring = here * smoothstep(0.95, 1.15, dd) * (1.0 - smoothstep(1.15, 1.6, dd));
            vec3 galC = mix(vec3(0.4, 0.33, 0.25), vec3(0.32, 0.29, 0.26), fract(bh * 3.7)) * (0.85 + 0.25 * fract(bh * 21.3));
            float k = galW * (1.0 - galFar);
            ${P?`
            galC=mix(alb,galC*vec3(1.36,1.29,1.2),.45+.47*fract(bh*3.1));
            galC*=.48+.57*nB+.23*nA+.31*chips.g;
            galC*=mix(vec3(1.),vec3(.76,.62,.54),smoothstep(.35,.95,dd)*(.6+.31*nD));
            galC*=1.+hill*(.14-.67*fract(bh*31.1));
            `:""}
            alb = mix(alb, galC * mix(1.0, 0.82, smoothstep(0.3, 1.0, dd)), stone * k);
            alb *= 1.0 - 0.28 * ring * k;
            galNT ${P?"+=":"="} -bc / size * 0.9 * stone * k;
          }
          alb = mix(alb, mix(alb, vec3(0.36, 0.31, 0.26), galD * 0.4), galW * galFar);
        }
        float forest = 0.0, bush = 0.0, gar = 0.0, ledge = 0.0, crag = 0.0, talus = 0.0, under = 0.0;
        gCrown = 0.0;
        if (og > 0.002) {
        vec4 eco = gEco(p);
        float north = eco.b * 2.0 - 1.0;
        float ridge = eco.g;
        float farF = smoothstep(110.0, 460.0, rC);
        float jit = (texture(tNoise, p * (0.03 / 32.0) + vec2(0.7, 0.2)).a - 0.5) * 0.22 + (texture(tNoise, p * (0.11 / 32.0)).g - 0.5) * 0.08;
        float thrF = 0.6 - 0.06 * farF - 0.075 * smoothstep(600.0, 1500.0, rC);
        float fEdge = 0.04 + 0.04 * (1.0 - aa);
        forest = max(gWoods(p), farF * smoothstep(thrF - fEdge, thrF + fEdge, eco.r + jit)) * og;
        alb *= mix(1.0, 0.62, forest);
        alb = mix(alb, alb * vec3(0.85, 0.92, 0.7), forest);
        float rockOK = smoothstep(90.0, 160.0, rC) * og;
        float patchR = smoothstep(0.42, 0.62, gT(p, 0.018).r + 0.35 * ridge);
        float steep = max(smoothstep(0.05, 0.16, slope), smoothstep(0.3, 0.7, ridge)) * patchR;
        float strata = fract(P.y / 6.5 + (gT(p, 0.04).r - 0.5) * 0.9);
        float sAA = 1.0 - smoothstep(0.12, 0.35, fwidth(P.y / 6.5));
        float broken = smoothstep(0.35, 0.65, gT(p, 0.11).b);
        ledge = mix(0.16, smoothstep(0.6, 0.86, strata) * broken, sAA) * steep * rockOK;
        under = mix(0.06, smoothstep(0.58, 0.7, strata) * (1.0 - smoothstep(0.7, 0.74, strata)), sAA) * steep * rockOK;
        crag = smoothstep(0.62, 0.8, slope * 2.5 + ridge * 0.5 + (gT(p, 0.07).a - 0.5) * 0.5) * patchR * rockOK;
        talus = smoothstep(0.05, 0.14, slope) * smoothstep(0.5, 0.72, gT(p, 0.15).a) * rockOK * (1.0 - ledge) * (1.0 - forest);
        vec3 lime = vec3(0.4, 0.38, 0.34) * (0.8 + 0.35 * gT(p, 0.9).b);
        alb = mix(alb, alb * 0.55, under * (1.0 - forest));
        alb = mix(alb, vec3(0.33, 0.31, 0.27) * (0.85 + 0.3 * nA), talus * 0.55);
        alb = mix(alb, lime, max(ledge, crag) * 0.88);
        gar = smoothstep(0.3, 0.62, texture(tNoise, p * (0.012 / 32.0) + 0.27).b * 0.6 + ridge * 0.5 - 0.15 * north + 0.25 * smoothstep(thrF - 0.2, thrF, eco.r + jit) + 0.1 * farF) * og * (1.0 - forest);
        float sN = gT(p, 0.55).g;
        float thrB = 0.675 - 0.26 * gar;
        float bLod = smoothstep(0.3, 1.2, max(fwidth(p.x), fwidth(p.y)) * 0.55);
        float fineB = smoothstep(thrB - 0.035, thrB + 0.035, sN);
        float clump = smoothstep(0.6 - 0.28 * gar, 0.68 - 0.28 * gar, gT(p, 0.09).b * 0.7 + gT(p, 0.37).r * 0.3);
        float farB = clamp(clump * 0.9 + (1.0 - smoothstep(0.32, 0.78, thrB)) * 0.18, 0.0, 1.0);
        bush = mix(fineB, farB, bLod) * og * (0.15 + 0.85 * gar) * smoothstep(35.0, 90.0, camD) * (1.0 - max(ledge, crag));
        float halo = smoothstep(thrB - 0.12, thrB - 0.03, sN) * (1.0 - bush) * (1.0 - bLod) * og;
        alb *= 1.0 - halo * 0.3 * gar;
        alb = mix(alb, vec3(0.05, 0.06, 0.034) * (0.75 + 0.6 * gT(p, 2.1).r), bush * 0.92);
        float farG = smoothstep(160.0, 520.0, camD) * og * (1.0 - forest);
        if (farG > 0.001) {
          float sc1 = gT(p, 0.03).b, sc2 = gT(p, 0.11).r, sc3 = gT(p, 0.4).g;
          float big = gT(p, 0.007).b * 0.6 + gT(p, 0.018).r * 0.4;
          float mott = mix(sc1 * 0.55 + sc2 * 0.45, big, smoothstep(250.0, 900.0, camD));
          float scrub = smoothstep(0.18, 0.56, mott + 0.3 * gar + 0.12 * north - 0.45 * max(ledge, crag));
          vec3 scrubCol = mix(vec3(0.045, 0.054, 0.034), vec3(0.085, 0.094, 0.06), sc3);
          vec3 openC = mix(vec3(0.15, 0.142, 0.118), vec3(0.23, 0.22, 0.19), sc2) * (0.9 + 0.2 * sc3);
          alb = mix(alb, mix(openC, scrubCol, scrub), farG);
          vec2 q = ((p + vec2(17.0, -9.0)) * mat2(0.94, 0.34, -0.34, 0.94)) / vec2(84.0, 52.0);
          vec2 ci = floor(q), cf = fract(q);
          float h1 = fract(sin(dot(ci, vec2(127.1, 311.7))) * 43758.5453), h2 = fract(sin(dot(ci, vec2(269.5, 183.3))) * 43758.5453);
          float edgeM = min(min(cf.x, 1.0 - cf.x) * 84.0, min(cf.y, 1.0 - cf.y) * 52.0);
          float plot = smoothstep(3.0, 7.0, edgeM + (gT(p, 0.2).a - 0.5) * 7.0) * step(h1, 0.6);
          float suit = (1.0 - smoothstep(.091,.204,slope)) * (1.0 - smoothstep(0.25, 0.6, ridge)) * smoothstep(260.0, 420.0, rC) * (1.0 - max(ledge, crag));
          float vyd = plot*suit*farG;
          if (vyd > 0.001) {
            float ang = h2 * 3.1416 + 0.3;
            float ra = dot(p, vec2(cos(ang),sin(ang))) / 3.05;
            float row = 1.0 - smoothstep(0.16, 0.4, abs(fract(ra) - 0.5));
            row = mix(row, 0.42, smoothstep(0.25, 0.7, fwidth(ra)));
            vec3 vineC = mix(vec3(0.15, 0.12, 0.085), vec3(0.07, 0.088, 0.038) * (0.85 + 0.3 * h1), smoothstep(0.25, 0.5, uYear));
            vec3 soilC = vec3(0.24, 0.185, 0.135) * (0.67 + 0.59 * h2);
            alb = mix(alb, mix(soilC, vineC, row), vyd);
          }
        }
        float farT = smoothstep(150.0, 600.0, camD) * og;
        alb = mix(alb, vec3(dot(alb, vec3(0.3, 0.55, 0.15))) * vec3(0.98, 1.0, 0.93), farT * 0.35);
        float farC = smoothstep(500.0, 1800.0, camD) * og;
        alb = mix(alb, vec3(dot(alb, vec3(0.3, 0.55, 0.15))) * vec3(0.96, 0.99, 1.03), farC * 0.4);
        float crowns = gT(p, 0.22).r * 0.55 + gT(p, 0.045).g * 0.45;
        vec3 canopyCol = mix(vec3(0.02, 0.03, 0.014), vec3(0.07, 0.088, 0.04), smoothstep(0.3, 0.72, crowns));
        float cover = smoothstep(0.35, 0.8, forest) * smoothstep(150.0, 300.0, rC);
        alb = mix(alb, canopyCol, cover * (1.0 - crag) * 0.95);
        gCrown = cover * (1.0 - crag);
        }
        if (uYear < 0.999) {
          float spring = 1.0 - smoothstep(0.4, 0.58, uYear);
          float patchy = smoothstep(0.22, 0.62, gT(p, 0.7).g + (nA - 0.5) * 0.35 + (nC - 0.5) * 0.2);
          float cov = spring * patchy * (inV * (1.0 - strip * 0.45) * (1.0 - rut * 0.6) + head * 0.6 + og * grassOut * 0.35);
          vec3 greenC = mix(vec3(0.075, 0.1, 0.032), vec3(0.11, 0.13, 0.04), nB) * mix(0.85, 1.1, smoothstep(0.2, 0.38, uYear));
          alb = mix(alb, greenC, cov * .9);
          float winter=1.-smoothstep(.069,.26,uYear);
          float hoar=smoothstep(.18,.86,.72*nB+.44*tA.a);
          float frost=winter*inV*(1.-rut*.94)*(.26+.39*strip+.35*hoar);
          alb *= 1.-winter*inV*strip*(.09+.34*nA);
          alb *= 1.+winter*inV*(.34*(nA-.5)+.41*(nB-.5)+.14*(nD-.5));
          frost*=smoothstep(.32,.69,nA*.4+nC*.2+patchy*.42);
          alb=mix(alb,vec3(.335,.354,.363),(.18+.75*hoar)*frost);
        }
        if (uDebug > 2.5 && uDebug < 3.5) alb = vec3(smoothstep(160.0, 520.0, camD) * og * (1.0 - forest), og, forest) * 0.5;
        else if (uDebug > 0.5 && uDebug < 2.5) alb = vec3(forest, bush, gar) * 0.5;
        if (uDebug > 1.5 && uDebug < 2.5) alb = vec3(talus, under, max(ledge, crag)) * 0.5;
        if(uLune>.001){
          float frost=clamp(.43+.5*nC+.33*nD+.25*strip,.1,1.3);
          float plot=1.-smoothstep(.15,.72,abs(vy.y));
          float stripe=1.-smoothstep(.26,.78,fw);
          float light=mix(.62,1.52,frost)*(1.-inV*plot*stripe*.81);
          alb*=mix(1.,light,uLune);
          alb+=uLune*vec3(.076,.093,.079)*smoothstep(.31,.62,nC*.72+nD*.28)*mix(.28,1.,og);
        }
        ${P?`if(pasture>0.){
          vec3 straw=mix(vec3(.68,.89,.59),vec3(1.03,.99,.84),smoothstep(.21,.69,nC+.29*(nD-.5)));
          alb*=mix(vec3(1.),straw*(.95+.16*gNoise(p*vec2(1.05,2.2))),pasture*og);
        }
        alb*=1.-.61*texture2D(tWoods,.5+(p+vec2(4.,56.))/1536.).r;`:""}
        diffuseColor.rgb *= alb;
        vec3 Nm = Ng;
        if (inV * aa > 0.01) {
          float a = dot(p, gAcross), e = 0.05;
          float g = (gBerm(gRowD(a + e)) - gBerm(gRowD(a - e))) / (2.0 * e) * inV * aa;
          Nm = normalize(Ng - vec3(gBermAxis.x, 0.0, gBermAxis.y) * g);
        }
        float ns = 1.0 - smoothstep(18.0, 110.0, camD) * 0.97;
        vec2 nt = (bw.x * n0 * (1.0 - rut * 0.6) + bw.y * n1v + bw.z * n2 * 0.6 * (1.0 - trk * 0.6) + bw.w * n3) * ns + galNT;
        if (gCrown > 0.01) {
          float e = 2.5, c0 = gCrownH(p);
          vec2 gC = vec2(gCrownH(p + vec2(e, 0.0)) - c0, gCrownH(p + vec2(0.0, e)) - c0) / e;
          Nm = normalize(Nm - vec3(gC.x, 0.0, gC.y) * mix(7.,1.24,smoothstep(74.,355.,camD)) * gCrown);
        }
        vec3 T = normalize(vec3(1.0, 0.0, 0.0) - Nm * Nm.x);
        vec3 B = cross(T, Nm);
        vec3 nW = normalize(T * nt.x + B * nt.y + Nm * sqrt(max(0.0, 1.0 - dot(nt, nt))));
        gViewN = normalize((viewMatrix * vec4(nW, 0.0)).xyz);
        gRough = dot(bw, vec4(0.95, 0.97, 0.9, 0.93)) - rut * bw.x * 0.12 - trk * 0.08;
      }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <normal_fragment_maps>","normal = gViewN;"),a.vertexShader=Ct(a.vertexShader),a.fragmentShader=Tt(a.fragmentShader)},l.customProgramCacheKey=()=>P?"ardelle-terrain-30-bank":"ardelle-terrain-28-rows",{material:l,uniforms:o}}const qt=[{x0:52,x1:104,z0:-218,z1:-158},{x0:-42,x1:30,z0:-210,z1:-170}];let zt=null;function we(){if(zt)return zt;const e=[],r=[];for(const t of qt){let o=0,l=0;for(let d=0;d<=4;d++)for(let y=0;y<=4;y++){const A=E(t.x0,t.x1,d/4),M=E(t.z0,t.z1,y/4);o+=_(A+2,M)-_(A-2,M),l+=_(A,M+2)-_(A,M-2)}const a=Math.hypot(o,l)||1,i=-o/a,h=-l/a,s=-h,n=i,g=(t.x0+t.x1)/2,p=(t.z0+t.z1)/2,u=Math.hypot(t.x1-t.x0,t.z1-t.z0)/2,b=(d,y)=>d>t.x0&&d<t.x1&&y>t.z0&&y<t.z1&&_t(d,y)<.05&&ut(d,y)>5&&mt(d,y).inside<.01&&mt(d,y).head<.2;let c=1e9,w=-1e9;for(let d=0;d<=10;d++)for(let y=0;y<=10;y++){const A=_(E(t.x0,t.x1,d/10),E(t.z0,t.z1,y/10));c=Math.min(c,A),w=Math.max(w,A)}const m=e.length;for(let d=c+1.2;d<w-.8;d+=1.9){let y=[];const A=()=>{y.length>6&&e.push(y),y=[]};for(let M=-u;M<=u;M+=.6){let x=null,z=-u,S=_(g+s*M+i*z,p+n*M+h*z)-d;for(let C=-u+1;C<=u&&!x;C+=1){const T=_(g+s*M+i*C,p+n*M+h*C)-d;if(S>0&&T<=0){let N=C-1,G=C;for(let W=0;W<12;W++){const O=(N+G)/2;_(g+s*M+i*O,p+n*M+h*O)-d>0?N=O:G=O}x=[g+s*M+i*G,p+n*M+h*G]}S=T}x&&b(x[0],x[1])?y.push(x):A()}A()}const f=H(Math.round(t.x0*7-t.z0));for(const d of e.slice(m))for(let y=4;y<d.length-3;y+=11){const[A,M]=d[y],x=A-i*(2.2+f()*.6),z=M-h*(2.2+f()*.6);b(x,z)&&r.push([x+(f()-.5)*.8,z+(f()-.5)*.8,.75+f()*.3])}}return zt={walls:e,olives:r,rects:qt},zt}async function ye(e,r,t){const o=await e.polyTextures("stone_wall",{maps:["Diffuse","nor_gl","Rough"]}),l=Ht(o.map,"#c8bda6",.85),a=new v.MeshStandardMaterial({map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,vertexColors:!0,roughness:1,normalScale:new v.Vector2(1.2,1.2)});a.color.setRGB(l.x,l.y,l.z),a.name="ardelle-wall";const i=(m,f)=>{const d=Math.ceil(Math.hypot(f[0]-m[0],f[1]-m[1])/.5),y=[];for(let A=0;A<=d;A++)y.push([E(m[0],f[0],A/d),E(m[1],f[1],A/d)]);return y},h=[{pts:i([rt,it],[rt,nt]),h:.95,w:.31},{pts:i([tt,it],[tt,nt]),east:!!t,h:.95,w:.31},{pts:i([rt,nt],[tt,nt]),h:.95,w:.31,gate:[-.6,4.6]},{pts:i([rt,it],[tt,it]),court:!!r,h:.75,w:.33,gate:[-.2,3.2]},...we().walls.map(m=>({pts:m,h:.42,w:.26}))],s=[[-1,-.05,0],[-1,0,0],[-.82,1,0],[-.45,1,.09],[0,1,.13],[.45,1,.09],[.82,1,0],[1,0,0],[1,-.05,0]],n=[],g=[],p=[],u=[],b=H(911);for(const m of h){let f=null,d=0;const y=M=>{if(m.east){t.push([M.z0,M.z1]);return}if(m.court){r.push([M.x0,M.x1,it]);return}const x=M.base,z=s.length;for(let S=0;S<M.n-1;S++)for(let C=0;C<z-1;C++){const T=x+S*z+C,N=T+z;u.push(T,N,T+1,T+1,N,N+1)}for(const S of[0,M.n-1]){const C=x+S*z;for(let T=1;T<z-1;T++)S===0?u.push(C,C+T,C+T+1):u.push(C,C+T+1,C+T)}},A=()=>{f&&f.n>1&&y(f),f=null};for(let M=0;M<m.pts.length;M++){const[x,z]=m.pts[M],[S,C]=m.pts[Math.max(0,M-1)],[T,N]=m.pts[Math.min(m.pts.length-1,M+1)],G=Math.hypot(T-S,N-C)||1,W=-(N-C)/G,O=(T-S)/G;if(M&&(d+=Math.hypot(x-m.pts[M-1][0],z-m.pts[M-1][1])),ut(x,z)<3.4||m.gate&&x>m.gate[0]&&x<m.gate[1]){A();continue}if(f||(f={base:n.length/3,n:0}),m.east){b(),f.n||(f.z0=z),f.z1=z,f.n++;continue}if(m.court){b(),f.n||(f.x0=x),f.x1=x,f.n++;continue}const F=lt(x+W*.9,z+O*.9),k=lt(x-W*.9,z-O*.9),B=lt(x,z),R=Math.min(F,k,B)-.25,V=Math.max(F,k,B)+m.h*(.9+(Q(d*.08+x*.01,z*.01,3)-.5)*.35),I=(dt(d*1.3+4.1,x*.1)-.5)*.05,j=.9+b()*.14;let Z=0,$=null;for(const[K,Y,q]of s){const et=q?(dt(d*3.1,K*9+z)-.5)*.08:0,X=Y<0?R-.2:E(R,V,Y)+q*(m.h/.95)+et,ot=K*m.w+I*(Y>0&&Y<1.01?1:.4),at=x+W*ot,ct=z+O*ot;$&&(Z+=Math.hypot(at-$[0],X-$[1],ct-$[2])),$=[at,X,ct],n.push(at,X,ct),g.push(d/2,Z/2);const ft=L(0,.4,X-lt(at,ct)),pt=j*(.64+.36*ft);p.push(pt,pt*.985,pt*.95)}f.n++}A()}const c=new v.BufferGeometry;c.setAttribute("position",new v.Float32BufferAttribute(n,3)),c.setAttribute("uv",new v.Float32BufferAttribute(g,2)),c.setAttribute("color",new v.Float32BufferAttribute(p,3)),c.setIndex(n.length/3>65535?new v.Uint32BufferAttribute(u,1):new v.Uint16BufferAttribute(u,1)),c.computeVertexNormals(),c.computeBoundingSphere();const w=new v.Mesh(c,a);return w.castShadow=w.receiveShadow=!0,w.name="clos-walls",w}function Ft(e,r=11){const t=H(e),o=[],l=[],a=[],i=[],h=2;for(let n=0;n<r;n++){const g=t()*Math.PI*2,p=.1+t()*.55,u=.45+t()*.55,b=.0045+t()*.004,c=t()*.07,w=Math.cos(g)*c,m=Math.sin(g)*c,f=Math.cos(g),d=Math.sin(g),y=-d,A=f,M=o.length/3;for(let x=0;x<=h;x++){const z=x/h,S=b*(1-z*.88),C=p*z*z*u,T=w+f*C,N=m+d*C,G=u*z*(1-.25*p*z);o.push(T-y*S,G,N-A*S,T+y*S,G,N+A*S);const W=new v.Vector3(f*.35,1,d*.35).normalize();l.push(W.x,W.y,W.z,W.x,W.y,W.z),a.push(z,z)}for(let x=0;x<h;x++){const z=M+x*2;i.push(z,z+1,z+2,z+1,z+3,z+2)}}const s=new v.BufferGeometry;return s.setAttribute("position",new v.Float32BufferAttribute(o,3)),s.setAttribute("normal",new v.Float32BufferAttribute(l,3)),s.setAttribute("aT",new v.Float32BufferAttribute(a,1)),s.setIndex(i),s}function Me(e){const r=new v.MeshStandardMaterial({color:16777215,roughness:.82,side:v.DoubleSide});r.name="ardelle-grass";const t={uTime:e.uniforms.uTime,uWind:e.uniforms.uWind,uFar:{value:75},uYear:kt,...Bt};return r.userData.reach=t.uFar,r.onBeforeCompile=o=>{Object.assign(o.uniforms,t),o.vertexShader=`uniform float uTime, uWind, uFar, uYear;
attribute float aT;
varying float vT;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vT = aT;
        vec3 ip = instanceMatrix[3].xyz;
        float dc = distance(ip, cameraPosition);
        float farBlade=uFar;
        ${P?"if(ip.x>35. && ip.x<58.3 && ip.z> -128. && ip.z< -103.8)farBlade=max(farBlade,112.);":""}
        transformed *= 1.0 - smoothstep(farBlade * 0.65, farBlade, dc);
        transformed.y *= mix(1.0, 0.84, 1.0 - smoothstep(0.4, 0.58, uYear));`).replace("#include <project_vertex>",`
        vec4 mvPosition = instanceMatrix * vec4(transformed, 1.0);
        float ph=dot(ip.xz,vec2(0.18,0.095));
        float gust=0.4+0.65*sin(uTime*1.6+ph)+0.35*sin(uTime*0.84+ph*0.54);
        mvPosition.xz += vec2(0.8, 0.45) * gust * uWind * 0.09 * aT * aT * (0.5 + transformed.y);
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;`),o.fragmentShader=`varying float vT;
uniform float uYear;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= mix(vec3(0.62, 0.58, 0.45), vec3(1.05), smoothstep(0.0, 0.7, vT));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.086, 0.185, 0.031) * (0.7 + 0.6 * vT), (1.0 - smoothstep(0.4, 0.58, uYear)) * 0.74);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.39,.415,.398),.63*vT*(1.-smoothstep(.06,.23,uYear)));`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        normal = normalize(vNormal);`),o.vertexShader=Ct(o.vertexShader),o.fragmentShader=Tt(o.fragmentShader)},r.customProgramCacheKey=()=>"ardelle-grass-4h",r}function ze(){const e=H(4242),r=[],t=(s,n,g,p)=>r.push([s,n,g,p,e()*Math.PI*2]),o=(s,n)=>Ot(s,n)<.25&&ut(s,n)>2.7,l=xt.find(s=>s.hero);for(let s=l.x0;s<=l.x1+1e-6;s+=l.sp){const n=Math.abs(s-1.5),g=n<2?.85:n<5?.4:n<11?.06:.02;for(let p=l.z0;p<=l.z1;p+=.2)for(const u of[-1,1]){if(e()>g*(.45+.9*Q(s*.3,p*.15,2)))continue;const b=s+u*(.08+e()*.3),c=p+e()*.2;t(b+Mt(s,c),c,(.24+e()*.36)*(.31+.82*L(.25,.65,Q(c*.28,s*.81,3))),e())}}if(P)for(let s=-27;s<29;s+=3)for(let n=-88;n<3;n+=.11){const g=Q(s*.39,n*.19,3);g<e()*.65||t(s+Mt(s,n)+(e()-.5)*1.17,n+e()*.21,.065+.34*g*e(),e())}const a=(s,n,g,p,u,b,c,w)=>{const m=Math.round((n-s)*(p-g)*u);for(let f=0;f<m;f++){const d=s+e()*(n-s),y=g+e()*(p-g);w&&!w(d,y)||t(d,y,b+e()*c,e())}},i=(s,n)=>Q(s*.12,n*.12,3)>.38;a(rt+.4,tt-.4,l.z1+.8,nt-.4,2.6,.3,.35,(s,n)=>i(s,n)&&o(s,n)),a(rt+.4,tt-.4,it,l.z0-.8,2.2,.3,.3,(s,n)=>i(s,n)&&o(s,n));for(const s of[rt,tt])for(const n of[-1,1])a(s+n*.75-.35,s+n*.75+.35,it,nt,2.5,.3,.4,o);for(const s of[-1,1])a(rt,tt,nt+s*.75-.35,nt+s*.75+.35,2.5,.3,.4,o);for(let s=0;s<St.length;s++){const n=St[s];if(!(n.z>40))for(let g=0;g<14;g++){const p=e()*Math.PI*2,u=2.8+e()*3.5,b=n.x+Math.cos(p)*u,c=n.z+Math.sin(p)*u;!o(b,c)||mt(b,c).inside>.2||!i(b,c)||t(b,c,.3+e()*.35,e())}}a(U.cx-96,U.cx+96,U.cz-96,U.cz+96,.1,.25,.4,(s,n)=>mt(s,n).inside>.1||!o(s,n)||s>rt-.5&&s<tt+.5&&n>it&&n<nt+.5?!1:Q(s*.045,n*.045,3)>.42);const h=H(7361);for(let s=0;s<115;s++){const n=1.5+(h()-.5)*.69,g=19-h()*41;for(let p=0;p<8;p++){const u=n+(h()-.5)*.43,b=g+(h()-.5)*.81;t(u,b,.112+h()*.198,h())}}if(P){const s=H(93057);for(let n=0;n<1120;n++){const g=n<299?38.32+.61*s():38.46+21*s(),p=-38+30*s(),u=Q(.62*g,.31*p,3);if(!(!o(g,p)||n>=299&&u<.45))for(let b=0;b<3;b++)r.push([g+.46*s(),p+.19*s(),.072+.128*u*s(),s(),s()*6.28])}}if(P){const s=H(5914);for(let g=-6;g<=9;g+=3)for(let p=-67;p<-22;p+=.19){if(s()>.53+.43*(dt(g+.37,p*.37)-.5))continue;const u=g+Mt(g,p)+(s()-.5)*.84,b=Q(u*.37,p*.48,3),c=3+Math.floor(6*b);for(let w=0;w<c;w++){const m=s()*6.28,f=.21*Math.sqrt(s()),d=u+f*Math.cos(m),y=p+1.76*f*Math.sin(m);Math.abs(d-1.5)<1.04&&Math.abs(y+40.2)<.875||r.push([d,y,.069+.23*b*s(),s(),s()*6.28,.23+.67*b])}}const n=H(195811);for(let g=0;g<2850;g++){const p=35+23*n(),u=-128+24*n(),b=Q(.165*p,.28*u,3);if(!o(p,u)||b<.265||mt(p,u).inside>.1)continue;const c=.083+.168*b*n();r.push([p,u,c,n(),n()*6.283]),b>.51&&r.push([p+.21,u+.079,c*.91,n(),n()*6.283])}}return r}function Ae(e){const r=[Ft(11,7),Ft(23,5),Ft(37,8)],t=Me(e),o=ze(),l=["#c7ad74","#b89c66","#a88f5e","#d2bf8c","#9a9260","#8c8a58","#bca876"].map(u=>new v.Color(u)),a=new Map;for(const u of o){const b=`${Math.floor(u[0]/32)},${Math.floor(u[1]/32)},${u[3]*3|0}`;a.has(b)||a.set(b,[]),a.get(b).push(u)}const i=new v.Group;i.name="grass";const h=new v.Matrix4,s=new v.Quaternion,n=new v.Vector3,g=new v.Vector3,p=new v.Vector3(0,1,0);for(const[u,b]of a){const c=+u.split(",")[2],w=new v.InstancedMesh(r[c],t,b.length);b.forEach((m,f)=>{const[d,y,A,M,x,z]=m,S=z?.245+A*.85:.7+A;s.setFromAxisAngle(p,x),n.set(S,A,S),g.set(d,lt(d,y)-(z?.017:.03),y),h.compose(g,s,n),w.setMatrixAt(f,h);const C=l[Math.floor(M*997)%l.length].clone().multiplyScalar(.85+M*7919%1*.3);z&&C.lerp(new v.Color(6389042),z+.18).multiplyScalar(.64+.56*M),w.setColorAt(f,C)}),w.instanceMatrix.needsUpdate=!0,w.instanceColor.needsUpdate=!0,w.computeBoundingSphere(),w.userData.pasture=P&&u.startsWith("1,-4,"),w.receiveShadow=!0,w.castShadow=!1,i.add(w)}return i.userData.count=o.length,{group:i,material:t,geos:r}}function Se(e,r){const t=new v.IcosahedronGeometry(1,r),o=t.attributes.position,l=H(e),a=new v.Vector3,i=.8+l()*.5,h=.7+l()*.5;for(let n=0;n<o.count;n++){a.fromBufferAttribute(o,n);const g=.75+.5*dt(a.x*1.7+e,a.z*1.7+a.y*2.1);a.multiplyScalar(g),a.x*=i,a.z*=h,a.y=a.y*.55+.2,o.setXYZ(n,a.x,a.y,a.z)}const s=t.attributes.normal;for(let n=0;n<o.count;n++)a.set(o.getX(n)/(i*i),(o.getY(n)-.2)/.3025,o.getZ(n)/(h*h)).normalize(),s.setXYZ(n,a.x,a.y,a.z);return t}function Be(e){const r=H(777),t=[],o=[],l=xt.find(c=>c.hero);for(let c=-1;c<=1;c++){const w=1.5+c*3,m=c===0?1.4:.6,f=Math.round((l.z1-l.z0)*2.6*m);for(let d=0;d<f;d++){const y=l.z0+r()*(l.z1-l.z0),A=(r()-.5)*2.4,M=1.5-Math.abs(A);Math.abs(M-.86)<.16&&r()<.8||t.push([w+A,y,P?.012+Math.pow(r(),2.2)*.048:.025+Math.pow(r(),2.2)*.09])}}if(P){const c=H(2983);for(let w=0;w<1220;w++){const m=c()*6-1.5,f=c()*21-55;dt(m*1.68,f*.92)<.34||t.push([m,f,.004+.032*c()**2])}}for(const c of[rt,tt])for(let w=it;w<nt;w+=.9){if(r()<.45||ut(c,w)<3.4)continue;const m=r()<.5?-1:1;(r()<.15?o:t).push([c+m*(.38+r()*.5),w+r()*.8,.05+r()*.14])}for(let c=0;c<2600;c++){const w=U.cx-96+r()*192,m=U.cz-96+r()*192;mt(w,m).inside>.05||Ot(w,m)>.2||ut(w,m)<2.6||w>rt-.6&&w<tt+.6&&m>it&&m<nt+.6||Q(w*.05+3,m*.05,3)<.5||(r()<.12?o:t).push([w,m,.04+Math.pow(r(),2)*(r()<.12?.45:.12)])}const a=new v.MeshStandardMaterial({color:16777215,roughness:.9,flatShading:!1});a.name="ardelle-stones",a.onBeforeCompile=c=>{Object.assign(c.uniforms,Bt),c.vertexShader=Ct(c.vertexShader),c.fragmentShader=Tt(c.fragmentShader)},a.customProgramCacheKey=()=>"ardelle-stones-cut-1";const i=["#d3cab7","#c8bca4","#bfb197","#d9d2c2","#b3a68c","#a99f8e"].map(c=>new v.Color(c)),h=new v.Group;h.name="stones";const s=new v.Matrix4,n=new v.Quaternion,g=new v.Vector3,p=new v.Vector3,u=new v.Euler,b=[];for(const[c,w]of[[t,0],[o,1]]){const m=c.filter(([y,A])=>Math.hypot(y-38.6,A+127.9)>1.1),f=Se(w?51:17,w);b.push(f);const d=new v.InstancedMesh(f,a,m.length);m.forEach(([y,A,M],x)=>{u.set((r()-.5)*.5,r()*6.28,(r()-.5)*.5),n.setFromEuler(u),g.set(M*(.8+r()*.6),M*(.6+r()*.5),M*(.8+r()*.6)),p.set(y,lt(y,A)-M*.25,A),s.compose(p,n,g),d.setMatrixAt(x,s),d.setColorAt(x,i[r()*i.length|0])}),d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0,d.computeBoundingSphere(),d.castShadow=w===1,d.receiveShadow=!0,h.add(d)}if(P){const c=H(19134),w=[];for(let x=0;x<842;x++){const z=1.5+(c()-.5)*(x<530?6.6:14),S=-33-c()*(x<530?24:48),C=3+Math.floor(13*c()),T=c()*6.28,N=.086+.44*c(),G=.013+.028*c();for(let W=0;W<C;W++){const O=N*c(),D=T+c()*2.6,F=z+O*Math.cos(D),k=S+O*Math.sin(D);Math.abs(F-1.5)<1.13&&Math.abs(k+40.2)<1.02||w.push([F,k,.003+G*(1-.62*O/N)*c()**1.4])}}const m=H(91847),f=w.length;for(let x=0;x<1050;x++){const z=1.5+(m()-.5)*(x<515?9:28),S=-52-m()*32,C=3+Math.floor(m()*10),T=.12+m()*.38,N=.021+.057*m()**1.4;for(let G=0;G<C;G++){const W=m()-.5;w.push([z+W*T,S+(m()-.5)*T*1.85,.006+N*(1-Math.abs(W))*m()**1.32])}}const d=new v.OctahedronGeometry(1,0);b.push(d);const y=new v.InstancedMesh(d,a,w.length),A=new v.Color,M=new v.Color("#78432c");w.forEach(([x,z,S],C)=>{n.setFromEuler(u.set(.6*(c()-.5),c()*6.28,.71*(c()-.5))),g.set(S*(1.05+.81*c()),S*(.26+.46*c()),S*(.51+.49*c())),p.set(x,lt(x,z)-.065*S,z),y.setMatrixAt(C,s.compose(p,n,g)),A.copy(i[Math.floor(c()*i.length)]).lerp(M,.12+.72*c()).multiplyScalar(.46+.62*c()),C>=f&&A.lerp(M,.19*m()).multiplyScalar(.75+.75*m()),y.setColorAt(C,A)}),y.name="vineyard limestone wash",y.receiveShadow=!0,h.add(y)}return{group:h,material:a,geos:b}}function Ce(e){const r=Et.visit,t={x:r.pos.x,z:r.pos.z},o=r.pos.y,l=Math.atan2(r.target.x-r.pos.x,-(r.target.z-r.pos.z))*180/Math.PI;let a=null;for(let D=l-11;D<=l+4;D+=1){let F=-1;const k=D*Math.PI/180;for(let B=150;B<=1700;B+=25){const R=t.x+Math.sin(k)*B,V=t.z-Math.cos(k)*B,I=_(R,V)+6,j=Math.atan2(I-o,B);j>=F&&B>=700&&(!a||j>a.el)&&(a={x:R,z:V,y:I-6,el:j,az:D,d:B}),F=Math.max(F,j)}}const i=H(1789),h=[],s=[],n=(D,F)=>{const k=D.attributes.position.count,B=new Float32Array(k*3);for(let R=0;R<k;R++)B.set(F,R*3);return D.setAttribute("color",new v.BufferAttribute(B,3)),D},g=P?me():_,p=(D,F,k,B,R,V,I,j)=>{const Z=Math.min(g(D-k/2,F),g(D+k/2,F),g(D,F-B/2),g(D,F+B/2))-.5;h.length%6===0&&s.push(D+k*.52*Math.cos(V),Z+R*.59,F-k*.52*Math.sin(V));const $=n(new v.BoxGeometry(k,R+.5,B).translate(0,(R+.5)/2,0),I),K=n(new v.CylinderGeometry(.01,Math.hypot(k,B)*.56,Math.min(k,B)*.28,4,1).rotateY(Math.PI/4).scale(k/Math.hypot(k,B)*1.41,1,B/Math.hypot(k,B)*1.41).translate(0,R+.5+Math.min(k,B)*.14,0),j);for(const Y of[$,K])Y.rotateY(V),Y.translate(D,Z,F),h.push(Y)},u=()=>{const D=.82+i()*.3;return[.58*D,.52*D,.43*D]},b=()=>{const D=.8+i()*.35;return[.46*D,.24*D,.15*D]};for(let D=0;D<44;D++){const F=12+105*Math.sqrt(i()),k=i()*Math.PI*2,B=a.x+Math.cos(k)*F,R=a.z+Math.sin(k)*F*.75;_(B,R)<a.y-32||p(B,R,7+i()*7,6+i()*5,5+i()*4,k+(i()-.5)*.5,u(),b())}const c=Et.footer.pos;for(const D of[-2,8,39,48]){const F=D*Math.PI/180;let k=-1/0,B=null;for(let j=120;j<=900;j+=15){const Z=c.x+Math.sin(F)*j,$=c.z-Math.cos(F)*j,K=_(Z,$),Y=(K+2.5-c.y)/j;Y>=k&&j>=350&&Y<.12&&(B={x:Z,y:K,z:$}),k=Math.max(k,(K-c.y)/j)}if(!B)continue;const{x:R,y:V,z:I}=B;p(R,I,11,7,5.2,0,[.46,.41,.33],[.32,.16,.09]);for(const j of[-2.5,1.4])s.push(R+j,V+2.6,I+3.56)}const w=(D,F,k,B,R,V)=>{const I=Math.cos(D),j=Math.sin(D);function Z(q){const et=B+42*Math.sin(5.83*q)+17*Math.cos(13.7*q),X=F+(R+q*V)*j+et*I,ot=k-(R+q*V)*I+et*j;return new v.Vector3(X,_(X,ot),ot)}const $=[],K=[];for(let q=0;q<=180;q++){const et=q/180,X=Z(et),ot=Z(et+.001).sub(X),at=new v.Vector3(-ot.z,0,ot.x).normalize(),ct=2.74*L(0,.052,et)*(1-L(.96,1,et));for(const pt of[-1,1]){const Pt=X.x+pt*at.x*ct,Vt=X.z+pt*at.z*ct;$.push(Pt,_(Pt,Vt)+.27,Vt)}const ft=q*2;q&&K.push(ft-2,ft-1,ft,ft,ft-1,ft+1)}const Y=new v.BufferGeometry;return Y.setAttribute("position",new v.Float32BufferAttribute($,3)),Y.setIndex(K),h.push(n(Y,[.283,.252,.202])),Z},m=w(a.az*Math.PI/180,t.x,t.z,7,Math.max(a.d-490,316),570),f=H(381);for(const D of[.18,.41,.64]){const F=m(D);if(P){const k=(f()-.5)*1.1;for(let B=0;B<(D===.41?2:4);B++){const R=F.x+21+B%2*14+4*f(),V=F.z+9-14*Math.floor(B/2)-8*f(),I=.54+.38*f();p(R,V,8+f()*5,6+f()*3,4+f()*4,k+.16*B,u().map(j=>j*I),b())}continue}for(let k=0;k<4;k++){const B=F.x+24+16*k,R=F.z+9-28*i();p(B,R,10+i()*7,7+i()*6,5+i()*2,.1+k*.16,u(),b())}}const d=w(.244,c.x,c.z,-41,316,480);for(const[D,F]of[[.26,-1],[.56,1],[.84,1]]){const k=d(D);for(let B=0;B<8;B++){const R=k.x+F*(17+B%4*16),V=k.z+Math.floor(B/4)*21+8*i(),I=4.9+i()*3.45;p(R,V,8+4*i(),6+4*i(),I,(i()-.5)*.58,u(),b()),s.push(R+1.4,_(R,V)+3.08,V+5.1)}}const y=H(814),A=H(381);for(const D of[26,33.7,42,49.6]){let F=-1,k;for(let B=92;B<=1350;B+=13){const R=c.x+Math.sin(D*Math.PI/180)*B,V=c.z-Math.cos(D*Math.PI/180)*B,I=_(R,V);B>510&&(I+4-c.y)/B>F&&(k={x:R,z:V}),F=Math.max(F,(I-c.y)/B)}if(k){if(P){const B=2+Math.floor(A()*2),R=(A()-.5)*.65;for(let V=0;V<B;V++){const I=(V-.5*(B-1))*56+(A()-.5)*13,j=I*R+A()*27,Z=3+Math.floor(A()*4);for(let $=0;$<Z;$++){const K=12*($%3-1)+A()*3,Y=k.x+I+K,q=k.z+j+Math.floor($/3)*12+R*K+5*A(),et=7+A()*4.8,X=6+A()*2.4,ot=4.9+A()*3.5,at=-R+.29*(A()-.5);if(p(Y,q,et,X,ot,at,u(),b()),A()<.57){const ct=X*.5+.14;s.push(Y+Math.sin(at)*ct,g(Y,q)+ot*.53,q+Math.cos(at)*ct)}}}continue}for(let B=0;B<14;B++){const R=k.x+12*(B-6)+y()*3,V=k.z+Math.sin(B*.57)*15+27*y();p(R,V,7+y()*4,6.4,5+y()*3,.17*y(),u(),b());const I=_(R,V)+3.7;s.push(R-1.3,I,V+3.6,R-2.9,I+.2,V+3.7)}}}p(a.x+4,a.z-6,9,18,10,.3,u(),b());const M=g(a.x-4,a.z-14),x=n(new v.BoxGeometry(5.5,23,5.5).translate(a.x-4,M+11.5,a.z-14),u()),z=n(new v.ConeGeometry(4.2,3.5,4).rotateY(Math.PI/4).translate(a.x-4,M+24.7,a.z-14),b());h.push(x,z);const S=Te(h),C=new v.MeshStandardMaterial({vertexColors:!0,roughness:.92});C.name="ardelle-village";const T=new v.Mesh(S,C);T.name="far-village",T.castShadow=!1,T.receiveShadow=!0;const N=s.length/3;s.push(0,0,0,0,0,0);const G=new v.BufferGeometry;G.setAttribute("position",new v.Float32BufferAttribute(s,3));const W=new v.ShaderMaterial({uniforms:{uGlow:{value:0}},blending:v.AdditiveBlending,transparent:!0,depthWrite:!1,vertexShader:"void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(3.8*660./-mv.z,2.58,4.3);}",fragmentShader:"uniform float uGlow;void main(){float r=length(2.*gl_PointCoord-1.);if(r>=1.)discard;gl_FragColor=vec4(1.4,.68,.27,pow(1.-r,2.)*uGlow);}"}),O=new v.Points(G,W);return O.name="village-windows",O.renderOrder=4,O.frustumCulled=!1,{mesh:T,lights:O,material:C,site:a,northLane:d,nextLamp:N}}function Te(e){let r=0;for(const h of e)h.index&&h.copy(h.toNonIndexed()),r+=h.attributes.position.count;const t=new Float32Array(r*3),o=new Float32Array(r*3),l=new Float32Array(r*3);let a=0;for(const h of e)h.computeVertexNormals(),t.set(h.attributes.position.array,a*3),o.set(h.attributes.normal.array,a*3),l.set(h.attributes.color.array,a*3),a+=h.attributes.position.count,h.dispose();const i=new v.BufferGeometry;return i.setAttribute("position",new v.BufferAttribute(t,3)),i.setAttribute("normal",new v.BufferAttribute(o,3)),i.setAttribute("color",new v.BufferAttribute(l,3)),i.computeBoundingSphere(),i}async function Ee(e,r={}){const t=new v.Group;t.name="landscape";const o=he(),{material:l,uniforms:a}=await be(e,o);e.registerMaterial(l);const i=new v.Group;i.name="terrain";const h=[],s=[[0,0,96,0,96],[0,96,192,0,96],[0,0,96,96,192],[0,96,192,96,192],[1,0,144,0,72],[1,0,144,72,144],[2,0,108,0,108],[3,0,108,0,108]];for(const[d,y,A,M,x]of s){const z=ge(d,y,A,M,x);h.push(z);const S=new v.Mesh(z,l);S.receiveShadow=!0,S.castShadow=!1,S.name=`terrain-L${d}`,S.renderOrder=1,i.add(S)}t.add(i);const n=P?[]:null,g=P?[]:null,p=r.walls===!1?null:await ye(e,n,g),u=n?.length?te(e,a,n):null,b=u&&r.stones!==!1?ee(e):null;u&&t.add(u.masonry,u.edging),u&&g?.length&&t.add(Xt(u.material,g,tt)),b&&t.add(b,Jt(b.material)),p&&(e.registerMaterial(p.material),t.add(p));const c=r.grass===!1?null:Ae(e);c&&(e.registerMaterial(c.material),t.add(c.group));const w=r.stones===!1?null:Be(e);w&&(e.registerMaterial(w.material),t.add(w.group));const m=ae();t.add(m.group);const f=Ce(e);return new URLSearchParams(location.search).has("soilDebug")&&(globalThis.__village=f.site),e.registerMaterial(f.material),t.add(f.mesh,f.lights),{group:t,cut:m,finishTerrace:u?.finishTerrace,stats:{grassTufts:c?.group.userData.count||0},setYear(d){kt.value=J(d,0,1)},update(d,y){const A=y?.position,M=A&&d.progress>=4.884&&d.progress<=5.36&&A.x>51&&A.x<65&&A.z<-61&&A.z>-69&&A.y<21.1;if(c&&(c.group.visible=!M,P&&!M&&A)){const x=c.material.userData.reach.value;for(const z of c.group.children){const S=z.boundingSphere;z.visible=A.distanceToSquared(S.center)<((z.userData.pasture?Math.max(x,112):x)+S.radius)**2}}if(a.uLune.value=L(.51,1.39,d.stars),P){const x=L(7.26,7.47,d.progress??0);f.material.color.setRGB(.81-.5*x,.83-.44*x,.88-.37*x)}if(f.lights.visible=d.stars>.01,f.lights.material.uniforms.uGlow.value=L(0,1.4,d.stars)*(P?1.04:.82),f.lights.visible){const x=1-(e.uniforms.uTime.value+14)%53/53,z=f.northLane(x),S=f.northLane(x-8e-4).sub(z).normalize(),C=L(.012,.08,x)*(1-L(.93,.99,x)),T=f.lights.geometry.attributes.position;for(let N=0;N<2;N++){const G=N===0?.72:-.72;T.setXYZ(f.nextLamp+N,z.x-G*S.z,z.y+1.4-4*(1-C),z.z+G*S.x)}T.needsUpdate=!0}},dispose(){t.traverse(d=>{d.isMesh&&d.geometry.dispose()}),[l,u?.material,b?.material,p?.material,c?.material,w?.material,f.material].forEach(d=>d?.dispose()),a.tWoods.value?.dispose(),f.lights.geometry.dispose(),f.lights.material.dispose(),o.dispose(),m.dispose()}}}export{se as GROUND_GLSL,xt as PARCELS_V,tt as WALL_X_E,rt as WALL_X_W,it as WALL_Z_N,nt as WALL_Z_S,Ee as createLandscape,ie as ecoAt,P as fieldStudy,_e as forestAt,Le as gFbmJS,le as gNoiseJS,pe as groundUniforms,_ as landHeight,Ge as landNormal,gt as noiseAt,Mt as rowBow,me as slopeSampler,we as terraceGroves,mt as vineyardAt,ne as woodsAt};
