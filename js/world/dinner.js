import*as a from"three";import{mergeGeometries as ge}from"three/addons/utils/BufferGeometryUtils.js";import{WG as R,wineGlassProfile as Oe}from"../hero/stemware.js";import{setSideTables as Ve}from"./side-tables.js";import{afterSupper as We}from"./after-supper.js";import{plantPots as De}from"./supper-pots.js";import{dinnerChair as Ue}from"./furniture.js";import{AOSet as ve,aoMaterial as we,aoTexture as qe,Bank as Re,chamferBox as xe}from"./architecture.js";import{rng as Te,smoothstep as ye}from"../util.js";const V=(r,m)=>new a.LatheGeometry(r.map(([u,d])=>new a.Vector2(u,d)),m),Ye=`
varying vec3 N,P;
varying float h;
void main(){
  h=position.y;
  vec4 w=instanceMatrix*vec4(position,1.);
  P=w.xyz; N=normal; gl_Position=projectionMatrix*viewMatrix*w;
}`,He=`
uniform vec3 sun;
uniform float day;
varying vec3 N,P;
varying float h;
void main(){
  vec3 n=normalize(N), eye=normalize(cameraPosition-P), r=reflect(-eye,n);
  float facing=abs(dot(n,eye));
  vec3 side=normalize(cross(eye,vec3(0.,1.,0.)));
  float x=dot(n,side);
  float fw=min(.22,fwidth(x));
  float fr=pow(1.-facing,2.7);
  float sky=smoothstep(-.08,.32,r.y);
  vec3 light=mix(vec3(.075,.039,.023),vec3(.58,.70,.83),sky);
  float shoulder=1.-smoothstep(.02,.055+fw*.42,abs(x-.84));
  float sunEdge=1.-smoothstep(.012,.046+fw*.5,abs(x+.91));
  float catchlight=pow(max(0.,dot(r,sun)),110.);
  float glint=day*(sunEdge*(.35+.91*sky)+catchlight*2.4);
  float bead=smoothstep(.210,.212,h);
  float foot=1.-smoothstep(.0034,.007,h);
  float stem=smoothstep(.003,.009,h)*(1.-smoothstep(.079,.094,h));
  float edge=pow(1.-facing,1.45);
  float bright=shoulder*(.09+.53*sky);
  float alpha=.023+.56*fr+.24*bright+.45*glint;
  light=mix(light*.34,vec3(.86,.93,.99),bright);
  light+=glint*vec3(1.42,.89,.43);
  light+=bead*(.08+day*max(0.,-x)*1.76)*vec3(1.,.76,.49);
  alpha+=bead*(.18+.31*abs(x));
  float line=1.-smoothstep(.08,.37+fw,abs(x+.52));
  vec3 stemCol=vec3(.038,.021,.015)+vec3(1.65,1.20,.67)*line*day+vec3(.41,.54,.65)*edge;
  light=mix(light,stemCol,stem);
  alpha=mix(alpha,.47+.3*edge,stem);
  float flash=pow(max(0.,dot(normalize(r.xz),normalize(sun.xz))),24.);
  light=mix(light,vec3(.056,.039,.026)+vec3(1.25,.84,.4)*day*(.17+flash*3.)*smoothstep(.32,.91,n.y)+vec3(.57,.69,.78)*fr,foot);
  alpha=mix(alpha,.094+.37*fr+.46*flash,foot);
  #ifdef CHIMNEY
    float lip=smoothstep(.217,.219,h);
    float reflection=pow(max(0.,1.-abs(x+.64)),30.)*(1.-smoothstep(.018,.083,abs(h-.094)));
    light=mix(vec3(.078,.041,.023),vec3(.48,.59,.70),sky)*.38+vec3(1.,.78,.5)*(glint*.73+bright*.29+reflection*.82);
    light+=lip*(.28+max(0.,-x)*.95+glint);
    alpha=.018+.35*fr+.27*glint+.18*bright+.19*reflection+lip*.34+foot*.34;
  #endif
  gl_FragColor=vec4(light*(.19+.81*day),min(.95,alpha));
}`,T=R.bowlC-R.b;function Le(r){const m=Te(560),u=Math.round(r.length*.63),d=r.slice(1).map((i,h)=>{if(h>=u)return 0;const w=(h+.3+.4*m())/u;return(R.rim-T)*(.014+.186*w**1.45)});for(let i=d.length-1;i>0;i--){const h=Math.floor(m()*(i+1));[d[i],d[h]]=[d[h],d[i]]}return d.unshift(0),r.map((i,h)=>({...i,level:d[h]?T+d[h]:0}))}function Xe(r,m,u){const{bowlC:d,a:i,b:h}=R,w=r-T,M=Math.min(85e-5,w*.17),x=[],P=Math.asin((r+M-d)/(h-12e-5));for(let l=0;l<=16;l++){const c=-Math.PI/2+(P+Math.PI/2)*l/16;x.push([(i-12e-5)*Math.cos(c),d+(h-12e-5)*Math.sin(c)])}const B=x.at(-1)[0];for(let l=1;l<=5;l++)x.push([B-.0026*l/5,r+M*(1-l/5)**2.7]);x.push([.5*B,r],[0,r]);const C=V(x,m),I=C.attributes.position,W=[],S={"grand-vin":[52,245,145],murets:[36,184,108],rose:[6,23,27],blanc:[2,6,22]}[u].map(l=>l*B/i);for(let l=0;l<I.count;l++)W.push(...S,r-I.getY(l));return C.setAttribute("liquid",new a.Float32BufferAttribute(W,4)),C}const Ze=`
attribute vec4 liquid;
varying vec4 wine;
varying vec3 N,P;
void main(){
  P=position;N=normal;wine=liquid;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,Je=`
