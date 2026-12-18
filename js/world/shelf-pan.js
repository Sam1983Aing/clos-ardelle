import*as c from"three";import{clamp as q,lerp as g,smoothstep as h,rng as C}from"../util.js";const E=.224,A=u=>57.29+(u-1.5)*E;function F(u){const d=q((u-6)/.034,0,3),x=Math.floor(d);return g(d,x+h(0,1,d-x),.8)}function L(u,d,x){const v=new c.Vector3,o=new c.Vector3;return(n,p,m,f,r,t,B)=>{const s=h(5.932,5.998,n)*(1-h(6.106,6.186,n));if(x.matches)return r;if(n>6.102&&n<6.282){const l=(n-6.102)/.18,V=h(.62,1,l),_=.12*l+.49*l*l*l;p.x=g(A(3)-.066+_+.056*l*l,p.x,V),m.x=g(A(3)+_-.056*l*l,m.x,V)}if(!s)return r;const i=F(n),e=i/3,y=1-h(.68,1.19,f),w=A(i),z=u+1.02,M=-91.235,a=1-h(380,560,innerHeight),P=g(.122,.098,y)+.017*a,R=.914-.044*Math.sin(e*Math.PI);v.set(w+.066*(1-2*e),z+.181,M+R),o.set(w,z+P,M),n>6.102&&(v.x=p.x,o.x=m.x),p.lerp(v,s),m.lerp(o,s);const j=.031+.001-.011*Math.cos(i*Math.PI);t.focus=g(t.focus,v.distanceTo(o)-j,s),t.fstop=g(t.fstop,2.52,s);const S=Math.sin(i*Math.PI),k=Math.max(.248+.034*y+.006*a,(.149+.015*S*S)/f),b=g(k/R,B.stacked?.866:.436,B.e);return d(r,{L:-b*f,R:b*f,T:b,B:-b},s)}}function T(u,d,x,v){const o=C(1911),n=202,p=[],m=[];for(let e=0;e<n;e++)p.push((o()-.5)*1.36,.015+o()*.485,-.135+o()*.45),m.push(o(),o(),o());const f=new c.BufferGeometry;f.setAttribute("position",new c.Float32BufferAttribute(p,3)),f.setAttribute("seed",new c.Float32BufferAttribute(m,3));const r=new c.ShaderMaterial({transparent:!0,depthWrite:!1,blending:c.AdditiveBlending,uniforms:{seconds:{value:0},gain:{value:0},height:{value:900}},vertexShader:`
      attribute vec3 seed;
      uniform float seconds, gain, height;
      varying vec2 glow;
      void main(){
        float phase=seed.x*6.2832;
        vec3 p=position;
        p.x+=.028*sin(.34*seconds+phase);
        p.z+=.022*cos(.29*seconds+9.*seed.y);
        p.y+=.034*cos((.17+.11*seed.y)*seconds+phase);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        float light=smoothstep(-.25,.22,p.x+.8*p.y)*(1.-smoothstep(.57,.87,p.x+.86*p.y));
        float falloff=smoothstep(.018,.058,p.y)*(1.-smoothstep(.32,.48,p.y));
        float flare=.07+.93*pow(.5+.5*sin(.67*seconds+37.*seed.z),3.);
        float fuzzy=smoothstep(.04,.32,abs(p.z));
        glow=vec2(falloff*(.16+.84*light)*gain*flare*(1.-.76*fuzzy),fuzzy);
        gl_Position=projectionMatrix*eye;
        float mm=height*projectionMatrix[1][1]*.0005/max(.35,-eye.z);
        gl_PointSize=clamp(mm*(.74+1.18*seed.z+2.*fuzzy),1.4,12.);
      }`,fragmentShader:`
      varying vec2 glow;
      void main(){
        vec2 q=gl_PointCoord*2.-1.;
        float r2=dot(q,q);
        float a=exp(-r2*mix(4.7,3.15,glow.y))*(1.-smoothstep(.64,1.,r2));
        gl_FragColor=vec4(1.,.79,.53,glow.x*a);
      }`}),t=new c.Points(f,r);t.name="shelf:motes",t.position.set(A(1.5),x,v),t.visible=!1,t.renderOrder=4,u.add(t);const B=new c.Vector2;t.onBeforeRender=e=>{r.uniforms.height.value=e.getDrawingBufferSize(B).y};let s=0,i=!1;return d.forEach(({b:e},y)=>{const w=e.glass.onBeforeRender;e.glass.onBeforeRender=(...z)=>{if(w(...z),!i)return;const M=e.studio.cards.length-1,a=e.glass.material.userData.shader?.uniforms.uCardP?.value[M];if(!a)return;const P=.43*s-y*.94;a.x+=.26*Math.sin(P),a.w*=.57+.43*Math.cos(P)}}),{update(e,y,w,z,M){const a=h(5.78,5.945,e)*(1-h(6.138,6.25,e));i=w&&!z&&!M&&a>0,t.visible=i,i&&(s=y,r.uniforms.seconds.value=s,r.uniforms.gain.value=1.15*a)},dispose(){r.dispose()}}}export{E as shelfGap,L as shelfLens,T as shelfLight,A as shelfX};
