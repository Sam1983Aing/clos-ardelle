const n=new Set(["hallWall","hallVault","hallBand","hallStone","ribs","barrel","head","hoop","oakInt","dampFlags"]),f=`
  vec3 roomP=vAW-vec3(51.8,ardelleFloor,-68.4);
  float roomDepth=smoothstep(-84.1,-83.95,vAW.z)*(1.-smoothstep(-58.84,-58.70,vAW.z));
  vec3 windowVector=vec3(0.,4.,0.)-roomP;
  float windowD=length(windowVector);
  vec3 roomNormal=transpose(mat3(viewMatrix))*normal;
  float skylight=.16+.84*max(0.,dot(roomNormal,normalize(windowVector)));
  float floorUp=smoothstep(.02,.7,roomP.y);
  float doorD=length(vec3(roomP.x-6.2,roomP.y-2.,vAW.z+58.7));
  float openEnd=1./(1.+.108*doorD*doorD);
  float keyK=1./(1.+.089*windowD*windowD);
  float nearWest=1.-smoothstep(.01,.53,roomP.x);
  float reveal=nearWest*exp(-1.35*length((roomP.yz-vec2(4.,0.))*vec2(.8,1.)));
  vec3 roomGI=vec3(.108,.16,.231)*keyK*skylight+vec3(.078,.084,.103)*openEnd;
  roomGI+=vec3(.029,.041,.061)*reveal;
  roomGI*=roomDepth*.52;
  vec2 shelf=vAW.xz-vec2(57.35,-91.22);
  float backK=smoothstep(-88.7,-85.3,cameraPosition.z)*(1.-smoothstep(-84.84,-83.99,vAW.z));
  float backPool=backK/(1.+.184*dot(shelf,shelf));
  roomGI+=vec3(.049,.047,.041)*backPool;
`,c=`
  vec2 grainUV=vMapUv*vec2(2.58,1.59)+vec2(.73,.31)*fract(vSeed);
  vec3 oakFibre=texture2D(map,grainUV).rgb;
  float streak=clamp((oakFibre.g-.161)*3.85,-.54,.68);
  vec2 radial=vMapUv*vec2(191.,6.);
  float quarter=avn(radial+streak*.34)-.5;
  float annular=vMapUv.x*382.+.84*quarter+1.32*streak;
  float late=sin(6.2831853*annular)*(1.-smoothstep(.14,.6,fwidth(annular)));
  float ray=texture2D(roughnessMap,grainUV+vec2(.31,.17)).g-.68;
  float tight=1.-smoothstep(.013,.084,fwidth(vMapUv.x));
  float fleck=smoothstep(.08,.25,ray);
  diffuseColor.rgb*=1.+tight*(.66*streak+.23*quarter+.099*late-.23*fleck);
  aRough+=tight*(.43*ray-.16*streak-.024*late);
  float tasting4=1.-smoothstep(.35,.46,length(vAW.xz-vec2(57.8,-70.65)));
  if(tasting4>.0){
    vec2 curls=vMapUv*vec2(5.26,2.45)+vec2(.13,.77)+.013*quarter;
    float pore=texture2D(map,curls).r;
    float vessel=clamp((pore-.29)*3.6,-.54,.51);
    float figure=smoothstep(.65,.82,avn(vMapUv*vec2(76.,161.)+.33*streak));
    float micro=1.-smoothstep(.001,.011,length(fwidth(vMapUv)));
    diffuseColor.rgb*=1.+tasting4*micro*(.39*vessel+.19*figure);
    aRough+=tasting4*micro*(.11*figure-.18*vessel);
  }
`,h=`
  float along=vAL.x;
  float theta=atan(vAL.z,vAL.y)*4.45634;
  float sd3=fract(theta);
  float edge3=min(sd3,1.-sd3);
  float px3=max(.004,fwidth(theta));
  float groove=1.-smoothstep(.0,.061+.4*px3,edge3);
  float charLine=smoothstep(.408,.458,abs(along));
  float bevelLight=(1.-smoothstep(.0,.12,edge3))*(1.-smoothstep(.04,.41,px3));
  float stain3=avn(vec2(8.*theta+17.*vSeed,along*8.));
  float end3=smoothstep(.467,.475,abs(along));
  float ironOxide=abs(min(min(abs(abs(along)-.12),abs(abs(along)-.31)),abs(abs(along)-.425))-.024);
  float run3=1.-smoothstep(.003,.027,ironOxide+.018*(stain3-.5));
  diffuseColor.rgb*=mix(vec3(1.),vec3(.66,.54,.455),run3*stain3);
  diffuseColor.rgb*=1.+.13*bevelLight+.27*end3-.09*charLine;
  aRough+=.11*groove+.15*end3+.064*run3;
`,d=`
  float headR=length(vAL.yz);
  float sap=avn(vAL.yz*vec2(22.,9.)+vSeed*27.);
  float ring3=1.-smoothstep(.001,.004+fwidth(headR),abs(headR-.221+.0017*sap));
  float fadeR=1.-smoothstep(.002,.012,fwidth(headR));
  float bruise=smoothstep(.151,.252,headR+.045*(sap-.52));
  float tide3=smoothstep(.24,.64,avn(vAL.yz*8.+vSeed*31.));
  diffuseColor.rgb*=1.-.21*ring3*fadeR-.31*tide3*bruise;
  diffuseColor.rgb*=mix(vec3(.79,.79,.85),vec3(1.13,1.21,1.20),fract(vSeed*15.737));
  aRough+=.1*bruise;
`;function m(a,e,s){if(!n.has(e))return;const r=e==="head"||e==="barrel",l=e==="hoop",i=["hallBand","hallStone","ribs","hallVault","hallWall"].includes(e);let t=a.fragmentShader.replace("#include <common>",`#include <common>
#define ARDELLE_NAVE
const float ardelleFloor=${s.toFixed(4)};`);r&&(t=t.replace("float aGr = 0.0; float aRough = 0.0;",`$&
    ${c}
    ${e==="barrel"?h:d}`));let o=f;(r||l)&&(o+=`
    vec3 rackNormal=normalize(vAN);
    float rackKey=.45+.55*max(0.,dot(roomNormal,normalize(vec3(-.31,.79,.56))));
    float upright=1.-smoothstep(.37,.54,abs(vAW.x-57.8));
    float tier=smoothstep(.14,1.61,roomP.y);
    float footFade=smoothstep(.005,.18,roomP.y);
    float stack=mix(.35+.65*tier, .81, upright)*footFade;
    vec3 cool=vec3(.058,.079,.111)*rackKey;
    vec3 glow=vec3(.025,.020,.015)*(.5+.5*rackNormal.y);
    roomGI=(roomGI*1.27+cool*.78+glow*.88)*stack;
    ${l?`
      vec3 toEye=normalize(cameraPosition-vAW);
      vec3 refl=reflect(-toEye,roomNormal);
      float glint=pow(max(dot(refl,normalize(windowVector)),.0),19.);
      float line=pow(max(0.,dot(refl,normalize(vec3(.28,.8,.25)))),6.);
      reflectedLight.indirectSpecular+=diffuseColor.rgb*(.036*line+.49*glint+.037*rackKey)*stack;
    `:`
      reflectedLight.indirectDiffuse+=roomGI*diffuseColor.rgb*${e==="barrel"?"1.21":".55"};
    `}
  `),i&&(o+=`
    vec3 nearBulb=vec3(58.,ardelleFloor+3.68,-61.825)-vAW;
    roomGI+=vec3(.043,.025,.013)*roomDepth*max(0.,dot(roomNormal,normalize(nearBulb)))/(1.+.17*dot(nearBulb,nearBulb));
    float east=max(0.,dot(roomNormal,normalize(vec3(.46,.42,.29))));
    float bounceUp=.55+.45*max(0.,-roomNormal.y);
    vec3 lifted=vec3(.005,.008,.011)*bounceUp*(.67+.49*east);
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*(roomGI+lifted*roomDepth)*(.37+.63*floorUp);
  `),e==="dampFlags"&&(o+=`
    vec2 v=vec2(vAW.x-57.8,vAW.z+70.65);
    float castDist=length(vec2(dot(v,vec2(.802,.598))*.53,dot(v,vec2(-.598,.802))-.03));
    float shade=1.-smoothstep(.15,.63,castDist);
    float pierD=max(abs(abs(vAW.x-58.)-3.05),abs(mod(vAW.z+74.8,6.4)-3.2));
    float pierAO=(1.-smoothstep(.43,.76,pierD))*smoothstep(-79.,-78.5,vAW.z)*(1.-smoothstep(-65.,-64.4,vAW.z));
    float rackX=abs(abs(vAW.x-58.)-4.32);
    float rackK=(1.-smoothstep(.59,1.21,rackX))*smoothstep(-79.,-77.8,vAW.z)*smoothstep(.23,1.,pierD);
    float slabLight=(1.-.45*rackK)*(1.-.47*shade)*(1.-.63*pierAO);
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*(roomGI*.74+vec3(.011,.012,.014)*roomDepth+vec3(.027,.034,.048)*backK);
    reflectedLight.directDiffuse*=slabLight;
    reflectedLight.indirectDiffuse*=slabLight;
    reflectedLight.indirectSpecular*=slabLight;
  `),a.fragmentShader=t.replace("reflectedLight.indirectDiffuse *= k; reflectedLight.indirectSpecular *= k;",`$&
       ${o}`)}export{m as cellarFinish};