uniform vec3 sun;
uniform float day;
varying vec4 wine;
varying vec3 N,P;
void main(){
  vec3 view=normalize(cameraPosition-P), n=normalize(N);
  float cosA=abs(dot(view,n));
  float chord=.082*pow(cosA,.79);
  float surface=smoothstep(.41,.96,n.y);
  float meniscus=smoothstep(.00002,.00085,-wine.w);
  float through=pow(max(0.,dot(-view,sun)),3.);
  float red=step(1.25*wine.z,wine.y);
  vec3 transmitted=exp(-wine.xyz*max(.004,mix(chord,.052,surface)));
  vec3 colour=mix(vec3(.052,.023,.008),vec3(.026,.0017,.007),red);
  colour+=transmitted*mix(vec3(.58,.39,.215),vec3(1.75,.44,.60),red)*(.51+1.66*through);
  vec3 r=reflect(-view,n);
  float sheen=pow(max(0.,dot(r,sun)),43.);
  float grazing=pow(1.-cosA,4.);
  colour+=vec3(.94,.56,.22)*sheen*.65+vec3(.21,.26,.29)*grazing*.22;
  colour=mix(colour,colour*.47+vec3(.114,.055,.044)*(.55+.68*through)+vec3(.92,.61,.39)*sheen,surface);
  colour+=meniscus*vec3(.37,.084,.033)*(.13+max(0.,dot(n,sun)));
  float flank=dot(n,normalize(cross(view,vec3(0.,1.,0.))));
  colour*=1.-.46*red*(1.-surface)*smoothstep(-.86,.66,flank);
  colour+=red*vec3(.35,.029,.008)*pow(max(0.,dot(n,sun)),2.)*(1.-surface);
  gl_FragColor=vec4(colour*(.17+.83*day),1.);
}`;function Ke(r,m,u){const d=new a.PlaneGeometry(.38,.38).rotateX(-Math.PI/2),i=new a.ShaderMaterial({uniforms:u,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`varying vec2 st,kind;
      attribute vec2 base;
      void main(){st=position.xz;kind=base;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st,kind;
      uniform vec3 sun;
      uniform float day;
      void main(){
        float rad=kind.x;
        vec2 d=normalize(-sun.xz);
        vec2 uv=vec2(dot(st,d),dot(st,vec2(-d.y,d.x)));
        float r=length(st), a=abs(r-rad);
        float pix=min(.014,fwidth(r));
        float rim=1.-smoothstep(.0009,.004+.55*pix,a);
        float broken=.45+.41*smoothstep(-.024,.02,uv.x+.66*uv.y);
        float heel=exp(-a*62.)*.17+rim*broken*.68;
        vec2 soft=(uv-vec2(.021,0.))/vec2(1.54,1.);
        float shade=exp(-dot(soft,soft)/(.98*rad*rad));
        float alpha=heel+.24*shade;
        if(kind.y<0.)alpha+=.62*(1.-smoothstep(.79,1.13,r/rad));
        vec2 beam=(uv-vec2(.093,.0))/vec2(.053,.019);
        float glow=day*max(0.,kind.y)*exp(-dot(beam,beam)*1.64);
        if(alpha+glow<.004)discard;
        gl_FragColor=vec4(mix(vec3(.034,.013,.007),vec3(1.15,.026,.009),glow),min(.9,alpha+.38*glow));
      }`});d.setAttribute("base",new a.InstancedBufferAttribute(new Float32Array(m.flatMap(w=>w.slice(3))),2));const h=new a.InstancedMesh(d,i,m.length);m.forEach(([w,M,x],P)=>h.setMatrixAt(P,new a.Matrix4().makeTranslation(w,M,x))),h.name="dinner:footprints",h.renderOrder=-1,r.add(h)}function it({reg:r,traces:m,parts:u,near:d,places:i,candleAt:h,flames:w,flameM:M,haloPts:x,candles:P,hurM:B,plates:C,service:I,shadows:W,clothMesh:Y,cloth:S,yT:l,cx:c,apron:be,chairs:Me,oak:A,yP:E,napkins:Se}){const N={sun:{value:new a.Vector3},day:{value:1}},f=l+.00196,F=m.table,D=Le(m.settings),j=[],te=[],H=e=>{const t=new a.Group;return t.name="dinner:details",t.visible=!1,e.add(t),te.push(t),t},y=H(d),oe=H(F);for(const e of F.children)/^g:(tableGlasses|wine-)/.test(e.name)&&j.push(e);j.push(W,B,P,C,Se,I);const ae=u.getObjectByName("props:steel");ae&&j.push(ae),D.forEach((e,t)=>{if(t<i.length){const o=i[t];e.x=c+o.s*(t===1?.133:t===0?.263:.202+.022*Math.cos(t*4.7)),e.z=o.z-o.s*(t===1?-.113:.243+.018*Math.sin(3.7*t))}}),[[.094,-114.03],[.31,-114.62],[-.086,-113.67],[.079,-111.02],[-.091,-112.4]].forEach(([e,t],o)=>Object.assign(D[o+14],{x:c+e,z:t}));const L=F.getObjectByName("range-grand-vin"),X=F.getObjectByName("range-rose"),ke=F.children.filter(e=>e.name.startsWith("range-")),ze=m.servingBoard.map(e=>e.position.z),Ce=L.position.x,_e=X.position.x,Z=H(u),J=new Re("dinner"),K=new ve,k=new ve;for(const e of[-1,1]){J.add("oak",xe(.041,.088,9.1,.004).translate(c+e*.43,l-.088,-111),{axis:"z"});for(const t of[-115.55,-112.2,-109.8,-106.45])K.add(c+e*.43,E+.002,t,.17,.17),e===1&&J.add("oak",xe(.81,.089,.045,.004).translate(c,l-.087,t),{axis:"x"})}J.build({oak:A},Z);const ne=[];for(const e of Me){j.push(e);const t=e.material.name.endsWith("02"),o=Ue(t),n=o.material;n.normalMap=A.normalMap,n.normalScale.set(.52,.52),n.roughnessMap=A.roughnessMap,n.roughness=.91,n.onBeforeCompile=v=>{v.uniforms.grain={value:A.map},v.vertexShader=`attribute float wear; varying float worn; varying vec2 woodUV;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        worn=wear;
        woodUV=uv*.547+instanceMatrix[3].xz*vec2(3.144,1.071);`),v.fragmentShader=`uniform sampler2D grain; varying float worn; varying vec2 woodUV;
`+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float streak=texture2D(grain,woodUV).g;
        float chip=smoothstep(.136,.36,streak)*worn;
        diffuseColor.rgb=mix(diffuseColor.rgb*(.81+1.16*streak),vec3(.47,.243,.108),chip*.88);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor+.1-.25*worn+.16*streak,.39,.91);`)},r(n),ne.push({geometry:o.geometry,paint:n,blue:t});const s=new a.InstancedMesh(o.geometry,n,e.count);s.instanceMatrix.copy(e.instanceMatrix),s.instanceColor=e.instanceColor,s.castShadow=s.receiveShadow=!0,s.name="dinner:chairs",Z.add(s);const b=o.geometry.attributes.position,p=new a.Matrix4,g=new a.Vector3;for(let v=0;v<e.count;v++){e.getMatrixAt(v,p);const _=new Map;for(let z=0;z<b.count;z++){g.fromBufferAttribute(b,z);const ee=String(g.x>0)+String(g.z>0);g.applyMatrix4(p),!(g.y>E+1e-4)&&(_.has(ee)||_.set(ee,new a.Box3),_.get(ee).expandByPoint(g))}for(const z of _.values())z.getCenter(g),K.add(g.x,E+.002,g.z,.095,.092)}}const Q=qe("blob"),Pe=Ve({parts:u,reg:r,yP:E,yT:l,cloth:S,oak:A,chairModels:ne,shadowMap:Q});De(u.parent,r,E,[[-11.92,-117.27,1.23,"rosemary"],[-11.24,-117.06,1.05,"lavender"],[-11.88,-116.7,.69,"thyme"],[11.76,-117.19,1.05,"lavender"],[11.18,-117.16,.78,"thyme"],[-10.31,-105.43,1.14,"lavender"],[-9.74,-105.16,.76,"thyme"],[10.24,-105.46,1.1,"rosemary"]]),K.build(r(we(Q,.83)),Z,"dinner:feet"),k.add(c+.08,l+.0031,-115.86,.212,.262,-.18),k.add(c+.17,f+25e-5,-114.6,.072,.037,.4),k.add(c-.16,f+28e-5,-112.94,.524,.33,.3),k.add(c-.06,f+28e-5,-113.35,.187,.187),k.add(c+.05,f+28e-5,-108.25,.187,.187);const Be=Y.geometry,G=[],re=[],se=(e=!1)=>new a.ShaderMaterial({uniforms:N,defines:e?{CHIMNEY:1}:{},vertexShader:Ye,fragmentShader:He,transparent:!0,depthWrite:!1}),Ie=se(),ie=Oe(a);for(const e of[!1,!0]){const t=D.filter(b=>b.z<-113.5===e),o=ie.filter((b,p)=>p<10||p>=93&&p<=102||p===35||p===44||p===69||p===ie.length-1||p%(e?2:5)===0),n=new a.LatheGeometry(o,e?48:20),s=new a.InstancedMesh(n,Ie,t.length);s.name=e?"dinner:stems":"dinner:back-row",s.renderOrder=e?5:3,t.forEach(({x:b,z:p,v:g,level:v},_)=>{s.setMatrixAt(_,new a.Matrix4().makeTranslation(b,f-17e-5,p)),v&&re.push(Xe(v,e?48:20,g).translate(b,f-17e-5,p));const z=g==="grand-vin"||g==="murets";G.push([b,f+21e-5,p,.0358,z?.7*ye(0,.022,v-T):0])}),oe.add(s)}const le=new a.Mesh(ge(re),new a.ShaderMaterial({uniforms:N,vertexShader:Ze,fragmentShader:Je}));le.name="dinner:wine",oe.add(le);for(const e of ke)G.push([e===L?c-.074:e===X?c+.109:e.position.x,f+25e-5,e.position.z,.036,-1]);for(const e of i)G.push([c+e.s*.3,f+25e-5,e.z,.09,-1]);const ce=r(new a.MeshStandardMaterial({name:"dinner:silver",metalness:1,color:new a.Color(.56,.57,.58),roughness:.179,envMapIntensity:1.34}));ce.onBeforeCompile=e=>{e.vertexShader=`varying float handle;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
handle=position.x;`),e.fragmentShader=`varying float handle;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor+=.105*smoothstep(-.036,.078,handle);`)};const Ae=V([[0,.003],[.068,.003],[.071,0],[.079,0],[.082,.002],[.099,.004],[.111,.009],[.126,.017],[.131,.019],[.1325,.021],[.132,.0223],[.13,.023],[.127,.022],[.116,.016],[.099,.009],[.085,.007],[0,.007]],52),Ee=r(new a.MeshPhysicalMaterial({color:16775661,roughness:.247,clearcoat:.61,clearcoatRoughness:.116})),O=new a.InstancedMesh(Ae,Ee,i.length);O.instanceMatrix.copy(C.instanceMatrix),O.castShadow=O.receiveShadow=!0,O.name="dinner:plates",y.add(O),We(y,i,f,c,S,I,ce,k),k.build(r(we(Q,.54)),y,"dinner:contacts");const Ne=V([[.053,0],[.059,0],[.061,7e-4],[.062,.003],[.062,.214],[.0619,.218],[.0613,.2196],[.0604,.22],[.0595,.2194],[.059,.218],[.059,.006],[.057,.003],[.053,0]],48),U=new a.InstancedMesh(Ne,se(!0),4);U.renderOrder=4,U.name="dinner:hurricanes",y.add(U);const de=[],he=[],fe=[],me=[],pe=w.map(e=>e.p.clone());h.forEach(([e,t],o)=>{o===0&&(e-=.087),o===1&&(e+=.045);const n=pe[o].y-.001,s=n-f;U.setMatrixAt(o,new a.Matrix4().makeTranslation(e,f,t)),de.push(V([[0,0],[.032,0],[.034,.001],[.034,s-.008],[.033,s-.002],[.031,s],[.027,s-4e-4],[.023,s-.002],[.019,s-.005],[0,s-.005]],36).translate(e,f,t)),he.push(new a.CylinderGeometry(.02,.019,.0013,32).translate(e,n-.0044,t)),fe.push(new a.CylinderGeometry(.0011,.00145,.012,8).rotateZ(.16).translate(e,n+.001,t)),me.push(new a.Vector3(e-7e-4,n+.005,t)),G.push([e,f+25e-5,t,.059,0],[e,f+27e-5,t,.033,-1])});const $=r(new a.MeshStandardMaterial({color:16770236,roughness:.62}));$.onBeforeCompile=e=>{e.vertexShader=`varying float heightInWax;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
heightInWax=uv.y;`),e.fragmentShader=`varying float heightInWax;
`+e.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance*=.085+.915*smoothstep(.16,.57,heightInWax);")};for(const[e,t,o]of[["wax",de,$],["pool",he,r(new a.MeshStandardMaterial({color:16768924,roughness:.11,emissive:7025415}))],["wick",fe,r(new a.MeshStandardMaterial({color:2694166,roughness:.95}))]]){const n=new a.Mesh(ge(t),o);n.name="dinner:"+e,n.castShadow=e==="wax",n.receiveShadow=!0,y.add(n)}const Fe=V([[0,0],[.0024,.001],[.0048,.006],[.0047,.009],[.0032,.015],[.0013,.022],[0,.027]],16),je=M.geometry,q=x.geometry.attributes.position,Ge=q.array.slice();Ke(y,G,N),y.userData.settings=D,y.userData.places=i,y.userData.y=f;let ue=!1;return(e,t)=>{Pe(e);const o=e.progress>=6.56&&e.progress<7.74;ue!==o&&(ue=o,j.forEach(n=>n.visible=!o),te.forEach(n=>n.visible=o),m.servingBoard.forEach((n,s)=>n.position.z=ze[s]+(o?.41:0)),L.position.x=o?c-.074:Ce,X.position.x=o?c+.109:_e,Y.geometry=o?be:Be,S.userData.U.uSupper.value=o?1:0,S.normalScale.setScalar(o?.39:.66),S.sheen=o?.53:.7,M.geometry=o?Fe:je,w.forEach((n,s)=>{n.p.copy((o?me:pe)[s]),o&&q.setXYZ(s,n.p.x,n.p.y+.012,n.p.z)}),o||q.array.set(Ge),q.needsUpdate=!0),o&&(N.sun.value.copy(e.sunDir),N.day.value=ye(-.085,.085,e.sunDir.y),$.emissive.setRGB(1,.405,.089).multiplyScalar((e.lamps||0)*(.54+.036*Math.sin(5.31*t))))}}export{it as dressTable};
