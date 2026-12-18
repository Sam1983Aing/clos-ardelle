import*as o from"three";import{mergeGeometries as oe}from"three/addons/utils/BufferGeometryUtils.js";import{chamferBox as L,patchSurface as D,Bank as ae}from"./architecture.js";import{smoothstep as O}from"../util.js";const u=(...g)=>new o.Vector3(...g),m=u(0,1,0),ne=`
attribute vec4 support;
uniform float clock,gust,screenHeight,handoff;
varying float coverage,dist,quiet;
varying vec3 N,eye;
void main(){
  vec3 centre=support.xyz;
  float t=support.w;
  float swing=4.*t*(1.-t)*gust*sin(.83*clock+centre.z*.22+centre.x*.11);
  vec3 origin=centre+vec3(.052,0.,.025)*swing;
  vec4 anchor=viewMatrix*vec4(origin,1.);
  dist=max(.01,-anchor.z);
  float metre=.5*screenHeight*projectionMatrix[1][1]/dist;
  vec3 offset=position;
  coverage=1.;
  #ifdef WIRE
    float pixels=.008*metre;
    offset*=max(1.,1.1/max(.01,pixels));
    coverage=smoothstep(0.,1.1,pixels);
  #endif
  #ifdef FILAMENT
    offset=vec3(0.,-.069,0.)+position*max(1.,.64/(.006*metre));
  #endif
  vec3 p=origin+offset;
  N=normal;eye=cameraPosition-p;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  vec2 uv=gl_Position.xy/max(.001,gl_Position.w);
  quiet=1.-.84*smoothstep(.79,.95,uv.y)*(1.-smoothstep(.83,1.1,projectionMatrix[1][1]/projectionMatrix[0][0]));
  #ifdef HALO
    gl_PointSize=mix(clamp(.213*metre,4.2,19.),9.,handoff);
  #endif
}`,re=`
uniform float light,day,handoff;
uniform sampler2D aureole;
uniform vec3 nightLight;
uniform vec3 sun;
varying vec3 N,eye;
varying float coverage,dist,quiet;
void main(){
  vec3 n=normalize(N);
  float facing=abs(dot(normalize(eye),n));
  vec3 r=reflect(-normalize(eye),n);
  float shine=pow(max(0.,dot(r,sun)),46.);
  vec3 hot=vec3(1.,.56,.215);
  float distant= smoothstep(12.,47.,dist);
  #ifdef WIRE
    gl_FragColor=vec4(vec3(.018,.012,.009)+day*(.015+shine*.18)*hot,coverage*quiet);
  #endif
  #ifdef SOCKET
    gl_FragColor=vec4(vec3(.025,.015,.01)+day*(max(0.,n.y)*.075+.3*shine)*hot+light*.043*max(0.,-n.y)*hot,quiet);
  #endif
  #ifdef GLOBE
    float f=pow(1.-facing,2.);
    float edge=pow(max(0.,r.y),16.);
    vec3 reflected=vec3(.28,.36,.51)*(.26+.91*edge)+hot*(shine*2.+light*.86);
    gl_FragColor=vec4(reflected,(.064+.49*f+.74*shine+.54*edge)*quiet*(1.-distant));
  #endif
  #ifdef FILAMENT
    gl_FragColor=vec4(hot*(.13+light*(9.-4.*day-6.9*distant)),quiet*(1.-.97*handoff));
  #endif
  #ifdef HALO
    float d=length(gl_PointCoord-.5)*2.;
    float glow=.68*exp(-5.1*d*d)+.32*exp(-2.9*d);
    vec3 nearby=hot*light*(.52+.45*distant)*glow*(1.-smoothstep(.65,1.,d));
    vec3 night=nightLight*texture2D(aureole,gl_PointCoord).a;
    gl_FragColor=vec4(mix(nearby,night,handoff),quiet);
  #endif
}`;function ce(g,b,M){const i=g.oak.clone();i.color.set(16769462),i.normalScale.setScalar(1.05),D(i,{key:"oak uprights",vary:[.46,.11],extraFrag:`
    float h=vAW.y-${M.toFixed(5)};
    float idx=floor((vAW.x+6.2)/5.2+.5);
    vec2 q=vAW.xz-vec2(-6.2+5.2*idx,-104.1);
    float end=smoothstep(.65,.98,vAN.y);
    float side=abs(vAN.z)>.65?q.x:q.y;
    vec2 grainUV=vMapUv*vec2(1.84,.67)+idx*vec2(.31,.79);
    float grain=texture2D(map,grainUV).g;
    float growth=length(q+vec2(.027+.018*idx,.031-idx*.013))*197.+grain*.88;
    float fade=1.-smoothstep(.43,1.17,fwidth(growth));
    float rings=smoothstep(.68,.93,fract(growth))*fade;
    float checking=abs(side-.021+.005*idx+.006*grain+.0011*sin(h*28.));
    float split=(1.-smoothstep(.0005,.0025+fwidth(side),checking))*smoothstep(2.78,3.08,h);
    float raw=smoothstep(.15,.5,dot(vAN,vec3(-.8,.0,.41)));
    vec3 wood=mix(vec3(.82,.58,.39),vec3(.93,.85,.71),raw);
    diffuseColor.rgb*=wood*clamp(.63+2.43*grain,.76,1.78)*(1.-.69*split);
    diffuseColor.rgb+=vec3(.055,.033,.023)*(1.-.71*split)*(.46+grain*2.1);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.47,.292,.152)*(.9+.48*grain-.49*rings-.32*split),end);
    diffuseColor.rgb*=.66+.34*smoothstep(.18,.47,h);
    aRough+=.16*end+.19*grain-.039;
  `});const F=new o.MeshStandardMaterial({name:"blackened iron",color:new o.Color(.285,.236,.189),roughness:.39,metalness:.91,vertexColors:!0,envMapIntensity:1.17});D(F,{key:"terrace iron",extraFrag:`
    float wear=1.-max(abs(vAN.x),max(abs(vAN.y),abs(vAN.z)));
    diffuseColor.rgb*=.67+2.39*wear;
    aRough+=.073-.36*wear;`});const f=g.pave.clone();f.roughness=1.13,f.normalScale.setScalar(.68),D(f,{key:"dinner flags",vary:[.17,.24],extraFrag:`
    vec2 p=vAW.xz;
    float row=clamp(floor((p.x+1.)/5.2+.5),-1.,1.);
    float walking=1.-smoothstep(.24,1.08,abs(abs(p.x+1.-5.2*row)-1.46));
    float dust=1.-smoothstep(.12,.57,min(abs(p.y+103.2),abs(abs(p.x)-12.78)));
    float field=texture2D(map,.061*p.yx+vec2(.043,-.024)*p.x).g;
    float joint=1.-texture2D(aoMap,vMapUv).r;
    float slab=texture2D(roughnessMap,vMapUv).g;
    float band=sin(p.x*.931+p.y*1.41+.84*sin(p.y*2.86));
    diffuseColor.rgb*=vec3(.84,.88,.91)+vec3(.51,.44,.35)*field+.075*band-.12*dust-.28*joint;
    diffuseColor.rgb+=vec3(.020,.013,.008)*dust;
    aRough+=.18*joint+.12*dust-.127*walking*(1.-joint)+.22*(slab-.66)+.043*band;
    float path=smoothstep(-119.,-118.7,p.y)*(1.-smoothstep(-118.,-110.,p.y));
    float spill=.5+.5*cos(6.2831853*((p.x+.69*(p.y+119.)+.3)*.286-.5));
    diffuseColor.rgb+=uGlow*path*(.19+.76*spill)*vec3(.38,.25,.092);
  `});for(const v of[f,i,F])b.registerMaterial(v);return{...g,pave:f,upright:i,shoe:F}}function fe(g,b,M,i,F){const f=new ae("pergola"),v=(t,e=1)=>f.add("shoe",t,{color:new o.Color(e,e,e)}),c=(t,e,l,s=1,a=10)=>{const A=e.clone().sub(t),p=new o.CylinderGeometry(l,l,A.length(),a);p.applyQuaternion(new o.Quaternion().setFromUnitVectors(m,A.normalize())),v(p.translate(...t.clone().lerp(e,.5).toArray()),s)},q=(t,e,l,s=1)=>{const a=new o.TorusGeometry(l,.0047,7,22);a.applyQuaternion(new o.Quaternion().setFromUnitVectors(u(0,0,1),e)),v(a.translate(...t.toArray()),s)};for(const[t,e]of[-6.2,-1,4.2].entries()){f.add("upright",L(.14,3.1,.14,.006).translate(e,i+1.55,-104.1),{axis:"y",off:[.72*t,.54*t]}),f.add("railStone",L(.36,.12,.36,.009).translate(e,i+.06,-104.1)),v(L(.239,.014,.239,.003).translate(e,i+.127,-104.1),.69);for(const s of[-1,1]){for(const a of[-1,1])c(u(e+.092*s,i+.133,-104.1+.092*a),u(e+.092*s,i+.147,-104.1+.092*a),.014,1.36,6);v(L(.149,.146,.008,.002).translate(e,i+.201,-104.1+.073*s)),v(L(.008,.146,.138,.002).translate(e+.073*s,i+.201,-104.1));for(const a of[.171,.233])c(u(e,i+a,-104.1+s*.076),u(e,i+a,-104.1+s*.082),.019,.66),c(u(e,i+a,-104.1+s*.082),u(e,i+a,-104.1+s*.092),.0125,1.65,6)}}const B=[],P=[],j=[],T=[],N=[],G=[],U=[];for(const[t,[e,l,s]]of F.entries()){const a=e.distanceTo(l),A=Math.round(a/.62),p=n=>e.clone().lerp(l,n).addScaledVector(m,-4*s*n*(1-n)),Z=.237/a;for(const n of[0,1]){const x=n?-1:1,h=p(n),r=d=>p(n+x*d/a),w=r(.1).sub(h).normalize(),k=w.clone().cross(m).normalize();!n&&t<3&&(c(h.clone().addScaledVector(w,-.302),r(.042),.011),c(h.clone().addScaledVector(w,-.257),h.clone().addScaledVector(w,-.239),.045)),c(r(.064),r(.079),.034,1.7,16),c(r(.061),r(.115),.01,1.16),q(r(.127),k,.021,1.52),q(r(.157),m,.014,1.7),c(r(.165),r(.219),.011,1.9,6),c(r(.195),r(.247),.005),q(r(.245),k,.009,1.3);const C=m.clone().multiplyScalar(-.012);c(r(.248).add(C),r(.341).add(C),.0038,.51);for(const d of[.274,.319])c(r(d).addScaledVector(m,-.019),r(d).addScaledVector(m,.006),.007,1.55)}const H=[],z=n=>{const x=p(n),h=Math.min(1,Math.max(0,(n-.341/a)/(1-.682/a))),r=[x.x,x.y,x.z,h],w=p(n+1e-4).sub(p(n-1e-4)).normalize(),k=w.clone().cross(m).normalize(),$=w.clone().cross(k),C=B.length/3;for(let d=0;d<6;d++){const J=d*Math.PI/3,X=k.clone().multiplyScalar(Math.cos(J)).addScaledVector($,Math.sin(J));if(B.push(...X.clone().multiplyScalar(.004).toArray()),P.push(...X.toArray()),j.push(...r),H.length){const I=C+d,_=C+(d+1)%6;T.push(I-6,_-6,I,I,_-6,_)}}return H.push({t:n,start:C}),r};G.push(z(Z)),z(.341/a);for(let n=1;n<A;n++){const x=n/A;n>1&&z((n-.5)/A);const h=z(x);U.push(H.at(-1).start),N.push(h)}z(1-.341/a),G.push(z(1-Z))}f.build(b,g,{noCast:["shoe"]});const y={handoff:{value:0},aureole:{value:b.bulbHalo.map},nightLight:{value:b.bulbHalo.color},clock:M.uniforms.uTime,gust:M.uniforms.uWind,day:{value:1},sun:{value:u()},light:{value:0},screenHeight:{value:900}},E=t=>new o.ShaderMaterial({defines:{[t]:1},uniforms:y,vertexShader:ne,fragmentShader:re,transparent:!0,depthWrite:!1,blending:t==="HALO"?o.AdditiveBlending:o.NormalBlending}),S=new o.BufferGeometry;S.setAttribute("position",new o.Float32BufferAttribute(B,3)),S.setAttribute("normal",new o.Float32BufferAttribute(P,3)),S.setAttribute("support",new o.Float32BufferAttribute(j,4)),S.setIndex(T);const V=new o.Mesh(S,E("WIRE"));V.frustumCulled=!1,V.name="festoon:wire",V.userData={samples:U,ends:G},g.add(V);const W=new o.InstancedBufferAttribute(new Float32Array(N.flat()),4),R=t=>new o.LatheGeometry(t.map(([e,l])=>new o.Vector2(e,l)),16),Y=R([[.006,-.052],[.014,-.046],[.015,-.042],[.015,-.037],[.012,-.036],[.012,-.033],[.014,-.032],[.014,-.029],[.012,-.027],[.012,-.012],[.01,-.008],[.007,-.007],[.007,.002],[0,.003]]),ee=R([[0,-.103],[.012,-.101],[.022,-.093],[.0265,-.082],[.0268,-.073],[.024,-.063],[.017,-.054],[.011,-.049],[.011,-.044]]),Q=[];for(const t of[-1,1]){const e=new o.CylinderGeometry(.00162,.00175,.023,6);e.rotateZ(t*.48),e.translate(-t*.005,0,0),Q.push(e)}const K=new o.BufferGeometry().setFromPoints(N.map(()=>u(0,-.069,0)));K.setAttribute("support",new o.BufferAttribute(W.array,4));let te=1;for(const[t,e]of[["SOCKET",Y],["FILAMENT",oe(Q)],["GLOBE",ee],["HALO",K]]){const l=t==="HALO";l||e.setAttribute("support",W);const s=l?new o.Points(e,E(t)):new o.InstancedMesh(e,E(t),N.length);s.frustumCulled=!1,s.renderOrder=te++,s.name="festoon:"+t.toLowerCase(),g.add(s)}return(t,e)=>{y.light.value=t.lamps||0,y.sun.value.copy(t.sunDir),y.day.value=O(-.08,.105,t.sunDir.y),y.screenHeight.value=M.renderer.domElement.height,y.handoff.value=O(7.51,7.737,t.progress),b.pave.userData.U.uGlow.value=O(.23,1.42,t.stars)}}export{fe as hangLights,ce as trellisMaterials};
