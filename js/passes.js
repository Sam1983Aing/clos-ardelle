import*as e from"three";import{CH as d}from"./world/layout.js";import{SCAN_DECL as x,SCAN_FIELD_HOOK as w,SCAN_LOOK_HOOK as g,scanUniforms as k}from"./scan-options.js";const u=`
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); vec2 u = f*f*(3.-2.*f);
  return mix(mix(hash12(i), hash12(i+vec2(1.,0.)), u.x), mix(hash12(i+vec2(0.,1.)), hash12(i+vec2(1.,1.)), u.x), u.y); }
float fbm2(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++){ s += a*vnoise(p); p = p*2.03 + 17.1; a *= .5; } return s/.9375; }
`,y=`
uniform float uNear; uniform float uFar; uniform float uTime; uniform float uBoil;
uniform vec3 uPaper; uniform vec3 uInkCol;
float viewZ(sampler2D d, vec2 uv){ float z = texture2D(d, uv).x; return uNear*uFar/(uFar - z*(uFar-uNear)); }
float lum(vec3 c){ return dot(c, vec3(.2126,.7152,.0722)); }
`,c=`${y}
uniform vec4 uFinial;
float finial(vec2 sc,float nib){
  vec2 v=uFinial.zw-uFinial.xy;
  float len=dot(v,v);
  if(len<.001 || abs(sc.x-uFinial.x)>abs(v.x)+4.)return 0.;
  vec2 p=sc-uFinial.xy;
  float t=clamp(dot(p,v)/len,0.,1.);
  float sep=length(p-v*t)/max(nib,1.);
  return .93*(1.-smoothstep(.28,1.1,sep));
}
vec3 paperAt(vec2 sc){
  float px=max(length(dFdx(sc)),length(dFdy(sc)));
  float g = fbm2(sc*.036)-.5;
  vec2 skew=vec2(sc.x+.32*sc.y,sc.y-.16*sc.x);
  float strands=(vnoise(skew*vec2(.044,.385))-.5)*(1.-smoothstep(.88,2.17,px));
  float grain=(vnoise(skew*.393+17.)-.5)*(1.-smoothstep(.90,2.22,px));
  float felt=vnoise(skew*vec2(.098,.143)+13.)-.5;
  float tooth=.069*g+.067*felt+.088*strands+.082*grain;
  return uPaper*(.995+tooth) + vec3(.014,.003,-.012)*g;
}
vec2 printMarks(sampler2D tC, sampler2D tD, vec2 uv, vec2 spx, vec2 sc, float legacyHatch){
  float bt = mod(floor(uTime*7.),1024.);
  vec2 bend=vec2(vnoise(sc*.028),vnoise(sc*.028+41.3))-.5;
  vec2 pulse=vec2(vnoise(sc*.018+bt*1.3),vnoise(sc*.018+61.7-bt*.84))-.5;
  vec2 wob = (bend*1.32+pulse*.60*uBoil)*spx;
  vec2 p = uv + wob;
  float zc = viewZ(tD, p);
  float far = smoothstep(uFar*0.6, uFar*0.95, zc);
  float w = mix(1.32,1.06,smoothstep(5.,206.,zc));
  float nib=max(length(dFdx(uv)/spx),length(dFdy(uv)/spx));
  w=max(w,clamp(.66*nib,.68,1.58));
  vec2 o = spx*w;
  float zl = viewZ(tD, p - vec2(o.x, 0.)); float zr = viewZ(tD, p + vec2(o.x, 0.));
  float zu = viewZ(tD, p + vec2(0., o.y)); float zd = viewZ(tD, p - vec2(0., o.y));
  float jump = max(max(max(zl, zr), max(zu, zd)) - zc, 0.)/zc;
  float ic = 1./zc;
  float lap = abs(1./zl + 1./zr + 1./zu + 1./zd - 4.*ic)/ic;
  float spread = max(max(abs(zl-zc), abs(zr-zc)), max(abs(zu-zc), abs(zd-zc)))/zc;
  float e = max(smoothstep(0.035, 0.11, jump), smoothstep(0.018, 0.06, lap) * (1. - step(0.25, spread)));
  float nearest=min(min(zl,zr),min(zu,zd));
  float skyline=smoothstep(.82,.97,zc/uFar)*(1.-smoothstep(210.,440.,nearest));
  e=max(e,skyline*.95);
  float pressure=.88+.12*vnoise(sc*.105);
  float fade = mix(1.,.40,smoothstep(176.,790.,mix(zc,nearest,skyline)))*pressure;
  float nearVines=1.-smoothstep(28.,100.,zc);
  fade*=1.-(.108+.094*(vnoise(sc*.033)-.5))*nearVines;
  float mast=finial(sc,nib);
  e=min(1.,e*(1.10+.09*smoothstep(.05,.29,jump)));
  if (legacyHatch < 0.001) return vec2(max(mast,clamp(e*fade,0.0,1.0)),0.0);
  float L = lum(texture2D(tC, p).rgb);
  L = L / (1. + L);
  float n=vnoise(sc*.016)*1.18+.061*uBoil*pulse.x;
  float d1 = abs(fract((sc.x + sc.y)/7. + n) - .5)*7.;
  float d2 = abs(fract((sc.x - sc.y)/7.5 + n*1.3) - .5)*7.5;
  float dash1 = smoothstep(0.32, 0.5, vnoise(vec2((sc.x - sc.y)*0.085, floor((sc.x + sc.y)/7. + n)*3.7)));
  float dash2 = smoothstep(0.32, 0.5, vnoise(vec2((sc.x + sc.y)*0.085, floor((sc.x - sc.y)/7.5 + n*1.3)*5.3)));
  float h1 = (1. - smoothstep(0.45, 1.05, d1)) * smoothstep(0.15, 0.06, L) * dash1;
  float h2 = (1. - smoothstep(0.45, 1.05, d2)) * smoothstep(0.05, 0.015, L) * dash2;
  float strokes = smoothstep(0.22, 0.55, vnoise(vec2(sc.x - sc.y, sc.x + sc.y)*vec2(0.05, 0.011) + uBoil*pulse*.24));
  float h = max(h1, h2) * mix(0.5, 1., strokes) * (1. - far);
  float deposit=.24*h1*h2+.135*e*h;
  float support=1.-smoothstep(2.1,4.7,nib);
  return max(vec2(mast,0.),clamp(vec2(e+deposit,h*.70*support+deposit)*fade,0.,1.));
}
vec2 inkParts(sampler2D tC, sampler2D tD, vec2 uv, vec2 spx, vec2 sc){
  return printMarks(tC,tD,uv,spx,sc,1.0);
}
`,p="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";function C(){const o=new e.Scene,r=new e.OrthographicCamera(-1,1,1,-1,0,1),a=new e.Mesh(new e.PlaneGeometry(2,2));return a.frustumCulled=!1,o.add(a),{draw(t,n,i=null,l=!0){a.material=n,t.setRenderTarget(i);const s=t.autoClear;t.autoClear=l,t.render(o,r),t.autoClear=s}}}const b=new e.Color("#EEE6D6"),z=new e.Color("#231B16");function m(){return{uNear:{value:.25},uFar:{value:2400},uTime:{value:0},uBoil:{value:0},uFinial:{value:new e.Vector4},uPaper:{value:b.clone()},uInkCol:{value:z.clone()}}}function A({typeTex:o,artTarget:r,artRes:a,label:t,labelArtGLSL:n}){return new e.ShaderMaterial({uniforms:{...m(),tType:{value:o},tArt:{value:r.texture},tArtDepth:{value:r.depthTexture},uArtRes:{value:new e.Vector2(a[0],a[1])},uThetaL:{value:t.thetaL},uThetaA:{value:t.thetaA},uWinV:{value:new e.Vector2(t.winV[0],t.winV[1])},uLabelRes:{value:new e.Vector2(t.res[0],t.res[1])},uDraw:{value:1},uHatch:{value:1},uOrigin:{value:new e.Vector2(.45,.7)},uCamD:{value:((t.camDist??1e4)+t.r)/t.r}},vertexShader:p,fragmentShader:`
      ${u}${c}${n}
      varying vec2 vUv;
      uniform float uCamD;
      uniform sampler2D tType; uniform sampler2D tArt; uniform sampler2D tArtDepth;
      uniform vec2 uArtRes; uniform vec2 uLabelRes; uniform float uThetaL; uniform float uThetaA; uniform vec2 uWinV;
      uniform float uDraw; uniform float uHatch; uniform vec2 uOrigin;
      void main(){
        vec2 a = labelArt(vUv, uThetaL, uThetaA, uWinV, uCamD);
        vec3 col = paperAt(vUv*uLabelRes*0.8);
        if (a.x > 0. && a.x < 1. && a.y > 0. && a.y < 1.) {
          vec2 sc = a*uArtRes;
          col = paperAt(sc);
          vec2 ink = inkParts(tArt, tArtDepth, a, 1./uArtRes, sc);
          float order = distance(a*vec2(uArtRes.x/uArtRes.y, 1.), uOrigin*vec2(uArtRes.x/uArtRes.y, 1.))*0.9 + (vnoise(sc*0.01) - .5)*0.25;
          float drawE = smoothstep(order, order + 0.04, uDraw*1.25);
          float drawH = smoothstep(order, order + 0.1, uHatch*1.3) * drawE;
          float edge = min(min(a.x, 1.-a.x)*uArtRes.x/uArtRes.y, min(a.y, 1.-a.y));
          float fade = smoothstep(0.0, 0.06, edge + (vnoise(sc*0.035)-.5)*0.05);
          col = mix(col, uInkCol, max(ink.x*drawE, ink.y*drawH)*fade);
        }
        vec4 t = texture2D(tType, vUv);
        col = mix(col, t.rgb, t.a);
        gl_FragColor = vec4(col, 1.);
      }`,depthTest:!1,depthWrite:!1})}function P({plate:o,hdrTexture:r,depthTexture:a,artRes:t,gradeGLSL:n,gradeUniforms:i}){return new e.ShaderMaterial({uniforms:{...m(),...i,tColor:{value:r},tDepth:{value:a},tPrint:{value:o.texture},tPrintZ:{value:o.depthTexture},uTransfer:{value:0},uArtRes:{value:new e.Vector2(t[0],t[1])},uFrame:{value:new e.Vector4(0,0,1,1)},uEtch:{value:0},uClipToWorld:{value:new e.Matrix4},uScan:{value:0},uScanW:{value:6},uSkyReveal:{value:0},uDrawing:{value:1},uPaperBoost:{value:1},uFade:{value:1},uWin:{value:new e.Vector4(-1,-1,1,1)},uWinOn:{value:0},...k()},vertexShader:p,fragmentShader:`
      ${u}${c}${n}
      varying vec2 vUv;
      uniform sampler2D tColor; uniform sampler2D tDepth;
      uniform vec2 uArtRes; uniform vec4 uFrame;
      uniform float uScan; uniform float uScanW; uniform float uSkyReveal; uniform float uDrawing; uniform float uFade;
      uniform vec4 uWin; uniform float uWinOn; uniform float uPaperBoost;
      uniform float uEtch; uniform mat4 uClipToWorld;
      uniform sampler2D tPrint,tPrintZ; uniform float uTransfer;${x}
      float engravedLine(float phase, float inkWidth){
        float footprint = max(fwidth(phase), 0.001);
        float distanceToLine = abs(fract(phase + 0.5) - 0.5);
        float edge = max(0.018, footprint*0.52);
        return (1.0 - smoothstep(inkWidth - edge, inkWidth + edge, distanceToLine)) *
               (1.0 - smoothstep(0.41, 0.85, footprint));
      }
      float windowStroke(vec2 point, vec2 extent, float nib){
        vec2 q = abs(point)-extent;
        float edge = length(max(q,0.0)) + min(max(q.x,q.y),0.0);
        float frame = 1.0-smoothstep(nib*0.35,nib*1.50,abs(edge));
        float opening = 1.0-smoothstep(-nib*0.7,nib*0.7,edge);
        float mullion = (1.0-smoothstep(nib*0.42,nib*1.05,abs(point.x))) *
                        (1.0-smoothstep(extent.y-nib,extent.y,abs(point.y)));
        return max(frame,opening*(0.48+0.36*mullion));
      }
      float facadeInk(vec3 p, float nib){
        float y = p.y - ${d.y.toFixed(5)};
        if (p.z > -117.3 || p.z < -131.8 || p.x < -20.65 || p.x > 13.4 || y < 0.0 || y > 19.2) return 0.0;
        float mark = 0.0;
        if (p.x >= -13.25 && p.z >= -120.7 && y < 10.25) {
          float x = abs(p.x);
          float column = abs(mod(x-2.9+1.75,3.5)-1.75);
          if (x > 11.5) column = 5.0;
          if (x < 1.45) column = x;
          mark = windowStroke(vec2(column,y-2.1),vec2(0.65,1.2),nib);
          mark = max(mark,windowStroke(vec2(column,y-6.1),vec2(0.65,1.1),nib));
          mark = max(mark,windowStroke(vec2(column,y-9.04),vec2(0.36,0.26),nib));
          mark = max(mark,(1.0-smoothstep(nib*0.45,nib*1.6,abs(y-4.36)))*0.72);
        } else if (p.x < -12.95 && p.z >= -121.8 && y < 16.4) {
          float x = p.x+16.5;
          mark = windowStroke(vec2(x,y-5.2),vec2(0.475,0.8),nib);
          mark = max(mark,windowStroke(vec2(x,y-9.9),vec2(0.45,0.7),nib));
          mark = max(mark,windowStroke(vec2(x,y-13.45),vec2(0.4,0.55),nib));
          mark = max(mark,(1.0-smoothstep(nib*0.45,nib*1.55,abs(y-14.44)))*0.78);
        }
        float eave = p.x < -13.05 ? 16.0 : 10.0;
        if (y >= eave - 0.15) {
          mark = max(mark,1.0-smoothstep(nib*0.45,nib*1.9,abs(y-eave)));
          mark = max(mark,engravedLine(p.x*2.18 + p.z*0.23,0.074)*0.54);
        }
        return mark;
      }
      vec2 etching(vec2 outline, vec3 hdr, vec3 point, vec2 screen, vec2 penPixel){
        vec3 normal = cross(dFdx(point), dFdy(point));
        normal = normalize(normal + vec3(0.0000000001));
        float wall = 1.0 - smoothstep(0.27, 0.78, abs(normal.y));
        float face = smoothstep(0.38, 0.83, abs(normal.z));
        float horizontal = mix(point.z, point.x, face);
        float wobble = (vnoise(point.xz*0.7 + point.y*0.31) - 0.5)*0.53;
        vec2 paper=screen*vec2(.047,.27);
        float raked=engravedLine(screen.y*.111+screen.x*.009+wobble*.45,.082);
        float groundPrimary = raked*smoothstep(.33,.75,vnoise(paper))*.77;
        float wallPrimary = engravedLine(horizontal*2.75 + wobble + point.y*0.035, 0.064);
        float crossHatch = engravedLine(point.y*2.45 + 0.32*horizontal + wobble, 0.061);
        float L = lum(hdr);
        float shade = 1.0 - smoothstep(0.055, 0.31, L/(1.0 + L));
        float pressure = 0.36 + 0.61*vnoise(screen*vec2(0.038, 0.016));
        float hatch = (mix(groundPrimary, wallPrimary, wall) + crossHatch*shade*0.44)*pressure*shade;
        float lateral = lum(texture2D(tColor, vUv + vec2(penPixel.x, 0.0)).rgb);
        float upper = lum(texture2D(tColor, vUv + vec2(0.0, penPixel.y)).rgb);
        float relief = max(lateral - L, upper - L) / (0.11 + L);
        float detail = smoothstep(0.12, 0.64, relief)*(0.34 + 0.62*wall)*pressure;
        float nib = clamp(max(fwidth(point.x), fwidth(point.y))*0.9,0.085,0.25);
        detail = max(detail,facadeInk(point,nib)*(0.89+0.11*pressure));
        float dryNib = 0.976 + 0.105*vnoise(screen*0.084);
        return vec2(max(outline.x*dryNib, detail), min(0.65, hatch));
      }
      void main(){
        vec2 plateUV=(vUv-uFrame.xy)/uFrame.zw;
        vec2 inkPlate=vec2(0.);
        if(uWinOn>.5 && uTransfer>.0){
          vec2 sc=plateUV*uArtRes;
          vec2 border=min(plateUV,1.-plateUV);
          float rim=smoothstep(.0,.06,min(border.x*uArtRes.x/uArtRes.y,border.y));
          inkPlate=inkParts(tPrint,tPrintZ,plateUV,1./uArtRes,sc)*rim;
          if(uTransfer>=1.){
            float dist=min(min(plateUV.x,1.-plateUV.x)*uArtRes.x/uArtRes.y,min(plateUV.y,1.-plateUV.y));
            float deckle=smoothstep(.0,.06,dist+(vnoise(sc*.035)-.5)*.05);
            float spread=smoothstep(.07,.955,uFade);
            float opacity=mix(deckle,1.,spread)*uFade;
            vec3 colour=mix(paperAt(sc),uInkCol,max(inkPlate.x,inkPlate.y)*deckle)*uPaperBoost;
            gl_FragColor=vec4(gradeColor(colour),opacity);
            #include <colorspace_fragment>
            return;
          }
        }
        vec3 hdr = texture2D(tColor, vUv).rgb;
        vec3 lin = hdr;
        if (uDrawing > 0.001) {
          vec2 sc = (vUv - uFrame.xy)/uFrame.zw * uArtRes;
          vec2 spx = uFrame.zw/uArtRes;
          float depth = texture2D(tDepth,vUv).r;
          float z = uNear*uFar/(uFar - depth*(uFar-uNear));
          float sky = step(uFar*0.98, z);
          vec4 depthPoint = uClipToWorld*vec4(vUv*2.0 - 1.0, depth*2.0 - 1.0, 1.0);
          vec3 point = depthPoint.xyz/depthPoint.w;
          float inkEdge = 0.76*vnoise(point.xz*vec2(0.14,0.075)) + 0.24*vnoise(point.xz*0.36);
          float d = z - uScan + (inkEdge - 0.5)*min(18.0,uScanW*0.92);
          float width = clamp(fwidth(z)*0.65, 0.01, 0.16);
          float reveal = mix(1.0 - smoothstep(-width, width, d), uSkyReveal, sky);${w}
          vec2 ink = vec2(0.0);
          if (uEtch < 0.999 || (sky < 0.5 && reveal < 1.0)) {
            ink = printMarks(tColor,tDepth,vUv,spx,sc,1.0-uEtch);
            if (uEtch > 0.001) ink = mix(ink, mix(etching(ink,hdr,point,sc,spx),vec2(ink.x,0.),sky),uEtch);
          }
          float leadingEdge = 1.0 - smoothstep(0.0, max(0.18, uScanW*0.16), abs(d));
          if (uWinOn>.5) ink=mix(ink,inkPlate,uTransfer);
          float marks = max(ink.x*(1.0 + 0.13*leadingEdge), ink.y);
          vec3 drawing = mix(paperAt(sc), uInkCol, clamp(marks, 0.0, 1.0))*uPaperBoost;${g}
          lin = mix(drawing, hdr, reveal);
          lin = mix(hdr, lin, uDrawing);
        }
        vec2 wa = ((vUv*2. - 1.) - uWin.xy)/(uWin.zw - uWin.xy);
        float artAspect = uArtRes.x/uArtRes.y;
        float wedge = min(min(wa.x, 1. - wa.x)*artAspect, min(wa.y, 1. - wa.y));
        float win = mix(1., smoothstep(0.0, 0.06, wedge), uWinOn*(1.-smoothstep(.07,.955,uFade)));
        gl_FragColor = vec4(gradeColor(lin), uFade * win);
        #include <colorspace_fragment>
      }`,transparent:!0,depthTest:!1,depthWrite:!1})}function L({hdrTexture:o,depthTexture:r,artRes:a,gradeGLSL:t,gradeUniforms:n,sectionTex:i,topTex:l,box:s,Lw:f,Ln:v,UT:h}){return new e.ShaderMaterial({uniforms:{...m(),...n,tColor:{value:o},tDepth:{value:r},tSection:{value:i},tTop:{value:l},uArtRes:{value:new e.Vector2(a[0],a[1])},uFrame:{value:new e.Vector4(0,0,1,1)},uInvProj:{value:new e.Matrix4},uCamWorld:{value:new e.Matrix4},uCamPos:{value:new e.Vector3},uBox:{value:new e.Vector4(s.xa,s.xb,s.zc,s.zn)},uFace:{value:new e.Vector4(f,v,h,s.depth)},uGround:{value:new e.Vector4(0,1,0,0)},uMargin:{value:new e.Vector4(1.4,4.5,6,6.5)},uSoak:{value:0},uLine:{value:0},uOpen:{value:0},uDraw:{value:0},uPaperBoost:{value:1},uWash:{value:new e.Color(.88,.57,.45)}},vertexShader:p,fragmentShader:`
      ${u}${c}${t}
      varying vec2 vUv;
      uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tSection; uniform sampler2D tTop;
      uniform vec2 uArtRes; uniform vec4 uFrame;
      uniform mat4 uInvProj; uniform mat4 uCamWorld; uniform vec3 uCamPos;
      uniform vec4 uBox; uniform vec4 uFace; uniform vec4 uGround; uniform vec4 uMargin;
      uniform float uSoak; uniform float uLine; uniform float uOpen; uniform float uDraw; uniform float uPaperBoost;
      uniform vec3 uWash;
      vec3 worldAt(vec2 uv, float d){ vec4 v = uInvProj * vec4(uv*2. - 1., d*2. - 1., 1.); v /= v.w; return (uCamWorld * v).xyz; }
      float uTex(float u){
        float lw = uFace.x, ln = uFace.y;
        float x = u < lw ? u*(1024./lw) : (u < lw + ln ? 1024. + (u - lw)*(2048./ln) : 3072. + (u - lw - ln)*(1024./lw));
        return x/4096.;
      }
      void main(){
        float depth = texture2D(tDepth, vUv).r;
        if (depth >= 0.999999) discard;
        vec3 P = worldAt(vUv, depth);
        float along = P.x - uBox.x;
        float top = texture2D(tTop, vec2(clamp((uFace.x + along)/uFace.z, 0.0, 1.0), 0.5)).r;
        float below = top - P.y;
        float front = P.z - uBox.z;
        float onFace = (1.0 - smoothstep(0.09, 0.19, abs(front)))*step(-0.018, below)*step(0.001, uOpen);
        float onLip = (1.0 - smoothstep(0.045, 0.12, abs(below - front*uGround.z))) *
                      step(-0.89, front)*step(front, 0.04);
        if (max(onFace,onLip) <= 0.0 || along < -0.02 || along > uFace.y + 0.02) discard;
        float v = onFace > onLip ? below : front;
        vec2 sheet = vec2(along, v);
        float fibres = vnoise(sheet*vec2(2.0,17.0));
        float tear = (vnoise(sheet*1.9) - 0.5)*0.075 + (fibres - 0.5)*0.035;
        float edgeX = min(along-0.36, uFace.y-0.36-along);
        float pageBottom = -0.68 + 7.26*uDraw;
        float edge = min(edgeX + tear, min(v + 0.68 + tear, pageBottom - v + tear*0.8));
        float pixel = max(0.009, min(0.08, fwidth(edge)));
        float mask = smoothstep(-pixel, pixel, edge);
        float sheetCoverage = max(onFace, onLip)*uSoak;
        if (mask < 0.002) {
          float shadow = (1.0 - smoothstep(0.0, 0.15, -edge))*0.28*sheetCoverage;
          if (shadow < 0.004) discard;
          gl_FragColor = vec4(0.0, 0.0, 0.0, shadow); return;
        }
        vec2 sc = sheet*101.0;
        vec3 paper = paperAt(sc);
        float lip = 1.0 - smoothstep(0.015, 0.12, max(0.0,pageBottom-v));
        paper *= 0.97 + 0.035*fibres + 0.09*lip;
        paper *= mix(0.94, 1.0, smoothstep(0.0,0.045,edge));
        float ink = 0.0;
        if (v > 0.0 && onFace > 0.5) {
          vec4 marks = texture2D(tSection, vec2(uTex(uFace.x + along), clamp(v/uFace.w,0.0,1.0)));
          float lith = pow(clamp(marks.r*1.42,0.0,1.0),.72);
          float root = smoothstep(0.035, 0.72, marks.g);
          float stipple = (1.0 - marks.a)*0.56;
          float grain = 0.78 + 0.18*vnoise(sc*0.37);
          ink = max(lith*grain, stipple);
          paper *= mix(vec3(1.0), uWash, marks.b*0.62);
          paper = mix(paper, uInkCol, ink);
          float rootLip = max(0.0, dFdx(root)*0.32 - dFdy(root)*0.2);
          paper = mix(paper, uInkCol*vec3(1.42,1.14,1.0) + rootLip*0.055, root*0.93);
        } else {
          float seam = (1.0-smoothstep(0.007, 0.04,abs(front+0.01)))*uLine;
          paper = mix(paper, uInkCol, seam*0.69);
        }
        gl_FragColor = vec4(gradeColor(paper*uPaperBoost), mask*sheetCoverage);
        #include <colorspace_fragment>
      }`,transparent:!0,depthTest:!1,depthWrite:!1})}export{c as INK,z as INKC,y as INK_CORE,u as NOISE,b as PAPER,C as createQuad,L as cutPassMaterial,A as labelPassMaterial,P as worldPassMaterial};
