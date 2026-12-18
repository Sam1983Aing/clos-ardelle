import*as c from"three";import{mergeGeometries as Z}from"three/addons/utils/BufferGeometryUtils.js";import{rng as q,smoothstep as O}from"../util.js";import{CH as S}from"./layout.js";const V={axis:20.4,half:4.6,bay:3,width:1.28,sill:2.74,height:2.78,eye:6.79,radius:.465},_=`
{
  vec2 bed=vec2(vAW.x+vAW.z,vAW.y);
  float height=vAW.y-${S.y.toFixed(4)};
  float chalk=.68*avn(bed*1.19+4.)+.32*avn(bed*2.43-1.7)-.48;
  float mineral=texture2D(aoMap,vMapUv).b-.5;
  float warmth=avn(bed*.44+9.3)-.5;
  float base=1.-smoothstep(.32,1.22,height+.56*chalk);
  diffuseColor.rgb*=vec3(1.069,1.064,1.055)+vec3(.07,.15,.24)*chalk
    +vec3(.096,-.012,-.206)*mineral+vec3(.18,.12,.03)*warmth
    +mineral*(.41*warmth+.37*chalk);
  float X=vAW.x, x=abs(X);
  float soffit=X < -13. ? 16. : X < 13. ? 10. :
    X<15.8 ? 4.28 : 6.64+.509*max(0.,4.6-abs(X-20.4));
  float lip=soffit-height;
  float cover=(1.-smoothstep(.15,X< -13. ? 1.16 : .82,lip))*smoothstep(-.12,.005,lip);
  float light=(1.-.24*base)*(1.-.67*cover);
  if(vAN.z>.75 && vAW.z>-120.55){
    float bx,by,bw,bh;
    if(x<13.){
      float bay=min(abs(x-2.9),min(abs(x-6.4),abs(x-9.9)));
      bx=min(x,bay);
      by=height>8. ? 8.78 : height>4. ? 5. : .9;
      bw=height>8. ? .47 : x<1.46 && height<4. ? 1.44 : .82;
      bh=height>8. ? .67 : height>4. ? 2.42 : 2.62;
      if(x<1.46 && by<8.){
        by=height>4. ? 4.62 : 0.;
        bh=height>4. ? 2.82 : 3.80;
      }
      float ledge=1.-smoothstep(.0,.21,abs(height-4.31));
      float balcony=length(vec2(max(0.,x-1.19),height-4.45));
      float bracket=length(vec2(max(0.,abs(x-.88)-.11),max(0.,4.12-height)));
      light*=(1.-.34*ledge)*(1.-.57*(1.-smoothstep(.07,.9,balcony)));
      light*=1.-.52*(1.-smoothstep(.0,.24,bracket))*(1.-smoothstep(4.27,4.5,height));
      light*=.62+.38*smoothstep(.01,.18,abs(x-12.32));
    } else if(X>13.){
      float offset=abs(X-${V.axis.toFixed(2)});
      bx=abs(offset-${V.bay.toFixed(2)});
      by=${V.sill.toFixed(2)};
      bw=${(V.width/2+.17).toFixed(2)};
      bh=${(V.height+.22).toFixed(2)};
      vec2 arch=vec2(X-20.4,max(0.,height-2.15));
      float edge=length(arch)-(height<2.15 ? 1.77 : 1.85);
      float jambWidth=mod(floor(height/.43),2.)>.5 ? .32 : .5;
      if(height>=0. && height<2.15) edge=abs(arch.x)-1.45-jambWidth;
      float course=floor((height+.3)/.34);
      float width=mod(course,2.)>.5 ? .34 : .62;
      float corner=4.6-width-.034*sin(course*3.73+width*9.1)-offset;
      light*=(.51+.49*smoothstep(-.026,.13,edge))*(.59+.41*smoothstep(-.008,.106,corner));
      if(X<15.8){
        light*=.49+.49*smoothstep(.0,.94,min(X-13.,15.8-X));
        light*=.45+.55*smoothstep(.0,.62,4.03-height);
      }
      float ring=length(vec2(X-20.4,height-${V.eye.toFixed(2)}));
      light*=.49+.51*smoothstep(.625,.785,ring);
    } else {
      bx=abs(X+16.5);
      by=height>11.8 ? 12.9 : height>7.5 ? 9.2 : 4.4;
      bw=by>12. ? .53 : .63;
      bh=by>12. ? 1.28 : by>8. ? 1.62 : 1.82;
      light*=(.54+.46*smoothstep(.0,.85,x-13.))*(.64+.36*smoothstep(.0,.31,abs(height-14.39)));
    }
    float fall=by-height-.115;
    if(fall>0. && bx<bw+.27 && bx<5.){
      float stria=avn(vec2(17.*X+.12*chalk,by+.94*fall));
      float drip=abs(bx-bw+.046+.074*chalk);
      float run=(1.-smoothstep(.008,.123+.062*fall,drip));
      float lipwash=(1.-smoothstep(bw-.13,bw+.071,bx))*.40;
      float reach=.32+.52*avn(vec2(X*2.8,by*11.4))+.27*chalk+.28*stria;
      float drop=(.25+.75*stria)*(run+lipwash)*(1.-smoothstep(.01,reach,fall));
      diffuseColor.rgb*=vec3(1.)-vec3(.39,.40,.399)*drop;
      aRough+=.057*drop;
    }
    vec2 box=vec2(bx-bw,abs(height-by-.5*(bh-.11))-.5*(bh+.11));
    float sill=length(vec2(max(0.,bx-bw-.037),height-by+.105));
    light*=(.57+.43*smoothstep(-.012,.099,max(box.x,box.y)))
          *(.45+.55*smoothstep(.035,.31,sill));
  }
  float sheltered=1.-smoothstep(.56,1.85,length((vec2(X,height)-vec2(23.12,2.01))*vec2(1.,.74)));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.526,.433),.154*sheltered)*light;
}
`,ee=`
if(vAW.x > 15.65 && vAW.x < 25.3 && vAW.z < -119.78 && vAW.z > -120.61){
  vec2 surface=vec2(vAW.x+.79*(vAW.z+120.),vAW.y-${S.y.toFixed(4)});
  float distanceFade=1.-smoothstep(.009,.042,max(length(dFdx(surface)),length(dFdy(surface))));
  float drift=avn(surface*vec2(2.45,4.5))-.5;
  vec2 grainUV=surface+vec2(.03*drift,.012*drift);
  float speckle=avn(grainUV*vec2(18.,29.))-.5;
  float bedding=avn(grainUV*vec2(9.,55.))-.5;
  float shell=avn(grainUV*vec2(87.,131.))-.5;
  float chip=smoothstep(.337,.59,shell+.45*speckle-.28*bedding);
  float back=1.-smoothstep(-.095,.03,vAW.z+120.);
  float stain=1.-smoothstep(.035,.64,surface.y+.14*drift);
  float pores=distanceFade*(.14*shell-.274*chip);
  diffuseColor.rgb*=vec3(1.)+vec3(.15,.20,.255)*drift+.137*speckle+.123*bedding+pores;
  diffuseColor.rgb*=(1.-.23*back)*(1.-.32*stain)*(1.+.095*vAN.y);
  aRough+=.08*speckle+.09*chip;
}
`,te=`
{
  float h=vAW.y-${(S.y+.08).toFixed(4)};
  vec2 bed=vec2(vAW.x+vAW.z+.54*vAW.y,vAW.y+.34*(vAW.z-vAW.x));
  float bank=avn(bed*1.8);
  float grain=avn(bed*vec2(8.3,17.8))-.5;
  float cut=1.-smoothstep(.015,.083,max(length(dFdx(bed)),length(dFdy(bed))));
  float shell=avn(bed*vec2(41.,77.))-.5;
  float pit=smoothstep(.18,.39,shell+.54*grain)*cut;
  float under=1.-smoothstep(.0,.15,abs(h-.76));
  float damp=1.-smoothstep(.04,.32,h+.079*grain);
  float wash=avn(vec2(bed.x*15.-h*8.1,h*1.8))*(1.-smoothstep(.0,.22,abs(h-.67)));
  vec3 warm=mix(vec3(.704,.668,.592),vec3(1.181,1.181,1.169),bank);
  diffuseColor.rgb*=warm*(1.+.30*grain+cut*.20*shell-.22*pit)
    *(1.-.28*under-.21*wash-.29*damp+.091*max(0.,vAN.y));
  aRough+=.13*pit+.052*grain;
}
`,oe=`
if(vAW.z < -115. && vAW.x < 27.){
  vec2 tile=vMapUv*vec2(13.,8.);
  float footprint=max(length(dFdx(tile)),length(dFdy(tile)));
  float clear=1.-smoothstep(.21,1.,footprint);
  vec2 lay=vec2(avn(tile*vec2(.24,.41)),avn(tile*vec2(.42,.11)+3.2))-.5;
  vec2 cell=tile+.13*lay;
  float grain=ah21(floor(cell)+.21)-.5;
  float kiln=avn(tile*vec2(.113,.21)+4.5)-.5;
  float ochre=clamp(.54+1.26*grain+.77*kiln,0.,1.);
  float salt=smoothstep(.54,.82,age+.36*kiln);
  vec3 glaze=mix(vec3(.69,.535,.514),vec3(1.193,1.374,1.385),ochre);
  vec2 pan=fract(cell+vec2(.019*grain,.041*grain));
  float seam=abs(abs(pan.x-.5)-.23-.035*pan.y);
  float edge=1.-smoothstep(.0,.082,seam);
  float lap=1.-smoothstep(.006,.126,pan.y);
  float flake=smoothstep(.51,.84,age+.31*grain-.19*lay.y);
  float cutLight=(1.-.39*lap)*(1.-.235*edge);
  glaze=mix(glaze,vec3(.839,.834,.907),flake*.52);
  vec3 clay=mix(vec3(.89,.931,1.01),glaze*cutLight,clear);
  diffuseColor.rgb*=clay*(.98+.393*kiln+.336*(age-.48));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.38,.28,.17),salt*.41);
  aRough+=.095*salt;
  float dist=min(length(max(abs(vAW.xz-vec2(-5.2,-127.3))-.42,vec2(0.))),
                 length(max(abs(vAW.xz-vec2(7.4,-123.2))-.42,vec2(0.))));
  diffuseColor.rgb*=.53+.47*smoothstep(.0,.49,dist);
}
`,ae=`
if(vAW.z < -118. && vAW.x < 26.){
  vec2 uv=mod(vPane,2.);
  float style=floor(vPane.x*.5);
  float room=floor(vPane.y*.5);
  float dial=ah21(vec2(room,8.61));
  vec3 ray=normalize(vAW-cameraPosition);
  vec3 reflected=reflect(ray,normalize(vAN));
  vec3 pane=vAW-vec3(0.,${S.y.toFixed(4)},0.);
  vec2 tangent=vec2(vAN.z,-vAN.x);
  float x=dot(pane.xz,tangent);
  float dx=dot(reflected.xz,tangent);
  float cosTheta=max(.29,abs(dot(ray,vAN)));
  vec2 direction=vec2(dx,ray.y)/cosTheta;
  float w=max(.002,fwidth(uv.x));
  float aa=max(.002,fwidth(ray.y));
  vec2 lightID=floor(uv*vec2(2.,pane.y<4. ? 4. : 3.));
  float tilt=ah21(lightID+room)-.5;
  float ripple=avn(vec2(x*4.,pane.y*3.))-.5;
  float slope=reflected.y+.007*tilt+.018*ripple;
  dx+=.009*ripple+.014*tilt;
  float crest=.065+.121*avn(vec2(5.7*dx,2.64))+.029*avn(vec2(25.*dx,4.74))+.013*avn(vec2(102.*dx,2.));
  float sky=smoothstep(crest-aa-.012,crest+aa+.013,slope);
  float nearHill=.018+.065*avn(vec2(9.*dx,1.))+.024*avn(vec2(41.*dx,8.));
  float hedge=smoothstep(nearHill-aa,nearHill+aa,slope);
  float row=sin(187.*dx+pane.x*2.1+61.*slope)*(1.-smoothstep(.003,.022,aa));
  vec3 field=mix(vec3(.026,.027,.016),vec3(.089,.076,.045),.22+.14*row+.57*avn(pane.xy*9.));
  vec3 hills=mix(field,vec3(.084,.096,.109)*(.54+.56*avn(vec2(dx*52.,slope*76.))),hedge);
  vec3 skyTint=mix(vec3(.244,.297,.334),vec3(.081,.146,.225),smoothstep(.08,.52,slope));
  vec3 valley=mix(hills,skyTint*(.89+.24*avn(reflected.xy*12.)),sky);
  float treeRise=(slope-nearHill+.019);
  float needle=abs(fract(20.*dx)-.5)*.305+max(0.,treeRise)*.27;
  float spire=(1.-smoothstep(.016,.029+aa,needle))*smoothstep(.52,.62,avn(vec2(6.5*dx,1.7)))*hedge;
  valley*=1.-.77*spire;
  vec2 pos=vec2(x+dx*9.,pane.y+slope*9.);
  vec2 cypress=vec2(x+dx*13.,pane.y+slope*13.);
  float crown=length((pos-vec2(-4.35,4.52))*vec2(.61,1.24));
  crown=min(crown,length((pos-vec2(-2.42,5.14))*vec2(.94,1.43))+.64);
  float tall=length((cypress-vec2(11.14,4.53))*vec2(2.24,.68));
  float low=length((cypress-vec2(9.16,3.33))*vec2(2.72,.79))+.31;
  float grove=min(crown,min(tall,low));
  float foliage=afbm(pos*1.61)+.26*avn(pos*9.)+.21*avn(pos*21.)*(1.-smoothstep(.02,.13,fwidth(pos.x)));
  float canopy=(1.-smoothstep(2.92,4.14,grove+2.9*(foliage-.5)))*(.95-.58*smoothstep(.62,.93,foliage));
  valley=mix(valley,vec3(.029,.038,.017)*(.54+foliage),canopy);
  vec2 rear=uv+direction*vec2(1.32,.71);
  float jamb=abs(rear.x-.49);
  float side=smoothstep(.67,.71,jamb);
  float ceiling=smoothstep(1.048,1.116,rear.y);
  float reveal=1.-smoothstep(.0,.117,abs(jamb-.7));
  float opening=(1.-smoothstep(.158,.18,abs(rear.x-.04-.79*dial)))
               *(1.-smoothstep(.71,.742,rear.y));
  float pool=1.-smoothstep(.02,.77,length((rear-vec2(.09+.83*dial,.34))*vec2(1.,1.49)));
  float interior=(.61+.32*pool+.26*side-.49*opening-.26*reveal)*(1.-.48*ceiling);
  float linen=0., drape=0.;
  if(style>.5 && style<3.5){
    float u=uv.x+direction.x*.111;
    float fall=1.-uv.y-.063*direction.y;
    float border=min(u,1.-u);
    float gather=.395-.195*fall+.049*cos(fall*5.3)+.034*dial;
    if(style<1.5) border=u-.088;
    if(style>2.5) border=.891-u;
    float fold=border*(64.+18.*fall)+.66*sin(23.*u+fall)+dial*3.;
    float shade=.71+(.31*cos(fold)-.108*cos(fold*2.+.76))*(1.-smoothstep(.019,.105,w));
    drape=smoothstep(-w,w,gather-border)*smoothstep(.012,.127,1.-uv.y);
    linen=shade*(.72+.28*smoothstep(.02,.27,min(uv.x,1.-uv.x)));
  }
  float daylight=1.-smoothstep(.04,1.45,uGlow);
  float frame=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
  float falloff=.37+.63*smoothstep(.009,.134,frame);
  vec3 roomTint=mix(vec3(.053,.035,.021)*interior,vec3(.526,.42,.298)*linen,drape);
  vec3 view=valley*(.74+.44*(1.-cosTheta)+.142*tilt-.34*drape)+roomTint;
  float lamp=1.-smoothstep(.0,.43,length((uv-vec2(.2+.61*dial,.37))*vec2(1.,1.2)));
  float light=mix(.33*interior+.92*lamp+.22*pool,.14+.61*linen,drape);
  light*=mix(.42,1.23,smoothstep(.17,.56,ah21(vec2(room,3.19))));
  totalEmissiveRadiance*=falloff*(.62+.54*dial)*light;
  totalEmissiveRadiance+=falloff*(style>3.5?.42:1.)*
    (daylight*view+(1.-daylight)*valley*(.042+.16*max(0.,slope)));
}
`;function L(y,M){const n=q(y?1947:1911),f=(t,o,l)=>new c.Vector3(t,S.y+o,-119+l),z=[];function g(t,o,l,r=0){const i=new c.CatmullRomCurve3(t),v=i.getLength(),x=Math.max(3,Math.ceil(v/(o>.036?.058:.147))),w=o>.095?22:o>.036?10:o>.012?5:3,a=new c.TubeGeometry(i,x,1,w,!1),s=a.attributes.position,p=n()*8,b=new c.Vector3;for(let m=0;m<=x;m++){const h=m/x,A=i.getPointAt(h),k=o>.1?1+.62*Math.exp(-h*v*6):1,$=1+.126*Math.sin(h*27+p)+.056*Math.sin(h*51+p),C=(l+(o-l)*Math.pow(1-h,1.21))*k*$;for(let F=0;F<=w;F++){const X=m*(w+1)+F,T=2*Math.PI*F/w,j=o>.036?.066*Math.cos(8*T+p+4.7*h*v):0,R=C*(1+.13*Math.cos(3*T+p+h*v*3)+j);a.attributes.uv.setXY(X,p+o*T+.013*h*v,h*v+p),b.fromBufferAttribute(s,X).sub(A).multiplyScalar(R).add(A),s.setXYZ(X,b.x,b.y,b.z)}}a.computeVertexNormals();const P=new c.Vector3;for(let m=0;m<=x;m++){const h=m*(w+1),A=h+w,k=a.attributes.normal;b.fromBufferAttribute(k,h).add(P.fromBufferAttribute(k,A)).normalize(),k.setXYZ(h,b.x,b.y,b.z),k.setXYZ(A,b.x,b.y,b.z)}M.push(a);for(let m=0;m<r;m++){const h=.05+.95*(m+n()*.66)/r,A=i.getPointAt(h),k=m%2===0?1:-1,$=.26+n()*.413+.17*Math.sin(11*h+p),C=i.getTangentAt(h),F=new c.Vector3(k*C.y+.24*C.x,.43-k*C.x+.17*n(),.45+n()*.72).normalize(),X=A.clone().addScaledVector(F,$),T=A.clone().lerp(X,.55).addScaledVector(C,.095),j=g([A,T,X],.012,.004),R=5+Math.floor(n()*5);for(let N=0;N<R;N++){const Y=j.getPointAt(.2+.8*(N+.3*n())/R),G=(N%2===0?.94:-.94)+n()-.5,B=new c.Vector3(Math.sin(G),.7*n(),.28+n()*.78).multiplyScalar(.056),H=Y.clone().add(B),I=new c.CylinderGeometry(.0016,.0034,B.length(),3,1,!0),D=new c.Quaternion().setFromUnitVectors(new c.Vector3(0,1,0),B.normalize()),U=H.clone().lerp(Y,.5);M.push(I.applyQuaternion(D).translate(U.x,U.y,U.z)),z.push({bud:H,turn:G,tip:N/R,exposure:n()*.5+.5*F.y})}}return i}const d=g(y?[[-11.76,-.1,.22],[-11.87,.59,.2],[-11.62,1.32,.18],[-11.42,2.01,.23],[-11.48,2.91,.2],[-11.04,3.78,.18],[-11.55,4.32,.22],[-11.68,5.02,.17],[-11.49,5.72,.23],[-11.73,6.45,.19],[-11.58,6.89,.16],[-11.89,7.58,.21],[-11.7,8.03,.24],[-11.37,8.16,.17],[-11.02,8.38,.19],[-10.27,8.21,.22],[-9.48,8.28,.17],[-8.87,8.04,.23],[-7.93,8.18,.2]].map(t=>f(...t)):[[11.72,-.1,.185],[11.87,.48,.16],[11.76,1.26,.22],[11.6,2.11,.19],[11.85,2.73,.19],[11.78,3.14,.15],[11.42,3.68,.16],[11.8,4.06,.18],[11.94,4.52,.15],[11.7,5.17,.21],[11.76,5.84,.16],[11.36,6.29,.14],[11.24,6.86,.18],[10.91,7.17,.21],[10.64,7.62,.18],[10.03,7.87,.145],[9.24,7.82,.11],[8.83,7.99,.18],[8,7.96,.21]].map(t=>f(...t)),.138,.009);function e(t,o,l,r){return g([d.points[t],...o.map(i=>f(...i))],l,.004,r)}for(const t of[.6,3.1,4.9]){const o=[];for(let l=0;l<=43;l++){const r=l/43,i=d.getPoint(r*.62),v=(.117*(1-r)+.016)*(.8+.157*Math.sin(r*28+t)),x=t+r*(3.7+t*.77)+.26*Math.sin(19*r+t);i.x+=v*Math.cos(x),i.z+=v*Math.sin(x),o.push(i)}g(o,.032+.012*Math.sin(t),.004)}y?(e(1,[[-11.65,.27,.29],[-11.35,-.06,.31]],.081,0),e(2,[[-11.95,.76,.17],[-12.04,.39,.22],[-12.09,-.04,.28]],.071,0),e(3,[[-11.07,2.36,.27],[-10.99,2.61,.29]],.043,0),e(3,[[-11.72,2.4,.21],[-12.02,2.66,.23],[-12.18,3.34,.26],[-12.63,3.73,.22]],.046,10),e(4,[[-10.92,3.48,.25],[-10.36,3.69,.22],[-9.68,3.88,.2],[-8.98,3.87,.19],[-8.49,4.27,.24],[-8.37,4.98,.23],[-8.1,5.43,.17],[-8.21,5.99,.24]],.062,29),e(5,[[-10.59,4.06,.17],[-9.98,4.23,.22],[-9.51,4.18,.24],[-8.95,4.05,.26],[-8.51,4.11,.24],[-7.75,3.85,.28],[-7.35,3.9,.18]],.041,22),e(6,[[-11.91,4.72,.24],[-12.13,5.31,.22],[-12.46,5.65,.24],[-12.64,6.21,.19]],.037,12),e(7,[[-11.24,5.48,.18],[-11.13,6.07,.22],[-10.9,6.39,.26]],.029,9),e(9,[[-11.99,6.83,.21],[-12.38,7.12,.23],[-12.57,7.55,.29]],.033,12),e(10,[[-11.41,7.15,.26],[-10.98,7.67,.25],[-10.38,7.82,.19],[-9.72,7.71,.24],[-9.02,7.89,.22],[-8.68,7.65,.16],[-8.26,7.02,.25]],.035,23),e(12,[[-12.03,8.33,.17],[-12.36,8.54,.25],[-12.43,8.98,.21]],.024,11),e(14,[[-10.9,8.55,.22],[-10.91,8.94,.17],[-10.66,9.13,.24]],.021,10),e(16,[[-9.17,8.53,.18],[-8.62,8.83,.17],[-8.28,8.81,.23]],.018,10),e(18,[[-7.26,7.89,.22],[-6.81,7.84,.24],[-6.31,7.99,.18],[-5.88,7.81,.21]],.016,14),g(d.points.slice(9),.019,.0025,35)):(e(1,[[11.71,.29,.206],[11.51,.07,.217],[11.41,-.04,.25]],.085,0),e(2,[[11.96,.91,.19],[11.98,.3,.15],[12.14,-.05,.21]],.067,0),e(3,[[11.37,2.34,.22],[11.25,2.48,.26]],.047,0),e(3,[[11.77,2.43,.27],[12.05,2.8,.27],[12.13,3.47,.24],[12.57,3.72,.19]],.048,10),e(6,[[10.97,3.93,.17],[10.42,4.08,.18],[9.8,3.97,.21],[9.13,3.81,.14],[8.51,4.06,.19],[7.71,3.71,.23]],.057,26),e(7,[[12.2,4.37,.23],[12.34,4.95,.27],[12.7,5.51,.21],[12.89,5.93,.18]],.031,17),e(8,[[11.5,4.85,.23],[11.11,5.37,.15],[10.94,5.89,.19]],.032,13),e(10,[[12.05,6.56,.21],[12.29,6.8,.24],[12.57,7.39,.23],[12.42,7.92,.19]],.023,16),e(11,[[11.68,6.62,.27],[11.55,7.35,.18],[11.82,7.84,.22]],.025,12),e(14,[[10.89,8,.18],[11.26,8.11,.22],[11.54,8.41,.17]],.016,9),e(16,[[8.91,7.68,.18],[8.28,7.46,.2],[8.01,6.99,.19],[8.22,6.43,.21]],.021,10),e(18,[[7.37,7.83,.18],[6.87,7.94,.2],[6.22,7.73,.15]],.014,10),g(d.points.slice(10),.019,.0025,33),e(4,[[11.54,3,.26],[11.22,3.65,.2],[10.67,3.81,.24],[10.16,3.68,.27]],.036,12),e(5,[[11.23,3.41,.19],[11.01,3.14,.23],[10.94,2.62,.28]],.021,8),e(6,[[10.62,3.91,.31],[9.55,3.82,.33],[8.71,3.82,.26],[8.28,3.51,.33],[8.38,3.11,.24]],.034,16),e(16,[[9.07,7.45,.29],[8.72,7.29,.25],[8.77,6.92,.31]],.016,5),e(6,[[10.91,3.82,.21],[10.04,3.98,.31],[9.15,3.75,.24],[8.65,3.66,.31],[8.46,3.33,.26]],.022,12));const W=d.getPointAt(.036),u=(t,o,l)=>f(y?-t:t,o,l);for(const[t,o,l,r]of[[11.08,.36,-.08,.085],[11.37,.74,.055,.065],[12.12,.59,.04,.061],[11.75,-.4,.11,.081],[11.91,.83,-.046,.055]]){const i=u(11.78+(t-11.78)*.43,.118,.19+(o-.19)*.42);i.x+=l;const v=u(.78*t+.22*11.78,.076,.78*o+.22*.19);v.x-=l*.22;const x=u(t,.035,o);g([W,i,v,x,u(t+l,-.065,o+.048)],r,.006),g([i,v.clone().add(new c.Vector3(l,.002,-.021)),x.clone().add(new c.Vector3(l*1.55,.029,.015)),u(t+l*1.8,.017,o+.079)],r*.34,.003)}return{buds:z,random:n}}function le(y,M,n,f){const z=[],g=L(!1,z),d=new c.MeshStandardMaterial({color:10059881,roughness:.93,map:n.door.map,normalMap:n.door.normalMap});d.normalScale.setScalar(1.52),f(d,{key:"espalier-bark",extraFrag:`
    vec2 wood=vMapUv;
    float wave=avn(wood*vec2(11.,3.))-.5;
    float flute=wood.x*34.+2.6*wave+.64*avn(wood*vec2(43.,11.));
    float fine=1.-smoothstep(.24,1.43,fwidth(flute));
    float curl=avn(vec2(flute,wood.y*6.3));
    float furrow=smoothstep(.55,.91,curl);
    float chip=avn(vec2(flute*2.6,wood.y*21.));
    float peel=avn(vec2(flute*.61,wood.y*2.9)+vec2(wave,.1));
    float fiber=(.86+.96*(chip-.39))*(1.17-.84*furrow)*(.78+.46*peel);
    float dry=avn(vec2(flute*.43,wood.y*2.9));
    float damp=1.-smoothstep(.04,.43,vAW.y-${S.y.toFixed(4)});
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.113,.092,.076),.66);
    diffuseColor.rgb*=(.67+.60*dry)*mix(1.,fiber,fine)*(1.-.48*damp);
    aRough+=.07*furrow;
  `});const e=new c.MeshStandardMaterial({roughness:.81,side:c.DoubleSide,vertexColors:!0});f(e,{key:"espalier-lobes",extraFrag:`
    vec2 l=vAL.xy;
    float pixel=max(length(dFdx(l)),length(dFdy(l)));
    float mainVein=min(abs(l.x),min(abs(abs(l.x)*.71-l.y*.705),abs(abs(l.x)*.24-l.y*.971)));
    float fade=1.-smoothstep(.037,.188,pixel);
    float vein=(1.-smoothstep(.004,.015+.36*pixel,mainVein))*fade;
    float mottle=(avn(l*14.+vAW.xy*.36)-.5)*fade;
    diffuseColor.rgb*=1.+.19*mottle+.136*l.y;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.386,.101),.39*vein);
  `}),y.registerMaterial(d),y.registerMaterial(e),n.espalier=d,n.espalierLeaf=e;const W=E(M,z,g,d,e,"");let u;return{finishTerrace(){const t=[],o=L(!0,t);u=E(M,t,o,d,e," west")},setYear(t){W.setYear(t),u?.setYear(t)},dispose(){W.dispose(),u?.dispose()}}}function E(y,M,{buds:n,random:f},z,g,d){const e=new c.Mesh(Z(M),z);for(const a of M)a.dispose();const W=[[0,.22],[-.21,.04],[-.36,.093],[-.532,.31],[-.344,.414],[-.63,.583],[-.527,.625],[-.48,.752],[-.322,.789],[-.2,.677],[-.15,.87],[0,1.073],[.119,.886],[.195,.667],[.36,.786],[.53,.714],[.52,.633],[.634,.564],[.344,.428],[.553,.291],[.345,.054],[.21,.046]],u=[0,.25,.083],t=[1,.99,.83],o=[];W.forEach(([a,s],p)=>{u.push(a,s-.22,-.29*a*a-.114*s*s+.028*Math.sin(p*1.62)),t.push(.71+.17*s,.79+.16*s,.6+.24*s),o.push(0,(p+1)%W.length+1,p+1)});const l=new c.BufferGeometry;l.setAttribute("position",new c.Float32BufferAttribute(u,3)),l.setAttribute("color",new c.Float32BufferAttribute(t,3)),l.setIndex(o),l.computeVertexNormals();const r=new c.InstancedMesh(l,g,n.length),i=new c.Object3D,v=new c.Color;for(let a=0;a<n.length;a++){const s=n[a];i.position.copy(s.bud),i.rotation.set((f()-.52)*1.76,(f()-.5)*1.8,Math.PI-s.turn*.67+f()-.5),i.updateMatrix(),s.matrix=i.matrix.clone(),s.size=(.152+f()*.142)*(1-.33*s.tip),s.birth=.1+f()*.46;const p=s.tip*.038+.022*s.exposure;v.setHSL(.262-p+f()*.034,.395+f()*.208,.091+.081*f()+.054*s.tip+.045*s.exposure),r.setColorAt(a,v)}e.name="chateau:espalier"+d,r.name="chateau:vine leaves"+d;for(const a of[e,r])a.castShadow=a.receiveShadow=!0,y.add(a);let x;function w(a){if(x!==a&&(x=a,r.visible=a>.1,!!r.visible)){g.color.setRGB(.7+.145*a,.876,.69+.225*a);for(let s=0;s<n.length;s++){const{birth:p,size:b,matrix:P}=n[s],m=b*Math.max(.001,O(p,p+.3,a));i.scale.setScalar(m),r.setMatrixAt(s,i.matrix.copy(P).scale(i.scale))}r.instanceMatrix.needsUpdate=!0}}return w(1),r.computeBoundingSphere(),{setYear:w,dispose:()=>r.dispose()}}export{ee as carvedStone,oe as clayTiles,V as eastWing,_ as limestoneWall,te as terraceStone,le as trainVine,ae as valleyGlass};
