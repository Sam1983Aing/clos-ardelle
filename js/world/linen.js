const o={normal:1.69,limit:2048,field:`
  void main(){
    vec2 p=coord;
    vec2 tow=vec2(noiseT(p,vec2(113.,16.)),noiseT(p,vec2(19.,118.)));
    vec2 slub=vec2(noiseT(p,vec2(288.,27.)),noiseT(p,vec2(31.,237.)));
    vec2 loom=p*vec2(320.,288.)+.137*tow+.112*slub+.063*grain(p,677.);
    vec2 x=cos(loom*3.14159265);
    vec2 yarn=pow(abs(x),vec2(.76)-.18*slub);
    float face=smoothstep(-.16,.16,x.x*x.y);
    float arc=mix(yarn.y,yarn.x,face);
    float crossThread=mix(yarn.x,yarn.y,face);
    float contact=arc*.42+.58*max(arc,.71*crossThread);
    float neps=dot(slub,vec2(face,1.-face));
    float warp=sin(6.2831853*dot(p,vec2(473.,281.))+.83*slub.x);
    float weft=sin(6.2831853*dot(p,vec2(212.,-527.))+.88*slub.y);
    float fluff=grain(p,1019.);
    float loft=.23+.32*contact+.047*neps+.024*mix(weft,warp,face)+.064*fluff;
    gl_FragColor=vec4(1.,loft,1.,.933-.07*arc+.076*fluff+.033*neps);
  }`};export{o as linen};
