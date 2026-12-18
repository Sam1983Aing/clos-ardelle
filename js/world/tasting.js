import*as s from"three";import{mergeGeometries as k}from"three/addons/utils/BufferGeometryUtils.js";import{WG as m,wineGlassProfile as L}from"../hero/stemware.js";import{BOTTLE as B}from"../hero/bottle.js";import{service as F,headLift as V}from"./tasting-plan.js";const h=(a,e=48)=>new s.LatheGeometry(a.map(([t,o])=>new s.Vector2(t,o)),e),M=`
  centroid varying vec3 pos, norm, eye;
  void main(){
    vec4 w=modelMatrix*vec4(position,1.);
    pos=position;
    norm=mat3(modelMatrix)*normal;
    eye=cameraPosition-w.xyz;
    gl_Position=projectionMatrix*viewMatrix*w;
  }
`,q=`
  centroid varying vec3 pos, norm, eye;
  float bell(float x){return exp(-x*x);}
  float line(float x,float width,float aa){
    return 1.-smoothstep(width-aa,width+aa,abs(x));
  }
  vec3 vault(vec3 r){
    vec3 sky=vec3(.96,1.,1.12), sun=vec3(1.,.75,.46);
    float west=max(.06,-r.x), south=max(.06,r.z);
    vec2 w=r.zy/west-vec2(.37,.48);
    float win=line(w.x,.117,.024)*line(w.y,.19,.028);
    win*=1.-.87*line(w.x,.017,.016);
    win*=1.-.72*line(w.y,.014,.014);
    float door=line(r.x/south-.12,.185,.094)*line(r.y/south-.11,.53,.10);
    float arch=line(r.x/max(.08,-r.z)+.18,.118,.065)*line(r.y,.33,.16);
    return mix(vec3(.018,.012,.011),vec3(.52,.32,.15),smoothstep(.17,.87,-r.y))
      +sky*(8.4*win+2.7*door)+sun*(1.7*arch+.5*smoothstep(.65,1.,r.y));
  }
`,Y=`
  void main(){
    vec3 v=normalize(eye), n=normalize(norm), r=reflect(-v,n);
    float s=dot(n,normalize(vec3(v.z,0.,-v.x)));
    float aa=clamp(fwidth(s)*.67,.009,.15);
    float f=pow(1.-clamp(dot(n,v),0.,1.),3.);
    float h=pos.y, rho=length(pos.xz);
    float pane=s+.62-.042*n.y+.13*v.z;
    float key=line(pane,.103,aa+.015)*(1.-.82*line(pane-.021,.021,aa+.006));
    key*=1.-.87*line(h-.147+.019*s,.0016,.001);
    key*=1.-.88*line(h-.177+.021*s,.0017,.001);
    key+=.74*line(pane+.146,.014,aa+.006);
    float flame=line(s-.79-.11*v.z,.023,aa+.013)+.35*line(s-.65,.02,.035);
    float beams=key+flame;
    vec3 cool=vec3(.71,.76,.80);
    vec3 reflection=vault(r)*(.041+.68*f)+cool*key*.76+vec3(.94,.69,.32)*flame;
    reflection*=.25+.45*smoothstep(.138,.20,h);
    float contour=line(abs(s)-.945,.020,aa+.012);
    float border=line(abs(s)-.885,.033,aa+.009);
    vec3 dark=vec3(.008,.007,.005);
    vec3 col=reflection+contour*.28+dark;
    float rim=smoothstep(.2111,.2123,h);
    float through=clamp(.109+.75*f+.52*beams+.48*border+.35*contour+rim,0.,1.);
    col=mix(col,vec3(.06,.044,.031)+reflection*.53+.52*rim,step(.2109,h));
    if(h<.092){
      float foot=1.-smoothstep(.005,.011,h);
      vec3 stem=dark+.29*cool*bell((s+.44)*9.)+.36*bell((s-.31)*8.);
      stem+=vec3(.72,.46,.22)*bell((s+.78)*14.);
      vec3 base=vec3(.029,.016,.008)+.10*vault(r);
      float glint=.24+.83*bell((pos.z+.009)*91.)+.62*bell((pos.z-.031)*165.);
      base+=glint*(.46*bell((rho-.0356)/.0013)+.12*bell((rho-.026)/.0015));
      base+=glint*.56*bell((rho-.011)/.0017);
      col=mix(mix(stem,base,foot),col,smoothstep(.087,.092,h));
      through=mix(.91,.42+.53*bell((rho-.035)/.002),foot);
    }
    gl_FragColor=vec4(col,through);
  }
`,T=`
  void main(){
    vec3 n=normalize(norm), v=normalize(eye), r=reflect(-v,n);
    vec3 q=(pos-vec3(0.,.135,0.))/vec3(.042,.046,.042);
    vec3 d=-v/vec3(.042,.046,.042);
    float b=dot(d,q), a=dot(d,d);
    float chord=max(.0,(sqrt(max(0.,b*b-a*(dot(q,q)-1.)))-b)/a);
    float nDotV=clamp(dot(v,n),0.,1.);
    float depth=smoothstep(.0,.032,chord);
    vec3 wine=vec3(.59,.081,.069)*exp(-vec3(76.,325.,214.)*chord)+vec3(.022,.00011,.00028);
    wine+=vec3(.095,.0008,.0019)*bell((chord-.019)*76.)*smoothstep(.08,1.,1.-nDotV);
    float cap=smoothstep(.44,.94,n.y);
    float glint=bell((length(pos.xz)-.0407)/.0013);
    wine=mix(wine,vec3(.032,.0034,.0048)+glint*vec3(.34,.029,.017),cap);
    wine+=vault(r)*(.015+.045*pow(1.-nDotV,2.))+vec3(.047,.002,.001)*bell((pos.y-.1332)*1540.)*depth;
    gl_FragColor=vec4(wine,1.);
  }
`,Z=`
  void main(){
    vec3 n=normalize(norm), v=normalize(eye), r=reflect(-v,n);
    float h=pos.y, edge=1.-clamp(dot(n,v),0.,1.);
    float s=dot(n,normalize(vec3(v.z,0.,-v.x)));
    float aa=clamp(fwidth(s)*.65,.008,.15);
    float fres=.041+.959*pow(edge,5.);
    float left=s+.703+.116*v.z;
    float key=line(left,.063,aa+.02)*(1.-.78*line(left-.019,.013,aa+.012));
    key*=1.-.69*line(h-.177-.016*s,.002,.0014);
    key*=1.-.77*line(h-.124-.018*s,.002,.0014);
    key*=1.-.72*smoothstep(.136,.184,h);
    float slash=line(s-.7+.11*v.z,.034,aa+.01);
    float rim=line(abs(s)-.94,.017,aa+.01);
    float level=.1156+.0011*pow(abs(s),5.);
    float men=level+max(.0,v.y)*.06*(1.-edge);
    float empty=smoothstep(level-.0004,men+.0004,h);
    vec3 ray=normalize(refract(-v,n,1./1.51));
    float path=.0064/max(.38,dot(-ray,n));
    vec3 green=vec3(.075,.057,.041)*exp(-vec3(159.,168.,322.)*path);
    green*=1.-.60*smoothstep(.19,.236,h);
    green*=.57+.47*pow(abs(s),2.)+.25*bell((s+.34)/.21);
    green+=vec3(.008,.005,.003)*bell((s-.38)/.32)*smoothstep(.17,.217,h);
    green+=vec3(.004,.006,.002)*bell((s+.4)/.24);
    vec3 deep=vec3(.0039,.0005,.0013)+vec3(.029,.0007,.003)*bell((abs(s)-.84)/.089);
    vec3 base=mix(deep,green,empty);
    base*=1.-.94*bell((h-men)/.0021);
    base+=vec3(.074,.003,.0007)*bell((h-level+.0011)/.0018);
    base+=vec3(.109,.047,.019)*bell((h-men-.0023)/.00087)*bell((s-.8)/.18);
    base*=smoothstep(.0001,.013,h);
    vec3 reflection=vault(r)*(fres+.017);
    reflection+=vec3(.14,.155,.167)*key+.057*vec3(1.,.79,.53)*slash;
    reflection*=.31+.69*smoothstep(.003,.019,h);
    reflection*=1.-.7*bell((h-.107)/.049);
    reflection+=rim*vec3(.23,.17,.11)*(.33+.67*empty);
    reflection+=vec3(.21,.136,.07)*bell((h-.005)/.00084)*bell((s+.43)/.38);
    reflection+=vec3(.66,.21,.07)*bell((s+.51+.09*v.z)*26.)*bell((h-.209)*105.);
    if(h>.244 && h<.2845){
      float trim=line(h-.249,.00087,.00024)+line(h-.252,.00049,.00029);
      float crimp=.86+.14*sin(261.*s)*smoothstep(.268,.283,h);
      base=mix(vec3(.027,.0004,.0012),vec3(.42,.24,.061),trim)*crimp;
      reflection*=vec3(.82,.19,.15);
    }
    if(h>.283){
      float throat=1.-smoothstep(.0092,.012,length(pos.xz));
      base*=1.-.92*throat;
      reflection*=1.-.86*throat;
      base*=1.-.93*bell((h-.2861)/.0013);
      base*=1.-.7*bell((h-.298)/.0016);
      reflection+=vec3(.21,.184,.097)*bell((h-.2999)/.00067)*bell((s+.31)/.48);
      reflection+=vec3(.17,.145,.073)*bell((h-.2873)/.00075);
    }
    gl_FragColor=vec4(base+reflection,1.);
  }
`;function j(){const a=L(s),e=[],t=a.findIndex(o=>o.y>=m.rim);for(let o=0;o<=t+6;o++){const n=a[o];(o<10||o%3===0||o>=t||Math.abs(n.y-.09)<.003)&&e.push(n)}return e.push(new s.Vector2(m.rimR,.2108)),new s.LatheGeometry(e,52)}function D(){const a=[];for(let e=0;e<=13;e++){const t=-Math.PI/2+e*Math.acos((m.bowlC-.133)/m.b)/13;a.push([m.a*Math.cos(t),m.bowlC+m.b*Math.sin(t)])}return h([...a,[.0419,.134],[.0417,.1342],[.0406,.1331],[.037,.133],[0,.133]],48)}function I(){const a=[[0,.018],[.018,.009],[.028,.001]],e=t=>a.push([B.R(t),t]);for(const t of[0,5e-4,.0017,.003,.005,.007])e(t);for(let t=0;t<=16;t++)e(.171+.065*t/16);for(const t of[.244,.2845,.2852,.2857,.2864,.2868,.288,.2988,.2996,.3003,.3006])e(t);return h([...a,[.0097,.3006],[.0093,.2999],[.0093,.282],[0,.274]],48)}function X(){const a=h([[0,.003],[.028,.002],[.039,0],[.043,0],[.045,.001],[.0456,.0026],[.0456,.004],[.044,.0053],[.042,.0055],[.042,.007],[.041,.0076],[.038,.0078],[.036,.0097],[.029,.013],[.019,.014],[.015,.015],[.013,.0165],[.014,.018],[.013,.019],[.009,.02],[.008,.025],[.009,.033],[.012,.035],[.0125,.037],[.0115,.039],[.009,.0405],[.008,.045],[.009,.051],[.014,.054],[.021,.055],[.025,.057],[.027,.059],[.028,.062],[.027,.063],[.025,.063],[.023,.0605],[.016,.059],[.014,.061],[.014,.063],[.015,.065],[.014,.066],[.013,.075],[.015,.077],[.015,.079],[.014,.08],[.01,.08],[0,.079]],36),e=new s.TorusGeometry(.018,.0028,7,20);return e.scale(1,1.18,1).rotateY(-1.24).translate(.0074,.037,.0257),k([a,e],!1)}const O=`
  varying vec3 each;
  float fleck(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.1137,.1416));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float field(vec2 p){
    vec2 id=floor(p), t=fract(p);
    t=t*t*(3.-2.*t);
    return mix(mix(fleck(id),fleck(id+vec2(1,0)),t.x),
               mix(fleck(id+vec2(0,1)),fleck(id+vec2(1,1)),t.x),t.y);
  }
`;function w(a,e,t,o="",n=""){const c=new s.MeshStandardMaterial({...e,name:a});return c.customProgramCacheKey=()=>a,c.onBeforeCompile=r=>{r.vertexShader=`varying vec3 each;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 each=position;`),r.fragmentShader=O+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+o).replace("#include <opaque_fragment>",n+`
#include <opaque_fragment>`)},c}function R(){return w("tasting brass",{color:new s.Color().setRGB(.89,.72,.36),metalness:1,roughness:.215},`
    vec2 coord=vec2(each.x+.73*each.z,each.y);
    float wear=field(coord*72.)*field(coord*202.);
    float mark=smoothstep(.31,.65,wear);
    diffuseColor.rgb*=mix(vec3(1.,.86,.78),vec3(.29,.17,.06),mark);
  `,`
    float score=sin(each.y*3620.)*(1.-smoothstep(.00024,.00089,fwidth(each.y)));
    roughnessFactor+=.26*mark+.048*score+.031*wear;
  `,`
    vec3 spec=transpose(mat3(viewMatrix))*reflect(-normalize(vViewPosition),normal);
    float opening=pow(max(0.,dot(spec,normalize(vec3(-.94,.46,.32)))),13.);
    float pillar=pow(max(0.,dot(spec,normalize(vec3(.11,.15,-1.)))),22.);
    float ember=pow(max(0.,spec.y),11.);
    float contact=smoothstep(.0001,.005,each.y);
    outgoingLight*=mix(.27,.75,contact);
    outgoingLight+=diffuseColor.rgb*contact*(.031+.81*opening+.28*pillar+vec3(.48,.25,.112)*ember);
  `)}function W(){const a=h([[0,.078],[.0114,.078],[.0118,.082],[.01125,.09],[.0109,.134],[.0102,.177],[.0105,.191],[.0099,.197],[.0081,.199],[.0075,.198],[.0069,.194],[.0058,.193],[.003,.192],[0,.192]],40),e=a.attributes.position;for(let o=0;o<e.count;o++){const n=e.getY(o),c=Math.atan2(e.getX(o),e.getZ(o));n>.193&&e.setY(o,n+(.0014*Math.sin(3*c)+.0011*Math.sin(5*c-.2))*(n-.193)/.006)}a.computeVertexNormals();const t=[a];for(const[o,n]of[[.32,.136],[1.22,.174],[1.78,.125],[2.63,.092],[3.45,.112],[5.3,.163]]){const c=h([[0,n],[.0021,n+.0012],[.0024,n+.0035],[.0016,n+.008],[.0014,.19],[.0018,.194],[0,.197]],9),r=c.attributes.position;for(let l=0;l<r.count;l++){const f=r.getY(l);r.setX(l,r.getX(l)+.01002+.016*(.195-f)),r.setZ(l,r.getZ(l)+7e-4*Math.cos(92*f+o))}c.rotateY(o-Math.PI/2),t.push(c)}return t.push(h([[0,.059],[.018,.059],[.02,.06],[.019,.061],[.014,.063],[0,.063]],24)),k(t,!1)}function A(){return w("tasting beeswax",{color:15189907,roughness:.62},`
    diffuseColor.rgb*=.78+.17*field(vec2(each.x+each.z,each.y)*372.);
  `,"",`
    float melt=smoothstep(.15,.202,each.y);
    outgoingLight+=vec3(.79,.29,.047)*pow(melt,2.);
    outgoingLight*=.55+.45*smoothstep(.079,.084,each.y);
  `)}function E(){return w("tasting cork",{color:11895892,roughness:.92},`
    vec2 q=vec2(each.x+.7*each.z,each.y);
    float grain=field(q*vec2(472.,257.))*.8+.2*field(q*1822.);
    float pore=smoothstep(.56,.77,grain);
    float stamp=1.-smoothstep(.00044,.00126,abs(abs(each.y)-.0147));
    stamp+=.54*(1.-smoothstep(.0002,.00085,abs(abs(each.y)-.0122)));
    float stain=smoothstep(.016,.021,each.y+.0023*(grain-.41));
    diffuseColor.rgb*=.66+.86*grain-.73*pore-.42*stamp;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.097,.005,.011)*(.54+grain),stain);
    diffuseColor.rgb*=.33+.67*smoothstep(-.011,.0001,-each.z);
  `)}function U(a,e,t,o,n){const c=new Set,r=new s.Group;r.position.set(e.x,t+V,e.z),a.add(r);function l(i,d,_,y,G=0,P=!1){c.add(n(y));const p=new s.Mesh(_,y);return p.name="chai:taste:"+i,p.position.set(d[0],G,d[1]),p.receiveShadow=!!y.isMeshStandardMaterial,p.castShadow=P,r.add(p),p}const{candle:f,stem:z,bottle:g,cork:C,angle:S}=F,b=(i,d=!1)=>new s.ShaderMaterial({vertexShader:M,fragmentShader:q+i,transparent:d,depthWrite:!d});l("candlestick",f,X(),R(),0,!0),l("beeswax",f,W(),A(),0,!0),l("wick",f,new s.CylinderGeometry(79e-5,.00121,.0125,7),new s.MeshBasicMaterial({color:1510408}),.198);const x=l("flame",f,h([[0,0],[.0038,.002],[.0051,.008],[.004,.014],[.0019,.022],[0,.031]],16),new s.ShaderMaterial({vertexShader:M,transparent:!0,depthWrite:!1,blending:s.AdditiveBlending,fragmentShader:q+`
        void main(){
          float h=pos.y/.031;
          vec3 hue=mix(vec3(.091,.17,.46),vec3(1.,.41,.051),smoothstep(.03,.2,h));
          float hot=bell((h-.34)*3.7);
          float fade=1.-smoothstep(.58,1.,h);
          gl_FragColor=vec4(hue*(1.3+hot*4.1),fade);
        }`}),.202),u=x.geometry.attributes.position;for(let i=0;i<u.count;i++)u.setZ(i,u.getZ(i)+.004*(u.getY(i)/.031)**2);x.renderOrder=3,a.userData.flame=x,l("crystal",z,j(),b(Y,!0),-2e-4).renderOrder=3,l("syrah",z,D(),b(T),-2e-4),l("grand vin",g,I(),b(Z),0,!0);const v=o.clone();return v.name="chai:taste:cotton",v.position.x=g[0],v.position.z=g[1],v.rotation.y=.81,v.castShadow=!1,r.add(v),l("cork",C,h([[0,-.023],[.0102,-.023],[.0114,-.022],[.0117,-.019],[.01155,.008],[.01112,.021],[.01063,.023],[0,.023]],26),E(),.0117,!0).rotation.set(Math.PI/2,S,0,"YXZ"),()=>c.forEach(i=>i.dispose())}export{U as pour};
