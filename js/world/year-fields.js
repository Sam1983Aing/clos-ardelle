const o=`
float swath(vec2 p,float freq, float skew){
  vec2 q=p*freq;
  vec2 b=floor(q), d=fract(q)-.5;
  float v=0.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
    vec2 ij=vec2(i,j), id=mod(b+ij,freq);
    vec2 rel=d-ij-.65*(vec2(dice(id+8.),dice(id+6.1))-.5);
    float an=skew+4.*dice(id);
    vec2 uv=mat2(cos(an),sin(an),-sin(an),cos(an))*rel;
    float width=.016+.069*dice(id+.1);
    float bend=(.28*dice(id+.51)-.14)*uv.y*uv.y;
    float blade=(1.-smoothstep(width*.4,width,abs(uv.x+bend)))*(1.-smoothstep(.33,.78,abs(uv.y)));
    v=max(v,blade*(.32+.68*dice(id+5.)));
  }
  return v;
}
void main(){
  vec2 p=coord;
  float crop=cloud(p,5.), turf=cloud(p,47.), moss=cloud(p,139.);
  float s=swath(p,24.,1.5*crop)+.86*swath(p+.41,38.,1.2*crop)+.71*swath(p+.03,65.,1.5*crop);
  float fibre=grain(p,617.)+.58*grain(p,853.);
  float track=noiseT(p+.018*crop,vec2(11.,3.));
  float dirt=.29*crop+.31*turf+.3*moss+.19*fibre+.14*track;
  float thatch=s*(.42+.15*crop);
  gl_FragColor=vec4(.32+dirt+thatch,.45+.67*dirt+.43*s,1.-.14*abs(moss),.83+.09*turf);
}`,t=`
void main(){
  vec2 p=coord;
  float warp=cloud(p,3.);
  vec2 q=p+vec2(.029*warp,.004*grain(p,13.));
  float fibre=noiseT(q,vec2(83.,8.))+.67*noiseT(q,vec2(188.,16.));
  float split=1.-smoothstep(.003,.068,abs(noiseT(q,vec2(55.,5.))+.12*fibre));
  float pulp=cloud(p,118.);
  float brush=noiseT(q,vec2(521.,32.))+.76*noiseT(q,vec2(813.,76.));
  float rot=smoothstep(.14,.51,warp+.51*pulp);
  float n=.24*fibre+.21*brush-.31*split-.22*rot+.13*pulp;
  gl_FragColor=vec4(.55+n-.15*warp,.65+n-.09*rot,1.-.45*split,.74+.14*pulp+.08*rot);
}`,a=`
void main(){
  vec2 p=coord;
  float soil=cloud(p,6.), soot=cloud(p,44.), sand=grain(p,741.);
  vec2 q=p+.00047*sand+.0011*soot;
  float u=q.x*13.,v=q.y*8.;
  float y=fract(v), x=fract(u)-.5;
  vec2 tile=mod(floor(vec2(u,v)),vec2(13.,8.));
  float tint=dice(tile+20.35)-.5;
  float lip=1.-smoothstep(.009,.049+.01*soot,y);
  float a=abs(x)*2.;
  float neck=.46+.07*y;
  float ridge=sqrt(max(0.,1.-a*a/(neck*neck)));
  float trough=pow(max(0.,1.-a),2.)*1.6;
  float seam=1.-smoothstep(.005,.1,abs(a-neck));
  float h=.125+.25*y+.51*ridge+.23*trough-.065*lip;
  float salt=smoothstep(.13,.57,.56*soil+soot+.31*sand);
  float relief=soot*.1+.08*sand+.13*soil+.1*salt;
  float colour=.5+.47*tint+.26*ridge+relief-.35*lip-.24*seam;
  gl_FragColor=vec4(colour,h+.13*relief,1.-.47*lip-.3*seam-.085*salt,.71+.17*salt+.07*sand);
}`,e={rough_wood:{field:t,normal:3.3,lo:[.036,.025,.017],hi:[.526,.415,.284]},withered_grass:{field:o,normal:3.18,lo:[.045,.031,.014],hi:[.547,.426,.226],average:!0},clay_roof_tiles_02:{field:a,normal:4.46,lo:[.073,.027,.012],hi:[.661,.238,.102]}};export{e as yearFields};
