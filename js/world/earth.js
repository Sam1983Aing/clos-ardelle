const e=`
uniform float species;
vec3 chip(vec2 p,float n,float radius) {
  vec2 q=p*n, b=floor(q), f=fract(q);
  vec3 hit=vec3(0.);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 ij=vec2(x,y), cell=mod(ij+b,n);
    float seed=dice(cell+3.93);
    vec2 d=f-ij-.18-.64*vec2(dice(cell+10.1),dice(cell+23.3));
    float a=seed*6.283;
    d=mat2(cos(a),sin(a),-sin(a),cos(a))*d;
    d.y*=1.0+.84*dice(cell+6.3);
    float r=max(max(abs(d.x),abs(d.y)),max(abs(d.x*.83-d.y*.64),abs(d.x*.78+d.y*.84)));
    float rr=radius*(.22+.94*dice(cell+5.5));
    float h=(rr-r)/max(rr,.001);
    if(h>hit.x)hit=vec3(h,seed,d.y);
  }
  return hit;
}
void main(){
  vec2 p=coord;
  float bank=cloud(p,4.), grit=cloud(p,87.), fines=grain(p,917.)+.61*grain(p,1641.);
  float gouge=noiseT(p+vec2(.012,.0)*bank,vec2(98.,6.));
  float scratch=noiseT(p+.003*grit,vec2(439.,21.))+.47*gouge;
  float wet=cloud(p+bank*.027,11.);
  float shard=cloud(p+.07*wet,243.);
  float clod=cloud(p+.11*bank,29.);
  vec2 q=p+.005*grit+.00084*fines+.00121*shard;
  vec3 a=chip(q,19.,mix(.21,.41,species));
  vec3 b=chip(q.yx+.031,53.,mix(.26,.51,species));
  vec3 c=chip(q+.179,136.,.48);
  float teeth=grit+.41*fines;
  float flake=smoothstep(.12,.38,a.x+.12*teeth);
  float crush=smoothstep(.17,.48,b.x+.18*teeth)*(1.-flake);
  float sand=smoothstep(.16,.6,c.x+.16*fines)*(1.-flake-crush);
  float rim=smoothstep(.01,.16,max(a.x,b.x))*(1.-flake-crush);
  float detritus=shard+.73*fines+.54*grit;
  float vesicle=smoothstep(.24,.52,-detritus+.24*clod);
  float face=.12*wet+.14*bank+.17*grit+.153*fines+.093*scratch+.24*shard+.14*clod;
  float compressed=smoothstep(-.34,.21,wet*.9+bank*.49+.31*clod);
  float splits=(1.-smoothstep(.002,.036,abs(noiseT(p+.029*clod+.003*scratch,vec2(9.,11.)))))*smoothstep(.0,.35,grit*.38+wet);
  float v=.38+face*mix(.68,1.12,compressed)-.16*vesicle-.17*splits+.21*wet+.13*clod;
  float chips=flake+.76*crush+.44*sand;
  float h=.48+.18*grit+.154*fines+.12*scratch+.081*wet+.22*shard-.26*vesicle;
  float contrast=.37+.63*species;
  v+=contrast*( (.16+.23*a.y+.33*a.z-.31*face)*flake+(.11+.24*b.y-.38*face)*crush+.16*sand);
  v-=.21*rim;
  h=h*(.72+.23*compressed)-.095*splits;
  h+=.31*sqrt(a.x)+.18*sqrt(b.x)+.11*sand-.22*rim;
  gl_FragColor=vec4(v,h,1.-rim*.64,.92-.16*chips-.06*wet);
}`,o=`
vec3 bedding(vec2 p){
  const vec2 grid=vec2(13.,21.);
  vec2 q=p*grid, c=floor(q), t=fract(q);
  float a=4., b=4., tilt=0.;
  for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) {
    vec2 ij=vec2(i,j), id=mod(c+ij,grid);
    vec2 v=t-ij-.09-.82*vec2(dice(id+1.13),dice(id+7.16));
    v.x+=.29*v.y;
    float d=dot(v,v);
    if(d<a){b=a;a=d;tilt=dice(id+4.2)-.5;}else b=min(b,d);
  }
  return vec3(sqrt(b)-sqrt(a),tilt,sqrt(a));
}
vec2 shell(vec2 p,float powder){
  const vec2 grid=vec2(84.,58.);
  vec2 q=p*grid, cell=mod(floor(q),grid), t=fract(q)-.5;
  float k=dice(cell+62.7);
  float a=(dice(cell+39.)-.5)*1.92;
  t=mat2(cos(a),sin(a),-sin(a),cos(a))*t;
  float r=length(vec2(t.x,t.y*1.68))-mix(.145,.376,k)+.052*powder;
  float arc=smoothstep(-.08,.14,t.y+.16*t.x)*smoothstep(.79,.94,dice(cell));
  return arc*(1.-smoothstep(vec2(.006),vec2(.081),abs(vec2(r,r-.073))));
}
void main(){
  vec2 p=coord;
  float fault=cloud(p+vec2(.19,.77),5.);
  float silt=cloud(p,55.);
  float powder=grain(p,997.)+.52*grain(p,1591.);
  vec2 q=p+.032*vec2(fault,cloud(p+.26,4.))+.0035*silt+.00049*powder;
  float marl=noiseT(q,vec2(11.,23.))+.65*cloud(q,28.);
  float seam=noiseT(q+.015*marl,vec2(6.,19.))+.24*noiseT(q,vec2(21.,89.));
  float inclusions=cloud(q+.021*fault,148.);
  float lens=noiseT(q+.012*marl,vec2(47.,166.))+.72*noiseT(q,vec2(144.,321.));
  float rough=cloud(q,207.)+.72*powder;
  float scar=1.-smoothstep(.004,.026,abs(seam+.016*lens));
  float hard= smoothstep(.06,.4,marl+.13*inclusions);
  float cavity=smoothstep(.31,.58,rough*.69+.51*inclusions+.35*lens+.23*fault);
  float ridge=smoothstep(.21,.53,silt+.4*rough+.65*fault);
  float h=.12*fault+.14*marl+.13*hard-.18*ridge+.09*lens+.14*silt+.12*rough-.205*cavity;
  float chalk=(1.-smoothstep(.003,.016,abs(marl-.06*inclusions)))*.8;
  float split=scar*smoothstep(-.24,.03,fault+.32*lens);
  vec2 plane=p+.012*vec2(fault,marl)+.0016*silt+.00065*powder;
  vec3 flake=bedding(plane);
  float chipped=smoothstep(-.19,.31,.67*silt+.53*marl+.41*fault);
  float open=chipped*(1.-smoothstep(.002,.047,flake.x+.014*rough));
  float lip=chipped*(1.-smoothstep(.01,.081,abs(flake.x-.085+.033*lens)));
  vec2 fossil=shell(p+.00047*silt,powder)*smoothstep(-.4,.3,marl+.7*fault);
  float etch=smoothstep(.16,.43,lens+.46*silt+.24*fault);
  float voids=smoothstep(.16,.36,grain(q,316.)+.52*inclusions+.24*powder)*etch;
  float cleave=chipped*(.26*flake.y-.08*flake.z)-.34*open+.142*lip;
  float exposed=.087*etch-.26*voids+.47*fossil.x-.29*fossil.y;
  gl_FragColor=vec4(.53+.91*h+.063*inclusions-.25*split+.13*chalk+cleave+exposed,
    .57+.78*h-.16*split+.045*chalk+.82*cleave+.53*exposed,
    1.-.59*cavity-.29*open,.68+.22*cavity-.12*hard+.12*voids);
}`,t=`
uniform float species;
void main(){
  vec2 p=coord;
  float twist=cloud(p,4.);
  vec2 q=p+vec2(.073*twist+.008*cloud(p,21.),.016*grain(p,7.));
  float ridge=noiseT(q,vec2(22.,4.));
  float split=1.-smoothstep(.006,.115,abs(ridge+.23*noiseT(q,vec2(91.,14.))));
  float pith=smoothstep(.12,.46,noiseT(q,vec2(25.,6.))+.26*twist);
  float pores=smoothstep(.16,.36,noiseT(q,vec2(168.,71.))+.4*grain(p,215.));
  q.x+=.009*ridge;
  float stria=noiseT(q,vec2(63.,7.));
  float cord=noiseT(q+.005*stria,vec2(179.,19.));
  float hairs=noiseT(q,vec2(396.,38.))+.54*noiseT(q,vec2(733.,72.));
  float cells=cloud(p,144.), grainy=grain(p,728.);
  float furrow=smoothstep(.075,.38,stria+.64*cord+.21*cells);
  float cleft=1.-smoothstep(.003,.075,abs(stria+.25*cord+.052*grainy));
  float scar=smoothstep(.08,.44,hairs+.29*cells+species*.16*twist);
  float moss=smoothstep(.21,.58,twist+cells*.43);
  float lift=.11*twist+.24*hairs+.13*cells+.087*grainy+.15*scar+.21*moss+.24*pith-.25*split-.09*pores;
  gl_FragColor=vec4(.5+lift-.38*furrow-.38*cleft,.6+lift*.87-.38*furrow-.26*cleft,1.-.5*furrow,.64+.11*scar+.17*furrow+.14*pores+.13*split);
}`,l=`
void main(){
  vec2 p=coord;
  float t=cloud(p,6.), grit=cloud(p,72.), pits=grain(p,737.)+.63*grain(p,346.);
  vec2 q=p+vec2(.015*t+.003*grit,.011*cloud(p+.73,8.)+.0029*grit)+.00091*pits;
  float r=q.y*15., row=mod(floor(r),15.);
  float count=6.+floor(4.*dice(vec2(22.,row)));
  float x=q.x*count+dice(vec2(3.36,row));
  vec2 id=vec2(mod(floor(x),count),row);
  float tint=dice(id+67.17)-.5;
  vec2 edge=(.5-abs(fract(vec2(x,r))-.5))*vec2(1./count,.06666667);
  float d=min(edge.x,edge.y)-max(0.,.008-max(edge.x,edge.y)*.41);
  float cut=1.-smoothstep(.0002,.0036,d);
  float bevel=1.-smoothstep(.0001,.009+.006*grit,d);
  float lichen=smoothstep(.17,.55,t+.34*grit);
  float a=.12*t+.124*grit+.075*pits+.32*tint-.14*lichen;
  gl_FragColor=vec4(.61+a-.24*cut-.23*bevel,.69+.67*a-.23*cut-.35*bevel,1.-.75*cut,.79+.1*grit+.14*lichen);
}`,s={red_mud_stones:{field:e,index:0,normal:3.65,lo:[.037,.008,.004],hi:[.446,.152,.061],average:!0},dry_ground_rocks:{field:e,index:1,normal:3.92,lo:[.05,.021,.006],hi:[.566,.457,.311],average:!0},cliff_side:{field:o,normal:3.95,lo:[.023,.017,.011],hi:[.706,.642,.55]},bark_willow_02:{field:t,index:0,normal:3.8,lo:[.022,.013,.008],hi:[.376,.252,.172]},bark_willow:{field:t,index:1,normal:4.21,lo:[.027,.024,.018],hi:[.471,.393,.266]},stone_wall:{field:l,normal:3.13,lo:[.053,.039,.028],hi:[.764,.681,.522],average:!0}};export{s as earth};
