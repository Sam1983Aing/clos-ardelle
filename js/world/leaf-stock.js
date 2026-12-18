import*as l from"three";function b(){let t=1958;const a=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=document.createElement("canvas");r.width=r.height=1024;const e=r.getContext("2d"),i=e.createImageData(1024,1024);for(let s=0;s<i.data.length;s+=4){const n=128+95*(a()+a()-1);i.data[s]=i.data[s+1]=i.data[s+2]=n,i.data[s+3]=255}e.putImageData(i,0,0);for(let s=0;s<21e3;s++){const n=a()*1024,c=a()*1024,h=a()*14+1,o=(a()>.73?1.57:0)+Math.sin(n*.019+c*.008)*.18+(a()-.5)*.7;e.strokeStyle=a()>.52?"#ffffff50":"#1c120e3a",e.lineWidth=.35+a(),e.beginPath(),e.moveTo(n,c),e.lineTo(n+h*Math.cos(o),c+h*Math.sin(o)),e.stroke()}const f=new l.CanvasTexture(r);return f.wrapS=f.wrapT=l.RepeatWrapping,f}function q(t){const a=new l.Scene,r=new l.Camera,e={resolution:{value:new l.Vector2},size:{value:new l.Vector2},centre:{value:new l.Vector2},angles:{value:new l.Vector3},lens:{value:1400},ink:{value:1},phase:{value:0},lift:{value:0},unroll:{value:1},style:{value:0},crease:{value:0},fibre:{value:b()},shadowPass:{value:0}},i=new l.ShaderMaterial({side:l.DoubleSide,forceSinglePass:!0,uniforms:e,depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:`
      uniform vec2 resolution,size,centre;
      uniform vec3 angles;
      uniform float phase,lift,lens,style,crease,shadowPass,unroll;
      varying float curl;
      varying vec2 sheet;
      varying vec3 pos;
      mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
      void main(){
        sheet=vec2(uv.x,1.-uv.y);
        curl=0.;
        float rFold=0.;
        if(style==1. && unroll<1. && shadowPass<.5){
          float y=sheet.y;
          float arc=3.88;
          rFold=min(.047*size.x,(1.-unroll)*size.y/arc);
          curl=arc*clamp((y*36.-22.)/14.,0.,1.);
          sheet.y=unroll*min(1.,y*36./22.)+curl*rFold/size.y;
        }
        vec2 f=sheet-.5;
        vec3 q=vec3(f*size,0.);
        float w=min(size.x,size.y);
        if(shadowPass>.5){
          q.y-=(1.-unroll)*sheet.y*size.y;
          q.xy+=f*w*.43+vec2(.012,.045)*w;
          q.z=-16.;
        }else{
          float bend=sin(phase+f.y*2.8);
          q.z=w*(.019*cos(5.9*f.x+.44*bend)+.022*f.x*f.y+.008*sin(f.y*5.+phase));
          q.y+=w*(.011+lift*.034)*sin(f.x*5.+phase+.65*f.y);
          q.x+=w*.004*sin(f.y*4.+phase);
          if(style>2.5){
            float flex=sin(sheet.y*3.14159);
            q.xy=mix(size*f,q.xy,lift);
            q.z=q.z*(.12+.88*lift)+w*.115*lift*flex;
            q.y+=size.y*.055*lift*(.5-sheet.y);
          }
          if(style==1.){
            q.y+=rFold*(sin(curl)-curl);
            q.z+=rFold*(1.-cos(curl));
          }
          vec2 dir=normalize(vec2(style==2.?-.86:.82,1.));
          float s=style>.5?0.:max(0.,dot(f*size,dir)-dot(.5*size,abs(dir))+.173*w);
          float r=w*(.215+.031*bend-.084*lift);
          float phi=s/r;
          q.xy+=dir*(r*sin(phi)-s);
          q.z+=r*(1.-cos(phi));
        }
        pos=q;
        q.yz=rot(angles.x)*q.yz;
        q.xz=rot(-angles.y)*q.xz;
        q.xy=rot(angles.z)*q.xy;
        float depth=1.-q.z/lens;
        vec2 ndc=((centre*depth+q.xy)*2./resolution-depth)*vec2(1.,-1.);
        gl_Position=vec4(ndc,0.,depth);
      }`,fragmentShader:`
      uniform vec2 size;
      uniform sampler2D fibre;
      uniform float style,ink,crease,shadowPass,unroll;
      varying float curl;
      varying vec2 sheet;
      varying vec3 pos;
      float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.00584))));}
      float rand(float i){return fract(sin(i*19.528)*842.32);}
      float tear(float v,float seed){
        float i=floor(v), f=smoothstep(0.,1.,fract(v));
        return mix(rand(i+seed),rand(i+1.+seed),f);
      }
      void main(){
        vec2 d=min(sheet,1.-sheet);
        float w=min(size.x,size.y);
        if(shadowPass>.5){
          vec2 ext=.215*w-d*(size*vec2(1.,unroll)+.43*w);
          float e=length(max(ext,vec2(0.)))+min(0.,max(ext.x,ext.y));
          gl_FragColor=vec4(.104,.049,.015,ink*.29*(1.-smoothstep(-.095*w,.115*w,e)));
          return;
        }
        vec2 pt=sheet*size;
        float grain=texture2D(fibre,sheet*.97).r-.5;
        float tooth=hash(floor(pt*1.9))-.5;
        vec2 sides=d*size;
        float side=step(sides.x,sides.y);
        float v=mix(pt.x,pt.y,side);
        float k=step(.5,sheet.x)*side+step(.5,sheet.y)*(1.-side)+3.*side+style*10.;
        float raw=min(sides.x,sides.y);
        float rough=(.72*tear(v*.07,k)+.63*tear(v*.46,k+41.)+.34*tooth+.44*grain);
        float edge=raw-rough*(style==2.?1.55:.86);
        float a=smoothstep(.08,.83,edge);
        vec3 N=normalize(cross(dFdx(pos),dFdy(pos)));
        if(N.z<0.)N=-N;
        vec3 paper=style==0.?vec3(.974,.944,.855):style==1.?vec3(.957,.899,.787):
                   style==2.?vec3(.941,.853,.707):vec3(1.,.961,.87);
        float broad=texture2D(fibre,sheet*.044).r-.5;
        float laid=sin((pt.y+.5*broad)*2.68);
        float light=.981+.17*N.x-.14*N.y+.047*(1.-sheet.y)
                   +.14*grain+.037*tooth+.023*broad+.006*laid;
        light-=.057*(1.-smoothstep(0.,8.,edge));
        light+=.116*(1.-smoothstep(0.,1.62,edge));
        light-=.23*(1.-smoothstep(0.,1.3,edge))*step(.48,sheet.y);
        if(style>2.5){
          vec2 f=pt/512.;
          float pulp=texture2D(fibre,f*.14+.27).r-.5;
          float fleck=smoothstep(.16,.33,grain+.59*pulp);
          float wash=texture2D(fibre,f*.032+.14).r-.5;
          float border=1.-smoothstep(0.,w*.126,raw);
          float line=abs(mod(pt.x+.92*broad,26.)-13.);
          float wires=1.-smoothstep(.1,1.8,line);
          paper=vec3(.979,.937,.838)-vec3(.048,.089,.15)*clamp(.19+wash*1.23+.65*border+fleck,0.,1.);
          light+=.045*grain+.091*pulp+.016*wires+.011*laid-.042*border;
          light-=.024*(1.-sheet.y);
        }
        float line=abs(raw-w*.029);
        float rim=1.-smoothstep(.16,1.,line+.18*grain);
        if(style>2.5)rim+=.62*(1.-smoothstep(.07,.88,abs(raw-w*.037)));
        if(style==1. || style==2.){
          paper=vec3(.973,.914,.793);
          vec2 fibreUV=pt/473.;
          float pulp=texture2D(fibre,fibreUV*.18+.47).r-.5;
          float wash=texture2D(fibre,fibreUV*.024).r-.5;
          float fade=1.-smoothstep(0.,w*.13,raw);
          float chain=1.-smoothstep(0.,1.3,abs(mod(pt.x+1.1*broad,29.)-14.));
          float speck=smoothstep(.18,.36,grain+.45*pulp);
          light+=.082*grain+.098*pulp+.022*chain+.009*laid-.036*fade;
          paper-=vec3(.052,.10,.144)*clamp(.27-2.1*wash-1.5*broad+fade*.63+speck,0.,1.);
          rim+=.39*(1.-smoothstep(.10,.96,abs(raw-w*.038)));
          float r=min(size.x*.047,(1.-unroll)*size.y/3.88);
          float shadowGap=(unroll-sheet.y)*size.y;
          if(r>0.) {
            light-=.29*exp(-max(0.,shadowGap)/max(1.,r*.8));
            if(curl>0.){
              light=.84+.155*cos(curl-2.54)+.065*grain+.035*tooth
                    -.31*exp(-curl*2.6)+.095*exp(-pow(abs(curl-2.37)*2.,2.));
              rim*=1.-smoothstep(.26,1.1,curl);
            }
          }
        }
        vec3 rgb=mix(paper*light,vec3(.57,.397,.216),rim*.72);
        gl_FragColor=vec4(rgb,ink*a);
      }`}),f=new l.PlaneGeometry(1,1,40,36),s=new l.Mesh(f,i);return s.frustumCulled=!1,a.add(s),t.initTexture(e.fibre.value),t.compile(a,r),function(c,h,o,u,d,p,v,y,m,g){e.resolution.value.set(c,h),e.size.value.set(o.width,o.height),e.centre.value.set(o.x,o.y),e.angles.value.set(u,d,p),e.crease.value=o.crease,e.style.value=g,e.phase.value=v,e.lift.value=y,e.unroll.value=o.open??1,e.ink.value=m,e.lens.value=o.lens;const w=t.getRenderTarget(),x=t.autoClear,z=t.info.autoReset;t.autoClear=!1,t.info.autoReset=!1;try{t.setRenderTarget(null),e.shadowPass.value=1,t.render(a,r),e.shadowPass.value=0,t.render(a,r)}finally{t.setRenderTarget(w),t.autoClear=x,t.info.autoReset=z}}}export{q as makeStock};
