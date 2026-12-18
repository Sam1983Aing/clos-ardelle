import*as e from"three";function l(a,s,i){const t=new e.WebGLRenderTarget(384,240,{type:e.HalfFloatType,depthBuffer:!1,generateMipmaps:!0,minFilter:e.LinearMipmapLinearFilter}),o=new e.ShaderMaterial({uniforms:{sceneView:{value:i}},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 st; uniform sampler2D sceneView;
      void main(){
        vec3 c=vec3(0.);
        for(int i=0;i<32;++i){
          float a=float(i)*2.399963;
          vec2 p=vec2(cos(a),sin(a))*sqrt((float(i)+.5)/32.)*vec2(.006,.0095);
          c+=min(vec3(5.),texture2D(sceneView,st+p).rgb);
        }
        gl_FragColor=vec4(c/32.,1.);
      }`});return s.draw(a,o,t),o.dispose(),t}const n=`
  if(uMorning.w>.001 && vHW.z<-.724){
    float tall=1.-smoothstep(.365,.625,uFrame.w);
    float run=uFrame.x-vHW.x;
    float weight=uMorning.w*smoothstep(-.012,.082,run+.32*tall)
                 *smoothstep(.012,.075,vHW.y);
    if(weight>.001){
      float travel=max(.0,run+.35*tall);
      float height=vHW.y-uMorning.y-.011-.435*tall;
      float across=(height+run*.34)/(1.+travel*.51);
      float along=run-.29*height;
      float feather=.018+.041*travel;
      float pane=1.-smoothstep(.084,.105+feather,abs(across+.003));
      float rail=1.-smoothstep(.006,.017+feather*.66,abs(across+.019));
      float post=1.-smoothstep(.006,.026+feather,abs(along-.282+.22*tall));
      float opening=pane*(1.-.89*rail)*(1.-.55*post);
      vec2 field=vec2(along*9.,across*15.);
      float veil=h_vnoise(field+vec2(.63,3.36));
      float tint=h_vnoise(field*2.26+vec2(1.8,.32));
      float leaves=smoothstep(.39,.83,.73*veil+.27*tint);
      float broad=exp(-across*across*37.);
      float sunlit=opening*(.97-.67*leaves);
      float slit=(across-.032)/.021;
      float shaft=exp(-slit*slit)*(1.-.59*leaves);
      vec3 shade=outgoingLight*vec3(.84,.873,.935);
      float reach=smoothstep(.09,.28,along+.27*tall);
      vec3 light=vec3(1.,.826,.588)*((.71+.17*reach)*sunlit+(.29+.12*reach)*shaft+.099*broad);
      float fill=tall*smoothstep(.34,.47,vHW.y)*(1.-smoothstep(.60,1.34,shade.g));
      shade+=vec3(.394,.318,.235)*fill;
      outgoingLight=mix(outgoingLight,shade+light*(.91+.09*variation-.13*tall),weight);
    }
  }
  if(uFrame.z>0. && vHW.z<-.721 && vHW.x>uFrame.x-.24){
    vec2 q=vHW.xy-uFrame.xy;
    float lift=1.-smoothstep(-.004,.008,vHW.z+.729);
    float yTop=uFrame.w-vHW.y;
    float edge=min(min(q.x,q.y),yTop);
    float glow=smoothstep(-.105,.06,edge);
    vec3 sun=vec3(1.,.80,.52);
    float area=lift*uFrame.z;
    outgoingLight+=sun*(glow*.28)*area;
    if(edge>-.028&&area>0.){
      float bevel=smoothstep(-.019,.001,edge);
      float dark=1.-smoothstep(.003,.025,edge);
      float sill=1.-smoothstep(.025,.052,q.y);
      float face=smoothstep(-.007,.012,edge);
      vec3 stone=mix(vec3(.42,.31,.21),vec3(1.84,1.45,.99),sill);
      stone+=sun*(.54+.48*sill)*exp(-pow(abs(edge+.003)/.008,2.));
      stone*=.95+.15*variation;
      stone*=1.-.41*dark*face;
      outgoingLight=mix(outgoingLight,stone,area*bevel);
      float openSky=smoothstep(.016,.036,min(q.x,min(q.y-.006,yTop)));
      if(openSky>0.){
        vec2 view=vec2(.535,.034)+(q+vec2(.47-cameraPosition.x,.12-cameraPosition.y)*vec2(.14,.44))*vec2(1.28,2.72);
        view.x=.54+.44*tanh((view.x-.54)/.44);
        vec3 outside=textureLod(uVista,clamp(view,.01,.99),1.1).rgb;
        outside=outside*vec3(1.32,1.24,1.07)+vec3(.105,.092,.044);
        vec2 source=vHW.xy-uMorning.xy;
        float radius=length(source);
        outside+=sun*(.68*exp(-radius*7.)+2.65*exp(-radius*radius*720.));
        outside+=sun*(1.-smoothstep(.009,.023,radius))*3.6;
        outgoingLight=mix(outgoingLight,outside,openSky*area);
      }
    }
    float band=q.y-.84*q.x-.103;
    float shaft=exp(-band*band*190.)+.28*exp(-pow(abs(band-.074)/.015,2.));
    float side=smoothstep(-.24,.012,q.x)*(1.-smoothstep(.012,.09,q.x));
    outgoingLight+=sun*shaft*side*.58*area;
  }`;export{l as bakeVista,n as casement};
