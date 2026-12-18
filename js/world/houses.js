const t=`
float head(float col,float row,float count){
  return col+.696*(dice(vec2(mod(col,count),row+41.))-.5);
}
void main(){
  vec2 p=coord;
  float lime=cloud(p,6.), shell=cloud(p,58.);
  float cut=cloud(p,23.);
  float sand=grain(p,461.)+.52*grain(p,918.);
  vec2 warp=vec2(cloud(p,16.),noiseT(p,vec2(12.,29.)));
  vec2 q=p+warp*vec2(.019,.014)+.0037*vec2(shell,cut)+.0019*sand;
  float y=q.y*18., pair=floor(y*.5);
  float split=.55+.90*dice(vec2(mod(pair,9.),1.4));
  float side=step(split,mod(y,2.)), row=mod(2.*pair+side,18.);
  float h=mix(split,2.-split,side)*6./18.;
  float v=(mod(y,2.)-side*split)*6./18.;
  float count=10.+floor(dice(vec2(row,11.2))*7.);
  float x=q.x*count+dice(vec2(row,57.));
  float col=floor(x);
  if(x<head(col,row,count)) col-=1.;
  else if(x>head(col+1.,row,count)) col+=1.;
  float left=head(col,row,count), right=head(col+1.,row,count);
  vec2 id=vec2(mod(col,count),row);
  float block=dice(id+2.71);
  if(h>.25 && block>.49){
    float bed=h*(.33+.34*dice(id+72.));
    if(v>bed){ v-=bed; h-=bed; block=dice(id+7.2); }
    else h=bed;
  }
  vec2 d=vec2(min(x-left,right-x)*6./count,min(v,h-v));
  float corner=.022+.093*dice(id+1.7);
  float edge=min(d.x,d.y)-.21*pow(max(0.,corner-abs(d.x-d.y)),2.)/corner;
  float chip=smoothstep(.08,.63,shell+.36*cut+.31*sand);
  float rag=smoothstep(.09,.51,cut+.67*shell-.53*lime);
  float bite=(.013+.012*block)*chip+.014*rag*(1.-block);
  edge+=.014*shell+.004*sand-bite;
  float joint=.0031+.0054*smoothstep(-.28,.42,cut+.37*lime);
  float face=smoothstep(joint,joint+.009,edge);
  float roll=smoothstep(.002,.033+.022*chip+.009*rag,edge);
  float pore=smoothstep(.28,.65,sand+.35*shell-.27*cut);
  float fossil=noiseT(q+.007*cut,vec2(66.,170.));
  float gouge=smoothstep(.27,.63,.6*cut+.6*shell+.41*fossil+.22*sand);
  float marble=cloud(p+.006*warp,12.);
  float bedding=.136*lime+.147*cut+.132*shell+.056*sand+.073*fossil+.135*marble;
  float pit=.121*pore+.121*gouge;
  float seam=noiseT(q+vec2(0.,.009*marble+.005*lime),vec2(38.,273.));
  float vein=smoothstep(.32,.6,seam+.33*cut+.21*shell);
  float iron=dice(vec2(row+11.,block*31.));
  float stone=.588+.391*(block-.5)+.9*bedding-pit-.16*vein;
  float height=.368+.019*sand+.038*cut+face*(.062+.071*block)+roll*(.137+.86*bedding-.81*pit-.046*vein);
  float pigment=mix(.568+.044*sand+.081*lime,stone,face)-.143*face*(1.-roll);
  float mineral=mix(.44,iron,face);
  gl_FragColor=vec4(pigment,height,mineral,.77+.12*(1.-face)+.087*sand+.076*pore);
}`,e=`
uniform float species;
void main(){
  vec2 p=coord;
  float age=cloud(p,4.);
  float trav=cloud(p,37.);
  float point=grain(p,374.)+.69*grain(p,827.)+.39*grain(p,1501.);
  vec2 q=p+vec2(.0051,.0047)*trav+.0012*point;
  float paving=step(.5,species), clay=step(1.5,species);
  float trim=step(2.5,species);
  float courses=mix(10.,mix(7.,9.,clay),paving);
  float y=q.y*courses;
  float pair=floor(y*.5);
  float between=1.+(dice(vec2(mod(pair,5.),13.71))-.5)*.48*(1.-paving);
  float r=mix(pair*2.+step(between,mod(y,2.)),floor(y),paving);
  float low=mix(pair*2.+between*mod(r,2.),r,paving);
  float high=mix(pair*2.+mix(between,2.,mod(r,2.)),r+1.,paving);
  float row=mod(r,courses);
  float count=mix(5.+floor(3.*dice(vec2(row,24.4))),mix(6.,9.,clay),paving);
  float x=q.x*count+mix(dice(vec2(row,7.23)),.04,clay);
  float col=mod(floor(x),count);
  float b=dice(vec2(col,row));
  vec2 edge=vec2(min(fract(x),1.-fract(x))/count,min(y-low,high-y)/courses);
  float cut=min(edge.x,edge.y);
  float spall=smoothstep(.15,.62,trav+.48*point);
  float grout=(1.-trim)*(1.-smoothstep(.0006,.00225+spall*.0026,cut));
  float bevel=(1.-trim)*(1.-smoothstep(.0009,.0047+spall*.006,cut));
  float pore=smoothstep(.32,.72,point+.18*trav+.14*age);
  float smear=noiseT(q+age*.012,vec2(21.,141.));
  float vein=1.-smoothstep(.015,.08,abs(smear+.16*trav));
  float peel=smoothstep(.06,.56,cloud(p+.006*age,15.)+.62*trav+.24*point);
  float pit=smoothstep(.24,.58,-point+.51*trav-.25*age);
  float coral=cloud(q+.007*trav,195.);
  float clast=cloud(q+.033*age,18.)+.38*trav;
  float fiss=1.-smoothstep(.01,.051,abs(clast+.12*smear));
  float shell=smoothstep(.074,.48,clast+.28*trav+.19*point);
  float lichen=smoothstep(.14,.52,.58*age+.42*trav+.26*point);
  float relief=.18*trav+.068*point+.17*smear-.19*pore+.065*coral-.13*pit-.16*peel;
  relief+=.21*shell+.13*clast-.052*fiss+.12*lichen;
  b=mix(b,.5,trim);
  relief*=1.2-.54*paving;
  float value=.546+.22*(b-.5)+.077*age+.04*vein+.8*relief-.17*lichen+.06*trim;
  value=mix(value-.084*bevel,.34+point*.12,grout);
  float h=.69+.082*(b-.5)+relief-.31*bevel-.195*grout;
  float number=(col+row*10.+1.)/255.;
  float ao=1.-.35*bevel-.225*pore-.3*grout;
  gl_FragColor=vec4(value,h,species<.5?number:ao,.66+.24*grout+.11*trav+.11*pore);
}`,a=`
void main(){
  vec2 p=coord;
  float wet=cloud(p,4.), trowel=noiseT(p+.011*wet,vec2(28.,64.));
  float sand=grain(p,498.)+.63*grain(p,903.);
  float crust=cloud(p,97.);
  float flake=smoothstep(.28,.68,wet+.53*crust+.18*sand);
  float chalk=.15*trowel+.14*crust+.097*sand;
  float v=.65+.18*wet+chalk-.23*flake;
  gl_FragColor=vec4(v,.6+chalk-.19*flake,1.-.12*flake,.89-.16*trowel);
}`,o=`
uniform float species;
void main(){
  vec2 p=coord;
  float streak=noiseT(p,vec2(17.,3.)), age=cloud(p,7.);
  float split=noiseT(p,vec2(97.,6.));
  float bark=noiseT(p,vec2(31.,3.));
  vec2 q=p+vec2(.012*age+.021*bark,.011*streak);
  float growth=q.x*172.+.53*noiseT(q,vec2(87.,4.));
  float ring=smoothstep(.64,.94,fract(growth))*(1.-smoothstep(.92,1.,fract(growth)));
  float fibre=noiseT(q,vec2(574.,11.))+.53*noiseT(q,vec2(1038.,28.));
  float rays=noiseT(q,vec2(42.,517.));
  float crack=smoothstep(.24,.46,split+.47*fibre)*smoothstep(-.09,.29,age);
  float vessel=smoothstep(.17,.47,fibre+.26*rays);
  float abrasion=cloud(p,94.);
  float nick=1.-smoothstep(.0001,.0019,abs(fract(p.x*9.+.011*abrasion)-.5)/9.);
  float scuff=smoothstep(.13,.51,age+.61*abrasion+.18*rays);
  float weather=.134*cloud(p,29.)+.17*abrasion+.09*grain(p,781.);
  float wear=.13*streak+.12*fibre+.065*rays+.16*age-.29*crack-.11*vessel-.094*ring;
  wear+=.16*scuff+weather;
  float peel=smoothstep(.22,.51,.76*abrasion+.24*fibre+.51*age+.15*split);
  float relief=wear*.63+.056*abrasion-.10*crack;
  float pigment=.414+wear;
  if(species<.5){
    float band=noiseT(q,vec2(74.,5.))+.44*noiseT(q,vec2(151.,6.));
    float fleck=smoothstep(.17,.42,rays+.21*band);
    pigment=.547+.182*streak+.26*band+.196*fibre-.20*ring+.08*fleck+.08*age-.22*vessel-.17*crack;
    relief=.063*band-.062*vessel-.053*ring+.041*fibre-.112*crack;
  }
  if(species>.5){
    pigment=mix(.66+.52*wear,.3+wear,peel)-.34*nick;
    relief+=.08*abrasion-.21*peel-.17*nick;
  }
  gl_FragColor=vec4(pigment,.59+relief,1.-.57*crack,.66+.28*vessel+.13*ring-.14*rays+.08*age);
}`,l={sandstone_blocks_05:{field:t,ids:!0,normal:2.57,lo:[.101,.078,.059],hi:[.86,.762,.634]},floor_tiles_02:{field:e,index:1,normal:3.41,lo:[.062,.048,.035],hi:[.706,.62,.48]},terracotta_floor_tiles:{field:e,index:2,normal:2.1,lo:[.073,.019,.012],hi:[.525,.19,.092]},beige_wall_001:{field:a,normal:3.01,lo:[.187,.133,.093],hi:[.91,.843,.677]},distressed_painted_planks:{field:o,normal:2.94,index:1,lo:[.061,.036,.014],hi:[.325,.387,.271],limit:512},oak_veneer_01:{field:o,normal:3.1,index:0,lo:[.038,.014,.007],hi:[.533,.326,.151]}};export{l as house};
