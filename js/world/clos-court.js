import*as k from"three";import{rng as Z,lerp as E,smoothstep as W}from"../util.js";import{CH as J,H as j}from"./layout.js";function $(q,e){const h=new k.MeshStandardMaterial({vertexColors:!0,roughness:.91,map:e.tD3.value,normalMap:e.tN3.value,normalScale:new k.Vector2(.29,.29),name:"clos:weathered limestone"});return h.onBeforeCompile=r=>{r.uniforms.tBedding=e.tNoise,r.fragmentShader=`uniform sampler2D tBedding;
`+r.fragmentShader.replace("#include <map_fragment>",`
      vec2 q=vMapUv;
      vec3 grit=texture2D(map,q).rgb;
      vec3 layer=texture2D(tBedding,q*vec2(.91,2.65)).rgb-.5;
      float chalk=texture2D(tBedding,q*3.7).g-.5;
      float ash=clamp((grit.r-.27)*1.21+layer.x*.69+layer.z*.32+chalk*.35,-.51,.43);
      diffuseColor.rgb*=1.+ash+layer.y*vec3(.035,.095,.18);
    `)},h.customProgramCacheKey=()=>"clos-limestone-1",q.registerMaterial(h),h}function Y(q,e){const h=[],r=[],w=[],b=[];function T(M,p,m,v,o,s,i,c=!1){const l=()=>Math.min(p*.28,m*.27,i*(.45+1.81*e())),S=l(),d=l(),u=l(),t=l(),a=[[S,d*.09],[p-d,u*.09],[p-S*.12,d],[p-d*.14,m-u],[p-u,m-S*.12],[t,m-u*.12],[d*.16,m-t],[t*.1,S]],x=e(),f=e(),n=.49*i,g=(y,C,A)=>{const N=h.length/3;for(const[H,Q]of a){const G=C+H*(1-2*C/p),_=C+Q*(1-2*C/m),[P,K,L,U=1]=M(G,_,y);h.push(P,K,L),r.push(x+G*.71+y*.26,f+_*.71+y*.32);const V=A*U;w.push(s.r*V,s.g*V,s.b*V)}return N},B=(y,C)=>{for(let A=1;A<7;A++)b.push(y,y+A+(C?1:0),y+A+(C?0:1))},D=(y,C)=>{for(let A=0;A<8;A++){const N=(A+1)%8;b.push(y+A,y+N,C+A,C+A,y+N,C+N)}};if(!c){const y=g(v,n,1);B(y,!0),D(y,g(v+n,0,.79))}const I=g(v+(c?0:n),0,c?.69:.85);c&&o>.1&&B(g(v,0,.56),!0);const z=g(o-n,0,.87);D(I,z);const R=g(o,n,1);D(g(o-n,0,.83),R),B(R,!1)}function F(M){const p=new k.BufferGeometry;p.setAttribute("position",new k.Float32BufferAttribute(h,3)),p.setAttribute("uv",new k.Float32BufferAttribute(r,2)),p.setAttribute("color",new k.Float32BufferAttribute(w,3)),p.setIndex(b),p.computeVertexNormals(),p.computeBoundingSphere();const m=new k.Mesh(p,q);return m.name=M,m.receiveShadow=!0,m}return{block:T,build:F}}function et(q,e,h){const r=Z(11633),w=$(q,e),b=Y(w,r),T=(v=1)=>{const o=r();return new k.Color(12104097).lerp(new k.Color(13546895),o*.79).multiplyScalar(v*(.81+.32*r()))};for(const[v,o,s]of h){const i=t=>Math.max(j(t,s-.9),j(t,s+.9),j(t,s)),c=t=>i(t)+.61+.026*Math.sin(.72*t)+.016*Math.sin(1.39*t),l=o-v,S=(t,a,x)=>{for(let f=0;f<l-1e-4;){let n=E(t,a,r());l-f-n<t*.77&&(n=l-f),x(v+f,n),f+=n}},d=[0,.154,.347,.515,.728,.904,1.118,1.33],u=(t,a)=>c(t)-d[a]+(a?.011*Math.sin(3*t+2.7*a):0);for(let t=0;t<d.length-1;t++){const x=d[t],f=d[t+1]-x;S(.219,.69,(n,g)=>{const B=u(n,t),D=u(n+g,t),I=u(n,t+1),z=u(n+g,t+1),R=j(n+g*.5,s+.38);if(Math.max(B,D)<R-.18)return;const y=.34+.014*x+.028*r(),C=(r()-.5)*.026,A=(N,H,Q)=>{const G=E(E(I,z,N/g),E(B,D,N/g),H/f),P=.36+.64*W(-.065,.24+.093*Math.sin(n*2.3)+.041*Math.cos(n*8.3),G-R);return[n+N+.009*.5,G,s+Q+C,P*(t===0?1-.43*H/f:1)]};b.block(A,g-.009,f-.009,-y,y,T(.92),.012+r()*.015)})}S(.53,.83,(t,a)=>{const x=c(t),f=c(t+a),n=t===v?.025:0,g=t+a>=o-1e-5?.025:-.006;b.block((B,D,I)=>[t+B+n,E(x,f,B/a)+D-1.64,s+I],a-n-g,1.661,-.319,.319,new k.Color(8549986),.002)}),S(.36,1.01,(t,a)=>{const x=c(t),f=c(t+a),n=.423+r()*.01,g=.13+.007*r();b.block((B,D,I)=>[t+B+.0015,E(x,f,B/a)+I,s+n-D],a-.003,n*2,-.014,g,T(1.02),.01+r()*.015,!0)})}const F=b.build("clos:capped north wall");F.castShadow=!0;const M=Math.SQRT2-1;function p(v){const o=Y(w,r);for(const[s,i,c,l,S,d]of[...v?[[-12.78,-118.78,-12.78,-106.44,0,M],[-12.78,-106.44,-9.54,-103.2,M,M],[-9.54,-103.2,9.54,-103.2,M,M]]:[[-16,-103.2,9.54,-103.2,0,M]],[9.54,-103.2,12.78,-106.44,M,M],[12.78,-106.44,12.78,-118.78,M,0]]){const u=Math.hypot(c-s,l-i),t=(c-s)/u,a=(l-i)/u,x=.252;for(let f=0;f<u-.001;){let n=.23+r()*.21;f+n+.17>u&&(n=u-f);const g=(B,D,I)=>{const z=.47-D,R=f+B+.005+z*E(-S,d,(f+B)/u);return[s+R*t-z*a,J.y+I,i+R*a+z*t,.81+.19*(1-D/x)]};o.block(g,n-.01,x,-.028,.016+.012*r(),T(.89),.012,!0),f+=n}}return o.build("yard:limestone setts")}const m=p(!1);return{material:w,masonry:F,edging:m,finishTerrace(){const v=p(!0);m.geometry.dispose(),m.geometry=v.geometry}}}const ot=`
  if(abs(p.y+93.6)<.94 && p.x>-68.7 && p.x<37.9) {
    float abut=1.-smoothstep(.30,.67,abs(p.y+93.6)+.06*(nA-.5));
    float masonry=max(1.-smoothstep(-.50,-.18,p.x),smoothstep(3.14,3.61,p.x));
    alb*=1.-.38*abut*masonry;
  }
  float court=yard*smoothstep(96.,101.,-p.y)*(1.-smoothstep(120.,124.,-p.y))
               *smoothstep(-21.,-12.,p.x)*(1.-smoothstep(27.,32.,p.x));
  if(court>.001){
    float reach=clamp(p.y+120.,0.,20.);
    float turn=smoothstep(7.,22.,reach);
    float arc=20.4-6.9*turn;
    float side=abs(p.x-arc)*mix(1.,.63,turn);
    float front=abs(p.y+101.58)+max(0.,p.x-11.)*.19;
    float dist=min(side,front+max(0.,p.x-12.)*.53);
    float ruts=dist+.39*(nA-.5)+.25*(nB-.5)+.63*(nD-.5);
    float path=1.-smoothstep(.48+.21*turn,1.71+.44*turn,ruts);
    float rim=smoothstep(.57,1.37,ruts)*(1.-smoothstep(1.56,2.46,ruts));
    float rail=max(max(p.y+103.2,p.x-12.78),(p.x+p.y+93.66)*.707107);
    float railFoot=(1.-smoothstep(.32,.92,rail))*smoothstep(-16.8,-15.8,p.x);
    float foot=max(railFoot,(1.-smoothstep(.09,.91,reach))*smoothstep(12.5,14.,p.x));
    float slopeWash=1.-smoothstep(0.,1.6,abs(p.y+100.5));
    float bed=clamp(.29+.28*rim+.34*foot+.15*slopeWash+.57*(nA-.5)+.67*(nD-.5)+.28*(nB-.5),0.,1.);
    mat2 axis=mat2(.8,.6,-.6,.8);
    vec2 q=axis*p*.209+tC.rg*.21;
    vec3 piece=textureGrad(tD2,q,axis*dxp*.209,axis*dyp*.209).rgb*uTint[2];
    vec2 facets=textureGrad(tN2,q,axis*dxp*.209,axis*dyp*.209).rg*2.-1.;
    float fleck=clamp((piece.r-.35)*2.11,-.55,.83);
    float exposed=(.51+.58*bed)*(1.-path*.27);
    float wear=.84+.40*path+.16*bed+.13*(nD-.5);
    vec3 sandy=mix(alb,vec3(.38,.316,.242),.24+.07*path);
    sandy*=vec3(.986,1.012,1.044)*wear;
    sandy*=1.+exposed*fleck;
    sandy+=vec3(.106,.092,.076)*bed*smoothstep(.363,.54,piece.r);
    float bankDust=smoothstep(.37,.70,.43*nA+.30*nB+.27*nD);
    float shells=clamp(1.03*rim+foot+.55*slopeWash+.21,.0,1.);
    float chalk=smoothstep(.365,.59,piece.r+.12*(nB-.5));
    sandy+=vec3(.174,.156,.133)*shells*chalk*(.28+bankDust);
    sandy*=1.-.51*foot-.139*rim;
    float apron=1.-smoothstep(.38,1.48,reach+.32*(nA-.5));
    sandy*=1.-.17*apron*smoothstep(1.32,1.77,side);
    alb=mix(alb,sandy,court);
    n2+=facets*axis*exposed*court*.89*(1.-smoothstep(.085,.34,fw));
  }
`;function X(q,e){const h=Math.floor(q),r=Math.floor(e),w=q-h,b=e-r,T=j(h+1,r),F=j(h,r+1);return w+b<=1?(1-w-b)*j(h,r)+w*T+b*F:(w+b-1)*j(h+1,r+1)+(1-b)*T+(1-w)*F}function st(q){const e=Z(746319),h=[];for(let o=0;o<465;o++){const s=e()*19.6,i=W(7,22,s),c=o<258?20.4-6.9*i+(e()<.5?-1:1)*(1.08+e()*1.48):-6+e()*35,l=o<258?-120+s:-100.4-e()*18.6;if(Math.max(l+103.2,c-12.78,(c+l+93.66)*Math.SQRT1_2)<.58||l<-119.82||c>29.4||l>-100.19)continue;const d=3+Math.floor(10*e());for(let u=0;u<d;u++){const t=c+(e()-.5)*1.07,a=l+(e()-.5)*.65;a<-119.91||a>-100.05||t>29.7||Math.max(a+103.2,t-12.78,(t+a+93.66)*Math.SQRT1_2)<.5||a<-116&&t>17.7&&t<24.8||t>22.7+1.6*e()||h.push([t,a,.008+.023*e()**2])}}function r(o,s,i,c,l,S){for(let d=0;d<S;d++){const u=e()*Math.PI*2,t=Math.sqrt(e())*(d%5===0?1.5:1),a=o+Math.cos(u)*t*c,x=s+Math.sin(u)*t*l;x<-119.88||x>-100.18||Math.max(x+103.2,a-12.78,(a+x+93.66)*Math.SQRT1_2)<.49||h.push([a,x,i*(.21+.79*e()**2),!0])}}for(let o=0;o<74;o++){const s=-118.9+17.33*e(),i=W(-119.5,-102,s),c=23.39+1.49*e()+.66*Math.sin(s*.84)-1.09*i;r(c,s,.044+.03*e(),.33+.45*e(),.18+.53*e(),12)}for(let o=0;o<42;o++){const s=-118.65+11.91*e();r(13.34+.41*e(),s,.056,.22,.59,10)}for(let o=0;o<51;o++){const s=-119.65+e()*3.77,i=e()<.5?-1:1;r(20.4+i*(1.46+e()*.94),s,.046,.48,.34,9)}const w=new k.MeshStandardMaterial({roughness:.95,name:"yard:grit"});q.registerMaterial(w);const b=new k.BufferGeometry,T=[[-.97,.22],[-.51,.93],[.42,.88],[.92,.18],[.63,-.88],[-.58,-.76]],F=[.14,.91,-.09],M=[];T.forEach(([o,s],i)=>{F.push(.71*o,.51+.13*Math.sin(i*3.8),.71*s,o,-.46,s);const c=1+i*2,l=1+(i+1)%6*2;M.push(0,c,l,c,c+1,l,l,c+1,l+1)}),b.setAttribute("position",new k.Float32BufferAttribute(F,3)),b.setIndex(M),b.computeVertexNormals();const p=new k.InstancedMesh(b,w,h.length),m=new k.Object3D,v=new k.Color;return h.forEach(([o,s,i,c],l)=>{m.position.set(o,X(o,s)-i*.083,s),m.scale.set(i,i*(.24+.24*e()),i*(.38+.49*e()));const S=o>21?Math.atan2(X(o+.04,s)-X(o-.04,s),.08):0;m.rotation.set(.18*(e()-.5),e()*Math.PI,S+.21*(e()-.5),"ZXY"),m.updateMatrix(),p.setMatrixAt(l,m.matrix);const d=c?12429708:10784888;p.setColorAt(l,v.setHex(e()<.32?8943973:d).multiplyScalar(.68+.46*e()))}),p.name="yard:chips",p.receiveShadow=!0,p.computeBoundingSphere(),p}export{Y as batch,et as buildCourt,X as courtY,ot as walkSurface,st as yardChips};
