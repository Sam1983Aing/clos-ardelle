import*as n from"three";import{buildWineGlass as kt,WG as ce}from"./room.js";import{BOTTLE as we}from"./bottle.js";import{H_NOISE as ft,H_BOTTLE as Tt}from"./glsl.js";import{LENS as Et}from"./hero-options.js";const G=(t,a=0,e=1)=>Math.min(e,Math.max(a,t)),y=(t,a,e)=>t+(a-t)*e,z=(t,a,e)=>{const o=G((e-t)/(a-t));return o*o*(3-2*o)},Re=(t,a,e)=>{const o=G((e-t)/(a-t));return o*o*o*(o*(o*6-15)+10)},ue=new URLSearchParams(typeof location<"u"?location.search:""),w=(t,a)=>ue.has(t)?Number(ue.get(t)):a,Ct=w("pimp",1),ht=w("pfroth",0);function Fe(t){const a=t.length,e=t.map(r=>r[0]),o=t.map(r=>r[1]),l=[],p=new Array(a).fill(0);for(let r=0;r<a-1;r++)l.push((o[r+1]-o[r])/(e[r+1]-e[r]));for(let r=1;r<a-1;r++)p[r]=l[r-1]*l[r]<=0?0:(l[r-1]+l[r])/2;for(let r=0;r<a-1;r++){if(l[r]===0){p[r]=p[r+1]=0;continue}const c=p[r]/l[r],v=p[r+1]/l[r],b=c*c+v*v;if(b>9){const M=3/Math.sqrt(b);p[r]=M*c*l[r],p[r+1]=M*v*l[r]}}return r=>{if(r<=e[0])return o[0];if(r>=e[a-1])return o[a-1];let c=0;for(;r>e[c+1];)c++;const v=e[c+1]-e[c],b=(r-e[c])/v,M=b*b,m=M*b;return(2*m-3*M+1)*o[c]+(m-2*M+b)*v*p[c]+(-2*m+3*M)*o[c+1]+(m-M)*v*p[c+1]}}const T={glass:[w("gx",.24),w("gz",.2)],dur:w("pdur",7.8),copy:w("pcopy",7.05),levelReal:ue.get("pourlevel")==="real",mir:ue.get("pside")==="left"?1:-1,vol:125e-6,sigma:(ue.get("wsig")||"380,1500,880").split(",").map(Number)},B=new n.Vector3(T.glass[0],0,T.glass[1]),j=T.mir,pt=new n.Vector3(0,-9.81,0),g={c:ce.bowlC,a:ce.a,b:ce.b,bottom:ce.bowlC-ce.b};function It(t){const a=Math.min(t-g.c,0),e=g.b;return a<=-e?0:Math.PI*g.a*g.a*(a+e-(a**3+e**3)/(3*e*e))}const mt=(()=>{const a=[],e=[];for(let o=0;o<=256;o++){const l=g.bottom+(g.c-g.bottom)*(o/256);a.push(l),e.push(It(l))}return o=>{if(o<=0)return g.bottom;if(o>=e[256])return a[256];let l=0;for(;e[l+1]<o;)l++;return y(a[l],a[l+1],(o-e[l])/(e[l+1]-e[l]))}})(),dt=mt(T.vol),vt=(()=>{let t=0,a=we.level;const e=2e-4;for(;t<T.vol&&a>.02;){const o=Math.max(we.R(a)-we.wall*(a>.17?1.15:1),.004);t+=Math.PI*o*o*e,a-=e}return a})(),i={in0:.45,flow0:1.28,flow1:4.5,flowEnd:4.78,away:5.3,home:5.85,cam0:5.3,cam1:0};i.cam1=T.dur;const wt=T.vol/(i.flowEnd-i.flow0-.22);function De(t){if(t<i.flow0||t>i.flowEnd+.05)return 0;const a=z(i.flow0,i.flow0+.22,t),e=1-Re(i.flow1,i.flowEnd,t),o=1+.07*Math.sin(2*Math.PI*2.4*t)+.035*Math.sin(2*Math.PI*3.7*t+1.3)+.045*Math.sin(2*Math.PI*7.3*t+.4);return wt*a*e*o}const Rt=(()=>{const t=.004166666666666667,a=Math.ceil(9/t),e=new Float32Array(a+1);for(let l=1;l<=a;l++)e[l]=e[l-1]+De((l-.5)*t-.16)*t;const o=T.vol/e[a];return l=>{const p=G(l/t,0,a),r=Math.floor(p),c=p-r;return o*y(e[r],e[Math.min(a,r+1)],c)}})(),ge=t=>mt(Rt(t)),fe=Fe([[0,.62],[i.in0,.62],[1.05,1.32],[i.flow0,1.58],[2.6,1.7],[i.flow1,1.83],[i.flowEnd,1.38],[5.05,1.02],[i.away,.55]]),Ft=Fe([[0,.6],[i.in0,.6],[1.05,.285],[i.flow0,.248],[3,.252],[i.flow1,.256],[i.flowEnd,.268],[5.05,.31],[i.away,.47]]),Dt=Fe([[0,-.3],[i.in0,-.3],[1.05,-.095],[i.flow0,-.062],[i.flow1,-.06],[i.flowEnd,-.072],[5.05,-.11],[i.away,-.24]]),Wt=.0129,Ut=.3,We=new n.Vector3,gt=new n.Vector3;function xt(t){return .32+.08*G(De(t)/wt)}function Ht(t,a,e){const o=xt(e),l=o*Math.sin(t),p=o*Math.cos(t),r=a-Math.max(ge(e),g.bottom+.004),c=(p+Math.sqrt(p*p+2*9.81*Math.max(r,.01)))/9.81;return l*c}const Nt=-.004;function xe(t,a=new n.Vector3){const e=fe(t),o=Ft(t),l=1-z(i.flow0-.35,i.flow0,t)*(1-z(i.flowEnd-.1,5.05,t)),p=Nt-Ht(e,o,t),r=.0025*Math.sin(1.7*t+.4)+.0015*Math.sin(3.1*t),c=y(p+r,Dt(t),l);return a.set(B.x+j*c,o,B.z+.0015*Math.sin(1.3*t))}function Ue(t,a=We){const e=fe(t);return a.set(j*Math.sin(e),Math.cos(e),0)}const U=new n.Vector3,yt=new n.Vector3;function bt(t){if(t>=i.home)return{x:0,y:0,z:0,th:0};const a=Math.min(t,i.away),e=fe(a);if(xe(a,yt),Ue(a,We),gt.set(j*Math.cos(e),-Math.sin(e),0),U.copy(yt).addScaledVector(We,-Ut).addScaledVector(gt,-Wt),t<=i.away)return{x:U.x,y:U.y,z:U.z,th:e};const o=Re(i.away,i.home,t),l=1-o,p=0,r=Math.max(U.y,.45)+.35;return{x:l*l*U.x+2*l*o*p,y:l*l*U.y+2*l*o*r,z:l*l*U.z+2*l*o*0,th:e*(1-z(0,.6,o))}}const qt=t=>{const a=Et.studio,e=o=>y(a.d[o][0],a.p[o][0],t);return{rot:e("rot"),az:e("az"),el:e("el"),D:e("D"),H:e("H"),sx:e("sx"),sy:e("sy"),ap:e("ap")}},Mt={d:{H:w("hh",1.05),sx:w("hsx",-.07),sy:w("hsy",.02),az:0,el:0},p:{H:1.3,sx:-.62,sy:.02,az:0,el:0}},zt=t=>{const a=Mt.d,e=Mt.p;return{H:y(a.H,e.H,t),sx:y(a.sx,e.sx,t),sy:y(a.sy,e.sy,t),az:y(a.az,e.az,t),el:y(a.el,e.el,t)}},Bt={d:{c:[B.x+w("cx",-j*.075),w("cy",.14),B.z+w("cz",0)],H0:w("ch0",.3),H1:w("ch1",.282),el:w("cel",.22),az:w("caz",.1)},p:{c:[B.x-j*.03,.15,B.z],H0:.5,H1:.46,el:.22,az:.1}},He=new n.Vector3,Ne=new n.Vector3,ye=new n.Vector3,qe=new n.Vector3,Ge=new n.Vector3,be=new n.Vector3;function Gt(t,a,e,o,l,p){Ne.set(0,.148,0),He.set(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)).multiplyScalar(o).add(Ne),ye.copy(Ne).sub(He).normalize(),qe.crossVectors(ye,Ge.set(0,1,0)).normalize(),Ge.crossVectors(qe,ye),be.copy(t).sub(He);const r=be.dot(ye),c=be.dot(qe)/r,v=be.dot(Ge)/r,b=l/(2*o),M=b*p;return[-c/M,-v/b]}function jt(){return typeof innerWidth<"u"&&innerHeight?innerWidth/innerHeight:1.6}function At(t,a){const e=z(1.05,.62,a),o=qt(e),l=zt(e),p={az:o.az+l.az,el:o.el+l.el,D:o.D,H:o.H*l.H,sx:o.sx+l.sx,sy:o.sy+l.sy},r=Bt.d,c=Bt.p,v=y(y(r.H0,r.H1,z(0,i.flow1,t)),y(c.H0,c.H1,z(0,i.flow1,t)),e),b=y(r.el,c.el,e),M=y(r.az,c.az,e),m=new n.Vector3(y(r.c[0],c.c[0],e),y(r.c[1],c.c[1],e)+.004*z(0,i.flow1,t),y(r.c[2],c.c[2],e)),[L,H]=Gt(m,M,b,o.D,v,a),E={az:M,el:b,D:o.D,H:v,sx:L,sy:H},C=Re(i.cam0,i.cam1,t),oe=Math.pow(C,.85);return{az:y(E.az,p.az,C),el:y(E.el,p.el,C),D:p.D,H:Math.exp(y(Math.log(E.H),Math.log(p.H),oe)),sx:y(E.sx,p.sx,C),sy:y(E.sy,p.sy,C),hero:p,B:o}}function Zt(){const t=T.dur;return{id:"pour",duration:t,copyDelay:T.copy,offsets(a,e,o=null){const l=typeof o=="number"?o:o?.aspect??jt(),p=typeof o=="object"&&o&&Number.isFinite(o.k)?o.k:z(1.05,.62,l),r=zt(p),c=1-z(0,.56,a),v={rot:0,az:r.az*c,el:r.el*c,D:1,H:Math.exp(Math.log(r.H)*c),sx:r.sx*c,sy:r.sy*c,ap:0};if(e>=1)return v;const b=e*t,M=z(i.home-.25,i.home,b),m=At(b,l),L=y(1-z(.3,.5,a),1-z(0,.22,a),M);return v.az+=(m.az-m.hero.az)*L,v.el+=(m.el-m.hero.el)*L,v.H*=Math.exp(Math.log(m.H/m.hero.H)*L),v.sx+=(m.sx-m.hero.sx)*L,v.sy+=(m.sy-m.hero.sy)*L,v},bottle(a,e){const o=bt(G(e)*t);return{pos:[o.x,o.y,o.z],tilt:[0,0,-j*o.th]}},async build(a){return Ot(a,t)}}}function Ot({THREE:t=n,scene:a,U:e,bottle:o,room:l,renderer:p},r){const c=[],v=[],b=new n.Vector3(...T.sigma),M=l.glassEnv||l.env,m=kt({U:e,env:M});m.place(B.x,B.z),m.wine.visible=!1,m.glass.material.envMapIntensity=1,a.add(m.group),v.push(...m.materials),c.push(...m.geometries);const L={uLvl:{value:g.bottom},uBowl:{value:new n.Vector4(g.c,g.a,g.b,7e-4)},uImp:{value:new n.Vector4(0,0,0,0)},uRing:{value:new n.Vector4(0,0,0,0)},uFoam:{value:0}},H=40,E=28,C=128,oe=[],je=[];for(let s=0;s<=C;s++){const f=s/C*Math.PI*2;for(let x=0;x<=H+E;x++){const h=x<=H?x/H:1+(x-H)/E;oe.push(Math.sin(f),h,Math.cos(f))}}const Me=H+E+1;for(let s=0;s<C;s++)for(let f=0;f<Me-1;f++){const x=s*Me+f,h=(s+1)*Me+f;je.push(x,h,x+1,h,h+1,x+1)}const O=new n.BufferGeometry;O.setAttribute("position",new n.Float32BufferAttribute(oe,3)),O.setAttribute("normal",new n.Float32BufferAttribute(new Array(oe.length).fill(0),3)),O.setIndex(je),O.boundingSphere=new n.Sphere(new n.Vector3(0,g.c,0),.08);const ae=.01,ne=new n.MeshPhysicalMaterial({color:16777215,roughness:w("wrough",.07),metalness:0,transmission:1,ior:1.345,thickness:.05,attenuationColor:new n.Color().setRGB(Math.exp(-b.x*ae),Math.exp(-b.y*ae),Math.exp(-b.z*ae),n.LinearSRGBColorSpace),attenuationDistance:ae,specularIntensity:1,envMap:M,envMapIntensity:1});ne.onBeforeCompile=s=>{Object.assign(s.uniforms,L,{uTime:e.uTime}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        uniform float uLvl; uniform vec4 uBowl; uniform vec4 uImp; uniform vec4 uRing; uniform float uTime;
        varying vec3 vWL; varying float vTop; varying float vMen;
        void wineShape(vec3 p, out vec3 P, out vec3 N, out float top){
          vec2 dir = p.xz; float u = p.y;
          float A = uBowl.y - uBowl.w, B = uBowl.z - uBowl.w;
          float tl = asin(clamp((uLvl - uBowl.x)/B, -1.0, 1.0));
          float rw = A*cos(tl);
          if (u <= 1.0) {
            float an = -1.5707963 + u*(tl + 1.5707963);
            P = vec3(dir.x*A*cos(an), uBowl.x + B*sin(an), dir.y*A*cos(an));
            vec2 n2 = normalize(vec2(cos(an)/A, sin(an)/B));
            N = vec3(dir.x*n2.x, n2.y, dir.y*n2.x);
            top = 0.0; vMen = 0.0;
          } else {
            float s = u - 1.0;
            float r = rw*(1.0 - pow(s, 1.35));
            P = vec3(dir.x*r, uLvl, dir.y*r);
            float m = clamp((rw - r)/0.0024, 0.0, 1.0);
            P.y += 0.0011*pow(1.0 - m, 2.2);
            vMen = (m < 1.0 ? 0.0011*2.2*pow(1.0 - m, 1.2)/0.0024 : 0.0);   
            vec2 d = P.xz - uImp.xy; float rr = length(d), rj = max(uImp.z, 0.0008);
            P.y += uImp.w*(-0.0022*exp(-pow(rr/(1.3*rj), 2.0)) + 0.0007*exp(-pow((rr - 2.6*rj)/(1.2*rj), 2.0)));
            N = vec3(0.0, 1.0, 0.0);
            top = 1.0;
          }
        }`).replace("#include <beginnormal_vertex>",`
        vec3 wP, wN; float wTop;
        wineShape(position, wP, wN, wTop);
        vec3 objectNormal = wN;
        vWL = wP; vTop = wTop;`).replace("#include <begin_vertex>","vec3 transformed = wP;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uLvl; uniform vec4 uBowl; uniform vec4 uImp; uniform vec4 uRing; uniform float uTime; uniform float uFoam;
        varying vec3 vWL; varying float vTop; varying float vMen;
        float wh(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y)*p3.z); }
        float wn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0 - 2.0*f);
          return mix(mix(wh(i), wh(i + vec2(1, 0)), u.x), mix(wh(i + vec2(0, 1)), wh(i + vec2(1, 1)), u.x), u.y); }
        vec2 wineRings(vec2 p){
          vec2 d = p - uImp.xy; float r = max(length(d), 1e-4); vec2 dir = d/r;
          float on = uRing.y, after = uRing.z, t = uRing.x;
          float g = 0.0;
          float an = atan(d.y, d.x);
          float wob = wn(vec2(an*3.0, t*2.0))*2.0 + wn(vec2(an*7.0 + 5.0, t*3.1));      
          for (int i = 0; i < 3; i++){
            float fi = float(i);
            float k = 820.0 + 610.0*fi, c = 0.20 - 0.03*fi;
            float amp = (0.00006 - 0.000015*fi)*on*exp(-r/0.014)*(0.35 + 0.65*wn(vec2(r*400.0 - t*60.0, an*2.0 + fi)))
                      *smoothstep(1.2*uImp.z, 3.0*uImp.z, r);   
            g += amp*k*cos(k*(r - c*t) + fi*1.7 + wob*(0.6 + 0.5*fi));
          }
          g += on*0.012*exp(-pow(r/0.006, 2.0))*smoothstep(1.2*uImp.z, 2.5*uImp.z, r)*(wn(p*2600.0 + t*vec2(40.0, -25.0)) - 0.5);
          g += -on*0.35*exp(-pow((r - 1.25*uImp.z)/(0.6*uImp.z), 2.0));
          {
            float front = 0.06 + 0.18*after;                 
            float k = 560.0, amp = 0.00012*exp(-after*2.4)*smoothstep(front, front - 0.012, r)*(1.0 - on);
            g += amp*k*cos(k*(r - 0.18*after) + 2.0*wn(vec2(an*2.0, after)))*smoothstep(0.0, 0.005, r);   
          }
          return g*dir;
        }
        float wineFoam(vec2 p, out float spec){
          spec = 0.0;
          vec2 d = p - uImp.xy; float r = length(d), rj = max(uImp.z, 0.0016);
          float an = atan(d.y, d.x);
          float edgeN = wn(vec2(an*2.5 + uTime*1.3, uTime*0.7))*1.6*rj;
          float froth = smoothstep(2.0*rj + 0.6*edgeN, 1.25*rj, r)*smoothstep(0.8*rj, 1.1*rj, r)*uRing.y*uRing.w;
          float rw = uBowl.y*cos(asin(clamp((uLvl - uBowl.x)/uBowl.z, -1.0, 1.0))) - uBowl.w;
          float collar = smoothstep(0.0024, 0.0006, rw - length(p))*smoothstep(0.4, 0.7, wn(p*700.0))*uFoam;
          float m = clamp(max(froth, collar), 0.0, 1.0);
          vec2 c = p*1800.0 + vec2(uTime*0.8, 0.0), ci = floor(c), cf = fract(c) - 0.5;
          float h = wh(ci);
          spec = step(0.72, h)*smoothstep(0.30, 0.05, length(cf - (vec2(wh(ci + 3.0), wh(ci + 9.0)) - 0.5)*0.4))*m;
          return m*(0.8 + 0.2*wn(p*2600.0 - uTime*vec2(1.0, 3.0)));
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float wFoamSpec = 0.0, wFoam = 0.0;
        if (vTop > 0.5) wFoam = 0.8*wineFoam(vWL.xz, wFoamSpec);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.07, 0.13), wFoam);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        if (vTop > 0.5) {
          vec2 sl = wineRings(vWL.xz) + normalize(vWL.xz + 1e-6)*vMen;
          vec3 nW = normalize(vec3(-sl.x, 1.0, -sl.y));
          normal = normalize((viewMatrix*vec4(nW, 0.0)).xyz);
        }`).replace("#include <transmission_fragment>",n.ShaderChunk.transmission_fragment.replace("material.thickness = thickness;",`
        {
          vec3 vv = normalize(cameraPosition - vWorldPosition);
          vec3 nn = inverseTransformDirection(normal, viewMatrix);
          vec3 D = refract(-vv, nn, 1.0/1.345); if (dot(D, D) < 0.5) D = -vv;
          D = normalize(transpose(mat3(modelMatrix))*D);
          vec3 s = vec3(1.0/uBowl.y, 1.0/uBowl.z, 1.0/uBowl.y);
          vec3 o = (vWL - vec3(0.0, uBowl.x, 0.0))*s, d = D*s;
          float A = dot(d, d), Bq = dot(o, d), Cc = dot(o, o) - 1.0;
          float t = (-Bq + sqrt(max(Bq*Bq - A*Cc, 0.0)))/A;
          if (D.y > 1e-4) {
            float tp = max(uLvl - vWL.y, 0.0)/D.y;
            if (tp < t && D.y > 0.67) t = tp;
          }
          material.thickness = clamp(t, 0.0, 0.12);
          material.transmission *= 1.0 - wFoam;
        }`)).replace("#include <opaque_fragment>",`
        outgoingLight += vec3(0.30, 0.20, 0.22)*wFoamSpec*wFoam*0.15;   
        #include <opaque_fragment>`)},ne.customProgramCacheKey=()=>"ardelle-pour-wine";const re=new n.Mesh(O,ne);re.renderOrder=5,re.frustumCulled=!1,m.group.add(re),c.push(O),v.push(ne);const se=104,S=22,A=3,R=se+A,F=new Float32Array(R*(S+1)*3),he=new Float32Array(R*(S+1)*3),ze=new Float32Array(R*(S+1)),pe=new Float32Array(R*(S+1)*3),Be=new Float32Array(R*(S+1)*2),Oe=[];for(let s=0;s<R-1;s++)for(let f=0;f<S;f++){const x=s*(S+1)+f,h=(s+1)*(S+1)+f;Oe.push(x,x+1,h,x+1,h+1,h)}const D=new n.BufferGeometry,Ae=new n.BufferAttribute(F,3).setUsage(n.DynamicDrawUsage),Ke=new n.BufferAttribute(he,3).setUsage(n.DynamicDrawUsage),Se=new n.BufferAttribute(ze,1).setUsage(n.DynamicDrawUsage),Ye=new n.BufferAttribute(pe,3).setUsage(n.DynamicDrawUsage),Qe=new n.BufferAttribute(Be,2).setUsage(n.DynamicDrawUsage);D.setAttribute("position",Ae),D.setAttribute("normal",Ke),D.setAttribute("aRad",Se),D.setAttribute("aAx",Ye),D.setAttribute("aSU",Qe),D.setIndex(Oe);const me=new n.MeshPhysicalMaterial({color:16777215,roughness:w("srough",.04),metalness:0,transmission:1,ior:1.345,thickness:.006,attenuationColor:ne.attenuationColor.clone(),attenuationDistance:ae,specularIntensity:1,envMap:M,envMapIntensity:1}),Xe={uEdge:{value:new n.Vector3(w("edgea",.55),w("edgeb",1.15),w("edgek",1))},uFlowT:{value:0},uStreak:{value:w("streak",1)}};me.onBeforeCompile=s=>{Object.assign(s.uniforms,Xe),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aRad; attribute vec3 aAx; attribute vec2 aSU; varying float vRad; varying vec3 vAx; varying vec2 vSU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRad = aRad; vAx = aAx; vSU = aSU;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vRad; varying vec3 vAx; varying vec2 vSU; uniform vec3 uEdge; uniform float uFlowT; uniform float uStreak;
${ft}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          float an = vSU.x*6.2831853;
          vec3 cq = vec3(cos(an), sin(an), 0.0)*2.2;
          float n1 = h_vnoise3(cq + vec3(0.0, 0.0, vSU.y*55.0 - uFlowT*70.0));
          float n2 = h_vnoise3(cq*2.1 + vec3(5.0, 1.0, vSU.y*150.0 - uFlowT*150.0));
          float hgt = ((n1 - 0.5)*0.16 + (n2 - 0.5)*0.08)*uStreak;
          vec3 axV = normalize((viewMatrix*vec4(vAx, 0.0)).xyz);
          vec3 tV = normalize(cross(axV, normal) + 1e-6);
          normal = normalize(normal + tV*hgt + axV*hgt*0.25);
        }`).replace("#include <transmission_fragment>",`
#ifdef USE_TRANSMISSION
  material.transmission = transmission;
  material.transmissionAlpha = 1.0;
  material.attenuationDistance = attenuationDistance;
  material.attenuationColor = attenuationColor;
  vec3 pos = vWorldPosition;
  vec3 v = normalize(cameraPosition - pos);
  vec3 n = inverseTransformDirection(normal, viewMatrix);
  vec3 ax = normalize(vAx);
  vec3 vp = v - ax*dot(v, ax); float lp = max(length(vp), 0.25); vec3 vpn = vp/max(length(vp), 1e-4);
  vec3 np = normalize(n - ax*dot(n, ax) + 1e-6);
  float ci = clamp(dot(np, vpn), 0.0, 1.0), si = sqrt(1.0 - ci*ci);
  float st = si/1.345, ct = sqrt(max(1.0 - st*st, 0.0));
  material.thickness = 2.0*vRad*ct/lp;
  vec4 transmitted = getIBLVolumeRefraction(n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
    pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness, material.attenuationColor, material.attenuationDistance);
  float dev = 2.0*(asin(clamp(si, 0.0, 1.0)) - asin(clamp(st, 0.0, 1.0)));
  vec3 side = np - vpn*dot(np, vpn); float sl = length(side);
  vec3 ex = -v;
  if (sl > 1e-4) ex = normalize(cos(dev)*(-v) - sin(dev)*side/sl);
  #ifdef ENVMAP_TYPE_CUBE_UV
    vec3 envC = textureCubeUV(envMap, ex, 0.0).rgb*envMapIntensity;
  #else
    vec3 envC = vec3(0.02);
  #endif
  vec3 Tr = volumeAttenuation(material.thickness, material.attenuationColor, material.attenuationDistance);
  vec3 Fv = EnvironmentBRDF(n, v, material.specularColor, material.specularF90, material.roughness);
  float fwd = fwidth(dev);
  float w = smoothstep(uEdge.x - fwd, uEdge.y + fwd, dev);   
  transmitted.rgb = mix(transmitted.rgb, (1.0 - Fv)*Tr*envC*uEdge.z, w);
  material.transmissionAlpha = mix(material.transmissionAlpha, transmitted.a, material.transmission);
  totalDiffuse = mix(totalDiffuse, transmitted.rgb, material.transmission);
#endif`)},me.customProgramCacheKey=()=>"ardelle-pour-stream";const K=new n.Mesh(D,me);K.frustumCulled=!1,K.renderOrder=4;let Pe=!0;const Ve=s=>{if(s!==Pe&&(Pe=s,!s)){for(let f=0;f<F.length;f+=3)F[f]=B.x,F[f+1]=g.bottom+.01,F[f+2]=B.z;ze.fill(0),Ae.needsUpdate=Se.needsUpdate=!0}};Ve(!1),a.add(K),c.push(D),v.push(me);const _e={uG:{value:B.clone()},uLvlW:{value:g.bottom},uSig:{value:b.clone()},uBowlW:{value:new n.Vector4(g.c,g.a,g.b,0)},uPoolK:{value:w("poolk",.62)},uCaus:{value:w("caus",1)},uAway:{value:0},uBandF:{value:w("bandf",.6)}},$e={};for(const s of["uBotRot","uLevel","uWall","uGlassAtt","uGlassAttD","uWineSigma","uLabelBox","uCapY"])$e[s]=e[s];const Ze=new n.ShaderMaterial({uniforms:Object.assign({},_e,$e,{uBoxC:e.uBoxC,uBoxU:e.uBoxU,uBoxV:e.uBoxV}),transparent:!0,depthWrite:!1,blending:n.CustomBlending,blendEquation:n.AddEquation,blendSrc:n.ZeroFactor,blendDst:n.SrcColorFactor,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`
      uniform vec3 uG; uniform float uLvlW; uniform vec3 uSig; uniform vec4 uBowlW; uniform float uPoolK; uniform float uCaus;
      uniform vec3 uBoxC; uniform vec3 uBoxU; uniform vec3 uBoxV; uniform float uAway; uniform float uBandF;
      varying vec3 vW;
      ${ft}
      ${Tt}
      float ign(vec2 px){ return fract(52.9829189*fract(dot(px, vec2(0.06711056, 0.00583715)))); }
      vec4 through(vec3 P, vec3 L, out float caus){
        caus = 0.0;
        vec3 C = uG + vec3(0.0, uBowlW.x, 0.0);
        vec3 sc = vec3(1.0/uBowlW.y, 1.0/uBowlW.z, 1.0/uBowlW.y);
        vec3 o = (P - C)*sc, d = L*sc;
        float A = dot(d, d), B = dot(o, d), Cc = dot(o, o) - 1.0, disc = B*B - A*Cc;
        vec3 T = vec3(1.0);
        float cov = 0.0;
        float tc = -B/A; vec3 qc = o + tc*d; float bimp = length(qc);
        T *= 1.0 - 0.22*exp(-pow((bimp - 1.0)/0.045, 2.0))*step(0.0, tc);
        if (disc > 0.0) {
          float sq = sqrt(disc), t0 = (-B - sq)/A, t1 = (-B + sq)/A;
          if (t1 > 0.0) {
            t0 = max(t0, 0.0);
            float y0 = P.y + L.y*t0, y1 = P.y + L.y*t1;
            float a0 = t0, a1 = t1;
            if (L.y > 1e-5) a1 = min(t1, (uLvlW - P.y)/L.y);
            float lw = max(a1 - a0, 0.0);
            if (lw > 0.0) {
              vec3 Tw = exp(-uSig*lw);
              T *= Tw;
              cov = 1.0;
              float lvl = (uLvlW - uBowlW.x)/uBowlW.z;
              float qy = (o + 0.5*(t0 + t1)*d).y;
              caus = exp(-pow(bimp/0.55, 2.0))*smoothstep(-1.0, lvl, qy)*smoothstep(0.0, 0.02, lw);
            }
          }
        }
        {
          vec3 Ps = P - uG; vec2 l = L.xz; float ll = max(dot(l, l), 1e-6);
          float ss = -dot(Ps.xz, l)/ll; float ys = Ps.y + ss*L.y;
          if (ss > 0.0 && ys > 0.006 && ys < 0.08) {
            float bs = length(Ps.xz + ss*l)/0.0034;
            T *= 1.0 - 0.45*exp(-pow(bs, 2.0));
            T += vec3(0.25)*exp(-pow(bs/0.3, 2.0));
          }
        }
        return vec4(T, cov);
      }
      void main(){
        vec3 P = vW;
        vec3 m = vec3(1.0);
        if (uAway > 0.0) {
          vec3 wv = h_sunThrough(P, normalize(vec3(-1.22, 0.50, -0.42) - P));
          vec3 sh = 0.72 + 0.28*wv;
          m *= mix(vec3(1.0), 1.0/(1.0 - uBandF*(1.0 - sh)), uAway);
        }
        vec2 rel = P.xz - uG.xz;
        if (dot(rel, rel) > 0.36) { gl_FragColor = vec4(m, 1.0); return; }
        float j = ign(gl_FragCoord.xy);
        vec3 acc = vec3(0.0); float ca = 0.0;
        for (int i = 0; i < 16; i++){
          float fi = float(i);
          vec2 s = vec2(mod(fi, 4.0) + fract(j + fi*0.618), floor(fi/4.0) + fract(j*1.7 + fi*0.382))/4.0*2.0 - 1.0;
          vec3 Lp = uBoxC + uBoxU*s.x + uBoxV*s.y;
          float c; vec4 r = through(P, normalize(Lp - P), c);
          acc += r.rgb; ca += c*r.a;
        }
        acc /= 16.0; ca /= 16.0;
        vec3 g = mix(vec3(1.0), acc, uPoolK);
        g += vec3(1.0, 0.26, 0.20)*ca*uCaus*0.9;
        m *= g;
        float rf = length(P.xz - uG.xz);
        m *= 1.0 - 0.55*exp(-pow((rf - 0.0368)/0.0011, 2.0)) - 0.25*exp(-pow((rf - 0.034)/0.004, 2.0));
        m += vec3(0.10, 0.09, 0.08)*exp(-pow((rf - 0.030)/0.0025, 2.0));
        gl_FragColor = vec4(m, 1.0);
      }`}),Le=new n.PlaneGeometry(3.2,3.6);Le.rotateX(-Math.PI/2);const Y=new n.Mesh(Le,Ze);Y.position.set(B.x,2e-4,.9),Y.renderOrder=3,e.uBoxC&&e.uBoxU&&e.uBoxV&&a.add(Y),c.push(Le),v.push(Ze),p.localClippingEnabled=!0;const Je=new n.Plane(new n.Vector3(0,-1,0),.2905),et=Je.clone(),tt=o.capsule?[o.capsule.material].flat():[];tt.forEach(s=>{s.clippingPlanes=[et],s.clipShadows=!0,s.needsUpdate=!0}),[m.glass,re,K].forEach(s=>s.layers.enable(2));const St=new n.Vector3,ot=new n.Vector3,ke=new n.Vector3,at=new n.Vector3,de=new n.Vector3,ve=new n.Vector3,Te=new n.Vector3,nt=new n.Vector3(0,0,1),rt=new n.Vector3,P=[];for(let s=0;s<R;s++)P.push({p:new n.Vector3,v:new n.Vector3,r:0,e:0,ph:0,ok:!1});const Pt=.34;function Vt(s,f,x,h){const V=s-f;xe(V,ke),xe(V-.01,at);const le=ot.copy(ke).sub(at).multiplyScalar(100);return Ue(V,de),h.copy(de).multiplyScalar(xt(V)).add(le),x.copy(ke).addScaledVector(h,f).addScaledVector(pt,.5*f*f),h.addScaledVector(pt,f),De(V)}const _t=s=>{const f=s.x-B.x,x=s.y-g.c,h=s.z-B.z;return(f*f+h*h)/(g.a*g.a)+x*x/(g.b*g.b)<1||x>0};let N={x:0,z:0,r:0,on:0};function Lt(s){const f=ge(s);let x=!1,h=-1;N.on=0;for(let d=0;d<se;d++){const u=P[A+d],_=Pt*Math.pow(d/(se-1),1.3),k=Vt(s,_,u.p,u.v),q=u.v.length();if(u.r=k>1e-9?Math.sqrt(k/(Math.PI*Math.max(q,.05))):0,u.e=w("ell",.3)*Math.exp(-_/.22)*Math.cos(2*Math.PI*9*_+.25),u.ph=.55*_/.16,u.ok=u.r>0&&u.p.y>f-.006&&_t(u.p),u.ok&&u.p.y<f+.003&&!N.on&&(N={x:u.p.x-B.x,z:u.p.z-B.z,r:u.r,on:1}),!u.ok&&d>0&&P[A+d-1].ok&&u.r>0){for(let Q=d;Q<se;Q++)P[A+Q].ok=!1;break}u.ok&&(x=!0,h=d)}if(h>=0&&P[A+h].r>0){const d=P[A+h].r*1.25;let u=0;for(let _=h;_>=0&&u<d;_--){const k=P[A+_];_<h&&(u+=k.p.distanceTo(P[A+_+1].p));const q=G(u/d);f>k.p.y-.01&&h<se-1&&P[A+h+1].r>0||(k.r*=Math.sqrt(Math.max(q*(2-q),0)))}}const V=P[A];Ue(s,de);for(let d=0;d<A;d++){const u=P[d];u.p.copy(V.p).addScaledVector(de,-.004*(A-d)).add(rt.set(-j*Math.cos(fe(s))*.003*(A-d)/A,Math.sin(fe(s))*.003*(A-d)/A,0)),u.v.copy(V.v),u.r=V.r,u.e=V.e,u.ph=0,u.ok=V.ok}let le=null,ie=0;for(let d=0;d<R;d++){const u=P[d];d>0&&u.ok&&P[d-1].ok&&(ie+=u.p.distanceTo(P[d-1].p));const _=u.ok,k=ot.copy(u.v).normalize();ve.copy(nt).addScaledVector(k,-k.dot(nt)).normalize(),Te.crossVectors(k,ve);const q=Math.cos(u.ph),Q=Math.sin(u.ph),X=rt.copy(ve).multiplyScalar(q).addScaledVector(Te,Q),$=St.copy(Te).multiplyScalar(q).addScaledVector(ve,-Q),Ee=_?u.r:0,st=u.e,Z=Ee*(1+st),J=Ee/(1+st),Ce=_?u.p:le||u.p;for(let W=0;W<=S;W++){const lt=W/S*Math.PI*2,ee=Math.cos(lt),te=Math.sin(lt),I=(d*(S+1)+W)*3;F[I]=Ce.x+X.x*Z*ee+$.x*J*te,F[I+1]=Ce.y+X.y*Z*ee+$.y*J*te,F[I+2]=Ce.z+X.z*Z*ee+$.z*J*te;const it=X.x*ee/Math.max(Z,1e-5)+$.x*te/Math.max(J,1e-5),ct=X.y*ee/Math.max(Z,1e-5)+$.y*te/Math.max(J,1e-5),ut=X.z*ee/Math.max(Z,1e-5)+$.z*te/Math.max(J,1e-5),Ie=Math.hypot(it,ct,ut)||1;he[I]=it/Ie,he[I+1]=ct/Ie,he[I+2]=ut/Ie,pe[I]=k.x,pe[I+1]=k.y,pe[I+2]=k.z,ze[d*(S+1)+W]=Ee,Be[(d*(S+1)+W)*2]=W/S,Be[(d*(S+1)+W)*2+1]=ie}_&&(le=u.p)}return Ae.needsUpdate=Ke.needsUpdate=Se.needsUpdate=Ye.needsUpdate=Qe.needsUpdate=!0,Xe.uFlowT.value=s,Ve(x),f}const Kt=new n.Matrix4;return{pieces:{glass:m,wine:re,stream:K,pool:Y},update(s,f,x=0){const h=G(f)*r,V=f>=1?dt:ge(h);h>i.flow0-.05&&h<i.flowEnd+.4?Lt(h):Ve(!1),L.uLvl.value=V,_e.uAway.value=f>=1?0:1-z(i.home-.05,i.home,h),_e.uLvlW.value=V;const ie=N.on&&Pe?z(i.flow0+.1,i.flow0+.3,h)*(1-z(i.flowEnd-.15,i.flowEnd+.12,h)):0;L.uImp.value.set(N.x,N.z,N.r,ie*Ct),L.uRing.value.set(h,ie,Math.max(0,h-i.flowEnd),ht),L.uFoam.value=f>=1||!ht?0:z(i.flow0+.6,i.flow1,h)*(1-z(i.flowEnd+.8,r+1.5,h)),T.levelReal&&(e.uLevel.value=h>=i.home-.3||f>=1?vt:we.level),o.group.updateMatrixWorld(!0),et.copy(Je).applyMatrix4(o.group.matrixWorld),m.group.visible=s<.5,Y.visible=s<.5},dispose(){a.remove(m.group,K),Y.removeFromParent(),c.forEach(s=>s.dispose()),v.forEach(s=>s.dispose()),tt.forEach(s=>{s.clippingPlanes=null,s.needsUpdate=!0})},_debug:{levelAt:ge,FULL_LEVEL:dt,BOTTLE_LEVEL_AFTER:vt,S:i,introLens:At,bottleAt:bt,lipAt:xe,G:B}}}function Jt(t,a,e){t.position.set(e.pos[0],e.pos[1],e.pos[2]);const o=new n.Quaternion().setFromAxisAngle(new n.Vector3(0,1,0),a),l=new n.Quaternion().setFromEuler(new n.Euler(e.tilt[0],e.tilt[1],e.tilt[2],"XYZ"));t.quaternion.copy(l).multiply(o),t.updateMatrixWorld(!0)}export{vt as BOTTLE_LEVEL_AFTER,dt as FULL_LEVEL,T as POUR,Jt as applyPourBottle,ge as levelAt,Zt as pourOption};
