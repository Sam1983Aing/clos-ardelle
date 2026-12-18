import*as G from"three";import{clamp as X,lerp as a0,smoothstep as b}from"../util.js";import{scanMaterial as B0,GLSL_NOISE as D0}from"./architecture.js";const{sin:t,cos:y,PI:k,abs:Y,exp:L0,min:F,max:Z}=Math,f0=2*k,d=p=>L0(-p*p),S=(p,E,D)=>new G.Vector3(p,E,D);function U0(p){const E=[],D=[],o0=[],I=[];function M(c,r,o,n,m){const u=E.length/3;for(let s=0;s<=r;s++)for(let l=0;l<=c;l++){const[z,v,h,i,e,w,C=.1,q=.1]=m(l/c,s/r,l,s);if(E.push(z,v,h),D.push(i,e),o0.push(w,o,C,q),l&&s){const x=u+s*(c+1)+l,V=x-c-2,L=V+1,P=x-1;n?I.push(V,P,L,L,P,x):I.push(V,L,P,L,x,P)}}}const m0=p.y+.006,t0=(p.zb+p.zf)*.5,R=(p.zf-p.zb)*.5+.007,c0=c=>m0-.022*(c/p.hw)**2-.021*b(p.hw-.013,p.hw+.033,Y(c))+.0018*t(44*c+1.7),u0=R*k/2,h0=.667,N=72,Q=68,e0=[];for(let c=0;c<=Q;c++){const r=h0*(c/Q)**1.24,o=Z(r-u0,0),n=b(.04,.25,o),m=b(.14,.62,o),u=.211+.039*b(.012,.25,o)+.012*m,s=2*u/N;let l=0,z=0,v=0;const h=[[l,z]];for(let i=1;i<=N;i++){const e=(i-.5)*s-u,w=e*31+1.4*o+.55*t(e*14-2*o)+.21*t(18*e+7*o),C=.72*t(w)+.23*t(2*w+.8)+.28*t(e*54-3*o+1.7),q=d((Y(e)+.36*o-.25)/.039)*d((o-.15)/.155),x=d((e-.109+.11*o)/.023)-d((e+.093+.09*o)/.021),V=.1*C+1.05*n*C+.28*x*n+.33*q*t(125*e+38*o)+n*(.19*t(73*e+7*o)+.103*t(102*e+13*o+.5));l+=s*y(V),z+=s*t(V),v+=z,h.push([l,z])}v/=N+1;for(let i=0;i<=N;i++){const e=i*s-u,w=i/N,C=h[i][0]-l*.5+.014*m-.006*n,q=c0((w-.5)*.422),x=F(r/R,k/2),V=h[i][1]-v,L=Y(e)+.57*o-.242,P=d((o-.145)/.18),g=P*(.0064*d(L/.018)-.0041*d((L-.025)/.016))+.004*d((o-.35)/.2)*t(o*32+e*58+1.7*t(o*13+e*6)),a=.0015*t(95*e+o*13)+.0014*t(43*o-44*e+.9*y(22*o)),_=r-.132+.008*y(15*e-.17)+.009*e,f=.008*d((e+.115+.056*o)/.016)*d((o-.196)/.138)+.0047*d((e-.076+.116*o)/.012)*d((o-.125)/.12),A=.0025*d((o-.42)/.106)*t(83*o+21*e+2*t(e*39+o*6))+.0016*d((o-.24)/.06)*t(122*o+34*e+1.2*y(e*31)),j=q-R*(1-y(x))-o*.98+m*(.012*t(e*26+1.1)+.072*e+.33*V-.012*d((e+.136)/.088))+n*.0033*t(47*e+11*o),$=.038*n+.024*m+.006*t(k*X(o/.46))+V*b(0,.15,o)+(g+a+f+A)*b(.01,.12,o),T=.0023*d(_/.005)-.001*d((_-.006)/.005),l0=t0-R*t(x)-Z(-.003,$)-T,W=(.66+.34*b(-.041,.022,V))*(1-.21*d(_/.008))*(1-.35*d((r-.07)/.037)*d(e/.115))*(1-.31*b(.148,.217,Y(e))*P);e0.push([C,j,l0,e,r,W,_,r-h0+.023])}}M(N,Q,0,!1,(c,r,o,n)=>e0[n*(N+1)+o]);function p0(c,r,o,n=.0022){M(c,5,4,o,(m,u,s,l)=>{const[z,v,h,i,e,w]=r(s),C=F(l/4,1)*k,q=b(0,.06,F(m,1-m));return[z,v-n*t(C)+(l===5?.013*q:0),h+n*(1-y(C)),i,e+n*C,w*(1-.41*u)]})}p0(N,c=>e0[Q*(N+1)+c],!1);for(const c of[-1,1]){const r=n=>e0[n*(N+1)+(c>0?N:0)],o=(n,m)=>{const u=.575*m**1.18,s=Z(0,u-u0),l=c*a0(.037+.015*t(9*s),.211+.012*b(0,.22,s),n),z=F(k/2,u/R),v=c0(l)-R*(1-y(z)),h=v-p.seatY-.045,i=X((s-h)/.032,0,k/2),e=v-F(s,h)-.032*t(i),w=X((p.y-e)/(p.y-p.seatY)),C=t0+R*t(z)+w*.071+.032*(1-y(i))+Z(0,s-h-.032*k/2),q=.007*t(l*38+13*s)+.004*t(l*76-6*s),x=b(.24,.475,s);return[l,e+q*x,C+q*(1-x)*b(0,.1,s),l,u,.66+.23*n,Y(l)-.053,u-.554]};M(20,36,1,c>0,o),M(11,Q,1,c<0,(n,m,u,s)=>{const[l,z,v,h,i,e]=r(s),w=o(1,(F(.575,i)/.575)**(1/1.18)),C=t(k*n)*b(0,.067,i),q=b(.17,.51,i),x=1-q*.86,V=a0(l,w[0],n*x)+c*C*(.004+.008*q+.003*t(i*48+8*n)),L=a0(z,w[1],n*x)+.0028*C*t(25*i+7*n);return[V,L,a0(v,w[2],n*x),h+c*n*.078,i,e*(1-.33*n),n*.078-.006]})}const n0=[],H=40,r0=23;M(H,r0,2,!1,(c,r)=>{const o=2*c-1,n=R+.015+.005*y(o*3.4),m=b(.43,1,Y(o)),u=r*(.11+.011*m+.004*o-.003*y(o*5)),s=F(k/2,u/n),l=o*(.093+.023*b(.15,.96,r))+.005,z=c0(l)+.019+.004*y(o*4.5)-n*(1-y(s))-Z(0,u-n*k/2),v=t0-.005-n*t(s)-.007*t(k*r)+.006*m,h=[l,z,v,l,u,.91+.06*m,Y(o)*.11-.104,(r-1)*.13+.005];return n0.push(h),h}),M(H,9,2,!0,(c,r,o)=>{const[n,m,u]=n0[o],s=r*1.8;return[n,m-.031*(1-y(s)),u+.037*t(s),n,-.033*s,.94-.25*r]}),p0(H,c=>n0[r0*(H+1)+c],!1,.0027);for(const c of[-1,1])M(5,r0,2,c>0,(r,o,n,m)=>{const[u,s,l,z,v,h]=n0[m*(H+1)+(c>0?H:0)],i=r*k*.5,e=.0054*(1-y(i)),w=b(0,.67,o);return[u+c*.0024*t(2*i),s-e*(1-w),l+e*w,z,v,h*(1-.4*r)]});for(const c of[-1,1]){const r=c>0,o=new G.CatmullRomCurve3([S(p.hw+.002,.031,-.005),S(p.hw+.011,.036,-.005),S(.227,.053,-.003),S(.237,.081,-.009),S(.249,.146,r?-.008:-.019),S(.253,.224,r?.014:-.038),S(.264,.293,r?.057:-.04),S(.265,.348,r?.08:-.036),S(.268,.42,r?.094:-.052),S(.259,.51,r?.122:-.068),S(.254,r?.55:.603,r?.137:-.076)]),n=o.getLength(),m=32,u=62,s=r?.066:.052,l=new Map,z=g=>{if(l.has(g))return l.get(g);const a=o.getPointAt(X(g)),_=o.getTangentAt(X(g));g>1&&a.addScaledVector(_,n*(g-1));const f=S(_.y,_.x,0).normalize(),A=S(_.x,-_.y,_.z),j=S().crossVectors(A,f).normalize(),B={c:a,up:f,along:A,across:j};return l.set(g,B),B},v=(g,a,_=0)=>{const f=f0*g,{c:A,up:j,along:B,across:$}=z(a),T=b(-.03,.09,a),l0=b(.88,1,a),W=d((a-(r?.58:.55))/.13),O=t(k*a),s0=r?.1+.27*y(5*a+.4):-.26+.64*a,i0=y(f),U=t(f),v0=t(6*f-11*a)*.05+.075*t(3*f+7*a)+.041*y(5*f+15*a),d0=t(a*63+2.7*U+t(f))*W,x0=.009*d((a-.27+.085*U)/.036)-.0068*d((a-.224+.085*U)/.028)+.0078*d((a-.391-.06*U)/.031)-.0042*d((a-.42-.071*U)/.023),z0=.0045*O*t(6*f+4*a)+.0025*t(12*f-6*a)*O+.004*d((a-.73)/.145)*t(71*a+4*U+t(3*f)),g0=1+v0+.08*d0+O*.049*t(3*f-a*26),C0=1-.29*b(.17,.9,a),S0=(.032+.004*d((a-.16)/.13)-.012*b(.34,.75,a))*T,q0=.077*b(-.046,.133,a)*C0,b0=(S0*g0*(1-.18*W)+_)*i0+.005*U*t(6*a)+O*.006*t(2*f-.9+6*a)+(x0+z0+.005*d0)*i0+.0058*y(4*f+7*a)*O,w0=(q0*g0+_)*U+.003*t(3*f-16*a)*O,V0=b0*y(s0)+w0*t(s0),_0=w0*y(s0)-b0*t(s0),A0=O*.008*t(3*f+a*7)+.012*l0*U,J=S(A.x,m0-A.y,t0+A.z).addScaledVector(j,V0).addScaledVector($,_0).addScaledVector(B,A0),y0=p.hw+.0015;J.x=.5*(J.x+y0+Math.hypot(J.x-y0,.003));const k0=(g-.824)*.36;return[c*J.x,J.y,J.z,g*.36,a*n,(.72+.24*i0)*(1-.18*W+.14*d0)*(.68+.32*T),k0,(a-.096)*n+.009*U]};M(m,u,3,c<0,(g,a)=>v(g,a));const h=r?.008:.004,i=[[s-.011,.001],[s+.002,.002],[s+.005,.0035],[s+.004,.006],[s,.007],[s-.006,h],[s*.6,h-.001],[.009,h],[.004,.006],[0,.005],[-.002,.003],[-.002,0],[.001,-.002],[.006,-.003],[.024,-.003]];M(m,i.length-1,5,c<0,(g,a,_,f)=>{const[A,j]=i[f],B=v(g,1-A/n,j);return B[5]=f<4?.47:f>10?.42:.98,B[6]=A-s+.008,B[7]=A-.008,B});const e=r?.94:.13,w=1-s*.53/n,C=(g,a)=>S(...v(g,a,h).slice(0,3)),q=C(e,w),x=C(e,w+.003).sub(q).normalize(),V=C(e+.003,w).sub(q).normalize(),L=S().crossVectors(V,x).normalize().multiplyScalar(c);V.crossVectors(x,L).normalize();const P=[[.003,-.002],[.0086,3e-4],[.0095,.002],[.0092,.004],[.0074,.0045],[.0063,.0034],[.0058,.003],[0,.003]];M(20,P.length-1,6,!1,(g,a,_,f)=>{const[A,j]=P[f],B=y(f0*g)*A,$=t(f0*g)*A,T=q.clone().addScaledVector(V,B).addScaledVector(x,$).addScaledVector(L,j);return[T.x,T.y,T.z,B,$,.85]})}const K=new G.BufferGeometry;return K.setAttribute("position",new G.Float32BufferAttribute(E,3)),K.setAttribute("uv",new G.Float32BufferAttribute(D,2)),K.setAttribute("aCloth",new G.Float32BufferAttribute(o0,4)),K.setIndex(I),K.computeVertexNormals(),K}async function I0(p,E){const D=await B0(p,"linen",{res:"2k",color:"#bea582",rough:.95,normal:.93,physical:!0,vertexColors:!1,side:G.DoubleSide});D.sheen=.57,D.sheenRoughness=.67,D.sheenColor=new G.Color("#d6bfa6").multiplyScalar(.62);const o0=D.userData.U={uSunDir:{value:S(0,1,0)},uSunCol:{value:new G.Color(1,.9,.8)}};return D.onBeforeCompile=I=>{Object.assign(I.uniforms,o0),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aCloth;
        varying vec4 vCloth;
        varying vec3 vNw;
        varying vec2 vCl;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vCloth=aCloth;
        vCl=uv;
        vNw=normalize(mat3(modelMatrix)*objectNormal);`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
        varying vec4 vCloth;
        varying vec3 vNw;
        varying vec2 vCl;
        uniform vec3 uSunDir,uSunCol;
        ${D0}
        float needle(float s,float a){
          float width=max(.0005,fwidth(s));
          float seam=1.-smoothstep(.0005,.001+width,abs(s));
          float t=fract(a/.0042)/.76;
          float thread=max(0.,4.*t*(1.-t))*(1.-smoothstep(.0002,.0008,abs(abs(s)-.0038)));
          return seam*min(1.,.003/width)+thread*.53*(1.-smoothstep(.0008,.0024,fwidth(a)));
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        float ao=vCloth.x, part=vCloth.y;
        vec2 q=vCl;
        float creaseA=vCloth.z, creaseB=vCloth.w;
        float sew=max(needle(creaseA,part<.5||part>4.5?q.x:q.y),needle(creaseB,q.x));
        float middle=part<.5 ? needle(q.x,q.y)*smoothstep(.102,.135,q.y)*.58 : 0.;
        float fibre=avn(q*vec2(324.,62.))+avn(q*vec2(103.,318.))-1.;
        float wear=smoothstep(.62,.99,ao)*.57+.28*(1.-smoothstep(.0,.027,abs(creaseB)));
        float weft=avn(q*vec2(184.,9.)),warp=avn(q*vec2(9.,165.));
        float yarn=.6*weft+.4*warp;
        float nap=afbm(q*vec2(20.,17.)+2.47);
        float variation=1.+.31*(nap-.5)+.125*(yarn-.5)+.105*(avn(q*vec2(7.,4.))-.5);
        diffuseColor.rgb*=(variation+.135*fibre+.075*(avn(q*vec2(245.,241.))-.5))*mix(.88,1.21,wear);
        diffuseColor.rgb*=1.-.36*max(sew,middle);
        if(!gl_FrontFacing)diffuseColor.rgb*=.67;
        if(part>5.5){
          float eye=length(vec2(abs(q.x)-.002,q.y));
          float polished=smoothstep(.006,.008,length(q));
          vec3 corozo=vec3(.095,.046,.022)*(1.+.96*polished+.21*fibre);
          diffuseColor.rgb=mix(vec3(.014,.007,.003),corozo,smoothstep(.0008,.0013,eye));
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        if(part>5.5)roughnessFactor=.46;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec2 d1=mat2(.92,-.39,.39,.92)*q;
        vec2 d2=mat2(.59,.81,-.81,.59)*q;
        float longFold=avn(q*vec2(35.,6.)+3.51);
        float pinch=1.-abs(2.*avn(d1*vec2(30.,7.)) - 1.);
        float crossFold=1.-abs(2.*avn(d2*vec2(43.,10.)+13.) - 1.);
        float elbow=1.-smoothstep(.023,.133,abs(q.y-.35));
        float sleeves=smoothstep(2.5,2.9,part)*(1.-smoothstep(3.,3.5,part));
        float crushed=avn(q*vec2(6.,66.))*(.19+.81*sleeves*elbow);
        float g=.0023*longFold+.002*pinch*pinch+.0015*crossFold*crossFold+
          .0018*crushed+.00088*nap-.00065*sew;
        vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
        vec3 a=cross(dy,normal),b=cross(normal,dx);
        float det=dot(dx,a);
        vec3 slope=(dFdx(g)*a+dFdy(g)*b)*sign(det)/max(abs(det),1.e-10);
        normal=normalize(normal-slope*(1.-smoothstep(4.,6.,part)));`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse*=ao;
        reflectedLight.indirectSpecular*=mix(1.,ao,.82);
        reflectedLight.directDiffuse*=mix(1.,ao,.24);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float through=pow(max(0.,dot(-vNw,normalize(uSunDir))),1.15);
        float veil=part<1.5 ? .1 : part<3.5 ? .048 : 0.;
        totalEmissiveRadiance+=veil*uSunCol*diffuseColor.rgb*vec3(1.7,1.2,.85)*through*ao*(1.19-.38*yarn);`)},D.customProgramCacheKey=()=>"g-jacket-linen-v2",E(D)}export{U0 as jacketGeo,I0 as linenMaterial};
