import{WG as i,wineGlassProfile as f}from"./stemware.js";const r=`
uniform vec4 uMorning;
uniform float heightWine, lightGain, surfaceMotion, fillFraction, uGlide, uDay;
uniform sampler2D transmissionSamplerMap;
centroid varying vec3 vLocal, vNormalW, vEye;
centroid varying vec4 vClip;
float bell(float x){ return exp(-x*x); }
float band(float x,float h,float f){ return 1.-smoothstep(h-f,h+f,abs(x)); }
float sat(float x){return clamp(x,0.,1.);}
vec3 studio(vec3 r){
  vec3 d = normalize(vec3(r.x*.80+r.z*.60,r.y,r.z*.80-r.x*.60));
  vec2 wall = vec2(d.z,d.y) / max(.01,abs(d.x));
  wall.x+=uGlide*.038;
  float left = 1.-step(0.,d.x);
  float sky = smoothstep(-.25,.85,d.y);
  vec3 col = mix(vec3(.59,.45,.31),vec3(.035,.032,.030),smoothstep(-.65,-.045,d.y));
  float casement=band(wall.x+.47,.396,.026)*band(wall.y-.33,.82,.06)*left;
  casement*=1.-.94*band(wall.x+.57,.028,.01);
  casement*=1.-.87*band(wall.y-.73,.035,.012);
  float soft=band(wall.x+.47,.243,.141)*band(wall.y-.31,.72,.26);
  casement*=mix(1.,.23+.41*soft+.28*band(wall.x+.78,.026,.025),uDay);
  col += casement * mix(vec3(8.2,7.65,7.04),vec3(22.,22.,22.2),sky);
  col += left*band(wall.x+.98,.028,.016)*band(wall.y-.16,.63,.035)*vec3(6.,5.9,5.5);
  float box=band(wall.x+.89,.124,.045)*band(wall.y-.25,.96,.07)*(1.-left);
  col+=box*vec3(10.2,9.48,8.62)*(1.-.34*uDay);
  col+=.33*(1.-left)*band(wall.x-.28,.36,.15)*band(wall.y,.61,.23);
  col+=vec3(.45,.38,.31)*smoothstep(.66,.90,d.y);
  return col;
}
vec3 bend(vec2 uv,vec2 offset){
  return texture2D(transmissionSamplerMap,clamp(uv+offset,vec2(.002),vec2(.998))).rgb;
}
void main(){
  vec3 p=vLocal, V=normalize(vEye), N=normalize(vNormalW);
  float nv=clamp(dot(N,V),0.,1.);
  vec3 R=reflect(-V,N), T=refract(-V,N,1./1.51);
  vec2 uv=vClip.xy/vClip.w*.5+.5;
  vec3 n=mat3(viewMatrix)*N;
  float f=.041+.959*pow(1.-nv,5.);
  float rho=length(p.xz);
  float body=smoothstep(.085,.091,p.y);
  float foot=1.-smoothstep(.006,.013,p.y);
  float grazing=pow(1.-nv,2.);
  vec2 shift=n.xy*vec2(.078,.091)*(.20+grazing*3.1);
  vec3 bg=bend(uv,-shift);
  vec2 rc=vec2(n.x,n.y);
  bg=mix(bg,bend(uv,rc*(.04+.24*grazing)),.34*smoothstep(.12,.87,abs(n.x)));
  vec3 through = mix(bg,studio(T),sat(.06+.72*grazing));
  vec3 refl=studio(R);
  vec3 wall = mix(through,vec3(.033,.027,.022),.54*pow(1.-nv,1.6));
  float edge=pow(1.-nv,3.);
  wall *= 1.-.81*band(nv-.20,.085,.07);
  wall=mix(wall,studio(reflect(-V,normalize(vec3(-N.x,N.y,-N.z)))),.065*(1.-edge));
  vec3 col=mix(wall,refl,f);
  float side=dot(N,normalize(vec3(V.z,0.,-V.x)));
  float casementX=side+.665+.048*n.y+.016*uGlide;
  float aa=max(.007,fwidth(side));
  float windowLight=band(casementX,.11,aa+.015)*(1.-.86*band(casementX+.022,.018,aa));
  windowLight*=1.-.78*band(p.y-.159+.055*side,.00175,.00098);
  windowLight*=1.-.72*band(p.y-.118+.061*side,.00156,.001);
  float beam=windowLight*(.72+.33*n.y)+.78*band(casementX-.147,.017,aa+.011);
  beam+=.43*band(side-.786,.032,.026+aa)+.35*band(side-.67,.014,.01+aa);
  float taper=smoothstep(.126,.208,p.y);
  beam*=mix(1.,.24+.35*taper+.39*band(casementX-.067,.009,aa+.006),uDay);
  vec3 windowTint=mix(vec3(1.04,1.07,1.13),vec3(1.08,.99,.88),uDay);
  col+=windowTint*beam*2.35*smoothstep(.088,.126,p.y);
  col+=vec3(.73,.62,.47)*band(abs(side)-.934,.013,aa+.006);
  col+=vec3(.65,.54,.42)*bell((p.y-.09)/.0012);
  float lip=band(p.y-.21213,.00052,.00024+min(.00025,fwidth(p.y)*.41));
  col = mix(col,vec3(.047,.038,.029)+refl*.29+beam*.77+vec3(1.6)*bell((p.y-.21246)/.00013),lip*.93);
  if(p.y<.091){
    float across=dot(N,normalize(vec3(V.z,0.,-V.x)));
    vec3 stem=mix(bend(uv,-n.xy*.115),studio(R),.61);
    stem*=.39+.53*bell(across*2.8)+.72*bell((across-.44)*5.);
    stem+=vec3(1.32,1.21,1.)*bell((across+.53)*13.);
    stem=mix(stem,vec3(.038,.033,.029),.91*smoothstep(.62,.97,abs(across)));
    stem+=refl*(f+.04);
    stem+=vec3(3.7,3.39,3.07)*bell((across+.36)*7.8);
    stem+=vec3(1.7,1.42,1.25)*bell((across-.64)*9.);
    stem*=1.-.88*bell((p.y-.0827)/.00088);
    stem+=vec3(1.44,1.21,.94)*bell((p.y-.086)/.0011);
    vec3 base=mix(bg*.71,studio(R),f*.82);
    base*=1.-.62*bell((rho-.0355)/.00057);
    base+=refl*.25+vec3(.42,.37,.27)*bell((rho-.033)/.00055);
    float oblique=side*.22+dot(N,vec3(.5,0.,.2));
    base+=vec3(.56,.49,.385)*(.65+.45*sin(6.*oblique+rho*280.))*(bell((rho-.018)/.002)+3.*bell((rho-.009)/.0008));
    base+=vec3(2.6,2.5,2.4)*bell((rho-.0342)/.00073)*bell((side+.58)*4.);
    base*=1.-.71*bell((rho-.0125)/.0008);
    col=mix(mix(stem,base,foot),col,body);
  }
  if(fillFraction>0. && p.y>.084 && p.y<.155){
    vec3 invR=1./vec3(.042,.046,.042);
    vec3 q=(p-vec3(0.,.135,0.))*invR;
    vec3 D=normalize(mix(-V,T,.035)), d=D*invR;
    float A=dot(d,d), B=dot(q,d), C=dot(q,q)-1.;
    float det=B*B-A*C;
    float root=sqrt(max(0.,det)), lo=max(0.,(-B-root)/A), hi=(-B+root)/A;
    float capRadius=.042*sqrt(max(0.,1.-pow(clamp((.135-heightWine)/.046,0.,1.),2.)));
    float h=heightWine+surfaceMotion*.00028*sin(220.*p.x+120.*p.z+heightWine*410.);
    float along=dot(p.xz,normalize(vec2(V.z,-V.x)))/max(capRadius,.001);
    float crest=pow(min(abs(along),1.),5.);
    h+=uDay*(.00124*crest+.00042*along*along)+.00045*surfaceMotion*along;
    float dy=sign(D.y+.0000001)*max(abs(D.y),.00001);
    float plane=(h-p.y)/dy;
    float distToWall=capRadius-length((p+D*plane).xz);
    float meniscus=.00095*exp(-max(0.,distToWall)*1100.);
    float plane2=(h+meniscus-p.y)/dy;
    float start=dy<0.?max(lo,plane2):lo;
    float stop=dy<0.?hi:min(hi,plane2);
    float lengthWine=max(0.,stop-start);
    float present=smoothstep(0.,.00038,lengthWine)*smoothstep(0.,4.,det)*smoothstep(.001,.010,fillFraction);
    float chord=lengthWine*(.74+.26*smoothstep(.0,.068,lengthWine));
    float key=smoothstep(-.029,.038,p.x);
    vec3 wineLight=vec3(.64,.32,.36)*(.27+.87*key)*(.61+.47*bg);
    vec3 wine=wineLight*exp(-vec3(84.,344.,298.)*chord);
    wine+=vec3(.018,.0011,.00016);
    float top=step(0.,-dy)*smoothstep(-.00023,.00026,(plane-lo)*abs(dy));
    float border=exp(-abs(distToWall)*1300.);
    float farEdge=exp(-max(0.,hi-plane)*184.);
    vec3 topCol=vec3(.018,.0027,.005)+.013*bg+vec3(.105,.014,.018)*farEdge+vec3(.055,.044,.036)*bell((p.x+.021)*130.);
    topCol+=vec3(.78,.53,.29)*border*band(p.x+.019,.013,.006);
    wine=mix(wine,topCol,top);
    wine+=vec3(.21,.017,.012)*bell((p.y-h-.00012)/.00038)*smoothstep(.001,.009,capRadius);
    float glint=bell((along-.57-.10*uGlide)/.24)+.6*bell((along+.77)/.108);
    wine+=uDay*vec3(1.,.44,.20)*glint*bell((p.y-h+.00042)/.00043);
    float stripe=bell((lengthWine-.016)/.013)*smoothstep(.34,.85,abs(side));
    wine+=vec3(1.13,.006,.015)*stripe*(.19+.81*key)*smoothstep(.0,.023,h-p.y);
    wine+=vec3(.98,.028,.01)*bell((p.y-h)/.00026)*smoothstep(-.023,.031,p.x);
    wine+=vec3(.38,.21,.17)*border*top*beam;
    wine=mix(wine,refl,.008+.23*edge);
    wine+=vec3(.056,.035,.028)*beam;
    col=mix(col,wine,present);
  }
  if(uMorning.w>0.){
    vec3 sunDir=normalize(uMorning.xyz-(cameraPosition-vEye));
    vec3 warm=vec3(1.,.76,.47);
    float incidence=max(0.,dot(R,sunDir));
    float crown=bell((p.y-.2114)/.00126);
    float east=bell((side-.87+.036*uGlide)/.13);
    float sparkle=bell((side-.64+.078*uGlide)/.116);
    float light=smoothstep(.105,.141,p.y)*east*(.15+.57*smoothstep(.129,.21,p.y));
    light+=crown*(4.8*sparkle+.86*east)+f*(2.4*pow(incidence,44.)+6.*pow(incidence,390.));
    col+=uMorning.w*warm*light;
  }
  float cone=clamp(fwidth(nv),.012,.23);
  float reflectedRoom=smoothstep(.05+.28*cone,.22+.64*cone,nv);
  vec3 localRoom=bend(uv,n.xy*.008);
  vec3 tangent=mix(localRoom*.31,vec3(.13,.088,.067),.56);
  float edgeMix=(1.-reflectedRoom)*smoothstep(.018,.08,p.y);
  vec3 grazingTone=mix(tangent,localRoom,.41)+min(refl*.042,vec3(.10));
  col=mix(col,grazingTone,edgeMix);
  col=mix(col,localRoom,.34*(1.-smoothstep(.0,cone,nv))*smoothstep(.085,.091,p.y));
  vec3 high=max(col-1.3,vec3(0.));
  col-=high-high/(1.+high*.28);
  gl_FragColor=vec4(col*lightGain,1.);
}
`,b=`
varying vec3 vWorld;
uniform float fillFraction, opening;
vec3 G=vec3(.24,0.,.20);
float bell(float x){return exp(-x*x);}
float hashStone(vec2 p){
  vec3 h=fract(p.xyx*vec3(.1031,.0987,.1217));
  h+=dot(h,h.yzx+31.32);return fract((h.x+h.y)*h.z);
}
float stoneNoise(vec2 p){
  vec2 u=fract(p),q=floor(p);u=u*u*(3.-2.*u);
  return mix(mix(hashStone(q),hashStone(q+vec2(1,0)),u.x),mix(hashStone(q+vec2(0,1)),hashStone(q+vec2(1)),u.x),u.y)-.5;
}
float pane(float x,float a,float s){return 1.-smoothstep(a-s,a+s,abs(x));}
void main(){
  vec3 origin=cameraPosition-G, ray=normalize(vWorld-cameraPosition);
  vec3 front=vec3(-.6,0.,.8), side=vec3(.8,0.,.6);
  vec3 wall=origin-ray*((dot(origin,front)+.68)/dot(ray,front));
  vec2 uv=vec2(dot(wall,side),wall.y);
  float x=uv.x+.32*uv.y-.033, y=uv.y-.10*uv.x;
  float light=pane(x,.17,.038)*pane(y-.09,.236,.044);
  light*=1.-.86*pane(x+.013,.016,.014);
  light*=1.-.84*pane(y-.097,.014,.014);
  vec3 cream=vec3(.81,.724,.61);
  vec3 c=cream*(.76+.38*smoothstep(-.29,.26,x)) + vec3(2.16,1.89,1.5)*light;
  c+=vec3(.23,.20,.16)*bell((x+.22)/.034);
  c+=vec3(.22,.196,.17)*bell((uv.y-.108)/.27);
  c*=1.-.25*bell((x+.201)/.015)-.08*bell((x+.237)/.009);
  vec3 floorP=origin-ray*(origin.y/min(-.00001,ray.y));
  vec2 xy=vec2(dot(floorP,side),dot(floorP,front));
  float r=length(xy);
  float floorMask=1.-smoothstep(-.03,.014,wall.y);
  float track=.95*xy.y-.32*xy.x, along=.95*xy.x+.32*xy.y;
  vec3 stone=vec3(1.49,1.33,1.08)*(.91+.29*smoothstep(-.12,.34,along));
  float shade=.68*bell((r-.0354)/.00115)+.31*bell(r/.048)+.23*bell(track/.008)*bell((along-.045)/.048);
  shade+=.24*bell((r-.034)/.004);
  float spot=length(vec2((along-.109)*.74,track*1.28));
  float arc=spot-.031-.005*sin(30.*along+42.*track);
  float sun=(.84*bell(arc/.0031)+.27*bell((arc+.006)/.0022))*smoothstep(.083,.144,along);
  shade+=.27*bell(spot/.055)+.21*bell((track-.002)/.023)*bell(along/.098);
  vec3 causticLight=vec3(1.3,.93,.55)*sun+vec3(1.37,.033,.006)*fillFraction*bell((spot+.52*track)/.017);
  causticLight+=vec3(.94,.79,.61)*bell((r-.030)/.00145)*(.45+.4*sin(atan(xy.y,xy.x)*3.));
  stone=stone*(1.-min(.93,shade))+causticLight;
  stone*=1.-.165*bell(xy.x/.008)*smoothstep(.01,.06,xy.y);
  vec2 mineral=xy*vec2(125.,86.);
  float near=1.-smoothstep(.005,.238,abs(xy.y));
  float patina=.07*stoneNoise(mineral*.21)+.073*stoneNoise(mineral*.76)+.046*stoneNoise(mineral*1.63);
  float pore=stoneNoise(mineral*3.7);
  float cut=smoothstep(.20,.45,pore);
  patina+=near*(.14*pore-.245*cut+.069*stoneNoise(mineral*vec2(11.,4.)));
  float direct=bell((.68*along-.16*track+.081)/.081);
  stone*=vec3(.97,.87,.78)*(.82+.75*direct+patina);
  stone*=1.-.48*bell(spot/.071)-.19*bell((track+.011)/.019)*bell((along-.054)/.076);
  float u=(along-.097)*.76;
  float halo=length(vec2(u,track*1.24));
  float cusp=abs(track+.006-.19*u-.36*abs(u+.014));
  float luminous=bell((halo-.043)/.00177)+.55*bell((halo-.030)/.00155);
  luminous+=1.6*bell(cusp/.0015)*bell((along-.101)/.071);
  float ruby=bell((track-.0055*sin(51.*along))/.0033)*bell((along-.089)/.043);
  stone+=vec3(2.65,1.47,.72)*luminous*(.36+.32*sin(track*135.+along*73.))*smoothstep(.03,.098,along);
  stone+=vec3(2.8,.035,.007)*ruby*fillFraction*smoothstep(.042,.095,along);
  c*=1.+.11*stoneNoise(uv*8.)+.065*stoneNoise(uv*23.);
  c=mix(c,stone,floorMask);
  gl_FragColor=vec4(c,opening);
}
`;function x(e,c){const t={uMorning:{value:new e.Vector4(0,0,0,0)},heightWine:{value:.089},fillFraction:{value:0},surfaceMotion:{value:0},uGlide:{value:0},uDay:{value:0},lightGain:{value:1},opening:{value:1}},n=new e.MeshPhysicalMaterial({transmission:1,roughness:0,ior:1.51,thickness:.0011}),s=`centroid varying vec3 vLocal,vNormalW,vEye; centroid varying vec4 vClip;
      void main(){vec4 w=modelMatrix*vec4(position,1.);vEye=cameraPosition-w.xyz;
      vLocal=position;vNormalW=mat3(modelMatrix)*normal;
      vClip=projectionMatrix*viewMatrix*w; gl_Position=vClip;}`;n.onBeforeCompile=o=>{Object.assign(o.uniforms,t),o.vertexShader=s,o.fragmentShader=r},n.customProgramCacheKey=()=>"clos-crystal-1";const v=f(e),l=new e.Mesh(new e.LatheGeometry(v,192),n);l.renderOrder=10,l.name="Le verre",l.position.set(.24,0,.2);const a=new e.Mesh(new e.PlaneGeometry(6,4),new e.ShaderMaterial({uniforms:t,vertexShader:"varying vec3 vWorld;void main(){vec4 w=modelMatrix*vec4(position,1.); vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:b,depthWrite:!1,depthTest:!1}));a.position.set(.24+.6*.11,.105,.2-.8*.11),a.rotation.y=-Math.atan2(.6,.8),a.material.blending=e.CustomBlending,a.material.blendSrc=e.SrcAlphaFactor,a.material.blendDst=e.OneMinusSrcAlphaFactor,a.renderOrder=9,a.name="Casement",c.add(l,a);function m(o,p=0){t.fillFraction.value=o,t.surfaceMotion.value=p,t.heightWine.value=i.bowlC-i.b+o*(.12683-i.bowlC+i.b)}function h(o){l.material=new e.ShaderMaterial({vertexShader:s,fragmentShader:r,uniforms:{...t,transmissionSamplerMap:{value:o}}}),n.dispose()}function d(){for(const o of[l,a])o.removeFromParent(),o.geometry.dispose(),o.material.dispose()}return{fill:m,glass:l,stage:a,uniforms:t,dispose:d,fixedRoom:h}}export{x as makeCrystal};
