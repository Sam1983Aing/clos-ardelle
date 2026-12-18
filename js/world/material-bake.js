import*as e from"three";const S="varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",_=`
varying vec2 coord;
float dice(vec2 p){
  vec3 h=fract(p.xyx*vec3(.1077,.1297,.1031));
  h+=dot(h,h.yzx+31.32);
  return fract((h.x+h.y)*h.z);
}
float noiseT(vec2 v,vec2 cells){
  vec2 q=v*cells,b=floor(q),u=fract(q);u=u*u*(3.-2.*u);
  vec2 j=mod(b,cells),k=mod(b+1.,cells);
  return mix(mix(dice(j),dice(vec2(k.x,j.y)),u.x),mix(dice(vec2(j.x,k.y)),dice(k),u.x),u.y)-.5;
}
float grain(vec2 p,float f){return noiseT(p,vec2(f));}
float cloud(vec2 p,float f){return grain(p,f)+.53*grain(p+.047,2.*f)+.28*grain(p+.271,4.*f)+.16*grain(p+.132,8.*f);}
`,D=`
void main(){
  vec2 p=coord;
  float coarse=cloud(p,5.);
  float abrasion=cloud(p,49.);
  float pits=grain(p,812.)+.64*grain(p,1610.);
  float pore=smoothstep(.29,.62,pits+.23*abrasion);
  vec2 q=p+vec2(.00091,.00122)*abrasion+.00034*vec2(pits,grain(p,639.));
  float bed=q.y*12., row=mod(floor(bed),12.);
  float count=5.+floor(2.*dice(vec2(row,33.)));
  float along=q.x*count+dice(vec2(row,7.));
  vec2 cell=vec2(mod(floor(along),count),row);
  float block=dice(cell+3.7)-.5;
  vec2 edge=(.5-abs(fract(vec2(along,bed))-.5))*vec2(3./count,.25);
  float joint=min(edge.x,edge.y);
  float chip=smoothstep(.14,.61,abrasion+.31*pits);
  float seam=1.-smoothstep(.0007,.0036+.004*chip,joint);
  float bevel=1.-smoothstep(.001,.008+.008*chip,joint);
  float vein=noiseT(p+coarse*.006,vec2(16.,102.))+.36*noiseT(p,vec2(64.,351.));
  float calcite=1.-smoothstep(.021,.079,abs(vein+.47*abrasion));
  float chalk=grain(p,312.)+.66*pits;
  float hue=.54+.148*block+.142*coarse+.122*abrasion+.086*vein+.065*chalk;
  float refl=hue+.053*calcite-.238*pore-.136*bevel-.138*seam;
  float h=.69+.069*block+.06*abrasion+.047*vein+.027*chalk-.118*pore-.243*bevel-.214*seam;
  gl_FragColor=vec4(refl,h,1.-.28*pore-.44*bevel-.13*seam,.68+.16*vein+.18*bevel+.21*pore+.08*chalk);
}`,F={Diffuse:"vec3 rgb=mix(lo,hi,v.r); gl_FragColor=vec4(rgb,1.);",nor_gl:`vec2 d=vec2(texture2D(field,coord-delta.xy).g-texture2D(field,coord+delta.xy).g,
    texture2D(field,coord-delta.yx).g-texture2D(field,coord+delta.yx).g);
    gl_FragColor=vec4(normalize(vec3(d*deep,1.))*.5+.5,1.);`,Rough:"gl_FragColor=vec4(vec3(v.a),1.);",AO:"gl_FragColor=vec4(vec3(v.b),1.);",arm:"gl_FragColor=vec4(v.b,v.a,0.,1.);",Displacement:"gl_FragColor=vec4(vec3(v.g),1.);"},w={Diffuse:"map",nor_gl:"normalMap",Rough:"roughnessMap",AO:"aoMap",arm:"armMap",Displacement:"dispMap"};function M(a,l,p,c,r){const i=window.__ardelleTex.timeGPU;if(i){const o=l.texture.type===e.HalfFloatType?new Uint16Array(4):new Uint8Array(4);a.readRenderTargetPixels(l,0,0,1,1,o)}window.__ardelleTex.bakes.push({id:p,timing:i?"gpu-fence":"submission",ms:+(performance.now()-c).toFixed(2),bytes:r})}function C({renderer:a,id:l,res:p,maps:c,repeat:r,maxAniso:i},o=null){const T=performance.now(),s=o?.limit||(p==="2k"?2048:1024),k=a.getRenderTarget(),x=new e.Scene,R=new e.Camera,d=new e.Mesh(new e.PlaneGeometry(2,2),null);d.frustumCulled=!1,x.add(d);let y=0,m;const u=new e.WebGLRenderTarget(s,s,{depthBuffer:!1,wrapS:e.RepeatWrapping,wrapT:e.RepeatWrapping});function g(f,n,t={}){d.material=new e.ShaderMaterial({vertexShader:S,fragmentShader:n,depthTest:!1,depthWrite:!1,uniforms:t}),a.setRenderTarget(f),a.render(x,R),d.material.dispose(),m=f}const b={map:null,normalMap:null,roughnessMap:null,aoMap:null,armMap:null,dispMap:null};try{g(u,_+(o?.field||D),{species:{value:o?.index||0}});const f={deep:{value:o?.normal??1.76},lo:{value:new e.Vector3(...o?.lo||[.154,.092,.052])},hi:{value:new e.Vector3(...o?.hi||[.791,.675,.51])},field:{value:u.texture},delta:{value:new e.Vector2(1/s,0)}};for(const n of new Set(c)){if(!w[n])continue;const t=new e.WebGLRenderTarget(s,s,{depthBuffer:!1,wrapS:e.RepeatWrapping,wrapT:e.RepeatWrapping,minFilter:e.LinearMipmapLinearFilter,magFilter:e.LinearFilter,generateMipmaps:!0,anisotropy:i,colorSpace:n==="Diffuse"?e.SRGBColorSpace:e.NoColorSpace});if(t.texture.name=l+"/"+n,r&&t.texture.repeat.set(r[0],r[1]??r[0]),g(t,"varying vec2 coord;uniform float deep;uniform vec3 lo,hi;uniform sampler2D field;uniform vec2 delta;void main(){vec4 v=texture2D(field,coord);"+(n==="arm"&&o?.ids?"gl_FragColor=vec4(.38+.62*smoothstep(.16,.61,v.g),v.a,v.b,1.);":F[n])+"}",f),n==="Diffuse"&&o?.average){const h=new e.WebGLRenderTarget(1,1,{depthBuffer:!1});g(h,"uniform sampler2D src; void main(){gl_FragColor=texture2D(src,vec2(0.5),15.0);}",{src:{value:t.texture}});const v=new Uint8Array(4);a.readRenderTargetPixels(h,0,0,1,1,v),t.texture.userData.avgLinear=[v[0]/255,v[1]/255,v[2]/255],a.setRenderTarget(t),h.dispose(),m=t}y+=Math.round(4*(s*s*4-1)/3),b[w[n]]=t.texture,t.texture.addEventListener("dispose",()=>t.dispose())}M(a,m,l,T,y)}finally{a.setRenderTarget(k),u.dispose(),d.geometry.dispose()}return b}function z({renderer:a,id:l}){const p=performance.now(),c=new e.Scene,r=new e.PMREMGenerator(a),i=new e.Mesh(new e.SphereGeometry(12,48,24),new e.ShaderMaterial({side:e.BackSide,vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      varying vec3 direction;
      float soft(float x,float width){return 1.-smoothstep(width-.011,width+.011,abs(x));}
      void main(){
        vec3 d=normalize(direction);
        vec2 p=d.zy/max(.001,-d.x);
        float z=mod(p.x+.3,.6)-.3;
        float arch=1.-smoothstep(.206,.217,length(vec2(z,max(p.y-.41,0.))));
        arch*=step(-.25,p.y)*step(abs(p.x),1.38)*step(d.x,0.);
        arch*=1.-.965*soft(z,.018);
        arch*=1.-.95*soft(p.y-.25,.022);
        vec3 room=mix(vec3(.48,.362,.25),vec3(.029,.024,.021),smoothstep(-.48,-.09,d.y));
        float facing=1.-smoothstep(.1,1.25,abs(p.x-.58));
        vec3 pane=mix(vec3(1.45,1.06,.86),vec3(6.13,6.28,6.29),smoothstep(-.12,.38,p.y));
        float open=soft(z-.114,.080)*step(.31,p.x)*step(p.x,.9);
        pane*=.60+.68*facing+.87*open;
        pane*=1.-.74*soft(p.y-.072,.012);
        pane+=vec3(1.4,1.,.68)*soft(p.y+.21,.025);
        room+=arch*pane;
        vec2 u=d.xy/max(.001,-d.z);
        room+=vec3(1.31,1.16,.85)*soft(u.x-.72,.135)*soft(u.y-.12,.68)*step(d.z,0.);
        room+=vec3(.21,.19,.17)*soft(d.x-.38,.18)*smoothstep(.22,.96,d.z);
        gl_FragColor=vec4(room,1.);
      }`}));c.add(i);try{const o=r.fromScene(c,.006,.01,30);return M(a,o,l,p,o.width*o.height*8),o.texture.addEventListener("dispose",()=>o.dispose()),o.texture}finally{r.dispose(),i.geometry.dispose(),i.material.dispose()}}export{C as bakeStone,M as finishBake,z as vaultedRoom};
