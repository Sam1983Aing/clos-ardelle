import*as m from"three";import{smoothstep as C}from"../util.js";import{drawGrandVin as P}from"./reserve-engraving.js";import{layPaper as S,fibreMask as E}from"./reserve-cotton.js";const w=[["1961","€1,200"],["1978","€780"],["1990","€460"]],b=["On the dining room door we mark","the first day of picking. Here we","keep one case of Grand Vin from","every harvest since 1961."];function R(){const d=document.createElement("canvas");d.width=440*3,d.height=562*3;const t=d.getContext("2d");t.scale(3,3);const i="#311b11",p="#651923",r="#936633";S(t);const l=getComputedStyle(document.documentElement),c=l.getPropertyValue("--estate-title")||'"Gambetta",Georgia,serif',v=l.getPropertyValue("--font-text")||'"Alpino",sans-serif',s=(e,a=r,n=.84)=>{t.strokeStyle=a,t.lineWidth=n,t.stroke(new Path2D(e))};function o(e,a,n,u,h=i,y=0,x="center",M=357){t.fillStyle=h,t.textAlign=x,t.font=u,t.letterSpacing=y+"px",b.includes(e)&&(t.lineWidth=.18,t.strokeStyle=h,t.strokeText(e,a,n,M)),t.fillText(e,a,n,M)}t.lineJoin="round",t.lineCap="round",t.strokeStyle=r;for(const e of[12.8,16.3])t.lineWidth=e<15?1.04:.53,t.strokeRect(e,e,440-2*e,562-2*e);for(const e of[18,422])for(const a of[18,544]){t.save(),t.translate(e,a),t.scale(e>220?-1:1,a>281?-1:1),s("M0 0Q12 10 22 6Q35 1 39 7Q41 12 36 12Q33 12 34 9Q35 8 36 9M3 3Q14 7 26 2",r,1.03),s("M0 0C9 11 7 15 5 24Q1 36 7 41Q12 45 13 40Q13 36 10 37Q8 37 9 39M3 2Q6 12 2 26",r,.82);const n="M11 11Q17 9 21 14L25 13L24 18L30 28L22 25L19 28L18 24Q9 22 11 11Z";t.fillStyle="#9a6e3644",t.fill(new Path2D(n)),s(n,r,.76),s("M4 4L28 26M15 14L21 15M16 17L15 21M18 17L23 18M19 19L20 23",r,.7),s("M16 8C21 10 28 6 29 15Q29 19 26 18M8 15C8 24 13 28 9 33",r,.62),t.restore()}o("CLOS ARDELLE",220,44,"500 15.85px "+v,i,3.2),o("La Réserve",220,98,"italic 400 57px "+c,p,-1.92),o("PRIVATE CELLAR   ·   GRAND VIN",220,126,"500 16px "+v,i,1.47),b.forEach((e,a)=>o(e,220,158+a*25.3,"400 22.4px "+c,i,-.22)),t.save(),t.translate(0,11),s("M43 246H191M249 246H397M197 246l4 -2 4 2 -4 2ZM235 246l4 -2 4 2 -4 2Z"),s("M220 245Q221 236 229 236",p,1.15),t.fillStyle=p,t.fill(new Path2D("M220 243Q211 245 209 236Q217 235 220 243Z"));for(const[e,a]of[[217,247],[223,247],[220,252.3]])t.beginPath(),t.arc(e,a,2.62,0,Math.PI*2),t.fill();t.restore(),P(t,99,274,247,c,v,w[0][0]),o("MILLÉSIME",166,298,"500 16.4px "+v,p,1.26,"left"),o("750 ML",388,298,"500 16.4px "+v,p,1.26,"right"),w.forEach(([e,a],n)=>{const u=357+n*65;o(e,166,u,"400 38px "+c,i,-.7,"left"),o(a,388,u,"400 29px "+c,p,-.15,"right"),n<2&&s("M166 "+(u+17)+"H388",r,.62)}),s("M166 511H388M166 514H388",r,.75);const g=new m.CanvasTexture(d);return g.anisotropy=4,g}function T(k){const f=document.createElement("aside");f.className="wsr",f.textContent="La Réserve. Private cellar. "+b.join(" ")+" Grand Vin per 750 ml bottle. "+w.map(([l,c])=>l+", "+c).join(". ")+".",f.hidden=!0,document.querySelector("#chai").append(f);const d=new m.Scene,t=new m.PerspectiveCamera(38,1,.1,20),i={stock:{value:null},rag:{value:null},phase:{value:0},turn:{value:0},alpha:{value:0}},p=new m.Mesh(new m.PlaneGeometry(1,562/440,48,34),new m.ShaderMaterial({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:i,vertexShader:`
      varying vec2 st;
      varying float light;
      uniform float phase,turn;
      void main(){
        st=uv;
        float v=uv.y;
        float x=0.,z=0.,tilt=0.;
        for(int j=0;j<20;j++){
          float a=(float(j)+.5)/20.;
          float f=.22-.40*v+.53*sin(a*5.5+phase-v*1.25)
                 +(.78+turn)*smoothstep(.66,1.,a)*pow(1.-v,2.);
          float w=(clamp(uv.x*20.-float(j),0.,1.)-.5)*.05;
          x+=w*cos(f); z+=w*sin(f);
          if(abs(uv.x-a)<.026)tilt=f;
        }
        float y=position.y+.016*sin(uv.x*5.+phase-.4*v);
        light=.975+.077*sin(tilt+.25)-.032*(1.-v);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(x,y,z,1.);
      }`,fragmentShader:`
      uniform sampler2D stock,rag;
      uniform float alpha;
      varying vec2 st;
      varying float light;
      float grain(vec2 p){return texture2D(rag,p).r-.5;}
      void main(){
        vec3 f=texture2D(rag,st).rgb;
        float pulp=grain(st*.047+vec2(.42,.62));
        float wash=grain(st*.012+vec2(.36,.87));
        float slub=grain(st*.18+.55);
        float tooth=f.r-.5;
        float age=1.-smoothstep(.48,.983,f.b);
        float fibre=tooth+.47*slub;
        float rough=.989+.14*fibre+.115*pulp+.073*wash;
        float edge=1.-smoothstep(.38,.65,f.b);
        vec2 d=vec2(1./880.,1./1124.);
        float relief=tooth-grain(st+d*vec2(.76,-.61));
        float slope=(light-.97)*1.8;
        float stipple=smoothstep(.15,.58,fibre-.57*wash);
        vec2 w=st+vec2(.4*tooth,.36*slub)*d;
        vec3 printColour=texture2D(stock,w).rgb;
        float density=1.-smoothstep(.24,.86,printColour.g);
        vec3 halo=texture2D(stock,st+d*vec2(1.+slub,.48-pulp)).rgb;
        float shade=max(0.,printColour.g-halo.g);
        float wick=smoothstep(.055,.5,shade)*smoothstep(.25,.54,.21+fibre);
        printColour=mix(printColour,halo,.16*wick);
        vec3 paper=printColour*light*rough;
        paper+=vec3(.048,.039,.031)*(1.+slope)*relief;
        paper-=vec3(.18,.241,.324)*age*(1.-edge)*(.79-1.04*pulp-.92*wash);
        paper-=vec3(.04,.064,.094)*stipple*(.63+age);
        float tide=smoothstep(.07,.26,.24-pulp-.39*slub-.34*wash)*age;
        paper-=vec3(.046,.052,.085)*tide;
        paper+=vec3(.09,.067,.041)*edge;
        paper+=vec3(.013,.008,.002)*(1.-density)*(1.+.78*pulp-.7*fibre);
        vec3 rgb=mix(paper,printColour*light+vec3(.086*fibre+.047*slub),density);
        gl_FragColor=vec4(rgb,f.g*alpha);
      }`}));d.add(p);const r=()=>{i.stock.value??=R(),i.rag.value??=E()};return window.addEventListener("load",()=>document.fonts.ready.then(()=>{window.requestIdleCallback?window.requestIdleCallback(r,{timeout:4e3}):setTimeout(r,350)}),{once:!0}),(l,c,v,s,o)=>{const g=C(5.448,5.49,c)*(1-C(5.581,5.62,c));if(!g){f.hidden||(f.hidden=!0);return}f.hidden&&(f.hidden=!1),r();const e=k.matches,a=e?0:v,n=e?0:1-g,u=s/o<.83,h=u?Math.min(s*.79,o*.446):Math.min(s*.39,o*.53),y=s*.061+h*.5,x=u?o*.905-h*.64:o*.535,M=o/(2*h*Math.tan(19*Math.PI/180));t.aspect=s/o,t.updateProjectionMatrix(),t.position.z=M,p.position.set((y-s/2)/h,(o/2-x)/h+.014*Math.sin(a*.81)-.18*n,0),p.rotation.set(.042+.031*Math.sin(a*.52)+n*.38,(u?0:.32)+.036*Math.sin(a*.43)-n*.46,.034+.014*Math.cos(a*.46)-n*.06),i.alpha.value=g,i.phase.value=.48*Math.sin(a*.69)+.52,i.turn.value=n*.62;const L=l.autoClear,Q=l.info.autoReset;l.autoClear=!1,l.info.autoReset=!1;try{l.render(d,t)}finally{l.autoClear=L,l.info.autoReset=Q}}}export{T as makeRegister};
