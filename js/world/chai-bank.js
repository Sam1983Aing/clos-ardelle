import*as h from"three";import{H as V}from"./layout.js";import{rng as U,lerp as M,smoothstep as F}from"../util.js";import{batch as I,courtY as G}from"./clos-court.js";function W(B,l,i){const p=U(8194),x=I(B,p),A=s=>new h.Color(13024423).lerp(new h.Color(12296824),p()*.8).multiplyScalar(s*(.8+.38*p())),w=s=>Math.max(V(i-.84,s),V(i,s),V(i+.84,s))+.8+.027*Math.sin(s*.89)+.014*Math.cos(s*1.63),b=[0,.201,.375,.593,.792,1.05,1.294,1.535,1.8,2.09],r=(s,c)=>w(s)-b[c]+(c?.015*Math.sin(s*2+c*2.71):0);let C=0,k=0;for(const[s,c]of l){const f=(t,n,a)=>{let e=s;for(;e<c-1e-4;){let o=M(t,n,p());e===s&&(o=Math.max(o,.51)),c-e-o<t*.89&&(o=c-e),a(e,o),e+=o}};for(let t=0;t<b.length-1;t++){const n=b[t+1]-b[t];f(.3,.818,(a,e)=>{const o=r(a,t),m=r(a+e,t),u=r(a,t+1),v=r(a+e,t+1),y=Math.min(V(i-.4,a+e*.5),V(i+.4,a+e*.5));if((o+m)*.5<y-.18)return;const g=.344+.022*p()+.018*b[t],D=(p()-.5)*.019;x.block((q,N,Q)=>{const E=(N+.005)/n,S=(q+.005)/e,K=M(M(u,v,S),M(o,m,S),E),T=F(-.03,.42+.08*Math.sin(a*7),K-y);return[i-Q+D,K,a+q+.005,(.41+.59*T)*(t===0?1-.37*E:1)]},e-.01,n-.01,-g,g,A(.56),.016+p()*.015),C++})}f(.56,.86,(t,n)=>{const a=w(t),e=w(t+n);x.block((o,m,u)=>[i-u,M(a,e,o/n)+m-2.15,t+o],n,2.17,-.314,.314,new h.Color(7956820),.002)}),f(.41,1.12,(t,n)=>{const a=w(t),e=w(t+n),o=.421+.029*p(),m=.154+.019*p(),u=(p()-.5)*.026;x.block((v,y,g)=>[i-o+y,M(a,e,v/n)+g+u*(y-o),t+.004+v],n-.014,2*o,-.014,m,A(1.03),.018+.021*p(),!0),k++})}const d=x.build("clos:capped east wall");return d.castShadow=!0,d.userData={runs:l,count:C,caps:k},d}function X(B){const l=U(7415),i=new h.Matrix4,p=new h.Quaternion,x=new h.Vector3,A=[];for(let s=0;s<370;s++){const c=s>=201,f=c?44+25*l():38.5+24*l(),t=c?-54+18*l():-35+21*l();for(let n=0;n<3+l()*7;n++){const a=f+.93*(l()-.5),e=t+1.5*(l()-.5);if(c&&Math.abs(a-58)<2&&l()<.71)continue;const o=(c?.034:.047)*(.27+l()**2);A.push([a,G(a,e),e,o])}}const w=new h.IcosahedronGeometry(1,0),b=new h.InstancedMesh(w,B,A.length);A.forEach(([s,c,f,t],n)=>{p.setFromEuler(new h.Euler((l()-.5)*.55,l()*6.28,(l()-.5)*.46)),x.set(t,t*.39,t*(.49+.31*l())),b.setMatrixAt(n,i.compose(new h.Vector3(s,c-.055*t,f),p,x)),b.setColorAt(n,new h.Color(13351586).multiplyScalar(.34+.31*l()))}),b.name="chai:embedded chalk",b.receiveShadow=!0;const r=U(59512),C=[];for(let s=0;s<295;s++){const c=38.64+r()*22,f=-35.2+r()*28,t=9+Math.floor(23*r()),n=.39+.74*Math.sin(f*.51+c*.91)+.36*r();for(let a=0;a<t;a++){const e=c+.87*(r()-.5),o=f+1.47*(r()-.5),m=.057+.192*r(),u=n+1.12*(r()-.5),v=Math.sin(u)*m,y=Math.cos(u)*m,g=G(e,o),D=G(e+v,o+y)-g;C.push([e,g,o,v,D+.022+.035*r(),y,m,.005+.014*r()])}}const k=new h.BufferGeometry;k.setAttribute("position",new h.Float32BufferAttribute([-1,-.009,0,0,0,1,1,-.009,0],3)),k.setAttribute("normal",new h.Float32BufferAttribute([0,1,0,0,1,0,0,1,0],3));const d=new h.InstancedMesh(k,B,C.length);return C.forEach(([s,c,f,t,n,a,e,o],m)=>{i.set(a*o/e,0,t,s,0,1,n,c,-t*o/e,0,a,f,0,0,0,1),d.setMatrixAt(m,i),d.setColorAt(m,new h.Color(r()>.29?12032096:7957307).multiplyScalar(.33+r()*.63))}),d.name="chai:bank straw",d.receiveShadow=!0,b.add(d),b}const Y=`
  if(p.x>37.2 && p.x<92. && p.y> -93.5 && p.y<14.) {
    float stripChai=smoothstep(37.8,38.6,p.x)*(1.-smoothstep(73.,92.,p.x))*
      smoothstep(-93.5,-86.,p.y)*(1.-smoothstep(-7.,14.,p.y));
    float bankK=stripChai*(1.-bw.z)*(1.-inV);
    float looseChai=stripChai*bw.z;
    if(bankK>.003){
      mat2 slopeUV=mat2(.48,.12,-.052,.24);
      vec2 q=slopeUV*p+.24*tC.rg;
      vec3 thatch=textureGrad(tD1,q,slopeUV*dxp,slopeUV*dyp).rgb*uTint[1];
      vec2 stems=textureGrad(tN1,q,slopeUV*dxp,slopeUV*dyp).rg*2.-1.;
      mat2 crossUV=mat2(.093,.715,-.58,.067);
      vec2 crossQ=crossUV*p+.46*tC.br;
      vec3 bent=textureGrad(tD1,crossQ,crossUV*dxp,crossUV*dyp).rgb*uTint[1];
      vec2 bentN=textureGrad(tN1,crossQ,crossUV*dxp,crossUV*dyp).rg*2.-1.;
      float lay=.28+.59*smoothstep(.29,.72,nD+.61*(nA-.5));
      stems=mix(stems,bentN.yx*vec2(1.,-1.),lay);
      float straw=clamp((mix(thatch.r,bent.r,lay)-.29)*2.49,-.43,.64);
      float swale=sin(dot(p,vec2(.68,-.28))+4.7*nD+1.43*nB);
      float wash=smoothstep(.43,.71,.48*nA+.21*tC.g+.39*nD+.21*(nB-.5)+.34*slope+.095*swale);
      float trace=smoothstep(.44,.73,nD*.49+tA.g*.34+nB*.17+.21*slope+.072*swale);
      vec3 hay=alb*vec3(.96,1.06,1.12)*(1.+.97*straw);
      hay=mix(hay,vec3(.107,.124,.055)*(.69+.67*nB+.31*straw),.7*(1.-wash));
      hay=mix(hay,vec3(.39,.313,.236)*(.67+.55*nB+.39*straw),trace*.68);
      float broken=smoothstep(.36,.71,.64*tA.a+.47*nB+.21*(nD-.5));
      float seam=smoothstep(.47,.61,.29*nD+.35*nA+.36*nB+.062*swale);
      hay*=.78+.32*broken+.114*seam+.22*(tC.g-.5);
      hay=mix(hay,hay*vec3(.77,.92,.79),.68*seam*(1.-wash));
      hay=mix(hay,vec3(.329,.277,.19)*(.86+.42*(nA-.5)),smoothstep(.05,.48,plat)*broken*.49);
      alb=mix(alb,hay,bankK);
      n1v+=stems*bankK*.68;
    }
    if(looseChai>.003){
      vec2 local=mat2(.949235,.314567,-.314567,.949235)*(p-vec2(54.4,-49.6));
      float axle=abs(abs(local.x-.021*pow(max(local.y-2.,0.),2.)+.076*(nA-.5))-.97);
      float pressed=(1.-smoothstep(.069,.28,axle))*smoothstep(-.63,.15,local.y)*(1.-smoothstep(8.,16.,local.y));
      float sweep=1.-smoothstep(.5,3.56,abs(p.x-58.)+.35*(nD-.5)+.16*abs(p.y+54.));
      vec2 q=mat2(.21,.061,-.061,.21)*p+.18*tC.rg;
      vec3 flecks=textureGrad(tD2,q,dxp*.218,dyp*.218).rgb*uTint[2];
      float dust=clamp(.41*sweep+.36*pressed+.25*nD,0.,.86);
      float chalk=clamp((flecks.r-.32)*1.9,-.49,.75);
      vec3 sand=mix(alb*vec3(1.12,1.19,1.24),vec3(.417,.379,.317),.38+.54*dust);
      sand*=1.+(.76-dust*.54)*chalk+.24*(nD-.5)+.21*(nA-.5);
      sand*=1.+.21*(tC.g-.5)+.21*(tA.b-.5);
      sand*=1.-pressed*(.14+.14*nA)-.094*max(0.,1.-axle*1.91)*smoothstep(0.,2.,local.y)*(1.-smoothstep(6.,14.,local.y));
      alb=mix(alb,sand,looseChai);
      n2*=1.-.67*dust*looseChai;
    }
    float toe=1.-smoothstep(.25,.84,abs(p.x-37.9)+.19*(nB-.5));
    alb*=1.-.36*toe*smoothstep(-93.5,-92.,p.y)*(1.-smoothstep(12.,14.,p.y));
  }
`;export{X as calcite,Y as chaiGround,W as eastWall};
