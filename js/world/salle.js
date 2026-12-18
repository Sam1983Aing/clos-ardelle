import{diningDetails as y1}from"./salle-furnishings.js";import{founderCorner as z1}from"./founder-corner.js";import*as l from"three";import{AOSet as M1,aabb as x1,chamferBox as H,patchSurface as A1}from"./architecture.js";const G1=C=>`{
  float h=vAW.y-${C.toFixed(5)};
  float wall=1.-smoothstep(.2,.68,abs(vAN.y));
  float inside=step(-128.61,vAW.z);
  float foot=1.-smoothstep(.05,.38,h);
  float recess=1.-smoothstep(.025,.34,min(abs(vAW.z+128.6),abs(vAW.x-24.2)));
  float ceiling=smoothstep(3.02,3.78,h);
  vec3 lime=diffuseColor.rgb;
  float wash=texture2D(map, vMapUv*2.83+vec2(.31,.13)).r;
  vec2 face=vec2(vAW.x+vAW.z,h);
  float bloom=avn(face*vec2(2.04,1.24)+.92*wash);
  float sweep=texture2D(map,vMapUv*vec2(1.88,5.03)+vec2(.035*bloom,.033*wash)).g;
  float pits=texture2D(map,vMapUv*12.41+vec2(.145,.555)).r;
  lime*=vec3(1.084,1.107,1.125)*(.72+.27*wash+.15*bloom+.105*sweep+.078*pits);
  lime*=mix(vec3(1.),vec3(.76,.713,.635),foot*(.3+.62*bloom));
  aRough+=.104*(wash-pits)-.068*bloom;
  float coat=wall*inside*(1.-smoothstep(.916,.924,h));
  float lip=1.-smoothstep(.015,.095,abs(h-.88));
  float east=smoothstep(18.1,23.7,vAW.x)*exp(-.69*abs(h-1.75));
  lime=mix(lime,lime*vec3(.347,.455,.393),coat);
  vec2 frame=abs(vec2(vAW.x-19.39,h-1.778))-vec2(.646,.388);
  float mask=(1.-smoothstep(-.021,.087,max(frame.x,frame.y)))*(1.-smoothstep(.0,.024,abs(vAW.z+128.6)));
  float rail=1.-smoothstep(.012,.115,abs(h-.90));
  float sill=1.-smoothstep(.08,.52,abs(vAW.x-24.2));
  float daylight=exp(-.54*pow(abs(vAW.z+127.),2.))+.75*exp(-.63*pow(abs(vAW.z+122.8),2.));
  vec2 clock=vec2(vAW.x-14.835,h-2.109);
  float behind=1.-smoothstep(.0,.05,abs(vAW.z+128.6));
  float halo=(1.-smoothstep(.278,.414,length(clock)))*behind;
  vec2 rim=abs(vec2(vAW.x-23.055,h-1.484))-vec2(.198,.318);
  float mount=(1.-smoothstep(-.003,.055,max(rim.x,rim.y)))*behind;
  lime*=(1.-.39*halo-.31*mount)*(1.-.52*mask)*(1.-.16*rail*wall)*(1.+.33*sill*daylight);
  float west=1.-smoothstep(.012,.085,abs(vAW.x-13.));
  vec2 local=vec2(-vAW.z-124.63,h-1.96);
  vec2 backing=abs(local+vec2(.012,.032))-vec2(.627,.795);
  float rimShade=1.-smoothstep(-.016,.058,max(backing.x,backing.y));
  float haloShade=1.-smoothstep(-.012,.195,max(backing.x,backing.y));
  float hoodLight=exp(-dot((local-vec2(0.,.59))*vec2(1.38,1.13),(local-vec2(0.,.59))*vec2(1.38,1.13)));
  float tableShade=(1.-smoothstep(1.16,1.45,abs(local.x)))*(1.-smoothstep(.68,.98,h));
  float shadow=.55*rimShade+.2*haloShade+.44*tableShade;
  vec2 plan=abs(local-vec2(1.53,-.193))-vec2(.35,.267);
  float cardShade=1.-smoothstep(-.02,.067,max(plan.x,plan.y));
  float eastSlant=local.x+.61*local.y;
  vec2 opening=abs(vec2(eastSlant+.05*local.y,local.y+.21));
  float sash=abs(mod(eastSlant+.44,.72)-.36);
  float stripe=smoothstep(.03,.115,sash)*smoothstep(.015,.087,abs(local.y-.12));
  float ray=smoothstep(.94,1.22,opening.x)*(1.-smoothstep(2.13,2.47,opening.x))*
    (1.-smoothstep(1.01,1.18,opening.y))*stripe;
  float field=exp(-.84*local.x*local.x-1.72*local.y*local.y);
  float washer=length(local-vec2(0.,.908));
  float hoodContact=1.-smoothstep(.041,.119,washer);
  vec2 beam=abs(local-vec2(0.,.794)*.96);
  float spot=(1.-smoothstep(.342,.53+.39*max(0.,.81-local.y),beam.x))*
    (1.-smoothstep(.77,.93,local.y))*smoothstep(-.92,.54,local.y);
  shadow+=.47*cardShade+.48*hoodContact;
  vec3 westLight=vec3(.55,.56,.58)+vec3(.32,.28,.18)*field+
      vec3(1.35,.80,.37)*ray+vec3(1.7,.81,.23)*spot+vec3(.46,.21,.08)*hoodLight;
  lime*=mix(vec3(1.),westLight*(1.-min(.91,shadow)),west);
  float join=length(vec2(vAW.x-13.,vAW.z+128.6));
  lime*=.53+.47*smoothstep(.0,.46,join);
  diffuseColor.rgb=lime*(1.-.29*foot-.21*ceiling-.17*wall*lip)*(.93+.21*east);
  diffuseColor.rgb*=1.-.23*recess*max(ceiling,foot);
}`,b1=C=>`{
  vec3 delta=vec3(18.44,${(C+2.023).toFixed(5)},-125.18)-vAW;
  float r2=dot(delta.xz,delta.xz);
  float d2=max(.04,dot(delta,delta));
  float cone=1.-smoothstep(.016,.566,r2/max(delta.y*delta.y,.02));
  vec3 L=mat3(viewMatrix)*delta*inversesqrt(d2);
  float facing=max(0.,dot(normal,L));
  float falloff=cone*smoothstep(.18,.75,delta.y)*(1.-smoothstep(2.,4.4,d2))/d2;
  float glint=pow(max(0.,dot(normal,normalize(L+normalize(vViewPosition)))),38.);
  totalEmissiveRadiance+=vec3(1.,.64,.304)*falloff*
     (diffuseColor.rgb*(1.28*facing+.098)+.86*glint*(1.-roughnessFactor));
}`,V1=C=>`{
  float up=vAW.y-${C.toFixed(5)};
  float rail=max(abs(vAN.y),smoothstep(.79,.845,up));
  vec2 along=mix(vec2(vAL.y,vAL.x+.83*vAL.z),vec2(vAL.x+.63*vAL.z,vAL.y+.45*vAL.z),rail);
  float grain=texture2D(salleGrain,along*vec2(1.14,2.63)+vAW.xz*.084).r;
  vec3 n=abs(vAN);
  float wax=texture2D(salleGrain,along*vec2(3.9,7.2)).g;
  float worn=smoothstep(.033,.22,1.-max(n.x,max(n.y,n.z)))*smoothstep(.066,.259,grain+.18*wax);
  worn*=.48+.59*smoothstep(.29,.85,up);
  diffuseColor.rgb*=.904+.61*wax;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.214,.087),.52*worn)
    *(.765+1.17*grain)*(.53+.47*smoothstep(0.,.114,up));
  aRough+=.12-.61*grain-.18*worn;
}`,T1=C=>`{
  vec2 t=vAW.xz-vec2(18.44,-125.18);
  float h=vAW.y-${C.toFixed(4)};
  float fold=.78-h;
  float band=abs(t.x-.035*t.y);
  float aa=max(.0007,fwidth(band));
  float line=1.-smoothstep(.005,.005+aa,abs(band-.709));
  line+=1.-smoothstep(.0017,.0017+aa,abs(abs(band-.709)-.016));
  vec2 book=abs(mat2(.95,.315,-.315,.95)*(t-vec2(.61,.195)))-vec2(.159,.112);
  float shade=.78*(1.-smoothstep(-.009,.027,max(book.x,book.y)));
  vec2 jug=t-vec2(-.76,-.20);
  shade+=.73*(1.-smoothstep(.07,.143,length(t)));
  shade+=.18*(1.-smoothstep(.095,.22,length(t)));
  shade+=.84*(1.-smoothstep(.039,.099,length(jug)));
  shade+=.27*(1.-smoothstep(.045,.149,length((jug+vec2(.076,.018))*vec2(.72,1.24))));
  vec2 iron=mat2(.852525,.522687,-.522687,.852525)*(t-vec2(.631,-.226));
  float ring=abs(length(iron)-.028);
  float shaft=length(vec2(iron.x-clamp(iron.x,.03,.19),iron.y));
  vec2 tooth=abs(iron-vec2(.175,.019))-vec2(.015,.017);
  float key=min(min(ring,shaft),max(tooth.x,tooth.y));
  shade+=.55*(1.-smoothstep(.002,.013,key));
  shade=min(.94,shade)*(1.-smoothstep(.003,.028,fold));
  vec2 threads=vec2(t.x-.035*t.y+fold*.61,t.y+.035*t.x+fold*.86)*1230.;
  vec2 weave=cos(threads)*(1.-smoothstep(vec2(.52),vec2(2.98),fwidth(threads)));
  float bandWear=avn(vec2(137.*band,t.y*9.4));
  float piping=abs(band-.737);
  float thread=1.-smoothstep(.0006,.001+aa,piping);
  diffuseColor.rgb*=(1.+dot(weave,vec2(.081,.073)))*(.94+.12*bandWear-.26*thread);
  line*=.78+.21*bandWear;
  aRough-=.055*bandWear;
  diffuseColor.rgb*=mix(vec3(1.),vec3(.49,.185,.139),min(1.,line))*(1.-shade);
  float hem=abs(fold-.286+.018*cos(8.*t.x));
  float upright=1.-abs(vAN.y);
  float crests=.5+.5*cos(28.*t.x+19.*t.y+1.3*fold);
  diffuseColor.rgb*=1.-upright*(.19*smoothstep(.024,.34,fold)+.12*crests);
  diffuseColor.rgb*=1.-.14*upright*(1.-smoothstep(.002,.006+aa,hem));
  diffuseColor.rgb+=vec3(.141,.093,.054)*exp(-1.85*dot(t,t))*(1.-shade)*max(.0,vAN.y);
}`,L1=`{
  float chalk=texture2D(map,vMapUv*.446+vec2(.133,.47),2.5).r;
  float traffic=1.-smoothstep(.28,1.53,abs(vAW.x-20.58+.115*(vAW.z+124.)));
  float tone=dot(diffuseColor.rgb,vec3(.315,.596,.089));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(tone)*vec3(1.14,1.01,.90),.37)
    *vec3(1.06,1.19,1.28)*(.86+.48*chalk+.096*traffic);
  vec2 floorUV=vMapUv*vec2(5.841,6.149);
  vec3 grit=texture2D(map, floorUV).rgb;
  float tooth=clamp(dot(grit,vec3(1.34,1.53,1.5)),.0,1.);
  float wornLane=traffic*mix(.32,1.,smoothstep(.05,.85,avn(vAW.xz*2.87)));
  float clay=avn(vAW.xz*vec2(1.47,2.32));
  diffuseColor.rgb*=mix(vec3(.895,.878,.856),vec3(1.17,1.14,1.085),clay)*(.9+.31*tooth);
  diffuseColor.rgb*=1.-.24*(1.-smoothstep(.02,.42,min(vAW.x-13.,vAW.z+128.6)));
  aRough-=.055+.20*wornLane+.085*tooth;
}`,P1=C=>`{
  float cut=texture2D(map,vMapUv*vec2(2.94,1.35)+vec2(.28,.069)).r;
  float pore=texture2D(map,vMapUv*vec2(2.59,6.19)+vec2(.14,.065*cut)).g;
  float ripple=avn(vMapUv*vec2(16.,74.)+.31*cut);
  diffuseColor.rgb*=vec3(.993,1.011,1.043)*(.811+.73*pore+.179*ripple);
  aRough+=.111-.46*pore-.167*ripple;
  vec3 n=abs(vAN);
  float polish=smoothstep(.04,.28,1.-max(n.x,max(n.y,n.z)));
  float h=vAW.y-${C.toFixed(5)};
  float back=1.-smoothstep(.052,.285,vAW.z+128.6);
  float cabinet=(1.-smoothstep(1.,1.16,abs(vAW.x-17.33)))*smoothstep(-128.62,-128.55,vAW.z);
  float rim=1.-smoothstep(.012,.083,min(abs(h-1.3),min(abs(h-1.68),abs(h-2.08))));
  float recess=back*smoothstep(0.9,1.,h)*(1.-smoothstep(2.05,2.12,h));
  float lip=1.-smoothstep(.0,.084,abs(h-.889));
  vec2 jug=vAW.xz-vec2(21.944,-132.83);
  vec2 dish=vAW.xz-vec2(21.347,-132.69);
  float nearTop=1.-smoothstep(.002,.018,abs(h-.895));
  float footprint=.83*(1.-smoothstep(.094,.155,length(jug)));
  footprint+=.23*(1.-smoothstep(.093,.235,length(jug+vec2(.041,-.026))));
  footprint+=.78*(1.-smoothstep(.061,.126,length(dish)));
  diffuseColor.rgb*=1.-min(.93,footprint)*nearTop;
  vec2 desk=vec2(-vAW.z-124.63,vAW.x-13.);
  float topMask=(1.-smoothstep(.001,.006,abs(h-.845)))*max(0.,vAN.y);
  vec2 volume=abs(desk-vec2(.814,.369))-vec2(.261,.167);
  vec2 sheets=abs(mat2(.985,-.169,.169,.985)*(desk-vec2(-.11,.43)))-vec2(.175,.105);
  float jar=length(desk-vec2(-.93,.357))-.117;
  float well=length(desk-vec2(.265,.274))-.066;
  float closeness=min(min(jar,well),min(max(volume.x,volume.y),max(sheets.x,sheets.y)));
  float deskShade=.64*(1.-smoothstep(-.004,.017,closeness))+.27*(1.-smoothstep(.006,.068,closeness));
  diffuseColor.rgb*=1.-deskShade*topMask;
  float crates=1.-smoothstep(.08,.64,vAW.z+132.64);
  diffuseColor.rgb*=1.-.42*crates*(1.-smoothstep(.42,.78,h));
  diffuseColor.rgb*=1.-.41*crates*(1.-smoothstep(.0,.069,abs(h-.817)));
  diffuseColor.rgb*=vec3(1.12,1.16,1.12)*(.666+1.88*cut+.43*polish);
  diffuseColor.rgb*=1.-cabinet*(recess*(.16+.48*rim)+.37*lip);
  diffuseColor.rgb*=.61+.39*smoothstep(.005,.147,h);
  aRough+=.043-.67*cut-.19*polish;
}`;function j1(C,B,v,b,y,I){for(const d of[-1,1])for(const[n,k,u,f]of[["brass",-.014,.005,.011],["beam",.008,.007,.021]]){const w=y+k,h=I+k;C.add(n,H(w*2+u,u,.009,.001).translate(B,v+d*h,b+f),{axis:"x"}),C.add(n,H(u,h*2-u,.009,.001).translate(B+d*w,v,b+f),{axis:"y"})}}function C1(C,B,v,b){function y(d,n,k={}){const u=new l.MeshStandardMaterial({vertexColors:!0,roughness:.8,name:d,...n});return A1(u,{key:d,interior:v,selfLit:!0,...k}),C.registerMaterial(u),u}function I(d,n,k){const u=y(k,{color:n,map:d.map,normalMap:d.normalMap,roughnessMap:d.roughnessMap,aoMap:d.aoMap,roughness:.92},{desat:.56,interior:{...v,far:.26},extraFrag:`{
        float h=vAW.y-${b.toFixed(5)};
        float e=min(h,vAW.z+133.2);
        float cool=smoothstep(20.,24.,vAW.x);
        diffuseColor.rgb*=vec3(.86,.93,1.03)*(.78+.29*cool)*(.61+.39*smoothstep(.02,.31,e));
      }`});return u.normalScale.set(1.15,1.15),u}return{masonry:I(B.wall,15065807,"salleStone"),slabs:I(B.flags,12042170,"salleSlabs"),glaze:y("salleGlaze",{roughness:.265,side:l.DoubleSide},{extraFrag:`{
        vec3 bowl=vAW-vec3(18.44,${(b+.78).toFixed(4)},-125.18);
        float cavity=1.-smoothstep(.039,.104,bowl.y);
        float inside=(1.-smoothstep(.136,.176,length(bowl.xz)))*max(0.,vAN.y);
        diffuseColor.rgb*=1.-.83*cavity*inside;
        float ring=vAW.y*369.+1.7*sin(17.*vAW.z)+2.*avn(vAW.xz*23.);
        float ripple=cos(ring)*(1.-smoothstep(.7,3.,fwidth(ring)));
        float salt=avn((vAW.xz+vAW.y)*140.);
        diffuseColor.rgb*=.945+.102*salt+.029*ripple;
        aRough+=.027*ripple+.077*salt-.058;
      }`,emitFrag:b1(b)+`{
        vec3 reflected=reflect(-normalize(vViewPosition),normal);
        vec3 pane=mat3(viewMatrix)*normalize(vec3(24.2,${(b+1.93).toFixed(4)},-127.)-vAW);
        vec3 east=normalize(vec3(24.2,${(b+1.93).toFixed(4)},-122.8)-vAW);
        vec3 worldR=reflected*mat3(viewMatrix);
        vec3 gap=worldR-east;
        float panel=exp(-86.*gap.y*gap.y-288.*dot(gap.xz,gap.xz));
        totalEmissiveRadiance+=vec3(1.,.91,.72)*panel*(.37+.57*smoothstep(.008,.032,abs(gap.y)));
        totalEmissiveRadiance+=vec3(.71,.67,.49)*mix(.27,1.,smoothstep(13.67,14.1,vAW.x))*pow(max(0.,dot(pane,reflected)),36.);
      }`}),brass:y("salleBrass",{color:11501904,metalness:.64,roughness:.37},{emitFrag:`{
        vec3 R=reflect(-normalize(vViewPosition),normal);
        vec3 L=mat3(viewMatrix)*normalize(vec3(.8,.7,.6));
        vec3 w=R*mat3(viewMatrix);
        float band=exp(-92.*(w.y-.17)*(w.y-.17));
        float window=pow(max(dot(w,normalize(vec3(.92,.22,.22))),0.),58.);
        totalEmissiveRadiance+=vec3(.92,.62,.27)*(.027+.56*pow(max(dot(R,L),0.),9.)+.19*band);
        totalEmissiveRadiance+=vec3(1.,.83,.51)*1.67*window;
      }`}),flax:y("salleLinen",{side:l.DoubleSide,roughness:.94},{extraFrag:`{
        vec3 b=vAW-vec3(18.44,${(b+.78).toFixed(4)},-125.18);
        if(length(b.xz)<.191 && b.y>.02 && b.y<.226){
          vec3 flecks=b*362.;
          float skin=.55*avn(flecks.xy+flecks.z)+.45*avn(flecks.xz-flecks.y);
          float spot=smoothstep(.74,.96,skin)*(1.-smoothstep(.64,1.9,length(fwidth(flecks))));
          diffuseColor.rgb*=.938+.11*skin-.19*spot;
          aRough-=.29;
        }
      }`,emitFrag:b1(b)+`{
        vec3 q=vAW-vec3(18.44,${(b+2.023).toFixed(4)},-125.18);
        float enamel=1.-smoothstep(.055,.19,dot(q,q));
        float bulbFalloff=.023/(.008+dot(q,q));
        totalEmissiveRadiance+=vec3(1.,.625,.294)*enamel*(bulbFalloff+.36*exp(-7.3*length(q.xz)));
      }`}),wick:new l.ShaderMaterial({vertexColors:!0,toneMapped:!0,vertexShader:`varying vec3 shade;
        void main(){
          vec4 mv=modelViewMatrix*vec4(position,1.);
          vec3 n=normalize(normalMatrix*normal);
          float edge=1.-max(0.,dot(n,normalize(-mv.xyz)));
          float h=position.y-${(b+2.023).toFixed(4)};
          float globe=1.-smoothstep(.09,.22,abs(h));
          vec3 core=mix(vec3(3.5,2.07,1.02),vec3(6.2,4.25,2.42),globe);
          float sleeve=1.-.54*smoothstep(.016,.061,h)*globe;
          shade=core*color*sleeve*mix(vec3(1.),vec3(.43,.31,.20),edge*edge);
          gl_Position=projectionMatrix*mv;
        }`,fragmentShader:`varying vec3 shade;
        void main(){
          gl_FragColor=vec4(shade,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})}}function W1(C){const B=document.createElement("canvas");B.width=768,B.height=432;const v=B.getContext("2d");let b=1911;const y=()=>(b=Math.imul(1664525,b)+1013904223>>>0)/4294967296;function I(f,w,h,j,E,o1=0){v.fillStyle=E,v.beginPath(),v.ellipse(f,w,h,j,o1,0,Math.PI*2),v.fill()}const d=v.createLinearGradient(0,0,0,219);d.addColorStop(0,"#8eabb9"),d.addColorStop(1,"#f6dda6"),v.fillStyle=d,v.fillRect(0,0,768,432);for(let f=0;f<320;f++)I(y()*768,y()*136,5+y()*66,y()*5,"rgba(255,244,218,.105)",-.061);for(let f=0;f<4;f++){v.fillStyle=["#8f9793","#636e68","#858050","#b58951"][f],v.beginPath(),v.moveTo(0,442);for(let w=0;w<=770;w+=3)v.lineTo(w,152+f*43+Math.sin(w/130+f*7)*31+Math.sin(w*.031+f)*8+6*y());v.lineTo(772,442),v.fill()}function n(f,w,h){I(f,w-h*.48,h*.125,h*.62,"#303e31",.022);for(let j=0;j<42;j++)I(f-.046*h+y()*h*.108,w-y()*h,h*.055,h*.09,j%2?"#48533b":"#364332")}for(let f=0;f<47;f++)I(y()*768,251+y()*36,9+y()*26,6+y()*18,f%3?"#555c37":"#808247");for(let f=0;f<6;f++)n(395+f*49,268+9*Math.sin(f),50+56*y());for(const[f,w,h,j]of[[236,224,181,46],[251,186,42,82],[407,236,62,32]]){v.fillStyle="#ecd299",v.fillRect(f,w,h,j),v.fillStyle="#986a45",v.fillRect(f+h*.79,w,h*.21,j),v.fillStyle="#9b4933",v.beginPath(),v.moveTo(f-6,w+3),v.lineTo(f+13,w-13),v.lineTo(f+h-13,w-13),v.lineTo(f+h+5,w+3),v.fill(),v.fillStyle="#594739";for(let E=10;E<h*.72;E+=18)v.fillRect(f+E,w+9,6,13)}for(let f=0;f<4;f++)n(156+17*f,276,103+70*y());for(let f=0;f<16;f++)for(let w=0;w<58;w++){const h=w/57,j=347+(f-7.6)*(12+62*h),E=267+175*h;I(j+7*h,E+5*h,3+19*h,2+6*h,"#674c31",-.23),I(j,E,4+15*h,3+9*h,y()>.5?"#545932":"#746b2a"),I(j-5*h+y()*5,E-6*h,2+10*h,1+5*h,y()>.5?"#be9e41":"#9d9136")}for(let f=0;f<4650;f++)I(768*y(),432*y(),1+y()*7,.5+y()*1.48,f%2?"rgba(53,37,23,.072)":"rgba(255,236,182,.114)",-.26);const k=new l.CanvasTexture(B);k.colorSpace=l.SRGBColorSpace,k.anisotropy=4;const u=new l.MeshStandardMaterial({map:k,roughness:.87,name:"salleLandscape"});return C.registerMaterial(u),u}function X1(C,B,v,b,y,I){const d=b.yF,n=b.zn,k=b.yC-d,u=new M1,f=14537134,w=6977637,h=15062973,j=3420199,E=C1(B,v,y,d);let o1=1;const $=(e=1)=>new l.Color().setScalar(e);function W(e,t,o,a,s,c,m){C.add(e,t.translate(o,d+a,s),{color:c,axis:m,off:e==="beam"?[o1++*.371,.167*o1]:null})}function r(e,t,o,a,s,c,m=1,i="beam",z=.006){const g=a>=s&&a>=c?"x":c>=s?"z":"y";W(i,H(a,s,c,Math.min(z,.23*Math.min(a,s,c))),e,t,o,i==="beam"?$(m):m,g)}function X(e,t,o,a,s,c="glaze",m=24){W(c,new l.LatheGeometry(a.map(i=>new l.Vector2(...i)),m),e,t,o,s)}const f1=(e,t,o,a,s,c="brass",m=16777215)=>W(c,new l.CylinderGeometry(a,a,s,12),e,t,o,m,"y"),q=(e,t,o,a,s="brass",c=16777215)=>W(s,new l.SphereGeometry(a,12,8),e,t,o,c);function R(e,t,o,a,s){X(e,t,o,[[0,0],[.47,0],[.48,.09],[.8,.19],[.95,.4],[1,.61],[.94,.62],[.88,.42],[.65,.24],[0,.14]].map(([c,m])=>[c*a,m*a]),s,"glaze",44)}function K(e,t,o,a,s=2700835){X(e,t,o,[[0,0],[.038,0],[.039,.014],[.039,.177],[.038,.191],[.033,.205],[.02,.217],[.014,.229],[.013,.29],[.016,.293],[.016,.3],[0,.3]].map(([i,z])=>[i*a,z*a]),s,"glaze",16),u.add(e,d+t+.001,o,.147*a,.144*a);const m=Math.sin(e*36+o*31);X(e,t,o,[[.0402*a,.052*a],[.0402*a,(.142+m*.021)*a]],m<-.32?12953716:m<.4?14272925:14932161,"flax",16),f1(e,t+.281*a,o,.0147*a,.046*a,"glaze",m<-.34?5260084:6498347),X(e,t,o,[[.0406*a,.064*a],[.0406*a,.072*a]],m<.22?7951151:8602940,"flax",16),X(e,t,o,[[.0406*a,.1*a],[.0406*a,.107*a]],7622965,"flax",16)}function O(e,t,o,a,s){u.add(e,d+t+.001,o,.35*a,.349*a);const c=s===f?4944493:s===h?4742257:6566942,m=[[0,0],[.071,0],[.075,.003],[.077,.012],[.083,.023],[.097,.058],[.109,.103],[.111,.127],[.108,.15],[.101,.171],[.087,.191],[.065,.212],[.06,.224],[.061,.243],[.067,.26],[.071,.265],[.069,.269],[.062,.27],[.058,.267],[.053,.243],[.052,.222],[.058,.207],[.085,.176],[.097,.147],[.098,.112],[.088,.067],[.066,.028],[0,.023]],i=(g,G)=>{const p=new l.LatheGeometry(g.map(S=>new l.Vector2(...S)),40),A=p.attributes.position;for(let S=0;S<A.count;S++){const x=A.getX(S),L=A.getY(S),F=A.getZ(S),P=Math.pow(Math.max(0,-x/Math.max(.001,Math.hypot(x,F))),11)*l.MathUtils.smoothstep(L,.241,.269),D=1+.012*Math.sin(10*L+23*F+e*2);A.setXYZ(S,(x*D-.026*P)*a,(L+.011*P)*a,F*(D-.29*P)*a)}p.computeVertexNormals(),W("glaze",p,e,t,o,G)};i(m,s),i([[.0612,.224],[.0618,.235]],c),i([[.062,.238],[.0622,.241]],c),i([[.0774,.003],[.0784,.013]],9660481);const z=new l.CatmullRomCurve3([[.055,.237],[.121,.249],[.157,.222],[.163,.181],[.144,.143],[.106,.118]].map(([g,G])=>new l.Vector3(g*a,G*a,0)));W("glaze",new l.TubeGeometry(z,22,.011*a,8,!1).scale(1,1,1.32),e,t,o,s),W("glaze",new l.SphereGeometry(.016*a,12,8).scale(.61,1.44,1),e+.108*a,t+.12*a,o,s)}function c1(e,t,o,a,s){const c=[],m=[],i=[],z=new l.Vector3(-t.z,0,t.x).normalize(),g=new l.Vector3().crossVectors(z,t).normalize(),G=6;for(let A=0;A<=G;A++){const S=A/G,x=Math.sin(S*Math.PI),L=o*Math.pow(x,.89)*(.81+.36*S),F=e.clone().addScaledVector(t,S).addScaledVector(g,o*(.97*x-.4*S)),U=a+.56*(S-.4);for(let P=-1;P<=1;P++){const D=F.clone().addScaledVector(z,L*P*Math.cos(U)).addScaledVector(g,L*(P*Math.sin(U)+.33*Math.abs(P)));c.push(D.x,D.y,D.z);const t1=new l.Color(s).multiplyScalar((.62+.6*S)*(P===0?1.31:P<0?.95:1.08));m.push(t1.r,t1.g,t1.b);const Z=A*3+P+1;A&&P>-1&&i.push(Z-4,Z-3,Z,Z-4,Z,Z-1)}}const p=new l.BufferGeometry;p.setAttribute("position",new l.Float32BufferAttribute(c,3)),p.setAttribute("color",new l.Float32BufferAttribute(m,3)),p.setIndex(i),p.computeVertexNormals(),C.add("flax",p)}function i1(e,t,o,a){for(let s=0;s<7;s++){const c=2.4*s,m=(.15+.032*s)*a,i=new l.Vector3(Math.cos(c)*m,(.66-.054*s)*a,Math.sin(c)*m*.62),z=new l.QuadraticBezierCurve3(new l.Vector3,new l.Vector3(i.x*.26,i.y*.73,i.z*.4),i);W("glaze",new l.TubeGeometry(z,7,.0035*a,5,!1),e,t,o,5522730);for(let g=2;g<=8;g++)for(const G of[-1,1]){const p=z.getPoint(g/8),A=c+G*(.93+.31*Math.sin(g*47)),S=new l.Vector3(.079*Math.cos(A),.037+.029*Math.sin(s+4*g),.069*Math.sin(A)).multiplyScalar(a);if(p.add(new l.Vector3(e,d+t,o)),c1(p,S,(.011+.003*Math.sin(41*g+s))*a,.95*Math.cos(A+2*g),[6648644,9607024,4607537,7635032][(s+g+G+5)%4]),G===1&&(3*s+g)%8===4){const x=new l.SphereGeometry(.012*a,9,7).scale(.92,1.49,1);C.add("glaze",x.translate(p.x,p.y-.014*a,p.z),{color:s%2?4535356:5791537})}}}}function l1(e,t,o,a=1){const s=(c,m,i,z,g)=>{W(z,new l.CylinderGeometry(c*a,c*a,m,20).rotateX(Math.PI/2).scale(1,.81,1),e,t,o+i,g)};s(.044,.005,.002,"glaze",5518623),s(.037,.008,.005,"brass",12430725),s(.012,.035,.019,"brass",16777215),W("brass",new l.SphereGeometry(.026*a,16,9).scale(1,.91,.61),e,t,o+.036,16777215)}r(18.6,k-.224,n+.081,11.21,.128,.17,1.26),r(18.6,k-.3,n+.057,11.21,.036,.123,.89);for(let e=13.45;e<24;e+=1.24)r(e,k-.38,n+.059,.125,.19,.12,1.23),r(e,k-.328,n+.09,.161,.055,.173,1.63),W("beam",H(.106,.095,.104,.006).rotateX(-.58),e,k-.408,n+.107,$(1.08)),q(e,k-.374,n+.122,.014,"glaze",j);for(const[e,t]of[[b.x0,20.55],[21.95,b.x1]])for(const[o,a,s,c]of[[.88,.024,.038,1.01],[.921,.066,.043,1.31],[.964,.025,.062,1.72],[.125,.034,.046,.89]])r((e+t)/2,o,n+s/2,t-e,a,s,c);for(const[e,t]of[[-128.6,-127.55],[-126.45,-123.35],[-122.25,-120.8]])r(24.175,.925,(e+t)/2,.047,.072,t-e,1.25),r(24.17,.967,(e+t)/2,.061,.022,t-e,1.7);C.add("slabs",x1(b.x0,b.x1,d-.22,d,b.zb,b.zp)),C.add("masonry",x1(b.x0,b.x1,d-.01,b.yC,b.zb-.1,b.zb+.004));for(let e=13.45;e<24;e+=1.24)r(e,k-.11,-130.98,.143,.224,4.48,1.5);r(18.6,.107,-133.15,11.2,.214,.11,.87);function h1(e,t,o,a,s){for(const c of[-1,1]){for(const m of[-1,1]){const i=e+c*(o/2-.094),z=t+m*(s/2-.071);r(i,(a-.065)/2,z,.077,a-.065,.077,1.31),r(i,.1,z,.089,.09,.089,1.18),u.add(i,d+.002,z,.25,.24)}r(e,a-.14,t+c*(s/2-.07),o-.19,.15,.042,1.42),r(e+c*(o/2-.094),a-.14,t,.044,.145,s-.14,1.22)}r(e,a-.033,t,o,.066,s,1.98),r(e,.205,t,o-.135,.04,s-.112,1.32);for(const c of[-1,1])r(e+c*(o-.29)*.25,a-.137,t+s*.5-.039,(o-.31)/2,.118,.028,1.83),l1(e+c*(o-.29)*.25,a-.137,t+s*.5-.025,.9);u.add(e,d+.002,t,o*1.47,s*1.72)}h1(21.58,-132.81,2.08,.895,.64);for(const[e,t]of[[1.605,1.64],[2.036,1.64]]){r(21.18,e,-133.065,t,.049,.268,1.71);for(const o of[20.56,21.8])r(o,e-.127,-133.148,.058,.24,.084,1.16),W("beam",H(.05,.05,.223,.006).rotateX(-.68),o,e-.103,-133.05,$(1.33))}for(const[e,t,o,a]of[[20.66,.88,-.02,2700835],[20.76,1.03,.02,4273436],[20.924,.99,-.01,1648927],[21.034,1.04,0,2502691],[21.171,.81,.022,4730142]])K(e,1.63,-133.04+o,t,a);for(let e=0;e<3;e++)R(21.67,1.63+e*.0274,-133.04,.129,[f,w,h][e]);O(20.71,2.061,-133.07,1.01,h),R(21.54,2.061,-133.047,.17,10709060),O(21.944,.895,-132.83,1.49,12155725),i1(21.944,1.243,-132.83,.87),R(21.347,.895,-132.69,.173,12760726);for(const[e,t]of[[0,0],[.124,.09],[.229,-.06]])K(20.78+e,.895,-132.82+t,1.04);for(let e=0;e<2;e++){r(21.1+e*.81,.389,-132.806,.709,.328,.437,.76);const t=21.1+e*.81;for(let o=0;o<3;o++)r(t,.275+o*.11,-132.58,.71,.094,.023,1.27+.21*o+.15*e);for(const o of[-1,1]){r(t+o*.313,.386,-132.56,.045,.326,.028,1.04);for(const a of[.267,.505])q(t+o*.313,a,-132.547,.008,"glaze",j)}W("glaze",H(.159,.032,.004,.002),t,.493,-132.567,4271906)}const M=(b.shelf.x0+b.shelf.x1)*.5;r(M,1.514,n+.026,2.074,1.153,.044,.58),r(M,2.12,n+.174,2.221,.076,.385,1.5),r(M,2.176,n+.174,2.253,.042,.409,1.84),r(M,.915,n+.253,2.23,.056,.532,1.81),r(M,.461,n+.265,2.159,.871,.462,.89),r(M,.083,n+.269,2.226,.141,.507,1.19);for(const e of[-1,1]){r(M+e*1.031,1.51,n+.297,.068,1.146,.064,1.61),r(M+e*.525,.781,n+.506,1.028,.165,.046,1.6),l1(M+e*.525,.781,n+.529);for(const t of[-.061,.061])r(M+e*.525,.781+t,n+.53,.983,.013,.01,1.38);for(const t of[.369,.653])r(M+e*1.026,t,n+.496,.022,.086,.034,7755320,"glaze");for(const[t,o]of[[.964,.09],[1.995,.055]])r(M+e*1.03,t,n+.302,.101,o,.087,1.92)}for(let e=-1;e<=1;e++){const t=M+e*.684;r(t,.407,n+.501,.658,.521,.036,1.68),r(t,.407,n+.526,.566,.426,.027,1.22),r(t,.407,n+.54,.497,.36,.022,1.53),l1(t+.263,.574,n+.554,.83);for(const o of[-1,1])r(t+o*.265,.407,n+.559,.018,.401,.014,1.82),r(t,.407+o*.2,n+.559,.545,.018,.014,1.82)}for(const e of[1.28,1.664])r(M,e,n+.304,2.04,.035,.037,1.28);O(M-.7,1.695,n+.153,1.1,f);for(let e=0;e<4;e++)R(M-.29,1.695+.0266*e,n+.16,.125,e%2?h:w);K(M+.221,1.314,n+.19,1.02),K(M+.363,1.314,n+.161,1.03,4535328),K(M+.512,1.314,n+.16,.872,1845536);for(let e=0;e<4;e++){const t=1.315+e*.019,o=M+.779+.002*e;X(o,t,n+.172,[[0,0],[.063,0],[.069,.011],[.118,.03],[.126,.042],[.122,.046],[.102,.033],[.061,.018],[0,.018]],e===2?w:h)}u.add(M+.779,d+1.316,n+.172,.265,.259),r(M+.193,1.704,n+.158,.252,.02,.175,1.26);for(const e of[-1,1])r(M+.193+e*.079,1.732,n+.184,.014,.051,.024,1.12),r(M+.193+e*.066,1.786,n+.077,.015,.146,.019,1.08);u.add(M+.193,d+1.695,n+.16,.41,.266);const d1=(e,t)=>W("glaze",e.rotateX(1.27),M+.193,1.861,n+.127,t),m1=(e,t)=>d1(new l.LatheGeometry(e.map(o=>new l.Vector2(...o)),56),t);m1([[0,0],[.102,0],[.142,.02],[.165,.036],[.165,.043],[.159,.046],[.107,.014],[0,.014]],14865846);for(const[e,t]of[[.084,.002],[.091,.004],[.141,.007],[.153,.002]]){const o=a=>.0149+Math.max(0,a-.107)*.616;m1([[e,o(e)],[e+t,o(e+t)]],4416614)}const a1=(e,t,o,a,s,c,m=.0155)=>{const i=new l.CircleGeometry(1,18).scale(a,o,1).rotateZ(s).rotateX(-Math.PI/2).translate(e,m,-t);d1(i,c)};a1(.002,.037,.066,.0026,1.43,6900006);for(const e of[-1,1])a1(e*.033,.047,.026,.008,-e*.83,4546904),a1(e*.051,.028,.021,.007,e*1.06,5928293);for(let e=0;e<4;e++)for(let t=0;t<4-e;t++)a1((t-(3-e)*.5)*.0215,.015-e*.019,.0102,.0096,.16,(t+e)%3?3690087:6444135);R(M+.72,2.197,n+.161,.162,f),u.add(M,d+.002,n+.24,3.45,1.33);const V=18.44,T=-125.18;r(V,k-.064,T,.63,.126,.169,1.51),X(V,k-.226,T,[[.014,0],[.032,.025],[.073,.064],[.09,.068],[.09,.105]],16777215,"brass"),f1(V,(k-.227+2.332)/2,T,.009,k-.227-2.332,"glaze",j),X(V,2.198,T,[[.051,0],[.044,.083],[.039,.119],[.021,.127],[.015,.164]],16777215,"brass"),X(V,2.009,T,[[.348,0],[.349,.019],[.338,.028],[.292,.057],[.239,.084],[.202,.108],[.173,.13],[.139,.165],[.119,.189],[.104,.201],[.08,.208],[.05,.211],[.045,.218]],3621431,"glaze",64),X(V,2.004,T,[[.343,.002],[.28,.048],[.194,.102],[.121,.162],[.041,.202]],16771008,"flax",40),X(V,2.005,T,[[.34,0],[.354,0],[.356,.012],[.351,.019],[.34,.019]],16777215,"brass",40);for(const[e,t]of[[2.203,.054],[2.245,.051],[2.298,.042]])W("brass",new l.TorusGeometry(t,.004,6,28).rotateX(Math.PI/2),V,e,T,16777215);X(V,1.95,T,[[0,0],[.018,.002],[.039,.011],[.054,.029],[.062,.051],[.063,.066],[.059,.084],[.045,.107],[.032,.126],[.03,.143],[0,.145]],16777215,"wick",48),X(V,2.078,T,[[.03,0],[.039,.009],[.044,.013],[.041,.019],[.036,.024],[.041,.032],[.043,.067],[.036,.078],[.035,.115],[0,.13]],16777215,"brass",38);for(const e of[0,.007,.014,.021])W("brass",new l.TorusGeometry(.043,.0024,5,36).rotateX(Math.PI/2),V,2.121+e,T,12816972);X(V,2.006,T,[[.343,0],[.344,.005],[.333,.012],[.31,.023]],10389604,"flax",56);const Q=19.39,Y=1.804;r(Q,Y,n+.036,1.29,.777,.068,.68),E.coteau=W1(B),C.add("coteau",new l.PlaneGeometry(1.135,.639).translate(Q,d+Y,n+.071),{uv:!1});for(const e of[-1,1])r(Q+e*.602,Y,n+.079,.067,.757,.045,1.12),r(Q,Y+e*.351,n+.079,1.146,.067,.045,1.12),r(Q+e*.569,Y,n+.091,.015,.654,.024,16777215,"brass"),r(Q,Y+e*.32,n+.091,1.146,.015,.024,16777215,"brass");r(13.023,.925,-124.7,.047,.072,7.8,1.25),r(13.03,.967,-124.7,.061,.022,7.8,1.7),r(13.038,.072,-124.7,.075,.145,7.8,.9),z1({bank:C,ctx:B,mats:E,base:d,part:W,board:r,turn:X,ao:u,group:I}),y1({ctx:B,bank:C,mats:E,base:d,part:W,ao:u});const N=14.84,J=2.13;r(N,.444,n+.322,1.97,.078,.49,1.38);for(const e of[.706,.849])r(N,e,n+.157,1.91,.119,.039,1.58);for(const e of[-1,1])r(N+e*.86,.45,n+.118,.079,.9,.079,1.08),r(N+e*.86,.207,n+.489,.079,.414,.079,1.19),r(N+e*.86,.172,n+.3,.052,.073,.38,1.29);r(N,.357,n+.492,1.7,.104,.043,1.21),u.add(N,d+.002,n+.315,2.86,.91);const n1=(e,t,o,a)=>W(o,new l.CylinderGeometry(e,e,.056,48).rotateX(Math.PI/2),N,J,n+t,a);n1(.335,.045,"beam",$(.86)),n1(.282,.085,"brass",16777215),n1(.254,.092,"flax",h);for(const[e,t,o,a,s]of[[.32,.013,.071,"beam",$(1.41)],[.283,.009,.102,"beam",$(.61)],[.269,.004,.114,"brass",16777215],[.252,.005,.121,"brass",11830343]])W(a,new l.TorusGeometry(e,t,9,64),N,J,n+o,s);const p1=8,g1=10+p1/60;for(const[e,t,o,a]of[[-g1*Math.PI/6,.142,.126,.012],[-p1*Math.PI/30,.201,.131,.008]]){const s=new l.Shape;s.moveTo(0,-.036),s.quadraticCurveTo(a*1.25,-.029,a*.65,.006),s.lineTo(a*.46,t*.52),s.bezierCurveTo(a*1.4,t*.69,a*1.23,t*.76,0,t),s.bezierCurveTo(-a*1.23,t*.76,-a*1.4,t*.69,-a*.46,t*.52),s.lineTo(-a*.65,.006),s.quadraticCurveTo(-a*1.25,-.029,0,-.036);const c=new l.ExtrudeGeometry(s,{depth:.002,bevelEnabled:!1,curveSegments:6});W("glaze",c.rotateZ(e),N,J,n+o,2235413)}q(N,J,n+.133,.014),q(N,J,n+.144,.005,"glaze",j);const e1=.78,s1=[[0,.025],[.048,.027],[.087,.033],[.119,.044],[.141,.056],[.154,.069],[.162,.081],[.169,.104],[.171,.111]];X(V,e1,T,[[0,.003],[.068,.003],[.068,0],[.086,0],[.09,.003],[.091,.009],[.089,.013],[.09,.017],[.113,.024],[.132,.033],[.147,.044],[.16,.057],[.17,.072],[.176,.086],[.18,.106],[.178,.11],...s1.slice().reverse()],6449463,"glaze",64);for(const[e,t]of[[.147,.044],[.159,.056],[.169,.07]])W("glaze",new l.TorusGeometry(e,.0025,7,64).rotateX(Math.PI/2),V,e1+t,T,8488794);X(V,e1,T,[[.18,.096],[.182,.106],[.181,.109],[.178,.112],[.171,.112],[.168,.108],[.168,.101]],12033393,"glaze",64);function u1(e){for(let t=1;t<s1.length;t++){const[o,a]=s1[t-1],[s,c]=s1[t];if(e<=s)return a+(e-o)*(c-a)/(s-o)}return .111}const w1=[[.041,.071,.98,14196812,-.66],[-.055,.062,.91,10198839,.61],[-.077,-.025,1.12,12618562,.38],[-.006,-.082,1.05,12693068,.07],[.075,-.037,.97,13077828,-.44],[0,0,1.08,12953143,.09]],v1=[];for(const[e,t,o,a,s]of w1){const c=new l.SplineCurve([[0,.007],[.021,.003],[.029,.006],[.046,.025],[.049,.048],[.044,.069],[.026,.099],[.021,.12],[.014,.128],[0,.124]].map(x=>new l.Vector2(...x))),m=new l.LatheGeometry(c.getPoints(21),26),i=m.attributes.position,z=[];for(let x=0;x<i.count;x++){const L=i.getY(x),F=Math.atan2(i.getZ(x),i.getX(x)),U=1+.029*Math.sin(5*F+1.4*o)+.032*Math.cos(F*3+.74);i.setXYZ(x,i.getX(x)*U+(.127-L)*.046,i.getY(x),i.getZ(x)*U);const P=Math.max(0,Math.cos(F-4*s))*Math.exp(-440*(L-.053)**2),D=new l.Color(a).lerp(new l.Color(11882538),.63*P).multiplyScalar(.54+.58*Math.min(1,L*13.7)+.044*Math.cos(1132*L+F*19));z.push(D.r,D.g,D.b)}m.setAttribute("color",new l.Float32BufferAttribute(z,3)),m.computeVertexNormals();const g=new l.Quaternion().setFromEuler(new l.Euler(6.4*t,s*.29,s));m.scale(o,o,o).applyQuaternion(g);let G=-1/0;for(let x=0;x<i.count;x++){const L=Math.hypot(e+i.getX(x),t+i.getZ(x));G=Math.max(G,u1(L)-i.getY(x))}const p=new l.Vector3(.003*o,.046*o,0).applyQuaternion(g).add(new l.Vector3(e,0,t));for(const x of v1){const L=(p.x-x.x)**2+(p.z-x.z)**2,F=(.049*o+x.r)**2-L;F>0&&(G=Math.max(G,x.y+Math.sqrt(F)-p.y))}p.y+=G,p.r=.049*o,v1.push(p);const A=new l.Vector3(V+e,d+e1+G,T+t);C.add("flax",m.translate(...A.toArray()));const S=new l.QuadraticBezierCurve3(new l.Vector3(0,.121*o,0),new l.Vector3(.003,.148*o,-.006),new l.Vector3(.015,.156*o,.004));W("glaze",new l.TubeGeometry(S,5,.0022,6).applyQuaternion(g),V+e,e1+G,T+t,4798243),e<=0&&t>=0&&c1(S.getPoint(.54).applyQuaternion(g).add(A),new l.Vector3(-.048,-.014,t>0?.037:-.025),.016,-.22,6582330)}for(const e of[-122.8,-127,-131.2]){r(24.293,.896,e,.49,.078,1.398,1.7),r(24.144,.829,e,.139,.087,1.235,1.25),r(24.167,2.858,e,.097,.147,1.429,1.46),r(24.146,2.95,e,.134,.044,1.51,1.82);for(const o of[-1,1])r(24.177,1.866,e+o*.602,.081,1.905,.119,1.42),r(24.157,1.866,e+o*.555,.116,1.903,.029,1.87),r(24.134,1.878,e+o*.651,.041,1.909,.024,.81);const t=new l.CylinderGeometry(.013,.013,1.71,12).rotateX(Math.PI/2);W("brass",t,24.002,2.947,e,16777215);for(const o of[-1,1]){const a=e+o*.804;q(24.002,2.947,a+o*.064,.029),W("brass",new l.CylinderGeometry(.011,.011,.171,9).rotateZ(Math.PI/2),24.08,2.947,a,16777215);const s=[],c=[],m=[],i=29,z=46;for(let p=0;p<=i;p++){const A=Math.min(p,i-1)/(i-1),S=Math.exp(-Math.pow((A-.693)*9,2));let x=.72+.03*S,L=24.007-.032*A+.021*S;for(let F=0;F<=z;F++){const U=F/z,P=(.81+.55*S)*Math.sin(U*7*Math.PI+.42*o+.25*A),D=(.345+.06*A-.105*S)/z;F&&(x-=D*Math.cos(P),L+=D*Math.sin(P));const t1=2.923-1.91*A+.034*A*Math.sin(4*U+o)+.064*U*S;s.push(L+(p===i?.008:0),d+t1+(p===i?.019:0),e+o*x);const Z=F===1||F===z-1||p>=i-1,r1=(.84+.19*Math.cos(7*Math.PI*U+.3*o)+.06*A-.19*S)*(Z?.78:1);if(c.push(r1,r1*.91,r1*.748),F&&p){const _=p*(z+1)+F;m.push(_-z-2,_-1,_,_-z-2,_,_-z-1)}}}const g=new l.BufferGeometry;g.setAttribute("position",new l.Float32BufferAttribute(s,3)),g.setAttribute("color",new l.Float32BufferAttribute(c,3)),g.setIndex(m),g.computeVertexNormals(),C.add("flax",g);const G=e+o*.676;for(let p=0;p<2;p++){const A=new l.TorusGeometry(.079,.0055,6,24).scale(.66,1.27,1).rotateX(Math.PI/2).rotateZ(.07*o);W("flax",A,24.014,1.631+.011*p,G,9728585)}q(23.959,1.637,G,.013);for(let p=0;p<5;p++)W("brass",new l.TorusGeometry(.027,.004,6,12),24.004,2.944,e+o*(.69-p*.059),16777215)}}h1(23.05,-128.313,1.45,.785,.394),R(23.5,.785,-128.285,.142,w),O(22.52,.785,-128.33,.86,8680280),r(23.857,.459,-125.77,.476,.079,2.043,1.91);for(const e of[-126.607,-124.933])r(23.857,.214,e,.387,.428,.079,1.21),u.add(23.857,d+.003,e,.76,.29);r(23.857,.209,-125.77,.078,.1,1.76,1.28),O(23.893,.499,-125.458,1.56,11563080),i1(23.893,.873,-125.458,1.36);for(const[e,t]of[[17.93,-125.845],[18.83,-125.86],[18.14,-124.42],[17.19,-125.23]]){u.add(e,d+.002,t,.832,.82);for(const o of[-1,1])for(const a of[-1,1])u.add(e+o*.16,d+.002,t+a*.177,.24,.255)}for(const e of[-1,1])for(const t of[-1,1])u.add(V+e*.75,d+.002,T+t*.35,.205,.22);return u.build(v.aoBlob,I,"salle:contacts"),E}export{X1 as dressSalle,j1 as frameLiner,G1 as limeFinish,T1 as linenFinish,P1 as oakFinish,V1 as seatFinish,b1 as tableLight,L1 as tileFinish};
