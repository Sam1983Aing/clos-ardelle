import{proceduralTour as b}from"./tour-settings.js";import*as o from"three";const P=new URLSearchParams(typeof location<"u"?location.search:"");if(P.get("alt4")==="cream"){const s=document.createElement("style");s.textContent=".ch--coteau .facts {color:var(--cream)}",document.head.append(s)}const R=P.has("scan")?P.get("scan"):"b",T=["a","b","c"].includes(R)?R:null,r={a:1,b:2,c:3}[T]||0,L=1.38,D=1.9,M=(s,p,m)=>{const c=Math.min(1,Math.max(0,(m-s)/(p-s)));return c*c*(3-2*c)},i={1:{SPREAD:.55,W:.045,TAIL:.26,LAG:.15,FREQ:2},2:{SPREAD:.42,W:.096,TAIL:.205,LAG:0,FREQ:1.95},3:{SPREAD:.5,W:.12,TAIL:0,LAG:0,FREQ:2.2}}[r]||{SPREAD:.5,W:.06,TAIL:0,LAG:0,FREQ:2},x=s=>s.toFixed(4),N=`
#define SCAN_MODE ${r}
uniform float uScanMode;   
uniform float uScanU;      
uniform float uScanPx;     
uniform vec2 uScanRes;     
uniform float uScanCell;   
const float SCAN_W = ${x(i.W)};
const float SCAN_TAIL = ${x(i.TAIL)};
const float SCAN_LAG = ${x(i.LAG)};
float scanArrive(float z, float sky, vec3 P, vec2 uv){
  float ad = clamp((log(z) - log(16.0)) / (log(520.0) - log(16.0)), 0.0, 1.0);
  vec2 g = vec2(uv.x*uScanRes.x/uScanRes.y, uv.y)*${x(i.FREQ)};
  vec2 w = vec2(fbm2(g*0.55 + vec2(3.1, 7.7)), fbm2(g*0.55 + vec2(8.3, 1.9)));
  float n = fbm2(g + 2.2*(w - 0.5));
  n += 0.12*(vnoise(g*5.3 + 4.0) - 0.5);                       
  n = clamp((n - 0.5)*2.2 + 0.5, 0.0, 1.0);
  n = pow(n, 1.5);                                              
  ad = mix(ad, 1.0, sky);       
  #if SCAN_MODE == 2
    ad = ad * (1.0 - 0.23*ad);
    n = mix(n,0.5,0.16);
  #endif
  return clamp(mix(ad, n, ${x(i.SPREAD)}), 0.0, 1.0);
}
`,I=r?N+`
float scanK(float f, float lead){ return smoothstep(f - SCAN_W - lead, f + SCAN_W - lead, uScanU); }
vec3 scanSoft(vec2 uv, float r){   
  vec2 o = r/uScanRes;
  return (texture2D(tColor, uv).rgb*2.0 + texture2D(tColor, uv + vec2(o.x, o.y*0.3)).rgb + texture2D(tColor, uv - vec2(o.x, o.y*0.3)).rgb
        + texture2D(tColor, uv + vec2(-o.x*0.3, o.y)).rgb + texture2D(tColor, uv - vec2(-o.x*0.3, o.y)).rgb)/6.0;
}
vec3 scanLook(vec3 hdr, vec3 paper, vec3 inkC, float marks, float f, float z, float sky, vec2 sc){
  vec3 drawing = mix(paper, inkC, clamp(marks, 0.0, 1.0));
#if SCAN_MODE == 1
  float kw = scanK(f, 0.0);
  float kr = smoothstep(f + SCAN_LAG - 0.11, f + SCAN_LAG + 0.11, uScanU);
  float rim = smoothstep(0.02, 0.22, kw)*(1.0 - smoothstep(0.22, 0.6, kw));
  float wet = 1.0 - kr;
  vec3 soft = scanSoft(vUv, (1.0 + 3.0*wet)*uScanPx);
  vec2 gp = gl_FragCoord.xy/uScanPx;
  float gran = vnoise(gp*0.45)*0.55 + vnoise(gp*1.3)*0.45;            
  float L = max(lum(soft), 1e-4), Lw = mix(lum(paper), L, 0.42 + 0.3*kw);
  vec3 wash = soft*min(Lw/L, 4.0);
  float lw = lum(wash); wash = max(vec3(0.0), lw + 1.3*(wash - lw));
  wash *= 1.0 - 0.2*(gran - 0.3)*wet;
  wash = mix(wash, wash*0.7, rim*0.7);                                  
  wash = mix(wash, inkC, clamp(marks, 0.0, 1.0)*(1.0 - smoothstep(0.0, 0.7, kr)));
  vec3 col = mix(drawing, wash, smoothstep(0.0, 0.35, kw));
  return mix(col, hdr, kr);
#elif SCAN_MODE == 2
  ${b?`
  vec2 fibre=sc*uScanRes/uScanPx;
  float tooth=.59*vnoise(fibre*.28)+.41*vnoise(fibre*.093+4.1)-.5;
  float front=1.-smoothstep(.03,.23,abs(f-uScanU));
  f+=front*.113*tooth;
  `:""}
  float kInk = scanK(f, -SCAN_W*0.21);
  float tide = smoothstep(0.2,0.96,uScanU);
  float wash = smoothstep(f - 0.29, f + 0.25, uScanU);
  float kReal = mix(max(scanK(f, SCAN_W*0.06), wash*0.68), wash, 0.64 + 0.31*sky);
  ${b?`
  kReal=mix(kReal,smoothstep(.12,.88,kReal),.47*(1.-sky));
  paper*=1.+front*(1.-sky)*(.051*tooth+vec3(.036,.011,-.024));
  `:""}
  kReal = mix(kReal, 1.0, tide*tide);
  vec3 col = mix(paper, hdr, kReal);
  return mix(col, min(col,inkC), clamp(marks,0.0,1.0)*(1.0-kInk)*(1.0-0.72*kReal));
#else
  float k = scanK(f, 0.0);
  float pre = scanK(f, SCAN_W*1.6);
  vec2 g = gl_FragCoord.xy/uScanCell, gi = floor(g);
  float sdf = 1e3, near = 1e3; vec2 cUv = vUv;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 c = gi + vec2(float(i), float(j));
    vec2 ctr = c + 0.5 + (vec2(hash12(c), hash12(c + 19.7)) - 0.5)*0.72;
    float r = hash12(c + 7.3);
    float kk = clamp((k - r*0.3)/0.7, 0.0, 1.0);                       
    float d = length(g - ctr);
    float dd = d - 1.2*kk*(0.9 + 0.2*hash12(c + 3.1));
    if (dd < sdf) { sdf = dd; cUv = ctr*uScanCell/uScanRes; }
    near = min(near, d);
  }
  float aa = 1.2/uScanCell;
  float cov = (1.0 - smoothstep(-aa, aa, sdf))*step(0.001, k);
  float stip = 1.0 - smoothstep(0.26, 0.26 + aa*1.5, near);            
  vec3 pen = mix(paper, inkC, clamp(marks, 0.0, 1.0)*mix(1.0, stip, pre));
  vec3 dotC = mix(texture2D(tColor, cUv).rgb, hdr, smoothstep(0.45, 0.95, k));
  float l = lum(dotC); dotC = max(vec3(0.0), l + 1.18*(dotC - l));       
  vec3 col = mix(pen, dotC, cov);
  return mix(col, hdr, smoothstep(0.9, 1.0, k));
#endif
}
`:"",G=r?`
          float scanF = 0.0;
          if (uScanMode > 0.5) { scanF = scanArrive(z, sky, point, vUv); reveal = scanK(scanF, -SCAN_W*1.2 - SCAN_TAIL) >= 0.999 ? 1.0 : 0.0; }
`:"",$=r?`
          if (uScanMode > 0.5) { lin = scanLook(hdr, paperAt(sc)*uPaperBoost, uInkCol*uPaperBoost, marks, scanF, z, sky, sc); } else
`:"";function O(){return r?{uScanMode:{value:0},uScanU:{value:0},uScanPx:{value:1},uScanRes:{value:new o.Vector2(1,1)},uScanCell:{value:9}}:{}}function B({NOISE:s,INK:p,gradeGLSL:m}){if(!r)return null;let c=null;const k=new o.Vector2,C=t=>M(L,D,t);return{mode:r,set(t,n,{renderer:a,cssW:l}){const e=t.uniforms,d=Math.min(1,Math.max(0,(n-L)/(D-L))),u=r===2?d:.5*d+.5*C(n);if(u<=0)return!1;a.getDrawingBufferSize(k);const w=1+2*i.W+i.TAIL+.07;return e.uScanMode.value=1,e.uScanU.value=u*w-i.W-.035,e.uScanPx.value=a.getPixelRatio(),e.uScanRes.value.copy(k),e.uScanCell.value=Math.min(13,Math.max(7,l/115))*a.getPixelRatio(),e.uScan.value=0,e.uSkyReveal.value=0,!0},after(t,n,{cssW:a,cssH:l,time:e}){r===2&&(c||(c=U(t,{NOISE:s,INK:p,gradeGLSL:m,cssW:a,cssH:l})),c.draw(n,{cssW:a,cssH:l,time:e})),t.uniforms.uScanMode.value=0}}}function U(s,{NOISE:p,INK:m,gradeGLSL:c,cssW:k,cssH:C}){let t=null,n=0,a=0;const l=b,e=l?4.45:4.7,d=new o.ShaderMaterial({uniforms:{...s.uniforms,uCss:{value:new o.Vector2(k,C)},uLife:{value:i.TAIL}},transparent:!0,depthTest:!1,depthWrite:!1,blending:o.NormalBlending,vertexShader:`
      ${p}${m}${N}
      uniform sampler2D tColor; uniform sampler2D tDepth; uniform mat4 uClipToWorld; uniform vec2 uCss; uniform float uLife;
      uniform float uPaperBoost;
      attribute vec3 seed;           
      varying float vA; varying float vAng; varying float vStretch; varying float vGlint;
      ${l?"varying vec3 vPaper;":""}
      void main(){
        vec2 uv = seed.xy;
        float depth = texture2D(tDepth, uv).r;
        float z = uNear*uFar/(uFar - depth*(uFar - uNear));
        float sky = step(uFar*0.98, z);
        vec4 dp = uClipToWorld*vec4(uv*2.0 - 1.0, depth*2.0 - 1.0, 1.0);
        vec3 P = dp.xyz/dp.w;
        float f = scanArrive(z, sky, P, uv);
        float life = (uScanU - (f - SCAN_W*0.3))/uLife;
        vec2 o = 1.6*uScanPx/uScanRes;
        float zl = viewZ(tDepth, uv - vec2(o.x, 0.0)), zr = viewZ(tDepth, uv + vec2(o.x, 0.0));
        float zu = viewZ(tDepth, uv + vec2(0.0, o.y)), zd = viewZ(tDepth, uv - vec2(0.0, o.y));
        float jump = max(max(max(zl, zr), max(zu, zd)) - z, 0.0)/z;
        float lap = abs(1.0/zl + 1.0/zr + 1.0/zu + 1.0/zd - 4.0/z)*z;
        float L = lum(texture2D(tColor, uv).rgb); L = L/(1.0 + L);
        float ink = max(max(smoothstep(0.03, 0.1, jump), smoothstep(0.016, 0.05, lap)), 0.55*${l?"(1.-smoothstep(.07,.2,L))":"smoothstep(0.2, 0.07, L)"});
        ink *= 1.0 - sky;
        ${l?`
        float h=fract(seed.z*7.31+seed.x*91.7);
        float roll=fract(seed.x*53.2+seed.y*17.9+seed.z*17.83);
        float phase=6.283*fract(seed.z*19.731+seed.y*9.3);
        float medium=smoothstep(.60,.77,h), farWind=smoothstep(.87,.96,h);
        float leaf=smoothstep(.76,.97,roll)*(.16+.54*medium+.3*farWind);
        float keep=(1.-smoothstep(ink*.63,ink*.81+.01,seed.z))*smoothstep(.045,.33,ink);
        float clock=uTime;
        vec2 sheet=vec2(uv.x*uCss.x/uCss.y,uv.y);
        float strand=sheet.x*12.7-sheet.y*4.2+.82*sin(sheet.x*5.6+sheet.y*6.5);
        float swell=sin(strand+clock*.85);
        float turn=sin(phase+clock*(1.5+.77*h));
        float t=life/(.91+.27*roll+.22*farWind) + (roll-.5)*.10;
        float e=clamp(t,0.,1.);
        float lift=1.-pow(1.-e,1.52);
        float sweep=sin(3.14159*e);
        float size=clamp(uCss.y/915.,.68,1.28)*mix(.72,1.,smoothstep(340.,860.,uCss.x));
        float reach=(38.+88.*medium+212.*farWind)*(.61+.72*fract(seed.z*37.17))*size;
        float bend=.43*sin(strand+e*3.8+.63*clock)+.15*sin(2.32*strand-.46*clock);
        vec2 off=vec2(.34*lift+bend*sweep, lift*(.92+.13*swell)+.093*sweep*cos(strand-3.*e+.61*clock));
        off+=sweep*vec2(.096*turn,.071*sin(phase+clock*1.73+e*8.));
        off*=reach;
        vec2 landing=uv+off/uCss;
        gl_Position=vec4(landing*2.-1.,0.,1.);
        float ridge=(1.-smoothstep(.06,.245,abs(landing.x-.57)))*smoothstep(.51,.68,landing.y);
        float age=smoothstep(.0,.091,t)*(1.-smoothstep(.28,1.,t));
        vA=keep*age*(.68+.25*roll+.15*leaf)*(1.-.76*ridge);
        float spin=phase+e*(4.2+3.8*h)+clock*(1.21+.93*roll);
        float face=cos(spin);
        vAng=1.12-.57*swell-.66*cos(strand+3.9*e+.63*clock)+.29*turn+leaf*.86*sin(spin*.79);
        vGlint=smoothstep(.65,.99,face)*smoothstep(.05,.34,e)*(.51+.47*roll);
        vStretch=mix(1.1,2.1,medium)+.68*e+leaf*(1.46-1.25*abs(face));
        vPaper=vec3(leaf,fract(seed.z*23.61),face);
        gl_PointSize=(1.59+1.81*fract(seed.z*3.7)+2.23*medium+1.73*farWind+leaf*8.6)
                    *(.85+.26*sweep)*mix(1.,size,.64)*uScanPx;
        `:`
        float keep = step(seed.z, ink*0.81);
        float h = fract(seed.z*7.31 + seed.x*91.7);
        float dist = h < 0.65 ? 34.0 : (h < 0.91 ? 120.0 : 360.0);
        dist *= 0.75 + 0.5*fract(seed.z*13.7);
        float e = clamp(life, 0.0, 1.0);
        float rise = 1.0 - pow(1.0 - e, 1.7);
        vec2 cp = uv*vec2(3.2, 2.2) + uTime*0.03;
        float eps = 0.07;
        vec2 curl = vec2(fbm2(cp + vec2(0.0, eps)) - fbm2(cp - vec2(0.0, eps)), -(fbm2(cp + vec2(eps, 0.0)) - fbm2(cp - vec2(eps, 0.0))))/(2.0*eps);
        vec2 off = (vec2(0.42, 1.0)*rise + curl*0.55*e)*dist;    
        vec2 home = uv*2.0 - 1.0;
        gl_Position = vec4(home + off/uCss*2.0, 0.0, 1.0);
        vA = keep*smoothstep(0.0, 0.05, life)*(1.0 - smoothstep(0.30, 1.0, life))*(0.57 + 0.29*fract(seed.z*5.1));
        vec2 v = vec2(0.42, 1.0) + curl*0.55;
        vAng = atan(v.y*uCss.y, v.x*uCss.x);
        float face = sin(4.6*e + 6.283*fract(h*34.21));
        vGlint = smoothstep(0.55,1.0,face) * smoothstep(0.045,0.36,e) * (0.54+0.46*h);
        vStretch = 1.0 + 1.6*smoothstep(0.0, 0.5, e);
        gl_PointSize = vA > 0.002 ? (1.5 + 1.7*fract(seed.z*3.7))*(1.0 - 0.35*e)*vStretch*uScanPx : 0.0;
        `}
        if (vA <= 0.002) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
      }`,fragmentShader:`
      ${c}
      uniform vec3 uInkCol; uniform float uPaperBoost;
      varying float vA; varying float vAng; varying float vStretch; varying float vGlint;
      ${l?"varying vec3 vPaper;":""}
      void main(){
        vec2 c = gl_PointCoord*2.0 - 1.0; c.y = -c.y;
        float s = sin(vAng), co = cos(vAng);
        vec2 r = vec2(co*c.x + s*c.y, -s*c.x + co*c.y);       
        ${l?`
        float leaf=vPaper.x;
        float fold=r.y*vStretch+.37*leaf*(1.-r.x*r.x)*vPaper.z;
        float radius=length(vec2(r.x,fold*(1.+leaf*abs(r.x))));
        radius+=leaf*.064*sin(13.*r.x+vPaper.y*11.);
        float a=vA*(1.-smoothstep(.46+.31*leaf,1.,radius));
        if(a<.003)discard;
        vec3 sepia=mix(uInkCol,vec3(.153,.058,.029),.11+.57*vPaper.y);
        float edge=smoothstep(-.035,.14,fold*vPaper.z);
        vec3 gold=mix(vec3(.41,.193,.056),vec3(1.76,1.09,.42),edge);
        vec3 pigment=mix(sepia,gold,clamp(vGlint*(.36+.69*edge)+leaf*edge*.27,0.,1.));
        gl_FragColor=vec4(gradeColor(pigment*uPaperBoost),a);
        `:`
        float d = length(vec2(r.x, r.y*vStretch));
        float a = vA*(1.0 - smoothstep(0.55, 1.0, d));
        if (a < 0.003) discard;
        gl_FragColor = vec4(gradeColor(mix(uInkCol,vec3(1.38,0.77,0.26),vGlint)*uPaperBoost), a);
        `}
        #include <colorspace_fragment>
      }`}),u=new o.Points(new o.BufferGeometry,d);u.frustumCulled=!1;const w=new o.Scene;w.add(u);const E=new o.OrthographicCamera(-1,1,1,-1,0,1);function F(f,g){n=Math.ceil(f/e),a=Math.ceil(g/e);const h=n*a,v=new Float32Array(h*3);let _=1234567;const y=()=>(_=_*16807%2147483647)/2147483647;for(let A=0,S=0;A<a;A++)for(let z=0;z<n;z++,S+=3)v[S]=(z+.5+(y()-.5)*.9)/n,v[S+1]=(A+.5+(y()-.5)*.9)/a,v[S+2]=y();t?.dispose(),t=new o.BufferGeometry,t.setAttribute("position",new o.BufferAttribute(new Float32Array(h*3),3)),t.setAttribute("seed",new o.BufferAttribute(v,3)),u.geometry=t}return{draw(f,{cssW:g,cssH:h}){(Math.ceil(g/e)!==n||Math.ceil(h/e)!==a)&&F(g,h),d.uniforms.uCss.value.set(g,h),f.setRenderTarget(null);const v=f.autoClear;f.autoClear=!1,f.render(w,E),f.autoClear=v}}}export{I as SCAN_DECL,G as SCAN_FIELD_HOOK,$ as SCAN_LOOK_HOOK,T as SCAN_OPTION,B as createScanOption,O as scanUniforms};
