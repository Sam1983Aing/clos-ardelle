import{proceduralTour as jt}from"../tour-settings.js";import*as o from"three";import{H as $t,CHAI as ft,CH as Yt,CAMS as Ke}from"./layout.js";import{clamp as pt,smoothstep as y}from"../util.js";const ge=6360,Fe=6460,dt=8,mt=1.2,Re=[.005802,.013558,.0331],je=.003996,Qt=.0044,Jt=[65e-5,.001881,85e-6],Ae=.3,ae=Math.PI/180;function ht(t,i,a){t=Math.max(t,0);const n=Math.exp(-t/dt),l=Math.exp(-t/mt)*i,p=Math.max(0,1-Math.abs(t-25)/15);for(let s=0;s<3;s++)a[s]=Re[s]*n+(je+Qt)*l+Jt[s]*p;return a}const re=[0,0,0];function $e(t,i,a,n=[0,0,0],l=40){const p=ge+t,s=i,u=Math.sqrt(Math.max(0,1-s*s)),c=p*s,d=c*c-(p*p-ge*ge);if(c<0&&d>=0)return n[0]=n[1]=n[2]=0,n;const C=-c+Math.sqrt(c*c-(p*p-Fe*Fe));let T=0,E=0,J=0;for(let B=0;B<l;B++){const L=B/l,f=(B+1)/l,N=(L+f)/2,R=C*N*N,U=C*(f*f-L*L),X=Math.hypot(u*R,p+s*R)-ge;ht(X,a,re),T+=re[0]*U,E+=re[1]*U,J+=re[2]*U}return n[0]=Math.exp(-T),n[1]=Math.exp(-E),n[2]=Math.exp(-J),n}const vt=[0,0,0];function Xt(t,i,a,n){const l=ge+Ae,p=l*t[1],s=-p+Math.sqrt(p*p-(l*l-Fe*Fe)),u=14,c=t[0]*i[0]+t[1]*i[1]+t[2]*i[2],d=3*(1+c*c)/(16*Math.PI),C=.8,T=C*C,E=3/(8*Math.PI)*((1-T)*(1+c*c))/((2+T)*Math.pow(1+T-2*C*c,1.5));let J=1,B=1,L=1;n[0]=n[1]=n[2]=0;for(let f=0;f<u;f++){const N=f/u,R=(f+1)/u,U=(N+R)/2,X=s*U*U,G=s*(R*R-N*N),le=t[0]*X,O=l+t[1]*X,Z=t[2]*X,me=Math.hypot(le,O,Z),ce=me-ge,_e=(le*i[0]+O*i[1]+Z*i[2])/me;$e(ce,_e,a,vt,14);const ye=Math.exp(-Math.max(ce,0)/dt),Ee=Math.exp(-Math.max(ce,0)/mt)*a;ht(ce,a,re);for(let K=0;K<3;K++){const Le=(Re[K]*ye*d+je*Ee*E)*vt[K]*G;n[K]+=(K===0?J:K===1?B:L)*Le}J*=Math.exp(-re[0]*G),B*=Math.exp(-re[1]*G),L*=Math.exp(-re[2]*G)}return n}const Zt=(()=>{const t=[[0,1,0,1]];for(let i=0;i<6;i++){const a=i/6*Math.PI*2;t.push([Math.cos(a)*.707,.707,Math.sin(a)*.707,1])}for(let i=0;i<8;i++){const a=(i/8+.06)*Math.PI*2,n=12*ae;t.push([Math.cos(a)*Math.cos(n),Math.sin(n),Math.sin(a)*Math.cos(n),1])}return t})();function Ye(t,i,a){const n=[t.x,t.y,t.z],l=[0,0,0];let p=0;a[0]=a[1]=a[2]=0;for(const s of Zt){Xt(s,n,i,l);const u=s[1]*s[3];p+=u;for(let c=0;c<3;c++)a[c]+=l[c]*u}for(let s=0;s<3;s++)a[s]=a[s]/p*1.45;return a}function gt(t,i,a=new o.Vector3){const n=t*ae,l=i*ae;return a.set(Math.sin(n)*Math.cos(l),Math.sin(l),-Math.cos(n)*Math.cos(l))}const De=Ke.footer.target.clone().sub(Ke.footer.pos),eo=Math.atan2(De.x,-De.z)/ae,to=Math.atan2(De.y,Math.hypot(De.x,De.z));function xt(t){const i=.68-.02*y(1,1.35,t);return(to+Math.atan(i*t*Math.tan(.5*Ke.footer.fov*ae)))/ae}const pe=(...t)=>new o.Color(...t),ne={sunAz:250,sunEl:15,sunColEl:15,sunE:10,lightMul:1,lightTint:pe(16777215),moonAz:40,moonEl:12,moonE:0,mie:2.6,fog:2,fogR:5.5,cumulus:0,cirrus:.74,cloudShift:0,cloudWarm:0,hazeD:18e-5,hazeH:45,hazeY:-14,hazeG:.72,skyMul:1,skyBg:1.22,skySat:1,horizonWarm:0,skyTint:pe(16777215),stars:0,glow:0,penumbra:1,env:1,probe:0,probeGain:.45,bounce:0,shaft:25e-5,shaftG:.62,shaftIso:.2,shaftSoft:.12,shaftDist:70,dust:.15,rays:0,win:0,lamps:0,cellar:0,wind:.35,exposure:1.1,gTemp:.06,gTint:0,gSat:1.04,gContrast:1,focus:60,fstop:16},yt={...ne,sunAz:250,sunEl:24,sunColEl:15,lightMul:.62,env:.03,probe:1,probeGain:.24,bounce:0,shaft:.19,shaftG:.62,shaftIso:.4,shaftSoft:.02,penumbra:.35,shaftDist:45,dust:.45,cellar:1,exposure:4.3,gTemp:-.072,gSat:.908,focus:9,fstop:5.6,windows:{sunAz:[.527,.831],sunEl:[.527,.831],env:[.488,.789],probe:[.488,.789],probeGain:[.488,.789],exposure:[.488,.873],shaft:[.646,.916],dust:[.646,.916],bounce:[.464,1],shaftG:[.464,1],shaftIso:[.464,1],shaftSoft:[.464,1],penumbra:[.464,1],shaftDist:[.464,1],focus:[.464,1],fstop:[.464,1],sunColEl:[.15,.6],cellar:[.1,.45],lightMul:[.62,.9]}},Qe={hazeD:36e-5,hazeH:110,hazeY:-35,mie:2.7,horizonWarm:.12,cumulus:.35,cirrus:.46},Je=[{...ne},{...ne},{...ne,...Qe,hazeD:51e-5,hazeY:-24,hazeH:84,mie:3.05,horizonWarm:.245,sunEl:17.5,sunColEl:15.8,lightMul:1.19,skyBg:1.56,gSat:1.11,skySat:1.08,skyTint:pe(1.012,1.008,1.035),cirrus:.71,cumulus:0,shaft:83e-6,env:1.04,penumbra:1.36,windows:{cumulus:[.91,1],cirrus:[.35,.89]}},{...ne,sunAz:116,sunEl:21,sunColEl:21,mie:2,fog:1.6,hazeD:24e-5,hazeY:-10,cirrus:.55,...Qe,hazeD:36e-5,hazeH:140,mie:2.6,horizonWarm:.1,shaft:14e-5,skyTint:pe(.97,1,1.04),dust:.22,wind:.22,exposure:1,gTemp:0,gSat:1,focus:4.6,fstop:4,windows:{sunAz:[.22,.78],sunEl:[.22,.78],sunColEl:[.22,.78]}},{...ne,sunEl:11,sunColEl:11,exposure:1.2,gTemp:.08,focus:12,fstop:11,...Qe,hazeD:42e-5,mie:2.9,horizonWarm:.16,shaft:17e-5},yt,{...yt,windows:{exposure:[.25,.9],focus:[.6,.95],fstop:[.6,.95]},dust:.35,shaft:.034,shaftSoft:.086,penumbra:.45,exposure:2.98,focus:1.69,fstop:4},{...ne,sunAz:231,sunEl:6.05,sunColEl:7.7,mie:2.07,fog:1.48,fogR:4.3,hazeD:36e-5,hazeH:110,hazeY:-28,hazeG:.49,skyTint:pe(1.012,1.055,1.17),env:1.34,skyBg:1.52,shaft:52e-6,rays:.13,cumulus:.32,cirrus:.58,cloudShift:6.5,cloudWarm:.49,horizonWarm:.22,lamps:.82,win:.38,exposure:1.26,penumbra:.79,gTemp:.009,gSat:1.06,gContrast:1.015,focus:2.62,fstop:10.7,windows:{sunAz:[.18,.96],sunEl:[.18,.96],sunColEl:[.18,.96],exposure:[.2,.97],env:[.18,.98],shaft:[.24,.98],dust:[.24,.98]}},{...ne,sunAz:262,sunEl:-15,sunColEl:-15,moonAz:eo,moonEl:xt(1),moonE:.69,mie:1.55,fog:1.9,fogR:8.3,hazeD:3e-4,hazeH:86,hazeY:-21,hazeG:.31,cirrus:.16,cumulus:0,lightTint:pe(.432,.72,1.18),skyTint:pe(.64,.82,1.25),skyBg:.99,skySat:.78,stars:1.57,glow:.35,shaft:12e-6,rays:0,win:1.29,lamps:.96,wind:.17,env:1.89,exposure:1.33,gTemp:-.041,gSat:.81,gContrast:.991,focus:80,fstop:16,windows:{moonAz:[0,.5],moonEl:[0,.5],moonE:[.51,.92],stars:[.56,.96],glow:[.45,1],win:[.2,.7]}}],Te=[0,0,0],ke=[0,0,0];function ze(t){t.sunDir=gt(t.sunAz,t.sunEl,t.sunDir||new o.Vector3),t.moonDir=gt(t.moonAz,t.moonEl,t.moonDir||new o.Vector3),$e(Ae,Math.sin((t.sunColEl??t.sunEl)*ae),t.mie,Te);const i=y(-1.2,2.5,t.sunEl)*t.sunE*(t.lightMul??1);$e(Ae,Math.sin(t.moonEl*ae),t.mie,ke);const a=y(-1.2,2.5,t.moonEl)*t.moonE,n=(.2126*Te[0]+.7152*Te[1]+.0722*Te[2])*i,p=(.2126*ke[0]+.7152*ke[1]+.0722*ke[2])*a>n,s=p?ke:Te,u=p?a:i,c=t.lightTint||{r:1,g:1,b:1},d=s[0]*u*c.r,C=s[1]*u*c.g,T=s[2]*u*c.b,E=Math.max(d,C,T,1e-6);return t.lightI=Math.max(d,C,T),(t.lightCol||=new o.Color).setRGB(d/E,C/E,T/E),(t.keyDir||=new o.Vector3).copy(p?t.moonDir:t.sunDir),t.keyIsMoon=p,t.illum=ro(t,d,C,T),t}const oo=[0,0,0],ao=[0,0,0],We=new Map;function wt(t,i,a){const n=`${t.x.toFixed(3)},${t.y.toFixed(3)},${t.z.toFixed(3)},${i.toFixed(2)}`;let l=We.get(n);return l||(l=Ye(t,i,[0,0,0]),We.size>600&&We.clear(),We.set(n,l)),a[0]=l[0],a[1]=l[1],a[2]=l[2],.2126*l[0]+.7152*l[1]+.0722*l[2]}function ro(t,i,a,n){const p=(.2126*i+.7152*a+.0722*n)*(.35+.65*Math.max(t.keyDir.y,0)),s=Math.PI*(wt(t.sunDir,t.mie,oo)*t.sunE+(t.moonE>0?wt(t.moonDir,t.mie,ao)*t.moonE:0))*t.skyMul;return p+s+1e-4}function Mt(t,i,a,n={}){const l=t.windows,p=i.windows;for(const s in t){if(s==="windows"||s==="sunDir"||s==="moonDir"||s==="keyDir"||s==="lightCol"||s==="lightI"||s==="keyIsMoon"||s==="illum")continue;const u=p&&p[s]||l&&l[s],c=u?y(u[0],u[1],a):a,d=t[s],C=i[s]??d;d&&d.isColor?(n[s]||=new o.Color).lerpColors(d,C,c):d&&d.isVector3?(n[s]||=new o.Vector3).lerpVectors(d,C,c):typeof d=="number"?n[s]=d+(C-d)*c:n[s]=c<.5?d:C}if(ze(n),a>0&&a<1&&t.illum&&i.illum&&n.autoExposure!==0){const s=p&&p.exposure||l&&l.exposure,u=s?y(s[0],s[1],a):a,c=Math.exp(Math.log(t.illum)+(Math.log(i.illum)-Math.log(t.illum))*u);n.exposure*=pt(Math.pow(c/n.illum,.8),.4,8)}return n}for(const t of Je)ze(t);const He=[[0,-.1,.84,1,-.7,.75,.55,7],[.18,-.09,.86,1,-.6,.8,.6,6],[.32,-.03,.98,1,-.3,.9,.8,3],[.5,.02,1.05,1.04,0,1,1,2],[.7,.07,.98,1.02,.5,1.25,1.45,0],[.9,.05,1.02,1,.2,1.1,1.15,-2],[1,0,1,1,0,1,1,0]],se=[],Xe=[[-22,-.5,0,.48,.09,1.45],[-18,-1,0,.39,.26,1.38],[-6,7,.66,.24,.53,1.04],[4,17,.49,.6,.9,1.13],[14,13,.11,.21,1.27,1.24],[6,3,.26,.34,.51,1.08],[0,0,.35,.46,0,1]];function Ao(t,i,a=1){if(!(a>0)||i>=.999)return t;let n=0;for(;n<He.length-2&&i>He[n+1][0];)n++;const l=He[n],p=He[n+1],s=y(l[0],p[0],i);for(let d=1;d<l.length;d++)se[d]=l[d]+(p[d]-l[d])*s;const u=d=>Xe[n][d]+(Xe[n+1][d]-Xe[n][d])*s,c=(1-y(.14,.41,i))*a;return t.skySat*=1+.067*c,t.skyTint.g*=1+.053*c,t.skyTint.b*=1+.08*c,t.sunAz+=u(0)*a,t.sunEl+=u(1)*a,t.cumulus+=(u(2)-t.cumulus)*a*(1-y(.9,1,i)),t.cirrus+=(u(3)-t.cirrus)*a*(1-y(.9,1,i)),t.cloudShift+=u(4)*a,t.skyBg*=1+(u(5)-1)*a,t.horizonWarm*=1-(1-y(.28,.9,i))*.79*a,t.gTemp+=se[1]*a,t.penumbra*=1+.79*c,t.gSat*=1+(se[2]-1)*a,t.exposure*=1+(se[3]-1)*a+.23*c,t.mie=Math.max(1.05,t.mie+se[4]*a),t.fog*=1+(se[5]-1)*a,t.hazeD*=1+(se[6]-1)*a+1.03*c,t.sunColEl=(t.sunColEl??t.sunEl)+(se[7]+.44*Math.max(0,u(1)))*a,ze(t)}const xe=`
#define A_PI 3.141592653589793
const float A_RG = 6360.0;
const float A_RT = 6460.0;
uniform float uMie;
void aMedium(float h, out vec3 rayS, out float mieS, out vec3 ext) {
  h = max(h, 0.0);
  float rd = exp(-h / 8.0);
  float md = exp(-h / 1.2) * uMie;
  float od = max(0.0, 1.0 - abs(h - 25.0) / 15.0);
  rayS = vec3(5.802e-3, 13.558e-3, 33.1e-3) * rd;
  mieS = 3.996e-3 * md;
  ext = rayS + vec3(mieS + 4.40e-3 * md) + vec3(0.650e-3, 1.881e-3, 0.085e-3) * od;
}
float aRaySphere(vec3 ro, vec3 rd, float r) {
  float b = dot(ro, rd), c = dot(ro, ro) - r * r;
  if (c > 0.0 && b > 0.0) return -1.0;
  float d = b * b - c;
  if (d < 0.0) return -1.0;
  if (c < 0.0) return -b + sqrt(d);
  return -b - sqrt(d);
}
float aMiePhase(float c) {
  const float g = 0.8; float g2 = g * g;
  return 3.0 / (8.0 * A_PI) * ((1.0 - g2) * (1.0 + c * c)) / ((2.0 + g2) * pow(1.0 + g2 - 2.0 * g * c, 1.5));
}
float aRayPhase(float c) { return 3.0 * (1.0 + c * c) / (16.0 * A_PI); }
vec2 aLutUv(vec3 pos, vec3 dir) {
  float h = length(pos);
  float c = dot(dir, pos / h);
  return vec2(0.5 + 0.5 * c, clamp((h - A_RG) / (A_RT - A_RG), 0.0, 1.0));
}
`,no=`
${xe}
uniform vec2 uRes;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float c = 2.0 * uv.x - 1.0;
  float h = mix(A_RG + 0.01, A_RT - 0.01, uv.y);
  vec3 pos = vec3(0.0, h, 0.0);
  vec3 dir = normalize(vec3(sqrt(max(0.0, 1.0 - c * c)), c, 0.0));
  if (aRaySphere(pos, dir, A_RG) > 0.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  float tT = aRaySphere(pos, dir, A_RT);
  vec3 od = vec3(0.0);
  for (int i = 0; i < 48; i++) {
    float x0 = float(i) / 48.0, x1 = float(i + 1) / 48.0, xm = 0.5 * (x0 + x1);
    float t = tT * xm * xm, dt = tT * (x1 * x1 - x0 * x0);
    vec3 rs; float ms; vec3 e; aMedium(length(pos + dir * t) - A_RG, rs, ms, e);
    od += e * dt;
  }
  gl_FragColor = vec4(exp(-od), 1.0);
}`,qe=`
uniform sampler2D tTrans;
uniform sampler2D tMS;
vec3 aTrans(vec3 pos, vec3 dir) { return texture2D(tTrans, aLutUv(pos, dir)).rgb; }
vec3 aMS(vec3 pos, vec3 dir) { return texture2D(tMS, aLutUv(pos, dir)).rgb; }
`,so=`
${xe}
uniform sampler2D tTrans;
vec3 aTrans(vec3 pos, vec3 dir) { return texture2D(tTrans, aLutUv(pos, dir)).rgb; }
uniform vec2 uRes;
uniform float uGroundAlbedo;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float sc = 2.0 * uv.x - 1.0;
  float h = mix(A_RG + 0.01, A_RT - 0.01, uv.y);
  vec3 pos = vec3(0.0, h, 0.0);
  vec3 sunDir = normalize(vec3(0.0, sc, -sqrt(max(0.0, 1.0 - sc * sc))));
  vec3 lumTotal = vec3(0.0), fms = vec3(0.0);
  const int SQ = 8;
  for (int i = 0; i < SQ; i++) for (int j = 0; j < SQ; j++) {
    float th = 2.0 * A_PI * (float(i) + 0.5) / float(SQ);
    float ph = acos(clamp(1.0 - 2.0 * (float(j) + 0.5) / float(SQ), -1.0, 1.0));
    vec3 rd = vec3(cos(th) * sin(ph), cos(ph), sin(th) * sin(ph));
    float tA = aRaySphere(pos, rd, A_RT), tG = aRaySphere(pos, rd, A_RG);
    float tMax = tG > 0.0 ? tG : tA;
    float ct = dot(rd, sunDir);
    float mP = aMiePhase(ct), rP = aRayPhase(ct);
    vec3 lum = vec3(0.0), lumF = vec3(0.0), T = vec3(1.0);
    float t = 0.0;
    for (int s = 0; s < 20; s++) {
      float nt = ((float(s) + 0.3) / 20.0) * tMax; float dt = nt - t; t = nt;
      vec3 p = pos + t * rd;
      vec3 rs; float ms; vec3 ext; aMedium(length(p) - A_RG, rs, ms, ext);
      vec3 sT = exp(-dt * ext);
      vec3 scat = rs + vec3(ms);
      lumF += T * (scat - scat * sT) / ext;
      vec3 inS = (rs * rP + ms * mP) * aTrans(p, sunDir);
      lum += T * (inS - inS * sT) / ext;
      T *= sT;
    }
    if (tG > 0.0 && dot(pos, sunDir) > 0.0) {
      vec3 hp = normalize(pos + tG * rd) * A_RG;
      lum += T * uGroundAlbedo * aTrans(hp, sunDir) * max(dot(normalize(hp), sunDir), 0.0);
    }
    fms += lumF / float(SQ * SQ);
    lumTotal += lum / float(SQ * SQ);
  }
  gl_FragColor = vec4(lumTotal / (1.0 - fms), 1.0);
}`,io=`
${xe}${qe}
uniform vec2 uRes;
uniform vec3 uLightDir;
uniform float uAltKm;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float az = (uv.x - 0.5) * 2.0 * A_PI;
  float adjV;
  if (uv.y < 0.5) { float co = 1.0 - 2.0 * uv.y; adjV = -co * co; } else { float co = uv.y * 2.0 - 1.0; adjV = co * co; }
  float h = A_RG + uAltKm;
  float horizon = acos(clamp(sqrt(h * h - A_RG * A_RG) / h, -1.0, 1.0)) - 0.5 * A_PI;
  float alt = adjV * 0.5 * A_PI - horizon;
  float ca = cos(alt);
  vec3 rd = vec3(ca * sin(az), sin(alt), -ca * cos(az));
  float sunAlt = 0.5 * A_PI - acos(clamp(uLightDir.y, -1.0, 1.0));
  vec3 sunDir = vec3(0.0, sin(sunAlt), -cos(sunAlt));
  vec3 pos = vec3(0.0, h, 0.0);
  float tA = aRaySphere(pos, rd, A_RT), tG = aRaySphere(pos, rd, A_RG);
  float tMax = tG > 0.0 ? tG : tA;
  float ct = dot(rd, sunDir);
  float mP = aMiePhase(ct), rP = aRayPhase(ct);
  vec3 lum = vec3(0.0), T = vec3(1.0);
  float t = 0.0;
  for (int i = 0; i < 40; i++) {
    float x = (float(i) + 0.5) / 40.0;
    float nt = tMax * x * x; float dt = nt - t; t = nt;
    vec3 p = pos + t * rd;
    vec3 rs; float ms; vec3 ext; aMedium(length(p) - A_RG, rs, ms, ext);
    vec3 sT = exp(-dt * ext);
    vec3 sunT = aTrans(p, sunDir);
    vec3 psi = aMS(p, sunDir);
    vec3 inS = rs * (rP * sunT + psi) + ms * (mP * sunT + psi);
    lum += T * (inS - inS * sT) / ext;
    T *= sT;
  }
  gl_FragColor = vec4(lum, 1.0);
}`,Ze=`
uniform float uAltKm;
vec3 aSkyLUT(sampler2D lut, vec3 dir, vec3 lightDir) {
  float h = A_RG + uAltKm;
  float horizon = acos(clamp(sqrt(h * h - A_RG * A_RG) / h, -1.0, 1.0));
  float altA = horizon - acos(clamp(dir.y, -1.0, 1.0));
  float az = 0.0;
  if (abs(altA) < 0.5 * A_PI - 1e-4) {
    vec3 up = vec3(0.0, 1.0, 0.0);
    vec3 right = cross(lightDir, up);
    vec3 fwd = cross(up, right);
    vec3 pr = dir - up * dir.y;
    az = atan(dot(pr, right), dot(pr, fwd)) + A_PI;
  }
  float v = 0.5 + 0.5 * sign(altA) * sqrt(abs(altA) * 2.0 / A_PI);
  return texture2D(lut, vec2(az / (2.0 * A_PI), v)).rgb;
}
uniform sampler2D tSkySun;
uniform sampler2D tSkyMoon;
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform float uSunE;
uniform float uMoonE;
uniform float uSkyMul;
uniform vec3 uSkyTint;
uniform float uStars;
uniform vec3 uGlow;
uniform float uHorizonWarm;
vec3 aSkyRadiance(vec3 dir) {
  vec3 c = aSkyLUT(tSkySun, dir, uSunDir) * uSunE;
  if (uHorizonWarm > 0.0) {
    float toward = max(dot(normalize(dir.xz + 1e-5), normalize(uSunDir.xz + 1e-5)), 0.0);
    c += aTrans(vec3(0.0, A_RG + uAltKm, 0.0), uSunDir) * uSunE * uHorizonWarm * exp(-max(dir.y, 0.0) * 5.5) * (0.55 + 0.45 * toward);
  }
  if (uMoonE > 0.0) c += aSkyLUT(tSkyMoon, dir, uMoonDir) * uMoonE;
  float hz = exp(-max(dir.y, 0.0) * 14.0) * (0.55 + 0.45 * dot(normalize(dir.xz + 1e-5), normalize(vec2(-0.3, 1.0))));
  c += uGlow * hz;
  return c * uSkyMul * uSkyTint;
}
uniform float uCumulus;
uniform float uCirrus;
uniform vec2 uCloudDrift;
uniform vec3 uCloudWarm;
float cHash(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float cNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(cHash(i), cHash(i + vec2(1.0, 0.0)), u.x), mix(cHash(i + vec2(0.0, 1.0)), cHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
const mat2 cRot = mat2(1.6, 1.2, -1.2, 1.6);
float cFbm(vec2 p, int oct, float fp) {
  float s = 0.0, a = 0.5, n = 0.0, f = 1.0;
  for (int i = 0; i < 6; i++) {
    if (i >= oct) break;
    float w = 1.0 - smoothstep(0.25, 0.6, fp * f);
    s += a * mix(0.5, cNoise(p), w); n += a;
    p = cRot * p + vec2(3.1, 1.7); a *= 0.5; f *= 2.0;
  }
  return s / n;
}
float cCumulusM(vec2 q, float fp, int oct) {
  float field = cFbm(q * 0.09 + 21.0, 2, fp * 0.09);
  float base = cFbm(q, 3, fp) + (field - 0.5) * 0.22 - mix(0.86, 0.6, uCumulus);
  if (oct <= 0) return base + 0.06;
  if (base < -0.12) return -1.0;
  float bil = 1.0 - abs(2.0 * cFbm(q * 2.7 + 11.0, max(oct - 2, 1), fp * 2.7) - 1.0);
  return base + 0.14 * (bil - 0.6);
}
float cCumulus(vec2 q, float fp, int oct) {
  float m = cCumulusM(q, fp, oct);
  return smoothstep(0.0, 0.075, m) * (0.55 + 0.45 * smoothstep(0.0, 0.22, m));
}
float cCirrus(vec2 q, float fp) {
  float sheet = cFbm(q * 0.5 + 13.0, 3, fp * 0.5);
  float cover = smoothstep(mix(0.7, 0.46, uCirrus), mix(0.92, 0.74, uCirrus), sheet);
  if (cover <= 0.0) return 0.0;
  vec2 wq = vec2(q.x * 0.9 + q.y * 0.44, -q.x * 0.44 + q.y * 0.9);
  float fib = cFbm(wq * vec2(1.1, 4.5) + vec2(cFbm(q * 1.4, 2, fp * 1.4) * 1.8, 0.0), 5, fp * 4.5);
  float cell = 1.0 - abs(2.0 * cFbm(q * 3.6 + 3.0, 4, fp * 3.6) - 1.0);
  float tex = mix(fib, cell * 0.9, smoothstep(0.42, 0.68, cFbm(q * 0.7 + 7.0, 2, fp * 0.7)));
  vec2 filament=wq*vec2(3.,28.)+vec2(0.,1.34*fib);
  float strand=cFbm(filament,3,fp*21.);
  return cover * smoothstep(.38,.85,tex*.68+cover*.23+.39*(strand-.34));
}
float cHG(float c, float g) { float g2 = g * g; return (1.0 - g2) / (12.566371 * pow(max(1.0 + g2 - 2.0 * g * c, 1e-4), 1.5)); }
vec4 aClouds(vec3 dir, vec3 sky, float pixAng, bool highOnly) {
  if (dir.y <= 0.0 || (uCumulus <= 0.0 && uCirrus <= 0.0)) return vec4(0.0);
  vec3 ro = vec3(0.0, A_RG + uAltKm, 0.0);
  vec3 zen = aSkyRadiance(vec3(0.0, 1.0, 0.0));
  vec4 acc = vec4(0.0);
  for (int L = 0; L < 2; L++) {
    float amt = L == 0 ? uCirrus : uCumulus;
    if (amt <= 0.0 || (highOnly && L == 1)) continue;
    float alt = L == 0 ? 7.2 : 1.9;
    float sc = L == 0 ? 0.12 : 0.58;
    float t = aRaySphere(ro, dir, A_RG + alt);
    if (t <= 0.0) continue;
    vec3 p = ro + dir * t;
    vec2 q = (p.xz + uCloudDrift * (L == 0 ? 1.7 : 1.0)) * sc + (L == 0 ? vec2(41.0, -17.0) : vec2(0.0));
    float fp = sc * t * pixAng / max(dir.y, 0.02);
    float d = L == 0 ? cCirrus(q, fp) * amt : cCumulus(q, fp, 5);
    if (d <= 0.002) continue;
    vec3 lit = vec3(0.0);
    for (int k = 0; k < 2; k++) {
      vec3 Ld = k == 0 ? uSunDir : uMoonDir;
      float E = k == 0 ? uSunE : uMoonE;
      if (E <= 0.0 || Ld.y < -0.15) continue;
      float self = 1.0;
      if (L == 1) {
        vec2 o = normalize(Ld.xz + 1e-5) * 0.5;
        float ds = 0.5 * (cCumulus(q + o * 0.45, fp * 2.0, 3) + cCumulus(q + o, fp * 2.0, 3));
        self = exp(-ds * 2.6);
      }
      float mu = dot(dir, Ld);
      float ph = L == 0 ? 0.075 + 1.35 * cHG(mu, 0.7) + 0.06 * cHG(mu, -0.25) : 0.15 + 1.05 * cHG(mu, 0.75) + 0.1 * cHG(mu, -0.3);
      if (L == 0) self = mix(1.0, exp(-d * 1.6), 0.7);
      float powder = L == 1 ? 1.0 - 0.55 * exp(-d * 4.0) : 1.0;
      lit += aTrans(p, Ld) * E * ph * self * powder * (k == 0 ? uCloudWarm : vec3(1.0));
    }
    vec3 amb = zen * (L == 0 ? 1.1 - 0.45 * d : mix(1.2, 0.42, d)) + vec3(0.012, 0.009, 0.006) * uSunE * max(uSunDir.y, 0.0) * float(L);
    vec3 cc = lit + amb;
    float a = L == 0 ? d * 0.75 * smoothstep(0.1, 0.4, dir.y) : smoothstep(0.0, 0.35, d);
    float hz = 1.0 - exp(-t / (L == 0 ? 120.0 : 55.0));
    cc = mix(cc, sky, hz);
    a *= 1.0 - smoothstep(0.7, 1.0, hz);
    acc.rgb = cc * a + acc.rgb * (1.0 - a);
    acc.a = a + acc.a * (1.0 - a);
  }
  return acc;
}
`,lo=`
varying vec3 vDir;
varying vec4 vClip;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  vClip = p;
  gl_Position = p.xyww;
}`,co=`
${xe}${qe}${Ze}
varying vec3 vDir;
varying vec4 vClip;
uniform sampler2D tCumulus;
uniform float uCloudRT;
uniform float uDiscMax;
uniform float uMoonRadius;
uniform float uTime;
uniform float uSkyBg;
uniform float uSkySat;
uniform float uRidgeWeight;
vec3 valleySky(vec3 sky, vec3 dir, float pixel, float sunCos, float moonCos, out float occultation) {
  occultation=0.;
  if (uRidgeWeight<=0. || dir.y>.245 || dir.y<-.02) return sky;
  vec2 q=normalize(dir.xz);
  float haze=uRidgeWeight*(1.-smoothstep(.84,.997,sunCos));
  if(uMoonE>0.) haze*=1.-smoothstep(.985,.999,moonCos);
  float crest=.127+.082*cFbm(6.2*q+vec2(2.7,18.1),5,6.2*pixel)
    +.019*sin(6.*q.x+4.*q.y)-.011*abs(sin(12.*q.x-4.*q.y))
    +.007*(cFbm(q*76.,3,76.*pixel)-.5);
  float valley=max(0.,crest-dir.y);
  float slope=cFbm(10.*q+vec2(.9,17.6)+valley*4.,4,10.*pixel);
  float gullies=cNoise(41.*q+vec2(20.,8.)*valley);
  vec3 chalk=mix(vec3(.79,.84,.94),vec3(.58,.68,.82),.78*slope+.22*gullies);
  vec3 farHill=mix(chalk,vec3(1.),.62*smoothstep(0.,.085,valley));
  float farCover=1.-smoothstep(crest-1.18*pixel,crest+1.18*pixel,dir.y);
  float grove=smoothstep(.36,.71,cNoise(q*52.));
  float tops=.25*cNoise(q*174.)+.76*cNoise(q*417.)+.40*cNoise(q*711.);
  float spine=.086+.082*cFbm(8.1*q+vec2(61.,.8),5,8.1*pixel)
    +.009*sin(17.*q.x+14.*q.y)+grove*(.003+.005*tops);
  float drop=max(0.,spine-dir.y);
  float scrub=cFbm(q*vec2(93.,101.)+drop*44.,3,100.*pixel);
  float facet=cNoise(32.*q+vec2(3.,5.)*scrub*.22+drop*11.);
  vec3 shoulder=mix(vec3(.35,.444,.57),vec3(.67,.71,.75),.55*scrub+.45*facet);
  shoulder*=1.-.105*grove*(1.-smoothstep(.0,.016,drop));
  float cover=(1.-smoothstep(spine-pixel,spine+pixel,dir.y))*(1.-.64*smoothstep(0.,.072,drop));
  vec3 layers=mix(vec3(1.),farHill,farCover);
  occultation=max(farCover, 1.-smoothstep(spine-pixel,spine+pixel,dir.y));
  return sky*mix(vec3(1.),mix(layers,layers*shoulder,cover),haze);
}
float aHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
vec3 aStarField(vec3 dir, float pixel) {
  vec3 p = dir * 220.;
  vec3 cell = floor(p);
  float h = aHash(cell);
  if (h < .879) return vec3(0.);
  vec3 sp = vec3(aHash(cell + 1.7), aHash(cell + 3.1), aHash(cell + 7.3)) * .56 + .22;
  vec3 delta = fract(p) - sp;
  float d2 = dot(delta,delta);
  if(d2>.0484) return vec3(0.);
  float mass = pow(aHash(cell+11.),5.);
  float rate = 1.14 + 2.16*aHash(cell+5.);
  float phase = uTime*rate + 98.*h;
  float twinkle = .74 + .30*sin(phase) + .18*sin(1.74*phase+11.*h);
  float glint = mass*pow(max(0.,sin(.59*phase)),8.);
  float size = .115+.059*mass;
  float footprint = min(.1,pixel*39.);
  float radius2 = size*size + footprint*footprint;
  float core = exp2(-2.*d2/radius2) * size*size/radius2;
  core *= 1.-smoothstep(.031,.0484,d2);
  vec3 tint = mix(vec3(1.,.89,.76),vec3(.81,.90,1.12),aHash(cell+9.));
  return tint*core*(.72+9.2*mass)*(twinkle+1.08*glint);
}
void main() {
  vec3 dir = normalize(vDir);
  float pixAng = length(fwidth(dir));
  vec3 pos = vec3(0.0, A_RG + uAltKm, 0.0);
  vec3 col;
  if (dir.y > -0.002) col = aSkyRadiance(dir);
  else col = aSkyRadiance(normalize(vec3(dir.x, 0.0, dir.z))) * mix(1.0, 0.55, smoothstep(0.0, 0.12, -dir.y));
  float cs = dot(dir, uSunDir);
  const float SR = 0.00467;
  if (cs > cos(SR * 2.0)) {
    float r = acos(min(cs, 1.0)) / SR;
    float aa = max(fwidth(r), 0.02);
    float edge = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, r);
    float mu = sqrt(max(0.0, 1.0 - min(r * r, 1.0)));
    float limb = 1.0 - 0.6 * (1.0 - mu) - 0.15 * (1.0 - mu) * (1.0 - mu);
    vec3 disc = uSunE * aTrans(pos, dir) / (A_PI * SR * SR) * limb * edge;
    float m = max(max(disc.r, disc.g), disc.b);
    col += disc * min(1.0, uDiscMax / max(m, 1e-6));
  }
  float cm = dot(dir, uMoonDir);
  if (uMoonE > 0. && cm>.79) {
    vec3 travel = dir - uMoonDir;
    float d2 = dot(travel,travel);
    float halo = .21*exp(-d2*498.) + .054*exp(-d2*35.);
    col += uMoonE*vec3(.58,.74,1.)*halo;
    if(d2 < 4.*uMoonRadius*uMoonRadius) {
      vec3 east = normalize(cross(uMoonDir,vec3(0.,1.,0.)));
      vec3 north = cross(east,uMoonDir);
      vec2 uv = vec2(dot(east,travel),dot(north,travel))/uMoonRadius;
      float r = length(uv);
      float aa = clamp(.46*pixAng/uMoonRadius,.025,.19);
      float edge = 1.-smoothstep(1.-aa,1.+aa,r);
      float relief = cFbm(uv*2.6 + vec2(3.3,8.7),4,pixAng*1.5/uMoonRadius);
      vec2 basin = uv+vec2(.34,-.18);
      float sea = 1.-smoothstep(.016,.24,dot(basin,basin)+.23*(relief-.5));
      float maria = .39+.61*smoothstep(.24,.64,relief)-.22*sea;
      float limb = sqrt(max(0.,1.-r*r));
      vec3 albedo = vec3(.94,1.10,1.34)*maria*(.53+.62*limb+.21*uv.x);
      col += 7.9*uMoonE*aTrans(pos,dir)*albedo*edge;
    }
  }
  float openSky=1.;
  if (uCloudRT < 0.5) { vec4 cl = aClouds(dir, col, pixAng, false); openSky=1.-cl.a; col = col * openSky + cl.rgb; }
  else {
    vec4 cu = texture2D(tCumulus, vClip.xy / vClip.w * 0.5 + 0.5);
    openSky=1.-cu.a; col = col * openSky + cu.rgb;
  }
  if(uMoonE>.001 && dir.y>.01){
    vec2 uv=vec2(dot(dir,normalize(cross(uMoonDir,vec3(0.,1.,0.)))),dir.y-uMoonDir.y);
    uv.x -= uTime*.0014;
    float w=cFbm(uv*vec2(5.,21.)+vec2(1.8,uTime*.00085),3,pixAng*17.);
    float ice=cFbm(uv*vec2(31.,137.)+vec2(.004*uTime,w*2.),4,pixAng*72.);
    float y=uv.y+.032+.055*uv.x+.092*(w-.5);
    float veil=(1.-smoothstep(.0,.046,abs(y)))*smoothstep(.31,.79,ice+.33*(w-.45));
    float forward=exp(-max(0.,1.-cm)*57.);
    float mist=0.;
    if(dir.y<.25) {
      vec2 low=vec2(uv.x+.0006*uTime,dir.y);
      float bank=cFbm(low*vec2(9.,70.)+vec2(5.,2.6*w),3,pixAng*46.);
      mist=smoothstep(.30,.77,bank)*(1.-smoothstep(.0,.088,abs(dir.y-.148+.052*(w-.5))));
    }
    float cover = (.34*veil+.28*mist)*(1.-smoothstep(.99945,.99983,cm));
    openSky*=1.-cover;
    col*=1.-cover;
    col+=vec3(.71,.83,1.)*uMoonE*(veil*(.007+.194*forward)+mist*(.027+.052*forward));
  }
  col = mix(vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), col, uSkySat);
  float occultation;
  col = valleySky(col,dir,pixAng,cs,cm,occultation);
  if (uStars>0. && dir.y>0. && occultation<1.) {
    vec3 path = aTrans(pos,dir);
    vec3 stars = aStarField(dir,pixAng) * uStars * .14
      * mix(path,vec3(.29*path.r+.71*path.g),.69*smoothstep(.11,.26,dir.y));
    stars *= 1.-smoothstep(.995,.9995,cm);
    col += mix(vec3(dot(stars,vec3(.2126,.7152,.0722))),stars,uSkySat)*openSky*(1.-occultation);
  }
  gl_FragColor = vec4(col * uSkyBg, 1.0);
}`,uo=`
${xe}${qe}${Ze}
varying vec2 vUv;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform float uPixAng;
const float CB = 2.1, CT = 2.72;
float cIgn(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float cV(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float n = i.x + i.y * 57.0 + i.z * 113.0;
  vec4 h = fract(sin(vec4(n, n + 1.0, n + 57.0, n + 58.0)) * 43758.5453);
  vec4 g = fract(sin(vec4(n + 113.0, n + 114.0, n + 170.0, n + 171.0)) * 43758.5453);
  vec4 a = mix(h, g, f.z);
  return mix(mix(a.x, a.y, f.x), mix(a.z, a.w, f.x), f.y);
}
float cuIn(vec3 p, float fp, int oct) {
  float h = (length(p) - A_RG - CB) / (CT - CB);
  if (h < 0.0 || h > 1.0) return 0.0;
  vec2 q = (p.xz + uCloudDrift) * vec2(0.52,0.88); q.x+=h*0.34;
  float m = cCumulusM(q, fp, oct);
  if (m <= -0.05) return 0.0;
  float top = sqrt(clamp(m / 0.8, 0.0, 1.0)) * 1.15;
  if (oct > 3) top += 0.11 * (cV(vec3(q * 3.1, h * 5.0) + vec3(0.0, uCloudDrift.x * 0.2, 0.0)) - 0.5) * smoothstep(-0.05, 0.05, m);
  return smoothstep(h - 0.12, h + 0.15, top) * smoothstep(0.0, 0.13, h) * smoothstep(-0.05, 0.09, m);
}
void main() {
  vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec3 dir = normalize(mat3(uCamWorld) * (v.xyz / v.w));
  if (dir.y <= 0.003) { gl_FragColor = vec4(0.0); return; }
  vec3 sky = aSkyRadiance(dir), zen = aSkyRadiance(vec3(0.0, 1.0, 0.0));
  vec4 hi = aClouds(dir, sky, uPixAng, true);
  if (uCumulus <= 0.0) { gl_FragColor = hi; return; }
  vec3 ro = vec3(0.0, A_RG + uAltKm, 0.0);
  float t0 = aRaySphere(ro, dir, A_RG + CB), t1 = min(aRaySphere(ro, dir, A_RG + CT), t0 + 5.0);
  const int N = 20;
  float dt = (t1 - t0) / float(N), j = cIgn(gl_FragCoord.xy);
  vec3 acc = vec3(0.0); float T = 1.0;
  for (int i = 0; i < N; i++) {
    float t = t0 + (float(i) + j) * dt;
    vec3 p = ro + dir * t;
    float fp = 0.85 * t * uPixAng / max(dir.y, 0.02);
    if (cuIn(p, fp * 2.0, 0) <= 0.0) continue;
    float dIn = cuIn(p, fp, 5);
    if (dIn <= 0.002) continue;
    float h = (length(p) - A_RG - CB) / (CT - CB);
    float a = 1.0 - exp(-dIn * 5.5 * dt);
    vec3 lit = vec3(0.0);
    for (int k = 0; k < 2; k++) {
      vec3 Ld = k == 0 ? uSunDir : uMoonDir;
      float E = k == 0 ? uSunE : uMoonE;
      if (E <= 0.0 || Ld.y < -0.15) continue;
      float od = cuIn(p + Ld * 0.15, fp * 2.0, 3) * 0.15 + cuIn(p + Ld * 0.45, fp * 3.0, 0) * 0.3;
      float tl = mix(0.48,1.0,exp(-od*5.0));
      float mu = dot(dir, Ld);
      float ph = 0.085 + 0.52 * cHG(mu, 0.68) + 0.1 * cHG(mu, -0.3);
      float powder = 1.0 - 0.6 * exp(-dIn * 3.0);
      lit += aTrans(p, Ld) * E * ph * tl * powder * (k == 0 ? uCloudWarm : vec3(1.0));
    }
    vec3 amb = zen * mix(0.3, 1.0, h) + vec3(0.010, 0.0075, 0.005) * uSunE * max(uSunDir.y, 0.0) * (1.0 - h);
    acc += T * a * (lit + amb);
    T *= 1.0 - a;
    if (T < 0.02) break;
  }
  float weight = smoothstep(.025,.16,uCumulus);
  float alpha = (1.0 - T)*weight;
  acc *= weight;
  float hz = 1.0 - exp(-t0 / 52.0);
  acc = mix(acc, sky * alpha, 0.47+0.53*hz);
  alpha *= 1.0 - smoothstep(0.72, 1.0, hz);
  acc *= 1.0 - smoothstep(0.72, 1.0, hz);
  gl_FragColor = vec4(acc + hi.rgb * (1.0 - alpha), alpha + hi.a * (1.0 - alpha));
}`,fo=`
${xe}${qe}${Ze}
varying vec2 vUv;
uniform vec3 uKeyE;
uniform vec3 uKeyDir;
uniform vec3 uGroundAlb;
uniform float uEnvMul;
vec3 skyIrradiance() {
  vec3 s = vec3(0.0); float w = 0.0;
  for (int i = 0; i < 12; i++) {
    float a = float(i) * 2.39996;
    float e = (float(i) + 0.5) / 12.0;
    float y = sqrt(e);
    float r = sqrt(1.0 - y * y);
    s += aSkyRadiance(vec3(cos(a) * r, y, sin(a) * r));
    w += 1.0;
  }
  return A_PI * s / w;
}
void main() {
  float phi = (vUv.x - 0.5) * 2.0 * A_PI;
  float th = (vUv.y - 0.5) * A_PI;
  vec3 dir = vec3(cos(th) * cos(phi), sin(th), cos(th) * sin(phi));
  vec3 col;
  if (dir.y > 0.0) { col = aSkyRadiance(dir); vec4 cl = aClouds(dir, col, 0.0062, false); col = col * (1.0 - cl.a) + cl.rgb; }
  else {
    vec3 hor = aSkyRadiance(normalize(vec3(dir.x, 0.002, dir.z)));
    vec3 ground = uGroundAlb / A_PI * (uKeyE * max(uKeyDir.y, 0.0) * 0.75 + skyIrradiance());
    col = mix(hor, ground, smoothstep(0.0, 0.16, -dir.y));
  }
  gl_FragColor = vec4(col * uEnvMul, 1.0);
}`,po="varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",mo=`varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uStep;
void main() { gl_FragColor = texture2D(tSrc, vUv) * 0.5 + (texture2D(tSrc, vUv + uStep) + texture2D(tSrc, vUv - uStep)) * 0.25; }`,ho=`varying vec2 vUv; uniform sampler2D tA; uniform sampler2D tB; uniform float uW; uniform float uGainB;
void main() { gl_FragColor = mix(texture2D(tA, vUv), texture2D(tB, vUv) * uGainB, uW); }`,et=3,vo=`
uniform vec3 apSunDir;
uniform vec3 apSunE;
uniform vec3 apAmb;
uniform vec3 apBetaR;
uniform float apBetaM;
uniform vec4 apHaze;
uniform vec2 apNight;
varying vec3 vApRel;
float apHG(float c, float g) { float g2 = g * g; return (1.0 - g2) / (12.566371 * pow(max(1.0 + g2 - 2.0 * g * c, 1e-4), 1.5)); }
void apFog(inout vec3 col, vec3 rel, bool additive) {
  float d = length(rel);
  if (d < 1e-3) return;
  vec3 v = rel / d;
  float Hh = apHaze.y;
  float a = exp(clamp(-(cameraPosition.y - apHaze.z) / Hh, -40.0, 2.0));
  float k = v.y * d / Hh;
  float f = abs(k) > 1e-3 ? (1.0 - exp(-clamp(k, -30.0, 60.0))) / k : 1.0 - 0.5 * k;
  float tauH = apHaze.x * a * d * f;
  vec3 tauR = apBetaR * d;
  float tauM = apBetaM * d + tauH;
  vec3 tauE = tauR + vec3(tauM * 1.11);
  vec3 T = exp(-tauE);
  if (additive) { col *= T; return; }
  float mu = dot(v, apSunDir);
  float pR = 0.0596831 * (1.0 + mu * mu);
  float pM = mix(apHG(mu, apHaze.w), apHG(mu, -0.2), 0.12);
  vec3 L = (tauR * (pR * apSunE + apAmb) + tauM * (pM * apSunE + apAmb)) * (1.0 - T) / max(tauE, vec3(1e-6));
  if(apNight.x>.001){
    vec3 pt=cameraPosition+rel;
    pt.y-=apNight.y;
    vec3 delta=vec3(max(abs(pt.x)-11.,0.),pt.y-2.5,pt.z+118.);
    vec3 door=vec3(pt.x-14.5,pt.y-2.,pt.z+118.);
    vec3 tree=vec3(pt.x+16.3,pt.y-3.,pt.z+114.);
    float indirect=.036/(1.+.25*dot(delta,delta))+.116/(1.+.35*dot(door,door))+.089/(1.+.12*dot(tree,tree));
    vec3 e=vec3(pt.x-16.,pt.y-3.,pt.z+112.);
    indirect+=.065/(1.+.152*dot(e,e));
    col+=apNight.x*(vec3(.001,.0024,.005)*smoothstep(12.,115.,d)+vec3(1.,.46,.157)*indirect);
    float valley=exp(-max(0.,pt.y+44.)*.017);
    L+=apNight.x*vec3(.014,.024,.043)*(.81+.61*valley)*(1.-exp(-d*.00122));
  }
  col = col * T + L;
}
`,Ue=jt,go=(()=>{const t=Number(typeof location<"u"?new URLSearchParams(location.search).get("pcfjit"):NaN);return Number.isFinite(t)?t:0})(),xo=`
#define AP_CASCADES ${et}
#define AP_JIT ${go.toFixed(4)}
#if defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS >= AP_CASCADES )
uniform vec4 apCsmRad;
uniform float apCsmBand;
uniform vec4 apCsmUvM;
uniform vec4 apCsmDepth;
uniform float apSunTan;
const vec2 apPoisson[12] = vec2[12](
  vec2(-0.326, -0.406), vec2(-0.840, -0.074), vec2(-0.696, 0.457), vec2(-0.203, 0.621),
  vec2(0.962, -0.195), vec2(0.473, -0.480), vec2(0.519, 0.767), vec2(0.185, -0.893),
  vec2(0.507, 0.064), vec2(0.896, 0.412), vec2(-0.322, -0.933), vec2(-0.792, -0.598));
float apIGN(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float apPCF(sampler2D map, vec3 c, float rad, float uvm, float drange) {
  float sr = max(rad, 0.3 * uvm);
  vec2 q = c.xy / max(sr, 1e-6);
  float a = 3.14159 * sin(q.x * 0.45 + 2.0 * sin(q.y * 0.37)) + (apIGN(gl_FragCoord.xy) - 0.5) * AP_JIT;
  float sa = sin(a), ca = cos(a);
  mat2 R = mat2(ca, sa, -sa, ca);
  float bs = 0.0, bn = 0.0;
  float d0 = unpackRGBAToDepth(textureLod(map, c.xy, 0.0));
  if (d0 < c.z) { bs += d0; bn += 1.0; }
  for (int k = 0; k < 6; k++) {
    float d = unpackRGBAToDepth(textureLod(map, c.xy + R * apPoisson[k * 2 + 1] * sr, 0.0));
    if (d < c.z) { bs += d; bn += 1.0; }
  }
  if (bn == 0.0) return 1.0;
  float pen = (c.z - bs / bn) * drange * apSunTan * 0.5 * uvm;
  float r = clamp(max(rad, pen), rad, sr * 1.6);
  float s = 0.0;
  for (int k = 0; k < 12; k++) s += step(c.z, unpackRGBAToDepth(textureLod(map, c.xy + R * apPoisson[k] * r, 0.0)));
  return s / 12.0;
}
float apInside(vec3 c) {
  if (c.z >= 1.0 || c.z <= 0.0) return 0.0;
  vec2 e = min(c.xy, 1.0 - c.xy);
  return clamp(min(e.x, e.y) / apCsmBand, 0.0, 1.0);
}
vec3 apSC(vec4 v, float bias) { vec3 c = v.xyz / v.w; c.z += bias; return c; }
float apCascadeShadow(float k) {
  vec3 c0 = apSC(vDirectionalShadowCoord[0], directionalLightShadows[0].shadowBias * k);
  float w0 = apInside(c0);
  float s0 = w0 > 0.0 ? apPCF(directionalShadowMap[0], c0, apCsmRad.x, apCsmUvM.x, apCsmDepth.x) : 1.0;
  if (w0 >= 1.0) return s0;
  vec3 c1 = apSC(vDirectionalShadowCoord[1], directionalLightShadows[1].shadowBias * k);
  float w1 = apInside(c1);
  float s1 = w1 > 0.0 ? apPCF(directionalShadowMap[1], c1, apCsmRad.y, apCsmUvM.y, apCsmDepth.y) : 1.0;
#if AP_CASCADES > 2
  if (w1 < 1.0) {
    vec3 c2 = apSC(vDirectionalShadowCoord[2], directionalLightShadows[2].shadowBias * k);
    float w2 = apInside(c2);
    float s2 = w2 > 0.0 ? apPCF(directionalShadowMap[2], c2, apCsmRad.z, apCsmUvM.z, apCsmDepth.z) : 1.0;
    s1 = mix(mix(1.0, s2, w2), s1, w1);
  }
#else
  s1 = mix(1.0, s1, w1);
#endif
  return mix(s1, s0, w0);
}
#endif
`,yo=`
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#if defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS >= AP_CASCADES )
	float apNdl = abs(dot(geometryNormal, directionalLights[ 0 ].direction));
	float apVis = receiveShadow ? apCascadeShadow(1.0 + min(sqrt(max(1.0 - apNdl * apNdl, 0.0)) / max(apNdl, 0.08), 8.0)) : 1.0;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS >= AP_CASCADES ) && ( UNROLLED_LOOP_INDEX < AP_CASCADES )
		#if ( UNROLLED_LOOP_INDEX == 0 )
		#ifdef ARDELLE_NAVE
        if(vAW.z < -58.81 && vAW.z > -84.04){
          vec3 toKey=transpose(mat3(viewMatrix))*directLight.direction;
          vec2 hit=vAW.yz+toKey.yz*((vAW.x-51.8)/max(.01,-toKey.x));
          vec2 uv=abs(hit-vec2(ardelleFloor+4.,-68.4));
          float west=(1.-smoothstep(.56,.67,uv.x))*(1.-smoothstep(.36,.47,uv.y));
          float south=1.-smoothstep(.0,.92,-vAW.z-58.81);
          apVis*=max(west,south);
        }
        #endif
		directLight.color *= apVis;
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
		#endif
		#else
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
		#endif
	}
	#pragma unroll_loop_end
#endif
`,bt=(()=>{const t=o.ShaderChunk.lights_fragment_begin,i=t.indexOf("#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )"),a=t.indexOf("#if ( NUM_RECT_AREA_LIGHTS > 0 )");return i<0||a<0?(console.warn("atmosphere: unexpected lights_fragment_begin, cascades off"),null):t.slice(0,i)+yo+t.slice(a)})(),Ct=new o.BufferGeometry;Ct.setAttribute("position",new o.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));function wo(t){const i=new o.Scene,a=new o.OrthographicCamera(-1,1,1,-1,0,1),n=new o.Mesh(Ct);return n.frustumCulled=!1,i.add(n),(l,p)=>{const s=t.getRenderTarget(),u=t.autoClear,c=t.shadowMap.autoUpdate;n.material=l,t.autoClear=!1,t.shadowMap.autoUpdate=!1,t.setRenderTarget(p),t.render(i,a),t.setRenderTarget(s),t.autoClear=u,t.shadowMap.autoUpdate=c}}const ie=(t={})=>({type:o.HalfFloatType,format:o.RGBAFormat,magFilter:o.LinearFilter,minFilter:o.LinearFilter,generateMipmaps:!1,depthBuffer:!1,...t}),de=(t,i,a={})=>new o.ShaderMaterial({vertexShader:po,fragmentShader:t,uniforms:i,depthTest:!1,depthWrite:!1,toneMapped:!1,...a});async function Do(t,i={}){const{renderer:a,scene:n}=t,l=t.Q?.tier||"high",p=i.shadowSize||(l==="low"?1024:2048),s=new o.Group;s.name="atmosphere";const u=wo(a);a.shadowMap.enabled=!0,a.shadowMap.type=o.PCFShadowMap;const c=new o.WebGLRenderTarget(256,64,ie({wrapS:o.ClampToEdgeWrapping,wrapT:o.ClampToEdgeWrapping})),d=new o.WebGLRenderTarget(32,32,ie()),C=new o.WebGLRenderTarget(256,144,ie({wrapS:o.RepeatWrapping,wrapT:o.ClampToEdgeWrapping})),T=new o.WebGLRenderTarget(128,72,ie({wrapS:o.RepeatWrapping,wrapT:o.ClampToEdgeWrapping})),E={value:2.6},J=de(no,{uMie:E,uRes:{value:new o.Vector2(256,64)}}),B=de(so,{uMie:E,tTrans:{value:c.texture},uRes:{value:new o.Vector2(32,32)},uGroundAlbedo:{value:.25}}),L=de(io,{uMie:E,tTrans:{value:c.texture},tMS:{value:d.texture},uRes:{value:new o.Vector2(256,144)},uLightDir:{value:new o.Vector3(0,.2,-1)},uAltKm:{value:Ae}}),f={uMie:E,tTrans:{value:c.texture},tMS:{value:d.texture},tSkySun:{value:C.texture},tSkyMoon:{value:T.texture},uSunDir:{value:new o.Vector3},uMoonDir:{value:new o.Vector3},uSunE:{value:5},uMoonE:{value:0},uSkyMul:{value:1},uSkyTint:{value:new o.Color(1,1,1)},uStars:{value:0},uGlow:{value:new o.Color(0,0,0)},uAltKm:{value:Ae},uMoonRadius:{value:.0088},uDiscMax:{value:900},uTime:{value:0},uSkyBg:{value:1.22},uSkySat:{value:1},uHorizonWarm:{value:0},uCumulus:{value:0},uCirrus:{value:0},uCloudDrift:{value:new o.Vector2},tCumulus:{value:null},uCloudRT:{value:0},uCloudWarm:{value:new o.Color(1,1,1)}};f.uRidgeWeight={value:0};const N=new o.ShaderMaterial({vertexShader:lo,fragmentShader:co,uniforms:f,side:o.BackSide,depthWrite:!1,toneMapped:!1,fog:!1});N.extensions={derivatives:!0};const R=new o.Mesh(new o.SphereGeometry(1,64,32),N);R.frustumCulled=!1,R.renderOrder=1e6,R.name="sky",R.castShadow=R.receiveShadow=!1,s.add(R);const U={...f,uKeyE:{value:new o.Color},uKeyDir:{value:new o.Vector3(0,1,0)},uGroundAlb:{value:new o.Color(.24,.17,.105)},uEnvMul:{value:1}},X=de(fo,U),G=new o.WebGLRenderTarget(4,4,ie({wrapS:o.ClampToEdgeWrapping,wrapT:o.ClampToEdgeWrapping})),le=new o.WebGLRenderTarget(4,4,ie({wrapS:o.ClampToEdgeWrapping,wrapT:o.ClampToEdgeWrapping})),O=de(mo,{tSrc:{value:null},uStep:{value:new o.Vector2}}),Z=de(uo,{...f,uInvProj:{value:new o.Matrix4},uCamWorld:{value:new o.Matrix4},uPixAng:{value:.003}});f.tCumulus.value=G.texture;const me=new o.Vector2,ce=new o.Matrix4,_e=new o.Matrix4;let ye=-1/0,Ee=null,K=-1,Le=-1,tt=-1;function Rt(e){a.getDrawingBufferSize(me);const r=Math.max(4,Math.round(me.x/M.cloudDiv)),g=Math.max(4,Math.round(me.y/M.cloudDiv));(G.width!==r||G.height!==g)&&(G.setSize(r,g),le.setSize(r,g));const S=e.projectionMatrix.elements;Z.uniforms.uInvProj.value.copy(e.projectionMatrix).invert(),Z.uniforms.uCamWorld.value.copy(e.matrixWorld),Z.uniforms.uPixAng.value=2/Math.max(S[5],.001)/g,u(Z,G),O.uniforms.tSrc.value=G.texture,O.uniforms.uStep.value.set(1/r,0),u(O,le),O.uniforms.tSrc.value=le.texture,O.uniforms.uStep.value.set(0,1/g),u(O,G)}const we=new o.WebGLRenderTarget(1024,512,ie());we.texture.mapping=o.EquirectangularReflectionMapping;const Se=new o.PMREMGenerator(a);let P=null,ee=null,te=null;const oe=de(ho,{tA:{value:null},tB:{value:null},uW:{value:0},uGainB:{value:.45}}),V=[];for(let e=0;e<et;e++){const r=new o.DirectionalLight(16777215,e===0?1:0);r.name=e===0?"key light":`shadow cascade ${e}`,r.castShadow=!0,r.shadow.mapSize.set(p,p),r.shadow.autoUpdate=!1,r.shadow.needsUpdate=!0,s.add(r,r.target),V.push(r)}const Ve=V[0],ot=V.map(()=>({c:new o.Vector3,r:0,dir:new o.Vector3,age:99,rendered:!1})),Y=new o.PointLight(16763034,0,22,2);Y.name="chai bounce",Y.castShadow=!1,s.add(Y);const I={apNight:{value:new o.Vector2(0,Yt.y)},apSunDir:{value:new o.Vector3(0,1,0)},apSunE:{value:new o.Color},apAmb:{value:new o.Color},apBetaR:{value:new o.Vector3},apBetaM:{value:0},apHaze:{value:new o.Vector4(0,40,0,.7)},apCsmRad:{value:new o.Vector4(.001,.001,.001,0)},apCsmBand:{value:.06},apCsmUvM:{value:new o.Vector4(.03,.01,.002,0)},apCsmDepth:{value:new o.Vector4(100,200,600,0)},apSunTan:{value:.0093}},M={fog:!0,shadows:!0,env:!0,sky:!0,cascadeEvery:[3,8,17],splits:i.splits||null,softness:.02,bias:1,normalBias:2,clouds:!0,cloudsRT:!0,cloudDiv:3},At=o.Material.prototype.onBeforeCompile,Dt=o.Material.prototype.customProgramCacheKey;function Tt(e,r){if(Object.assign(e.uniforms,I),r.fog!==!1&&e.vertexShader.includes("#include <fog_vertex>")&&e.fragmentShader.includes("#include <fog_fragment>")){const S=r.blending===o.AdditiveBlending;e.vertexShader=e.vertexShader.replace("#include <fog_pars_vertex>",`#include <fog_pars_vertex>
varying vec3 vApRel;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vApRel = transpose(mat3(viewMatrix)) * mvPosition.xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <fog_pars_fragment>",`#include <fog_pars_fragment>
`+vo).replace("#include <fog_fragment>",`#include <fog_fragment>
apFog(gl_FragColor.rgb, vApRel, ${S});`)}bt&&e.fragmentShader.includes("#include <lights_fragment_begin>")&&(e.fragmentShader=e.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+xo).replace("#include <lights_fragment_begin>",bt))}const at=new WeakSet;function rt(e){if(!e||at.has(e)||e.isShaderMaterial||e.isRawShaderMaterial||e.isMeshDepthMaterial||e.isMeshDistanceMaterial)return;at.add(e);let r=e.onBeforeCompile!==At?e.onBeforeCompile:null;const g=e.customProgramCacheKey!==Dt?e.customProgramCacheKey:null;let S=!1;const b=function(k,z){if(!S){S=!0;try{r&&r.call(this,k,z)}finally{S=!1}Tt(k,this)}};Object.defineProperty(e,"onBeforeCompile",{configurable:!0,enumerable:!0,get:()=>b,set:k=>{r=k,e.needsUpdate=!0}}),e.customProgramCacheKey=function(){return"ap2|"+(r?r.toString():"")+"|"+(g?g.call(this):"")},e.needsUpdate=!0}t.onMaterial(rt);const A={mie:-1,sun:new o.Vector3(9,9,9),moon:new o.Vector3(9,9,9),env:null,envFrame:-99,amb:null};let Be=0;function kt(e){let r=!1;return Math.abs(e.mie-A.mie)>.002&&(E.value=e.mie,u(J,c),u(B,d),A.mie=e.mie,r=!0,A.sun.set(9,9,9),A.moon.set(9,9,9)),e.sunDir.distanceToSquared(A.sun)>1e-7&&(L.uniforms.uLightDir.value.copy(e.sunDir),L.uniforms.uRes.value.set(256,144),u(L,C),A.sun.copy(e.sunDir),r=!0),e.moonE>0&&e.moonDir.distanceToSquared(A.moon)>1e-7&&(L.uniforms.uLightDir.value.copy(e.moonDir),L.uniforms.uRes.value.set(128,72),u(L,T),A.moon.copy(e.moonDir),r=!0),r}const Ge=[0,0,0],ue=[0,0,0];function zt(e){const r=`${e.sunDir.x.toFixed(4)},${e.sunDir.y.toFixed(4)},${e.moonDir.y.toFixed(3)},${e.mie.toFixed(3)}`;r!==A.amb&&(A.amb=r,Ye(e.sunDir,e.mie,Ge),e.moonE>0?Ye(e.moonDir,e.mie,ue):ue[0]=ue[1]=ue[2]=0)}function _t(e){return[e.sunDir.x,e.sunDir.y,e.sunDir.z,e.moonE,e.sunE,e.mie,e.env,e.skyMul,e.lightI,e.stars,e.glow,e.skyTint.r,e.skyTint.b,e.cumulus??0,e.cirrus??0,e.horizonWarm??0,e.skySat??1]}function Et(e){if(!A.env)return!0;for(let r=0;r<e.length;r++)if(Math.abs(e[r]-A.env[r])>.001*Math.max(1,Math.abs(e[r])))return!0;return!1}function nt(e){U.uKeyE.value.copy(e.lightCol).multiplyScalar(e.lightI),U.uKeyDir.value.copy(e.keyDir),U.uEnvMul.value=e.env,u(X,we);const r=a.getRenderTarget();P?Se.fromEquirectangular(we.texture,P):P=Se.fromEquirectangular(we.texture),a.setRenderTarget(r)}const st=new o.Matrix4,fe=Array.from({length:4},()=>new o.Vector3),it=new o.Vector3,Me=new o.Vector3,j=new o.Vector3,Pe=new o.Vector3,Ne=new o.Vector3,Lt=new o.Vector3(0,1,0),lt=new Float32Array(16),ct=[];function St(e){if(M.splits)return M.splits;const r=Math.max(0,e.position.y-$t(e.position.x,e.position.z));return[Math.max(.1,Gt(e)),Math.max(13,r*1.7),Math.max(48,r*5),Math.max(230,r*12)]}const Gt=e=>{const r=e.projectionMatrix.elements;return r[14]/(r[10]-1)},Pt=[9,22,45],It=[4,11,23];function Ft(e,r){const g=e.projectionMatrix.elements;let S=!1;for(let h=0;h<16;h++)lt[h]!==g[h]&&(S=!0,lt[h]=g[h]);if(S){st.copy(e.projectionMatrix).invert();const h=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let w=0;w<4;w++)fe[w].set(h[w][0],h[w][1],-1).applyMatrix4(st),fe[w].multiplyScalar(-1/fe[w].z)}const b=St(e),k=!M.splits&&r.progress>5.4&&r.progress<6.5?y(82,88,-e.position.z):0;if(k>0&&(b[1]+=(3.8-b[1])*k,b[2]+=(16-b[2])*k,b[3]+=(58-b[3])*k),Ue&&!M.splits&&r.progress>4.795&&r.progress<4.913){const h=y(4.795,4.824,r.progress)*(1-y(4.88,4.913,r.progress));b[2]+=(34-b[2])*h,b[3]+=(70-b[3])*h}const z=M.splits?0:y(6.56,6.84,r.progress??0)*(1-y(7.04,7.35,r.progress??0));z>0&&(b[1]+=(4.8-b[1])*z,b[2]+=(19-b[2])*z,b[3]+=(86-b[3])*z);const _=r.keyDir,D=r.progress,Ce=D>=6.5&&D<7&&e.position.z<-119,he=D>=4.44&&D<4.86||D>=6.55&&D<7.43,ve=D>=7.64||Ce||D>4.84&&D<6.49?Pt:he?It:M.cascadeEvery;Pe.crossVectors(Lt,_).normalize(),Ne.crossVectors(_,Pe);for(let h=0;h<et;h++){const w=b[h],v=b[h+1];j.set(0,0,0);for(let q=0;q<4;q++)j.addScaledVector(fe[q],w),j.addScaledVector(fe[q],v);j.multiplyScalar(1/8);let x=0;for(let q=0;q<4;q++)x=Math.max(x,it.copy(fe[q]).multiplyScalar(w).distanceTo(j),it.copy(fe[q]).multiplyScalar(v).distanceTo(j));const F=x;x=Math.pow(1.08,Math.ceil(Math.log(x)/Math.log(1.08))),j.applyMatrix4(e.matrixWorld);const H=2*x/p,Bt=Math.round(j.dot(Pe)/H)*H,Nt=Math.round(j.dot(Ne)/H)*H,Ot=j.dot(_);Me.set(0,0,0).addScaledVector(Pe,Bt).addScaledVector(Ne,Nt).addScaledVector(_,Ot);const W=ot[h],$=V[h];W.age++;const ut=Math.max(0,Math.min(.027*x,x-F-2*H));if((W.r!==x||W.c.distanceToSquared(Me)>ut*ut||W.dir.distanceToSquared(_)>1e-10||W.age>=ve[h]||!W.rendered)&&(r.lightI>1e-4||!W.rendered)){W.c.copy(Me),W.r=x,W.dir.copy(_),W.age=0,W.rendered=!0;const q=h===0?70:h===1?140:320;$.target.position.copy(Me),$.position.copy(Me).addScaledVector(_,x+q);const Q=$.shadow.camera;Q.left=-x,Q.right=x,Q.top=x,Q.bottom=-x,Q.near=.5,Q.far=2*x+q,Q.updateProjectionMatrix(),$.shadow.bias=-(.7*H*M.bias)/(Q.far-Q.near),$.shadow.normalBias=H*1.5*M.normalBias,$.shadow.needsUpdate=!0,$.target.updateMatrixWorld(),$.updateMatrixWorld()}const Kt=Math.max(M.softness*(h===0?1-.82*k-.54*z:1.6),H*1.4);I.apCsmRad.value.setComponent(h,Kt/(2*x)),I.apCsmUvM.value.setComponent(h,1/(2*W.r)),I.apCsmDepth.value.setComponent(h,$.shadow.camera.far-$.shadow.camera.near),ct[h]={r:x,texel:H,d0:w,d1:v}}}const m={on:!0,dir:new o.Vector3,color:new o.Color,density:0,g:.6,maxDist:70,hazeY:0,hazeH:40,dust:0,time:0,lights:V,rays:0,focus:new o.Vector4,soft:.12,sunDir:new o.Vector3,sunVisible:1};function Ie(e,r,g=0){g=t.motionQuery.matches?0:g,t.uniforms.uTime.value=g;const S=.82+.24*Math.sin(g*.47)+.15*Math.sin(g*.83+.9);if(t.uniforms.uWind.value=t.motionQuery.matches?0:e.wind*S,e.moonE>0){const v=r.projectionMatrix.elements,x=.5+.5*Math.max(1,v[0]/v[5]),F=xt(x);e.moonEl!==F&&(e.moonEl=F,ze(e)),f.uMoonRadius.value=.0088+.0032*y(1,1.64,x)}e.sunDir||ze(e),Be++,r.updateMatrixWorld();const b=kt(e);zt(e),f.uSunDir.value.copy(e.sunDir),f.uMoonDir.value.copy(e.moonDir),f.uSunE.value=e.sunE,f.uMoonE.value=e.moonE,f.uSkyMul.value=e.skyMul,f.uSkyTint.value.copy(e.skyTint);const k=e.progress??0;f.uRidgeWeight.value=Ue?y(1.66,1.92,k)*(1-.39*y(7.5,7.65,k)):0,f.uStars.value=e.stars,f.uTime.value=g,f.uSkyBg.value=e.skyBg??1,f.uSkySat.value=e.skySat??1,f.uHorizonWarm.value=e.horizonWarm??0,f.uCumulus.value=M.clouds?e.cumulus??0:0,f.uCirrus.value=M.clouds?e.cirrus??0:0,f.uCloudDrift.value.set(g*.0045+(e.cloudShift??0),g*.0016),f.uCloudWarm.value.setRGB(1,1,1).lerp(Ht,e.cloudWarm??0);const z=M.clouds&&(e.cumulus??0)>.025&&M.cloudsRT;M.cloudsRT&&!z&&(f.uCumulus.value=0),f.uCloudRT.value=z?1:0;const _=e.progress>=4.44&&e.progress<4.86,D=e.progress>=6.5&&e.progress<7.43,Ce=_||D;z&&!e.enclosedArchive&&(!Ce||g<ye||g-ye>=.067||Ee!==e.progress||!ce.equals(r.matrixWorld)||!_e.equals(r.projectionMatrix))&&(Rt(r),ye=g,Ee=e.progress,ce.copy(r.matrixWorld),_e.copy(r.projectionMatrix)),f.uGlow.value.setRGB(.01,.0062,.0035).multiplyScalar(e.glow),R.visible=M.sky,Ve.color.copy(e.lightCol),Ve.intensity=e.lightI;for(let v=1;v<V.length;v++)V[v].intensity=0;for(const v of V)v.castShadow=M.shadows;Ft(r,e);const he=_t(e);M.env&&(b||Et(he))&&(Be-A.envFrame>=2||!P)&&(nt(e),A.env=he,A.envFrame=Be);let ve=P?P.texture:null;if(ee&&e.probe>.001){te||(te=new o.WebGLRenderTarget(P.width,P.height,ie()),te.texture.mapping=o.CubeUVReflectionMapping,te.texture.name="PMREM.cubeUv"),oe.uniforms.tA.value=P.texture,oe.uniforms.tB.value=ee.texture,oe.uniforms.uW.value=pt(e.probe),oe.uniforms.uGainB.value=(e.probeGain??.45)*(.3+.7*e.cellar);const v=oe.uniforms.uW.value,x=oe.uniforms.uGainB.value;(!(e.enclosedArchive||D||_)||v!==tt||x!==Le||A.envFrame!==K)&&(u(oe,te),tt=v,Le=x,K=A.envFrame),ve=te.texture}n.environment=M.env?ve:null,I.apNight.value.x=y(0,1.83,e.stars);const h=M.fog?e.fog:0;I.apBetaR.value.set(Re[0],Re[1],Re[2]).multiplyScalar(.001*(M.fog?e.fogR??e.fog:0)),I.apBetaM.value=je*.001*e.mie*h,I.apHaze.value.set(M.fog?e.hazeD:0,e.hazeH,e.hazeY,e.hazeG),I.apSunDir.value.copy(e.keyDir),I.apSunTan.value=.0093*(e.penumbra??1),I.apSunE.value.copy(e.lightCol).multiplyScalar(e.lightI);const w=e.skyMul;if(I.apAmb.value.setRGB((Ge[0]*e.sunE+ue[0]*e.moonE)*w*e.skyTint.r,(Ge[1]*e.sunE+ue[1]*e.moonE)*w*e.skyTint.g,(Ge[2]*e.sunE+ue[2]*e.moonE)*w*e.skyTint.b),e.bounce>.001&&e.keyDir.y>.02){const v=2.2/e.keyDir.y;Y.position.set(58-e.keyDir.x*v,ft.y+.6,-58-e.keyDir.z*v),Y.color.copy(e.lightCol).multiply(Wt.setRGB(1,.86,.72)),Y.intensity=e.bounce*e.lightI*4.5}else Y.intensity=0;if(m.dir.copy(e.keyDir),m.color.copy(e.lightCol).multiplyScalar(e.lightI),m.density=e.shaft,m.g=e.shaftG,m.iso=e.shaftIso,m.soft=e.shaftSoft??.12,e.cellar>0&&e.progress<5.81){const v=e.cellar*(1-y(5.36,5.81,e.progress)),x=1-y(.59,1.12,r.aspect);if(m.density*=1+v*(.087-.713*x),Ue){const F=v*(1-y(5.37,5.57,e.progress));m.density*=1-F*(.15+.72*x),m.g*=1-.27*x*F;const H=1-y(.57,1.12,window.innerWidth/window.innerHeight);m.density*=1-.86*F*H,m.color.r*=1+.33*F,m.color.g*=1+.085*F,m.color.b*=1-.22*F,m.density*=1-(.16-.065*H)*F}m.color.r*=1-.29*v,m.color.g*=1+.063*v,m.color.b*=1+.49*v}if(e.bounce>.001&&e.keyDir.y>.02?m.focus.set(Y.position.x,ft.y+1,Y.position.z,6.5*e.bounce):m.focus.set(0,0,0,0),m.maxDist=e.shaftDist,m.dust=e.dust,m.hazeY=e.hazeY,m.hazeH=Math.max(e.hazeH,1),m.time=g,m.rays=e.rays,Ue&&e.progress>3.97&&e.progress<4.43){const v=y(3.97,4.094,e.progress)*(1-y(4.32,4.43,e.progress));m.focus.set(1.1,2.18,12.6,-v),m.density*=1+14.4*v,m.iso+=.37*v,m.dust+=.17*v,m.maxDist*=1-.68*v}return m.sunDir.copy(e.sunDir),m.sunVisible=y(-1,1.5,e.sunEl),m.on=e.lightI>.001,be}const Wt=new o.Color,Ht=new o.Color(1,.55,.42);async function qt(e,r,{size:g=256,near:S=.1,far:b=300,camera:k=null}={}){const z=new o.WebGLCubeRenderTarget(g,{type:o.HalfFloatType,generateMipmaps:!1,minFilter:o.LinearFilter}),_=new o.CubeCamera(S,b,z);_.position.copy(e),n.add(_);const D=Mt(r,r,0,{});D.probe=0;const Ce=k||(()=>{const w=new o.PerspectiveCamera(90,1,.25,400);return w.position.copy(e),w.lookAt(e.x,e.y,e.z-10),w.updateProjectionMatrix(),w.updateMatrixWorld(),w})();Ie(D,Ce,0),a.shadowMap.needsUpdate=!0;for(const w of V)w.shadow.needsUpdate=!0;const he=R.visible,ve=f.uCloudRT.value;f.uCloudRT.value=0,_.update(a,n),f.uCloudRT.value=ve,R.visible=he,n.remove(_);const h=a.getRenderTarget();P||nt(D),ee=Se.fromCubemap(z.texture,ee&&ee.height===P.height?ee:null),a.setRenderTarget(h),z.dispose();for(const w of ot)w.rendered=!1;return ee.texture}function Ut(){for(const e of[c,d,C,T,we,P,ee,te,G,le])e?.dispose();Se.dispose();for(const e of[J,B,L,N,X,oe,Z,O])e.dispose();R.geometry.dispose();for(const e of V)e.shadow.map?.dispose();n.environment&&(n.environment===P?.texture||n.environment===te?.texture)&&(n.environment=null),n.userData.atmosphere===be&&delete n.userData.atmosphere}const be={group:s,apply:Ie,update:Ie,bakeProbe:qt,dispose:Ut,settings:M,sky:R,key:Ve,lights:V,cascades:ct,volume:m,uniforms:I,skyUniforms:f,get envTexture(){return n.environment},patchMaterial:rt};n.userData.atmosphere=be,typeof window<"u"&&(window.__atmo=be);const Vt=Mt(Je[2],Je[2],0,{}),Oe=new o.PerspectiveCamera(45,1.6,.25,3e3);return Oe.position.set(0,40,0),Oe.updateMatrixWorld(),Ie(Vt,Oe,0),be}export{Je as STATES,Do as createAtmosphere,gt as dirFromAzEl,Mt as lerpState,Ao as seasonLight};
