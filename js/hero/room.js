import{casement as I}from"./casement.js";import*as t from"three";import{RGBELoader as q}from"three/addons/loaders/RGBELoader.js";import{H_NOISE as F,H_BOTTLE as A,H_COOKIE as E}from"./glsl.js";const b=.3,L=-.2,W=.44,D={zi:b,ze:L,top:W,open:{li:-.068,le:-.22,ri:1.1,re:1.05},wallZ:b,sunDir:new t.Vector3(-.04,.42,-.9).normalize(),sunColor:new t.Color().setRGB(1,.84,.64,t.LinearSRGBColorSpace),sunI:7.2,aim:new t.Vector3(.1,.18,0),dist:4,angle:t.MathUtils.degToRad(12),fillDir:new t.Vector3(-.88,.28,.4).normalize(),fillColor:new t.Color().setRGB(.8,.88,1,t.LinearSRGBColorSpace),fillI:1.5,glassEnvYaw:2.98,glassEnvGain:.75};function j(p){const a=new Uint8Array(262144);for(let v=0;v<256;v++)for(let i=0;i<256;i++){const l=Math.hypot((i+.5)/256-.5,(v+.5)/256-.5)*2,r=Math.round(255*(1-Math.min(1,Math.max(0,(l-.86)/.12)))),g=(v*256+i)*4;a[g]=a[g+1]=a[g+2]=r,a[g+3]=255}const o=new t.DataTexture(a,256,256,t.RGBAFormat,t.UnsignedByteType);return o.colorSpace=t.NoColorSpace,o.generateMipmaps=!0,o.minFilter=t.LinearMipmapLinearFilter,o.magFilter=t.LinearFilter,o.needsUpdate=!0,o}const y={z:-7,x0:-7.5,x1:8.5,y0:-3.4,y1:4.6,W:2048,H:1024};function X(){const p=document.createElement("canvas");p.width=y.W,p.height=y.H;const e=p.getContext("2d"),a=c=>(c-y.x0)/(y.x1-y.x0)*y.W,o=c=>(y.y1-c)/(y.y1-y.y0)*y.H,v=e.createLinearGradient(0,o(3),0,o(0));v.addColorStop(0,"#bccbd9"),v.addColorStop(.6,"#e3ddcc"),v.addColorStop(1,"#efe2c6"),e.fillStyle=v,e.fillRect(0,0,y.W,y.H);const i=a(-1.6),l=o(3),r=e.createRadialGradient(i,l,10,i,l,y.W*.35);r.addColorStop(0,"rgba(255,248,230,0.95)"),r.addColorStop(.4,"rgba(255,238,205,0.35)"),r.addColorStop(1,"rgba(255,238,205,0)"),e.fillStyle=r,e.fillRect(0,0,y.W,y.H);const g=(c,x)=>{e.beginPath(),e.moveTo(a(y.x0),o(y.y0)),c.forEach(([M,_])=>e.lineTo(a(M),o(_))),e.lineTo(a(y.x1),o(y.y0)),e.closePath(),e.fillStyle=x,e.fill()},u=(c,x,M,_)=>{const B=[];for(let C=y.x0;C<=y.x1;C+=.1)B.push([C,c+x*Math.sin(C*M+_)+x*.4*Math.sin(C*M*2.7+_*2)]);return B};g(u(-.02,.1,.5,1),"#bcbab2"),g(u(-.24,.08,.8,2.3),"#a5a28e");const d=[];for(let c=y.x0;c<=y.x1;c+=.1){const x=c+1.6;d.push([c,-.5-.035*x*x-(x>0?.06*x:0)])}g(d,"#857c4c"),e.save(),e.beginPath(),e.moveTo(a(y.x0),o(y.y0)),d.forEach(([c,x])=>e.lineTo(a(c),o(x-.01))),e.lineTo(a(y.x1),o(y.y0)),e.closePath(),e.clip();for(let c=1;c<26;c++)e.strokeStyle=c%2?"rgba(190,176,104,0.22)":"rgba(64,66,34,0.18)",e.lineWidth=8+c*1.2+6*Math.sin(c*1.7),e.beginPath(),d.forEach(([x,M],_)=>{const B=M-c*.11-.002*c*c;_?e.lineTo(a(x),o(B)):e.moveTo(a(x),o(B))}),e.stroke();const w=e.createLinearGradient(0,o(-.9),0,o(-3.4));w.addColorStop(0,"rgba(70,72,40,0)"),w.addColorStop(1,"rgba(56,58,32,0.9)"),e.fillStyle=w,e.fillRect(0,o(-.9),y.W,y.H),e.restore();const s=-1.75,n=-.52;e.fillStyle="#c2b49a",e.fillRect(a(s-.42),o(n+.26),a(s+.34)-a(s-.42),o(n)-o(n+.26)),e.fillStyle="#cbbd9f",e.fillRect(a(s+.34),o(n+.17),a(s+.66)-a(s+.34),o(n)-o(n+.17)),e.fillStyle="#bdae94",e.fillRect(a(s-.33),o(n+.42),a(s-.16)-a(s-.33),o(n+.26)-o(n+.42)),e.fillStyle="#a5603f",e.beginPath(),e.moveTo(a(s-.47),o(n+.26)),e.lineTo(a(s-.04),o(n+.36)),e.lineTo(a(s+.39),o(n+.26)),e.closePath(),e.fill(),e.beginPath(),e.moveTo(a(s+.31),o(n+.17)),e.lineTo(a(s+.5),o(n+.24)),e.lineTo(a(s+.7),o(n+.17)),e.closePath(),e.fill(),e.beginPath(),e.moveTo(a(s-.36),o(n+.42)),e.lineTo(a(s-.245),o(n+.5)),e.lineTo(a(s-.13),o(n+.42)),e.closePath(),e.fill(),e.strokeStyle="rgba(255,220,170,0.95)",e.lineWidth=5,e.beginPath(),e.moveTo(a(s-.47),o(n+.26)),e.lineTo(a(s-.04),o(n+.36)),e.lineTo(a(s+.39),o(n+.26)),e.stroke(),e.fillStyle="rgba(92,84,72,0.55)";for(let c=0;c<5;c++)e.fillRect(a(s-.35+c*.14),o(n+.16),10,18);const h=(c,x)=>{e.fillStyle="#3f4633",e.beginPath(),e.ellipse(a(c),o(n+x/2-.02),13,(o(n)-o(n+x))/2,0,0,6.283),e.fill()};h(s-.6,.5),h(s-.72,.38),h(s+.85,.44),h(s+1.3,.3),h(s+2.2,.26);const z=e.createLinearGradient(0,o(.6),0,o(-.6));z.addColorStop(0,"rgba(240,230,205,0)"),z.addColorStop(.5,"rgba(240,230,205,0.25)"),z.addColorStop(1,"rgba(240,230,205,0)"),e.fillStyle=z,e.fillRect(0,0,y.W,y.H);const f=document.createElement("canvas");f.width=y.W,f.height=y.H;const m=f.getContext("2d");m.filter="blur(6px)",m.drawImage(p,0,0);const S=new t.CanvasTexture(f);return S.colorSpace=t.SRGBColorSpace,S.generateMipmaps=!0,S.minFilter=t.LinearMipmapLinearFilter,S}function $(p,e){const a=new t.ShaderMaterial({uniforms:Object.assign({uMap:{value:e},uGain:{value:1.55},uTexPerM:{value:y.W/(y.x1-y.x0)}},p),vertexShader:"varying vec2 vUv; varying float vX; void main(){ vUv = uv; vec4 mv = modelViewMatrix*vec4(position, 1.0); vX = -mv.z; gl_Position = projectionMatrix*mv; }",fragmentShader:`
      uniform sampler2D uMap; uniform float uGain; uniform float uTexPerM; uniform float uAp; uniform float uFocus; uniform float uPxPerRad;
      varying vec2 vUv; varying float vX;
      void main(){
        float c = uAp*abs(1.0/uFocus - 1.0/max(vX, 0.01));          
        float bias = log2(1.0 + 0.5*c*vX*uTexPerM);                   
        gl_FragColor = vec4(texture2D(uMap, vUv, bias).rgb*uGain, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),o=new t.Mesh(new t.PlaneGeometry(y.x1-y.x0,y.y1-y.y0),a);return o.position.set((y.x0+y.x1)/2,(y.y0+y.y1)/2,y.z),o}async function K(p){const e=await p.polyHDRI("old_room",{res:"2k"});if(e?.isTexture)return e;const a=await new q().loadAsync(e);a.colorSpace=t.LinearSRGBColorSpace;const o=new t.Scene,v=new t.Mesh(new t.SphereGeometry(10,96,48),new t.MeshBasicMaterial({map:a,side:t.BackSide,color:new t.Color().setRGB(D.glassEnvGain,D.glassEnvGain,D.glassEnvGain,t.LinearSRGBColorSpace)}));v.rotation.y=D.glassEnvYaw,o.add(v);const i=new t.PMREMGenerator(p.renderer),l=i.fromScene(o,0,.1,50);return i.dispose(),v.geometry.dispose(),v.material.dispose(),a.dispose(),l.texture}function U(p,e=D){const a=new t.Scene;a.background=new t.Color().setRGB(.035,.032,.03,t.LinearSRGBColorSpace);const o=(s,n,h)=>new t.Color().setRGB(s,n,h,t.LinearSRGBColorSpace),v=new t.Vector3(0,.15,0),i=(s,n,h,z,f)=>{const m=new t.Mesh(new t.PlaneGeometry(s,n),new t.MeshBasicMaterial({color:h,side:t.DoubleSide}));return m.position.copy(z).sub(v),f&&m.rotation.set(f[0],f[1],f[2]),a.add(m),m},l=e.open;i(b-L,W,o(.09,.085,.08),new t.Vector3((l.li+l.le)/2,W/2,(b+L)/2),[0,Math.PI/2,0]),i(b-L,W,o(.95,.8,.6),new t.Vector3((l.ri+l.re)/2,W/2,(b+L)/2),[0,Math.PI/2,0]),i(1.4,b-L,o(.07,.065,.06),new t.Vector3(.45,W,(b+L)/2),[Math.PI/2,0,0]),i(1.4,b-L,o(.55,.47,.36),new t.Vector3(.45,-.001,(b+L)/2),[Math.PI/2,0,0]);const r=e.outsideK??1;i(12,3,o(1.5*r,1.4*r,1.15*r),new t.Vector3(.5,-.5,-4),null),i(12,5,o(3*r,3.1*r,3.2*r),new t.Vector3(.5,3.2,-4),null),i(8,4,o(.06,.058,.055),new t.Vector3(0,.8,3),null),i(8,8,o(.05,.047,.044),new t.Vector3(0,2.4,1),[Math.PI/2,0,0]),i(8,4,o(.07,.065,.06),new t.Vector3(-2.2,.8,1.5),[0,Math.PI/2,0]),i(8,4,o(.07,.065,.06),new t.Vector3(2.4,.8,1.5),[0,Math.PI/2,0]),i(8,4,o(.08,.075,.07),new t.Vector3(0,.8,b+.001),null);const g=e.fillDir.clone().multiplyScalar(1.5).add(v),u=new t.Group;u.position.copy(g).sub(v),u.lookAt(new t.Vector3(0,0,0)),a.add(u);{const n=document.createElement("canvas");n.width=n.height=256;const h=n.getContext("2d");h.fillStyle="#000",h.fillRect(0,0,256,256),h.filter="blur(22px)",h.fillStyle="#fff",h.fillRect(256*.3,256*.14,256*.4,256*.72);const z=new t.CanvasTexture(n);z.colorSpace=t.NoColorSpace;const f=e.winK??1,m=new t.Mesh(new t.PlaneGeometry(1.4,2.1),new t.MeshBasicMaterial({map:z,color:o(19*f,20.5*f,23*f),side:t.DoubleSide}));u.add(m)}const d=new t.PMREMGenerator(p),w=d.fromScene(a,0,.01,20);return d.dispose(),a.traverse(s=>{s.isMesh&&(s.geometry.dispose(),s.material.dispose())}),w.texture}const Y=`
varying vec3 vHW;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uSunK;
uniform float uAp; uniform float uFocus; uniform float uPxPerRad;
uniform float uLightK; uniform float uSearch;
uniform float uSlab; uniform vec4 uOpen; uniform vec2 uOpenZ; uniform float uOpenTop;
uniform float uPool;   
uniform float uBLK;    
uniform float uPcssB;  
uniform float uNose;   
${F}
${A}
${E}
#ifdef H_POOL
vec3 h_pool(vec3 P, vec3 L){
  vec2 l = L.xz; float ll = max(dot(l, l), 1e-5);
  float s = -dot(P.xz, l)/ll;
  if (s <= 0.0) return vec3(0.0);
  vec2 c = P.xz + s*l;
  float b = length(c), y = P.y + s*L.y;
  if (y < 0.007 || y > uLevel) return vec3(0.0);
  float R = h_bottleR(y);
  if (b >= R) return vec3(0.0);
  if (y > uLabelBox.x && y < uLabelBox.y) {
    vec2 ln = l/sqrt(ll); float hh = sqrt(max(R*R - b*b, 0.0));
    vec2 eIn = c + ln*hh, eOut = c - ln*hh;
    float pIn = mod(atan(eIn.x, eIn.y) - uBotRot + 3.14159265, 6.2831853) - 3.14159265;
    float pOut = mod(atan(eOut.x, eOut.y) - uBotRot + 3.14159265, 6.2831853) - 3.14159265;
    if (abs(pIn) < uLabelBox.z || abs(pOut) < uLabelBox.z) return vec3(0.0);
  }
  float x = b/R, Ri = R - uWall;
  float chord = 2.0*sqrt(max(Ri*Ri - b*b, 0.0));
  vec3 Tw = exp(-uWineSigma*0.28*chord);
  float d = s*sqrt(ll);                                          
  float focus = exp(-pow(x/0.5, 2.0))*smoothstep(0.015, 0.05, d)*(1.0 - smoothstep(0.12, 0.40, d));
  return Tw*focus*smoothstep(R, R - 0.0015, b);
}
#endif
float h_coc(float x){ return uAp*abs(1.0/uFocus - 1.0/max(x, 0.01)); }   
const vec2 h_pd[16] = vec2[16](vec2(-0.94201624,-0.39906216), vec2(0.94558609,-0.76890725), vec2(-0.094184101,-0.92938870), vec2(0.34495938,0.29387760),
  vec2(-0.91588581,0.45771432), vec2(-0.81544232,-0.87912464), vec2(-0.38277543,0.27676845), vec2(0.97484398,0.75648379),
  vec2(0.44323325,-0.97511554), vec2(0.53742981,-0.47373420), vec2(-0.26496911,-0.41893023), vec2(0.79197514,0.19090188),
  vec2(-0.24188840,0.99706507), vec2(-0.81409955,0.91437590), vec2(0.19984126,0.78641367), vec2(0.14383161,-0.14100790));
float h_linz(float z){ return 2.5*6.0/(6.0 - z*(6.0 - 2.5)); }
vec2 h_dzduv = vec2(0.0);   
float h_pcss(sampler2D sm, vec2 size, float bias, vec4 sc, float extraUV){
  sc.xyz /= sc.w; sc.z += bias;
  if (sc.x < 0.0 || sc.x > 1.0 || sc.y < 0.0 || sc.y > 1.0 || sc.z > 1.0) return 1.0;
  float a = 6.2831853*h_ign(gl_FragCoord.xy);
  mat2 rot = mat2(cos(a), sin(a), -sin(a), cos(a));
  float zr = h_linz(sc.z), sum = 0.0, n = 0.0;
  for (int i = 0; i < 16; i++){
    vec2 o = rot*h_pd[i]*uSearch;
    float zb = unpackRGBAToDepth(texture2D(sm, sc.xy + o));
    if (zb < sc.z + dot(h_dzduv, o) - 0.0006*uPcssB) { sum += h_linz(zb); n += 1.0; }
  }
  if (n < 0.5) return 1.0;
  float pen = (zr - sum/n)*uLightK + extraUV;
  pen = clamp(pen, 1.2/size.x, 0.03);
  float s = 0.0;
  for (int i = 0; i < 16; i++){ vec2 o = rot*h_pd[i]*pen; s += step(sc.z + dot(h_dzduv, o) - 0.0004*uPcssB, unpackRGBAToDepth(texture2D(sm, sc.xy + o))); }
  return s/16.0;
}
`;function V({maps:p,repeat:e,offset:a,tint:o,sat:v,env:i,envI:l,U:r,slab:g,normalScale:u=1,glass:d=!1,pool:w=!1}){const s=h=>h?(h.repeat.set(e[0],e[1]),h.offset.set(a[0],a[1]),h):null,n=new t.MeshStandardMaterial({map:s(p.map),normalMap:s(p.normalMap),roughnessMap:s(p.roughnessMap),aoMap:s(p.aoMap),normalScale:new t.Vector2(u,u),roughness:1,metalness:0,envMap:i,envMapIntensity:l,aoMapIntensity:1.1,shadowSide:t.DoubleSide});return n.onBeforeCompile=h=>{Object.assign(h.uniforms,r,{uTint:{value:o},uSat:{value:v},uSlab:{value:g?1:0}}),d&&(h.defines.H_GLASS=""),w&&(h.defines.H_POOL=""),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vHW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vHW = (modelMatrix*vec4(transformed, 1.0)).xyz;`);let z=t.ShaderChunk.lights_fragment_begin.replace("texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy )","texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy, h_cookieBias )").replace("getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] )","h_pcss( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, vSpotLightCoord[ i ], h_blurUV )");d&&(z=z.replace("vSpotLightCoord[ i ], h_blurUV ) : 1.0;",`vSpotLightCoord[ i ], h_blurUV ) : 1.0;
		directLight.color *= h_glassT;   `)),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTint; uniform float uSat;`).replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
${Y}
${d?te:""}`).replace("#include <map_fragment>",`
        float h_x = vViewPosition.z;                                 
        float h_c = h_coc(h_x);                                    
        float h_field = (uSlab < 0.5 && vHW.z > uOpenZ.x - 0.004) ? 1.0 : 0.0;   
        h_c *= mix(1.0, 0.12, h_field);                            
        float h_bias = log2(1.0 + 0.5*h_c*uPxPerRad);              
        float h_cookieBias = log2(1.0 + 0.5*h_c*h_x/0.0013);
        float h_blurUV = 0.5*h_c*h_x*uSunK;                        
        #ifdef H_GLASS
          vec3 h_glassT = h_glassSun(vHW, uSunDir);
        #endif
        #if NUM_SPOT_LIGHT_COORDS > 0
        {
          vec3 h_sc = vSpotLightCoord[0].xyz/vSpotLightCoord[0].w;
          vec3 dx = dFdx(h_sc), dy = dFdy(h_sc);
          float det = dx.x*dy.y - dx.y*dy.x;
          if (abs(det) > 1e-12) h_dzduv = vec2(dy.y*dx.z - dx.y*dy.z, dx.x*dy.z - dy.x*dx.z)/det;
          h_dzduv *= min(1.0, 3.0/max(length(h_dzduv), 1e-6));
        }
        #endif
        #ifdef USE_MAP
          vec4 sampledDiffuseColor = texture2D( map, vMapUv, h_bias );
          vec3 h_alb = sampledDiffuseColor.rgb;
          h_alb = mix(vec3(dot(h_alb, vec3(0.2126, 0.7152, 0.0722))), h_alb, uSat)*uTint;
          vec2 h_q = uSlab > 0.5 ? vec2(vHW.x, vHW.z - vHW.y) : vHW.xy;
          float h_fw = length(fwidth(h_q))*1000.0;
          float h_pore = smoothstep(0.78, 0.95, h_vnoise(h_q*1400.0))*smoothstep(0.5, 0.15, h_fw);
          float h_fleck = smoothstep(0.86, 0.99, h_vnoise(h_q*260.0 + 4.0))*smoothstep(2.5, 0.8, h_fw);
          float h_sharp = 1.0 - smoothstep(1.2, 2.6, h_bias);       
          h_alb *= (1.0 - 0.16*h_pore*h_sharp)*(1.0 + 0.06*h_fleck*h_sharp);
          if (uSlab > 0.5) {
            float h_cloud = h_fbm(h_q*3.2 + 11.0), h_mot = h_fbm(h_q*18.0 + 3.0);
            h_alb *= 0.90 + 0.18*h_cloud + 0.09*(h_mot - 0.5);
            h_alb = mix(h_alb, h_alb*vec3(1.03, 1.0, 0.95), smoothstep(0.55, 0.8, h_cloud));
          }
          float h_lum = dot(h_alb, vec3(0.2126, 0.7152, 0.0722));
          h_alb = mix(h_alb, (0.62 + 0.45*(h_lum - 0.62))*vec3(1.05, 1.0, 0.92), 0.8*h_field);   
          diffuseColor.rgb *= h_alb;
        #endif`).replace("#include <roughnessmap_fragment>",t.ShaderChunk.roughnessmap_fragment.replace("texture2D( roughnessMap, vRoughnessMapUv )","texture2D( roughnessMap, vRoughnessMapUv, h_bias )")).replace("#include <normal_fragment_maps>",t.ShaderChunk.normal_fragment_maps.replace("texture2D( normalMap, vNormalMapUv )","texture2D( normalMap, vNormalMapUv, h_bias )")+`
        normal = normalize(mix(normal, nonPerturbedNormal, max(smoothstep(2.6, 5.5, h_bias), 0.8*h_field)));
        if (uSlab > 0.5) {
          vec2 hq = vec2(vHW.x, vHW.z - vHW.y);
          float hfw = length(fwidth(hq))*1000.0;
          float hh = (h_vnoise(hq*90.0) - 0.5)*0.00016 + (h_vnoise(hq*420.0) - 0.5)*0.00006*smoothstep(1.2, 0.4, hfw)
                   - smoothstep(0.78, 0.96, h_vnoise(hq*520.0 + 7.0))*0.00012*smoothstep(0.9, 0.3, hfw);
          vec3 sX = dFdx(-vViewPosition), sY = dFdy(-vViewPosition);
          vec3 R1 = cross(sY, normal), R2 = cross(normal, sX);
          float det = dot(sX, R1);
          normal = normalize(abs(det)*normal - sign(det)*(dFdx(hh)*R1 + dFdy(hh)*R2));
        }`).replace("#include <lights_fragment_begin>",z).replace("#include <aomap_fragment>",`
        #ifdef USE_AOMAP
          float ambientOcclusion = ( texture2D( aoMap, vAoMapUv, h_bias ).r - 1.0 ) * aoMapIntensity*mix(1.0, 0.35, h_field) + 1.0;
          reflectedLight.indirectDiffuse *= ambientOcclusion;
        #endif
        {
          vec4 bl = h_bottleLight(vHW, uSunDir);
          if (bl.a > 0.001 && dot(bl.rgb, vec3(1.0)) > 1e-4) {
            vec3 nW = inverseTransformDirection(normal, viewMatrix);
            float ndl = max(dot(nW, uSunDir), 0.0);
            reflectedLight.directDiffuse += uSunCol*h_cookie(vHW, h_cookieBias)*ndl*bl.rgb*bl.a*uBLK*BRDF_Lambert(material.diffuseColor);
          }
          #ifdef H_POOL
          {
            vec3 nW = inverseTransformDirection(normal, viewMatrix);
            reflectedLight.directDiffuse += uSunCol*h_cookie(vHW, h_cookieBias)*max(dot(nW, uSunDir), 0.0)*h_pool(vHW, uSunDir)*uPool*BRDF_Lambert(material.diffuseColor);
          }
          #endif
          float occ = 1.0;
          float tz = clamp((vHW.z - uOpenZ.y)/(uOpenZ.x - uOpenZ.y), 0.0, 1.0);
          float jl = mix(uOpen.y, uOpen.x, tz), jr = mix(uOpen.w, uOpen.z, tz);
          float inTun = step(uOpenZ.y - 0.02, vHW.z)*step(vHW.z, uOpenZ.x + 0.02);
          if (uSlab < 0.5) {
            occ *= vHW.y > 0.0 ? mix(0.5, 1.0, smoothstep(0.0, 0.07, vHW.y)) : 0.3 + 0.4*smoothstep(-0.08, -0.5, vHW.y);
            occ *= mix(1.0, mix(0.78, 1.0, tz), inTun);
            occ *= mix(1.0, mix(0.55, 1.0, smoothstep(0.0, 0.08, uOpenTop - vHW.y)), inTun);
          } else {
            occ *= mix(0.5, 1.0, smoothstep(0.0, 0.08, vHW.x - jl))*mix(0.5, 1.0, smoothstep(0.0, 0.08, jr - vHW.x));
            occ *= mix(0.65, 1.0, tz);
            #ifdef H_GLASS
            {
              vec2 rel = vHW.xz - uCorkA.xy;
              float al = dot(rel, uCorkA.zw), ac = abs(dot(rel, vec2(-uCorkA.w, uCorkA.z)));
              float dd = length(vec2(ac, max(abs(al) - uCorkH, 0.0)));
              occ *= mix(0.3, 1.0, smoothstep(0.0, 0.017, dd));
              reflectedLight.directDiffuse *= mix(0.25, 1.0, smoothstep(0.0, 0.0045, dd));
            }
            #endif
            float rb = length(vHW.xz);
            occ *= mix(0.3, 1.0, smoothstep(0.0305, 0.06, rb));
            reflectedLight.directDiffuse *= mix(0.55, 1.0, smoothstep(0.0302, 0.034, rb));
          }
          reflectedLight.indirectDiffuse *= occ;
          reflectedLight.indirectSpecular *= occ;
          if (uSlab > 0.5 && uNose > 0.0) {
            vec3 nWn = inverseTransformDirection(normal, viewMatrix);
            reflectedLight.indirectDiffuse += diffuseColor.rgb*vec3(1.0, 0.9, 0.78)*uNose*smoothstep(0.2, 0.8, nWn.z);
            float under = 1.0 - smoothstep(-0.01, 0.03, vHW.x - jl);
            reflectedLight.indirectDiffuse += diffuseColor.rgb*vec3(1.0, 0.92, 0.82)*uNose*0.55*under*smoothstep(0.5, 0.9, nWn.y);
          }
          if (h_field > 0.5) {
            float toOpen = smoothstep(-1.0, uOpen.x, vHW.x);
            float low = 1.0 - smoothstep(0.0, 0.9, vHW.y);
            reflectedLight.indirectDiffuse += diffuseColor.rgb*vec3(1.0, 0.93, 0.82)*(0.95 + 0.35*toOpen + 0.25*low);
          }
        }`)},n.customProgramCacheKey=()=>"ardelle-receiver-"+(g?"slab":"wall")+(d?"-glass":"")+(w?"-pool":""),n}function Z(p=D){const e=p.open,a=.005,o=[],v=[],i=[],l=(n,h,z,f)=>{const m=new t.Vector3().subVectors(h,n).cross(new t.Vector3().subVectors(f,n)).normalize(),S=Math.abs(m.x),c=Math.abs(m.y),x=Math.abs(m.z),M=_=>x>=S&&x>=c?[_.x,_.y]:S>=c?[_.z,_.y]:[_.x,_.z];for(const _ of[n,h,z,n,z,f])o.push(_.x,_.y,_.z),i.push(m.x,m.y,m.z),v.push(...M(_))},r=(n,h,z)=>new t.Vector3(n,h,z),g=-3,u=3.5,d=-1.2,w=2.4;l(r(g,d,b),r(e.li-a,d,b),r(e.li-a,w,b),r(g,w,b)),l(r(e.ri+a,d,b),r(u,d,b),r(u,w,b),r(e.ri+a,w,b)),l(r(e.li-a,W+a,b),r(e.ri+a,W+a,b),r(e.ri+a,w,b),r(e.li-a,w,b)),l(r(e.li-a,d,b),r(e.ri+a,d,b),r(e.ri+a,-.07,b),r(e.li-a,-.07,b)),l(r(e.li-a,0,b),r(e.li,0,b-a),r(e.li,W,b-a),r(e.li-a,W+a,b)),l(r(e.ri,0,b-a),r(e.ri+a,0,b),r(e.ri+a,W+a,b),r(e.ri,W,b-a)),l(r(e.li,W,b-a),r(e.ri,W,b-a),r(e.ri+a,W+a,b),r(e.li-a,W+a,b)),l(r(e.le,0,L),r(e.li,0,b-a),r(e.li,W,b-a),r(e.le,W,L)),l(r(e.ri,0,b-a),r(e.re,0,L),r(e.re,W,L),r(e.ri,W,b-a)),l(r(e.le,W,L),r(e.li,W,b-a),r(e.ri,W,b-a),r(e.re,W,L)),l(r(e.le-2,d,L),r(e.le-2,w,L),r(e.le,w,L),r(e.le,d,L)),l(r(e.re,d,L),r(e.re,w,L),r(e.re+2,w,L),r(e.re+2,d,L)),l(r(e.le,W,L),r(e.le,w,L),r(e.re,w,L),r(e.re,W,L));const s=new t.BufferGeometry;return s.setAttribute("position",new t.Float32BufferAttribute(o,3)),s.setAttribute("normal",new t.Float32BufferAttribute(i,3)),s.setAttribute("uv",new t.Float32BufferAttribute(v,2)),s}function J(p=D){const e=p.open,a=p.ledge,o=a?a.x0:e.li-.12,v=a?a.x1:e.ri+.12,i=Math.round(320*(v-o)/1.4),l=L-.035,r=b+(a?a.front:.035),g=.07,u=m=>{let S=Math.imul(m|0,374761393);return S=Math.imul(S^S>>>13,1274126177),((S^S>>>16)>>>0)/4294967296},d=m=>{const S=Math.floor(m),c=m-S,x=c*c*(3-2*c);return u(S)+(u(S+1)-u(S))*x},w=m=>{const S=Math.max(0,d(m*11+3.3)-.62)/.38,c=.006+.005*d(m*3.1)+.012*S*S+.002*d(m*40),x=.002*(d(m*1.7+8)-.5)+.001*(d(m*14)-.5),M=r+x,_=[[l,-.004]];for(let C=0;C<=8;C++)_.push([l+(M-c-l)*(C/8),6e-4*(d(m*2+C)-.5)]);for(let C=1;C<=7;C++){const P=C/7*Math.PI/2;_.push([M-c+c*Math.sin(P),-c+c*Math.cos(P)])}const B=.004;for(let C=1;C<=5;C++)_.push([M+7e-4*(d(m*6+C*3)-.5),-c-(g-c-B)*(C/5)]);for(let C=1;C<=4;C++){const P=C/4*Math.PI/2;_.push([M-B+B*Math.cos(P),-g+B-B*Math.sin(P)])}return _.push([b-.002,-g]),_},s=w(0).length,n=new Float32Array((i+1)*s*3),h=new Float32Array((i+1)*s*2);for(let m=0;m<=i;m++){const S=o+(v-o)*(m/i),c=w(S);let x=0;for(let M=0;M<s;M++){M>0&&(x+=Math.hypot(c[M][0]-c[M-1][0],c[M][1]-c[M-1][1]));const _=m*s+M;n[_*3]=S,n[_*3+1]=c[M][1],n[_*3+2]=c[M][0],h[_*2]=S,h[_*2+1]=-x}}const z=[];for(let m=0;m<i;m++)for(let S=0;S<s-1;S++){const c=m*s+S,x=(m+1)*s+S,M=c+1,_=x+1;z.push(c,M,x,x,M,_)}const f=new t.BufferGeometry;return f.setAttribute("position",new t.BufferAttribute(n,3)),f.setAttribute("uv",new t.BufferAttribute(h,2)),f.setIndex(z),f.computeVertexNormals(),f}const O=`
#include <packing>
uniform sampler2D uSunShadow; uniform mat4 uSunShadowMat;
float h_sunVis(vec3 P){
  vec4 sc = uSunShadowMat*vec4(P, 1.0); sc.xyz /= sc.w;
  if (sc.x < 0.0 || sc.x > 1.0 || sc.y < 0.0 || sc.y > 1.0 || sc.z > 1.0) return 0.0;
#ifdef H_VERTEX
  float d = unpackRGBAToDepth(textureLod(uSunShadow, sc.xy, 0.0));
#else
  float d = unpackRGBAToDepth(texture2D(uSunShadow, sc.xy));
#endif
  return step(sc.z - 0.0015, d);
}`;function Q(p){return new t.ShaderMaterial({uniforms:p,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`
      varying vec3 vW;
      uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uBeam; uniform float uTime;
      uniform vec3 uBoxMin; uniform vec3 uBoxMax;
      ${F}
      ${A}
      ${O}
      float hitCyl(vec3 ro, vec3 rd, float r, float y0, float y1){
        float a = dot(rd.xz, rd.xz), b = dot(ro.xz, rd.xz), c = dot(ro.xz, ro.xz) - r*r;
        float d = b*b - a*c; if (d < 0.0) return 1e9;
        float t = (-b - sqrt(d))/a; float y = ro.y + t*rd.y;
        return (t > 0.0 && y > y0 && y < y1) ? t : 1e9;
      }
      void main(){
        vec3 ro = cameraPosition, rd = normalize(vW - ro);
        vec3 inv = 1.0/rd, ta = (uBoxMin - ro)*inv, tb = (uBoxMax - ro)*inv;
        vec3 tmn = min(ta, tb), tmx = max(ta, tb);
        float tn = max(max(tmn.x, tmn.y), max(tmn.z, 0.0));
        float tf = min(min(tmx.x, tmx.y), tmx.z);
        float tBot = h_bottleHit(ro, rd);
        tf = min(tf, tBot);                                
        bool onBottle = tf >= tBot - 1e-4;                 
        if (tf <= tn) discard;
        const int N = 18;
        float dt = (tf - tn)/float(N), j = h_ign(gl_FragCoord.xy);
        float acc = 0.0;
        for (int i = 0; i < N; i++){
          vec3 P = ro + rd*(tn + (float(i) + j)*dt);
          if (P.y < 0.0) continue;
          float v = h_sunVis(P);
          if (v < 0.5) continue;
          float n = h_vnoise(vec2(P.x*6.0 + P.z*3.0 + uTime*0.015, P.y*5.0 - uTime*0.02));
          acc += 0.35 + 1.3*n*n;
        }
        float mu = dot(-rd, -uSunDir);                    
        float g = 0.6, ph = (1.0 - g*g)/pow(1.0 + g*g - 2.0*g*mu, 1.5);
        vec3 col = uSunCol*acc*dt*uBeam*(0.15 + 0.85*ph*0.25);
        if (onBottle) col *= 0.2;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,depthTest:!1,depthWrite:!1,side:t.BackSide,blending:t.AdditiveBlending})}function ee(p,e,a={}){const o=a.nf??26,v=a.nb??8,i=o+v+(a.spill??0),l=new Float32Array(i*3),r=new Float32Array(i*4),g=new Float32Array(i);let u=20261202;const d=()=>(u=u*1664525+1013904223>>>0,u/4294967296);for(let h=0;h<i;h++)l[h*3]=d(),l[h*3+1]=d(),l[h*3+2]=d(),r[h*4]=d(),r[h*4+1]=d(),r[h*4+2]=.35+.65*d(),r[h*4+3]=d(),g[h]=h<o?0:h<o+v?1:2+h%2;const w=new t.BufferGeometry;w.setAttribute("position",new t.BufferAttribute(l,3)),w.setAttribute("aux",new t.BufferAttribute(r,4)),w.setAttribute("kind",new t.BufferAttribute(g,1));const s=new t.ShaderMaterial({uniforms:Object.assign({},p,{uFrozen:{value:e?1:0},uFMin:{value:a.fMin||new t.Vector3(-.05,.02,.3)},uFSize:{value:a.fSize||new t.Vector3(.45,.28,.55)},uBMin:{value:a.bMin||new t.Vector3(-.15,.02,L+.02)},uBSize:{value:a.bSize||new t.Vector3(.75,.45,b-L+.05)},uGainF:{value:a.gainF??1.2},uGainB:{value:a.gainB??.35}}),defines:Object.assign({H_VERTEX:""},a.vis?{H_OWNVIS:""}:{},a.soft?{H_SOFTDUST:""}:{},a.sunlit?{H_SHAFT:""}:{}),vertexShader:`
      attribute vec4 aux; attribute float kind;
      uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uDust; uniform float uTime; uniform float uDpr;
      uniform float uAp; uniform float uFocus; uniform float uPxPerRad; uniform float uFrozen;
      uniform vec3 uFMin; uniform vec3 uFSize; uniform vec3 uBMin; uniform vec3 uBSize; uniform vec4 uBotNDC;
      uniform float uGainF; uniform float uGainB;
      #ifdef H_SHAFT
        uniform float uGlassX;
        uniform vec4 uMorning;
        vec3 spillPoint(float t, float tall, out float fall) {
          float phase = aux.x*6.283;
          fall = fract(position.y - t*(.008+.009*aux.y));
          float z = -.24+.56*position.z+.014*cos(t*.29+phase);
          float sway = .011*sin(t*.24+phase)+.004*cos(t*.43+aux.y*6.283);
          float y = fall-.5;
          if(kind < 2.5) {
            float side = position.x < .5 ? -1. : 1.;
            float height = .23+.224*y;
            float spread = .052+.073*abs(2.*position.x-1.)-.018*smoothstep(.20,.26,height);
            return vec3(side*spread+sway, height, z);
          }
          float x = mix(-.435+.323*position.x, -.126+.49*position.x, tall)+sway;
          return vec3(x, mix(.257+.26*x+.17*y, .658+.23*x+.296*y, tall), z);
        }
      #endif
      varying vec3 vC; varying float vSoft;
      #ifdef H_OWNVIS
      ${a.vis||""}
      #else
      ${O}
      #endif
      void main(){
        float t = uTime*(1.0 - uFrozen);
        vec3 drift = vec3(sin(t*0.045 + aux.x*6.28)*0.025 + t*0.003,
                          -t*(0.0012 + 0.0025*aux.y) + sin(t*0.06 + aux.z*6.28)*0.015,
                          cos(t*0.035 + aux.y*6.28)*0.02);
        vec3 mn = kind < 0.5 ? uFMin : uBMin, sz = kind < 0.5 ? uFSize : uBSize;
        vec3 p = mn + mod(sz*position + drift, sz);
        #ifdef H_SHAFT
          float aspect = projectionMatrix[1][1]/projectionMatrix[0][0];
          float tall = 1.-smoothstep(.79,1.02,aspect);
          float fall = 0.;
          if(kind > 1.5) p = spillPoint(t,tall,fall);
        #endif
        vec4 mv = modelViewMatrix*vec4(p, 1.0);
        gl_Position = projectionMatrix*mv;
        vec2 nd = gl_Position.xy/gl_Position.w;
        float x = -mv.z;
        float vis = h_sunVis(p);
        float mu = dot(normalize(-mv.xyz), (viewMatrix*vec4(-uSunDir, 0.0)).xyz);
        float g = 0.65, ph = (1.0 - g*g)/pow(1.0 + g*g - 2.0*g*mu, 1.5);
        float coc = uAp*abs(1.0/uFocus - 1.0/max(x, 0.02))*uPxPerRad;
        #ifdef H_SOFTDUST
        float core = (1.6 + 1.2*aux.w)*uDpr;                 
        coc = max(coc, (6.0 + 4.0*aux.w)*uDpr);
        #else
        float core = (5.0 + 2.5*aux.w)*uDpr;
        #endif
        float size = max(core, coc);
        vSoft = clamp((coc - core*0.6)/max(size, 0.001), 0.0, 1.0);
        float energy = (core*core)/(size*size);
        float gain = kind < 0.5 ? uGainF : uGainB;
        vC = uSunCol*vis*ph*energy*uDust*gain*aux.z;
        #ifdef H_SHAFT
          float edge, density;
          if(kind > 1.5) {
            float blur = smoothstep(.045,.325,abs(x-uFocus));
            size = (3.2+2.6*aux.w+9.*blur)*uDpr;
            vSoft = .28+.71*blur;
            edge = uMorning.w*smoothstep(0.,.135,min(fall,1.-fall));
            float glint = .73+.27*sin(aux.x*51.+t*(.38+.37*aux.y));
            density = glint*(1.-.69*blur)*(kind<2.5 ? 1.24 : .85)*(1.-.34*tall);
            float below = (uBotNDC.z-nd.y)/max(.001,uBotNDC.y*aspect);
            float radius = mix(.48,1.,smoothstep(1.42,2.75,below));
            float gapX = abs(nd.x-uBotNDC.x)-radius*uBotNDC.y;
            edge *= max(smoothstep(.016,.058,gapX),smoothstep(.2,.7,-below));
          } else {
            vec3 cycle=(p-mn)/sz;
            edge=smoothstep(.0,.11,min(min(cycle.x,1.-cycle.x),min(cycle.y,1.-cycle.y)));
            float lens=pow(aux.w,3.);
            size=(2.8+13.*lens)*uDpr;
            edge*=smoothstep(.03,.12,p.y)*(1.-smoothstep(.35,.42,p.y));
            density=(1.-.76*lens)*(.52+.48*sin(aux.x*51.+t*.64));
          }
          vec3 bowl=(modelViewMatrix*vec4(uGlassX,.108,.20,1.)).xyz;
          vec2 gap=(mv.xy*(-bowl.z/max(x,.01))-bowl.xy)/vec2(.044,.027);
          edge*=smoothstep(1.,1.62,length(gap));
          vC=vec3(1.,.82,.52)*uDust*gain*density*edge*aux.z;
        #endif
        gl_PointSize = max(size, 1.5);
        bool onGlass = kind < 1.5 && x < uBotNDC.w && abs(nd.x-uBotNDC.x) < uBotNDC.y+.04 && nd.y < uBotNDC.z;
        if (vis < .5 || onGlass) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      }`,fragmentShader:`
      varying vec3 vC; varying float vSoft;
      void main(){
        float r = length(gl_PointCoord - 0.5)*2.0;
        #ifdef H_SOFTDUST
        float sharp = exp(-r*r*3.2)*(1.0 - smoothstep(0.6, 1.0, r));   
        #else
        float sharp = exp(-r*r*4.0)*(1.0 - smoothstep(0.85, 1.0, r));
        #endif
        #ifdef H_SOFTDUST
        float bokeh = (1.0 - smoothstep(0.4, 1.0, r))*0.62;                 
        #else
        float bokeh = (1.0 - smoothstep(0.78, 1.0, r))*(0.8 + 0.2*smoothstep(0.5, 0.95, r))*0.55;
        #endif
        gl_FragColor = vec4(vC*mix(sharp, bokeh, vSoft), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,depthTest:!0,blending:t.AdditiveBlending}),n=new t.Points(w,s);return n.frustumCulled=!1,n.renderOrder=20,n}async function ce(p,{U:e,reduced:a,R:o=D,glassEnv:v=null,receiverGlass:i=!1}){const l=o.pool!=null,r=p.renderer,g=new t.Group;g.name="room";const u=U(r,o),d=v||await K(p).catch(()=>u),w=j(r),s=o.open;Object.assign(e,{uOpen:{value:new t.Vector4(s.li,s.le,s.ri,s.re)},uOpenZ:{value:new t.Vector2(b,L)},uOpenTop:{value:W},uSunShadow:{value:null},uSunShadowMat:{value:new t.Matrix4},uPool:{value:o.pool??1},uBLK:{value:o.bottleLightK??1},uPcssB:{value:o.pcssBias??1},uNose:{value:o.nose??0}});const n=new t.SpotLight(o.sunColor,o.sunI,0,o.angle,0,0);n.position.copy(o.aim).addScaledVector(o.sunDir,o.dist),n.target.position.copy(o.aim),n.map=w,n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.camera.near=2.5,n.shadow.camera.far=6,n.shadow.bias=-12e-5,n.shadow.normalBias=6e-4,g.add(n,n.target),n.updateMatrixWorld(!0),n.target.updateMatrixWorld(!0),n.shadow.updateMatrices(n),e.uSpotMat.value.copy(n.shadow.matrix),e.uSunShadowMat.value.copy(n.shadow.matrix),e.uCookie.value=w;const h=Math.tan(o.angle)*o.dist*2;e.uSunK.value=1/h,e.uLightK.value=Math.tan(t.MathUtils.degToRad(1.4))/h,e.uSearch.value=.022/h;const z=new t.DirectionalLight(o.fillColor,o.fillI);z.position.copy(o.fillDir).multiplyScalar(3),z.target.position.set(0,0,0),g.add(z,z.target);const f=["Diffuse","nor_gl","Rough","AO"],[m,S]=await Promise.all([p.polyTextures("sandstone_blocks_08",{res:"2k",maps:f}),p.polyTextures("sandstone_blocks_08",{res:"2k",maps:f})]),c=V({maps:m,repeat:[1/3,1/3],offset:[.3,.17],tint:new t.Vector3(1.48,1.44,1.38),sat:.34,env:u,envI:1.45,U:e,slab:!1,normalScale:1.5,glass:i,pool:l}),x=new t.Mesh(Z(o),c);x.receiveShadow=!0,x.castShadow=!0,g.add(x);const M=V({maps:S,repeat:[1/5.4,1/5.4],offset:[.53,.16],tint:new t.Vector3(1.34,1.29,1.22),sat:.4,env:u,envI:.75,U:e,slab:!0,normalScale:.8,glass:i,pool:l}),_=new t.Mesh(J(o),M);_.receiveShadow=!0,_.castShadow=!0,g.add(_);const B=X(),C=$(e,B);g.add(C);const P=new t.Vector3(s.li-.1,0,L),G=new t.Vector3(s.ri,W,.95);e.uBoxMin.value.copy(P),e.uBoxMax.value.copy(G);const N=new t.BoxGeometry(G.x-P.x,G.y-P.y,G.z-P.z),T=new t.Mesh(N,Q(e));T.position.copy(P).add(G).multiplyScalar(.5),T.frustumCulled=!1,T.renderOrder=10,g.add(T);const R=ee(e,a,o.dust||{});return g.add(R),{group:g,env:u,glassEnv:d,sun:n,fill:z,wall:x,slab:_,beam:T,dust:R,cookie:w,backdrop:C,wallMaps:Object.values(m).filter(Boolean),materials:[c,M,T.material,R.material,C.material],geometries:[x.geometry,_.geometry,N,R.geometry,C.geometry],textures:[w,u,d,B,...Object.values(m),...Object.values(S)].filter(Boolean)}}const te=`
uniform vec3 uWG;        
uniform vec4 uWGBowl;    
uniform vec3 uWGSigma;   
uniform vec2 uWGLens;    
uniform vec4 uCorkA;     
uniform float uCorkH;    
vec3 h_glassSun(vec3 P, vec3 L){
  vec3 C = uWG + vec3(0.0, uWGBowl.x, 0.0);
  vec3 sc = vec3(1.0/uWGBowl.y, 1.0/uWGBowl.z, 1.0/uWGBowl.y);
  vec3 o = (P - C)*sc, d = L*sc;
  float t = -dot(o, d)/max(dot(d, d), 1e-6);          
  if (t <= 0.0) return vec3(1.0);
  vec3 q = o + t*d;                                   
  float b = length(q);
  float lvl = (uWGBowl.w - uWGBowl.x)/uWGBowl.z;
  float pen = 0.0047*t/uWGBowl.y + 0.025;             
  float outside = smoothstep(1.0 - 3.0*pen, 1.0 + pen, b);   
  vec3 dn = normalize(d);
  float hc = sqrt(max(1.0 - b*b, 0.0));
  float fw = clamp((lvl - (q.y - hc*dn.y))/max(2.0*hc*dn.y, 0.02), 0.0, 1.0);
  fw = smoothstep(0.0, 1.0, fw);
  float chordW = 2.0*hc*uWGBowl.y*fw;                   
  vec3 Tw = exp(-uWGSigma*chordW);
  Tw = mix(vec3(dot(Tw, vec3(0.2126, 0.7152, 0.0722))), Tw, 0.45);   
  vec3 res = vec3(outside) + (1.0 - outside)*0.84*Tw;            
  float wineSh = (1.0 - outside)*fw;
  if (wineSh > 0.0) {
    float qc = 0.5*(lvl - 1.0);                                  
    float cres = exp(-(pow((q.y - qc)/0.42, 2.0) + pow(q.x/0.55, 2.0)))*smoothstep(0.2, 0.95, fw);
    res += wineSh*vec3(1.0, 0.44, 0.31)*cres*uWGLens.y*0.3;
  }
  res *= 1.0 - 0.3*exp(-pow((b - 1.0)/0.05, 2.0))*(1.0 - wineSh);
  {
    vec3 Ps = P - uWG;
    vec2 l = L.xz; float ll = max(dot(l, l), 1e-5);
    float ss = -dot(Ps.xz, l)/ll;
    float ys = Ps.y + ss*L.y;
    if (ss > 0.0 && ys > 0.006 && ys < 0.08) {
      float bs = length(Ps.xz + ss*l)/0.0034;
      float w = 1.0 + 0.0047*ss*sqrt(ll)/0.0034;
      float rod = exp(-pow(bs/w, 2.0));
      res *= 1.0 - 0.55*rod/w;
      res += vec3(1.0, 0.97, 0.92)*0.9*exp(-pow(bs/(0.25*w), 2.0))/w;
    }
  }
  return res;
}`,H={zc:-.72,rc:.009,x0:-4,x1:4,zFront:3.5,top:3.2};function ue(){const p=[];for(let l=H.zFront;l>H.zc;l-=.08)p.push([l,0]);for(let l=0;l<=24;l++){const r=l/24*Math.PI/2;p.push([H.zc-H.rc*Math.sin(r),H.rc*(1-Math.cos(r))])}for(let l=H.rc+.1;l<=H.top;l+=.2)p.push([H.zc-H.rc,l]);const e=4,a=[],o=[];for(let l=0;l<=e;l++){const r=H.x0+(H.x1-H.x0)*(l/e);for(const[g,u]of p)a.push(r,u,g)}const v=p.length;for(let l=0;l<e;l++)for(let r=0;r<v-1;r++){const g=l*v+r,u=(l+1)*v+r;o.push(g,u,g+1,u,u+1,g+1)}const i=new t.BufferGeometry;return i.setAttribute("position",new t.Float32BufferAttribute(a,3)),i.setIndex(o),i.computeVertexNormals(),i}function he(p,{env:e,color:a,stone:o}){const v=new t.MeshStandardMaterial({color:a,roughness:.9,metalness:0,envMap:e,envMapIntensity:1});return Object.assign(p,{uLimeColor:{value:o.map},uLimeNormal:{value:o.normalMap},uLimeRough:{value:o.roughnessMap},uLimeOcc:{value:o.aoMap}}),p.uCrystalLight={value:0},p.uHighBounce={value:0},p.uFrame={value:new t.Vector4},p.uVista={value:null},p.uGlassX={value:.24},v.onBeforeCompile=i=>{Object.assign(i.uniforms,p),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vHW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vHW = (modelMatrix*vec4(transformed, 1.0)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vHW;
        uniform vec3 uBoxC; uniform vec3 uBoxU; uniform vec3 uBoxV;     
        uniform float uRefl; uniform float uReflFade; uniform float uReflBlur;
        uniform sampler2D uMirror; uniform mat4 uMirrorMat; uniform float uMirrorOn;   
        uniform vec3 uGoboDir; uniform vec3 uGoboCol; uniform vec4 uGobo;   
        uniform float uTime; uniform float uLeaves; uniform float uCrystalLight, uHighBounce;
        uniform vec4 uFrame, uMorning; uniform sampler2D uVista; uniform float uGlassX;
        uniform sampler2D uLimeColor,uLimeNormal,uLimeRough,uLimeOcc;
        uniform float uAp,uFocus,uPxPerRad;
        ${F}
        ${A}
        float h_stone(vec2 q, float fw, out float fossil){
          float tooth = (h_gnoise(q*2200.0) - 0.5)*0.6 + (h_gnoise(q*5200.0 + 7.0) - 0.5)*0.4;
          tooth *= 1.0 - smoothstep(0.25, 0.9, fw*2.2);
          float pit = smoothstep(0.80, 0.95, h_vnoise(q*900.0 + 3.0))*(1.0 - smoothstep(0.3, 1.0, fw*1.4));
          vec2 c = q*120.0; vec2 ci = floor(c), cf = fract(c) - 0.5;
          float rnd = h_hash12(ci), rnd2 = h_hash12(ci + 17.0);
          float a = rnd2*6.2831853; vec2 d = mat2(cos(a), -sin(a), sin(a), cos(a))*cf;
          float arc = abs(length(d - vec2(0.0, 0.32)) - 0.30);
          fossil = step(0.86, rnd)*smoothstep(0.06, 0.02, arc)*smoothstep(0.35, 0.0, abs(d.x))*(1.0 - smoothstep(0.4, 1.2, fw*3.0));
          return (tooth*0.000035 - pit*0.00006 + fossil*0.00002);
        }
        float h_leaf(vec2 w, vec2 c, float s, float ang, float soft){
          vec2 d = w - c;
          d = mat2(cos(ang), -sin(ang), sin(ang), cos(ang))*d/s;
          float r = length(d), th = atan(d.x, -d.y);
          float R = 1.0 - 0.30*pow(0.5 - 0.5*cos(5.0*th), 1.6) - 0.35*exp(-pow((abs(th) - 3.14159)/0.35, 2.0));
          float leaf = 1.0 - smoothstep(R - soft, R + soft, r);
          float stem = (1.0 - smoothstep(0.02, 0.02 + soft*0.6, abs(d.x)))*step(d.y, -0.9)*step(-1.9, d.y);
          return max(leaf, stem*0.8);
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(clamp(honed+.128,.58,.98), clamp(.27+.28*(honed-.5)+.065*tooth.y,.21,.62), h_floor*(1.0 - smoothstep(0.5, 1.8, h_rb)));   `).replace("#include <map_fragment>",`#include <map_fragment>
        float h_rb=length(vHW.xz);
        float h_floor=1.-smoothstep(.0003,.008,vHW.y);
        vec2 stoneST=mix(vHW.xy/3.+vec2(.192,.049),vec2(vHW.x,-vHW.z)/2.65+vec2(.435,.468),h_floor);
        float focalDepth=max(.1,vViewPosition.z);
        float blurPixels=uAp*abs(1./uFocus-1./focalDepth)*uPxPerRad;
        float texSize=2048.;
        float lodBias=log2(1.+mix(.26,.04,h_floor)*blurPixels);
        float footprintL=log2(max(1.,texSize*max(length(dFdx(stoneST)),length(dFdy(stoneST)))));
        float mineralLevel=clamp(footprintL+lodBias-.68-.58*h_floor,0.,9.);
        vec3 mineral=textureLod(uLimeColor,stoneST,mineralLevel).rgb;
        float aoLime=textureLod(uLimeOcc,stoneST,mineralLevel).r;
        float honed=textureLod(uLimeRough,stoneST,mineralLevel).g;
        vec3 tooth=textureLod(uLimeNormal,stoneST,mineralLevel).xyz*2.-1.;
        vec3 cloudy=textureLod(uLimeColor,stoneST*.734+vec2(.59,.61),3.8).rgb;
        float value=dot(mineral,vec3(.21,.72,.07));
        float heightFalloff=1.-.82*smoothstep(.30,.51,vHW.y);
        float wallMask=smoothstep(-.22,.072,vHW.x)*heightFalloff;
        float relief=mix(mix(.11,.83,wallMask),.97,h_floor);
        float variation=clamp(value/.386,.51,1.49);
        float warmth=clamp((mineral.r-mineral.b)*.39-.061,-.08,.09);
        vec3 lime=vec3(1.014+warmth,.981,.93-warmth);
        lime*=mix(1.,variation,relief*mix(.62,.89,h_floor))*(1.+.23*(cloudy.g-.39));
        diffuseColor.rgb*=lime*mix(1.,aoLime,mix(.19,.38,wallMask));
        diffuseColor.rgb*=1.-.30*exp(-abs(vHW.z+.72)/.032)*exp(-vHW.y/.023);
        float underGlass=length(vHW.xz-vec2(uGlassX,.20));
        diffuseColor.rgb*=1.-.26*exp(-underGlass*underGlass/.0021)*h_floor;
        float sLobe=exp(-pow(abs(vHW.x+.159-.059*vHW.z)/.135,2.))*exp(-pow(abs(vHW.z+.28-.42*vHW.x)/.091,2.));
        diffuseColor.rgb*=1.-.54*h_floor*sLobe;
        float stemTrace=exp(-abs(vHW.x-uGlassX+.06*(vHW.z-.2))/.006)*smoothstep(.20,.246,vHW.z);
        diffuseColor.rgb*=1.-h_floor*stemTrace*.27;
        float textureWeight=1.-smoothstep(4.,15.,blurPixels);
        `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec3 nx=vec3(1.,0.,0.),ny=mix(vec3(0.,1.,0.),vec3(0.,0.,-1.),h_floor);
        vec3 texNormal=mat3(viewMatrix)*(nx*tooth.x+ny*tooth.y);
        normal=normalize(normal+texNormal*mix(.34,.32,h_floor)*textureWeight*relief);`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        {
          vec3 sh = vec3(1.0);
          vec3 L0 = normalize(uBoxC - vHW);
          vec2 l0 = L0.xz; float s0 = -dot(vHW.xz, l0)/max(dot(l0, l0), 1e-5);
          float b0 = length(vHW.xz + s0*l0);
          float reach = 0.045 + s0*length(l0)*(length(uBoxU) + length(uBoxV))/max(distance(uBoxC, vHW), 0.1);
          if (s0 > 0.0 && b0 < reach) {
            sh = vec3(0.0);
            float j = h_ign(gl_FragCoord.xy);
            for (int i = 0; i < 12; i++){
              float fi = float(i);
              vec2 s = vec2(mod(fi, 3.0) + fract(j + fi*0.618), floor(fi/3.0) + fract(j*1.7 + fi*0.382))/vec2(3.0, 4.0)*2.0 - 1.0;
              vec3 Lp = uBoxC + uBoxU*s.x + uBoxV*s.y;
              vec4 bl = h_bottleLight(vHW, normalize(Lp - vHW));
              sh += mix(vec3(1.0), bl.rgb, bl.a);
            }
            sh /= 12.0;
          }
          vec3 windowVis = h_sunThrough(vHW, normalize(vec3(-1.22, 0.50, -0.42) - vHW));
          sh = mix(sh, windowVis, 0.28);
          reflectedLight.directDiffuse *= sh;
          reflectedLight.directSpecular *= sh;
          float rb = length(vHW.xz);
          float R0 = h_bottleR(0.004);
          float occ = mix(0.22, 1.0, smoothstep(R0 - 0.001, R0 + 0.045, rb))*mix(0.6, 1.0, smoothstep(R0, R0 + 0.006, rb));
          occ = mix(1.0, occ, 1.0 - smoothstep(0.0, 0.03, vHW.y));
          reflectedLight.indirectDiffuse *= occ;
          reflectedLight.indirectSpecular *= occ;
          reflectedLight.directDiffuse *= mix(0.55, 1.0, smoothstep(R0, R0 + 0.004, rb));
          float h_contact = mix(0.12, 1.0, smoothstep(R0 - 0.0015, R0 + 0.005, rb))*mix(0.75, 1.0, smoothstep(R0, R0 + 0.025, rb));   
          {
            vec3 Lg = normalize(uGoboDir);
            vec3 gx = normalize(vec3(Lg.z, 0.0, -Lg.x)), gy = cross(Lg, gx);
            vec2 w = vec2(dot(vHW, gx), dot(vHW, gy)) - uGobo.xy;
            vec2 aw = abs(w);
            float sf = 0.013 + 0.014*max(0.0, -vHW.z);                       
            float frame = smoothstep(uGobo.z + sf, uGobo.z - sf, aw.x)*smoothstep(uGobo.w + sf, uGobo.w - sf, aw.y);
            float bars = smoothstep(0.006, 0.006 + 1.4*sf, aw.x)*smoothstep(0.005, 0.005 + 1.4*sf, abs(w.y - 0.38*uGobo.w));
            float lit = frame*bars;
            vec2 beamUV=vHW.xy+vec2(vHW.z*.6,vHW.z*.33);
            float branches=textureLod(uLimeRough,beamUV*.24+vec2(.38,.62)+vec2(sin(.29*uTime)*.001,0.),4.77).g;
            float foliage=textureLod(uLimeColor,beamUV*vec2(.125,.23)+vec2(.81,.34),5.88).r;
            lit*=mix(.16,.61,smoothstep(.628,.737,branches));
            float wash=exp(-pow(abs(vHW.x-.153+.54*vHW.y-.51*vHW.z)/.229,2.));
            float shadeTree=smoothstep(.448,.532,foliage);
            vec3 spill=vec3(.85,.79,.64)*wash*(.43+.57*shadeTree);
            float xx=vHW.x-.066-.59*(vHW.y-.24)+.275*(vHW.z+.729);
            float yy=vHW.y-.181+.18*(vHW.x-.14)+.06*(vHW.z+.729);
            float stripe=1.-smoothstep(.081,.166,abs(xx));
            stripe*=1.-.79*exp(-pow(abs(xx+.028)/.018,2.));
            stripe*=1.-.75*exp(-pow(abs(yy-.038)/.021,2.));
            float warmPatch=stripe*(.25+.89*shadeTree)*(.33+.87*smoothstep(.662,.713,branches));
            warmPatch*=smoothstep(-.14,.07,vHW.x);
            float floorSun=exp(-pow(abs(vHW.z+.11-.36*vHW.x)/.41,2.))*smoothstep(-.36,.08,vHW.x);
            float twigs=smoothstep(.62,.781,branches+tooth.x*.044);
            float sunArea=mix(warmPatch,floorSun*(.23+1.8*twigs),h_floor);
            vec3 paneLight=vec3(3.03,2.21,1.45)*sunArea*min(1.,uGoboCol.r*.26);
            reflectedLight.directDiffuse+=paneLight*sh*mix(.63,1.13,variation*.59);
            reflectedLight.indirectDiffuse+=spill*.28*sh*min(1.,uGoboCol.r*.23);
            if (lit > 0.001 && uLeaves > 0.0) {
              vec2 u = w/uGobo.zw;                                   
              float t = uTime*0.5;
              float lv = 0.0, sz = uGobo.w*0.34;
              lv = max(lv, h_leaf(w, vec2(-0.78, 0.86)*uGobo.zw + vec2(0.003*sin(t), 0.002*cos(t*0.8)), sz, 0.45, 0.08));
              lv = max(lv, h_leaf(w, vec2(0.05, 1.10)*uGobo.zw + vec2(0.002*sin(t*1.1 + 2.0), 0.0), sz*0.8, -0.15, 0.09));
              lv = max(lv, h_leaf(w, vec2(0.92, 0.70)*uGobo.zw + vec2(0.003*sin(t*0.9 + 4.0), 0.002*sin(t)), sz*0.7, -0.8, 0.085));
              lit *= 1.0 - 0.82*lv*uLeaves;
            }
            vec3 nWg = inverseTransformDirection(normal, viewMatrix);
            vec4 blg = h_bottleLight(vHW, Lg);
            reflectedLight.directDiffuse += uGoboCol*lit*max(dot(nWg, Lg), 0.0)*mix(vec3(1.0), blg.rgb, blg.a)*BRDF_Lambert(material.diffuseColor);
          }
          if (uMirrorOn > 0.5) {
            vec3 Vv = normalize(vHW - cameraPosition);
            vec3 rd = reflect(Vv, vec3(0.0, 1.0, 0.0));
            vec2 p2 = vHW.xz, d2 = rd.xz;
            float a2 = max(dot(d2, d2), 1e-6), b2 = dot(p2, d2);
            float dist = max(-b2/a2 - 0.03, 0.0) + 0.002;                      
            vec4 mc = uMirrorMat*vec4(vHW, 1.0); vec2 muv = mc.xy/mc.w;
            float inside = step(0.0, muv.x)*step(muv.x, 1.0)*step(0.0, muv.y)*step(muv.y, 1.0)*step(0.0, mc.w);
            float lod = clamp(log2(1.0 + uReflBlur*dist), 0.0, 7.0);
            vec4 mm = textureLod(uMirror, muv+tooth.xy*.008*textureWeight, lod+max(0.,honed-.47)*1.4);
            vec3 mcol = mm.rgb/max(mm.a, 1e-3);
            float F = 0.04 + 0.96*pow(1.0 - max(-Vv.y, 0.0), 5.0);
            float k = clamp(mm.a*F*uRefl*exp(-dist*uReflFade), 0.0, 0.92)*inside*(1.0 - smoothstep(0.0, 0.02, vHW.y));
            reflectedLight.directDiffuse *= 1.0 - k;
            reflectedLight.indirectDiffuse *= 1.0 - k;
            reflectedLight.directSpecular *= 1.0 - k;
            reflectedLight.indirectSpecular = reflectedLight.indirectSpecular*(1.0 - k) + mcol*k;
            if (uRefl > 4.0) { reflectedLight.directDiffuse = vec3(0.0); reflectedLight.directSpecular = vec3(0.0); reflectedLight.indirectSpecular = vec3(0.0); reflectedLight.indirectDiffuse = uRefl > 12.0 ? mcol : uRefl > 10.0 ? vec3(mm.a*0.5) : uRefl > 8.0 ? vec3(k*0.4, F*0.4, exp(-dist*uReflFade)*0.4) : uRefl > 6.0 ? textureLod(uMirror, muv, 0.0).rgb : vec3(fract(muv), mm.a)*3.0; }   
          }
          {
            if (uCrystalLight>0.0 && vHW.y<.001) {
              vec2 d=vHW.xz-vec2(uGlassX,.20);
              float r=length(d),x=dot(d,vec2(-.86,.51)),z=dot(d,vec2(.51,.86));
              float pen=exp(-pow(abs(z)/(.002+.19*abs(x)),2.))*smoothstep(-.006,.008,x)*(1.-smoothstep(.046,.18,x));
              float ring=exp(-pow(abs(r-.035)/.00175,2.));
              float sh=uCrystalLight*(.78*ring+.56*exp(-r*r/.0024)+.48*pen+.38*exp(-pow(abs(x-.111)/.055,2.))*exp(-pow(abs(z)/.048,2.)));
              float glint=exp(-pow(abs(r-.030)/.0018,2.))*(.45+.39*sin(atan(d.y,d.x)*3.));
              float w=length(vec2((x-.114)*.77,z*1.14));
              vec3 ruby=vec3(1.52,.018,.013)*exp(-w*w/.00061);
              ruby+=vec3(6.12,.085,.028)*exp(-pow(abs(z-.006*sin(x*29.))/.004,2.))*exp(-pow(abs(x-.108)/.059,2.));
              ruby+=vec3(1.47,.78,.38)*exp(-pow(abs(w-.042)/.0022,2.))*smoothstep(.052,.106,x);
              ruby+=vec3(.42,.37,.28)*exp(-pow(abs(w-.037)/.0033,2.))*smoothstep(.1,.15,x);
              reflectedLight.indirectSpecular+=uCrystalLight*(ruby+glint*vec3(.77,.689,.59));
              h_contact*=1.-min(.92,sh);
            }
            float shadeHigh=uHighBounce*smoothstep(.078,.181,vHW.y);
            if(shadeHigh>0.){
              float highPool=exp(-pow(abs(vHW.x-.27)/.73,2.));
              vec3 bounce=vec3(.82,.671,.486)*(1.04+highPool*.46+.075*variation);
              reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,bounce,shadeHigh);
              reflectedLight.directDiffuse*=1.-shadeHigh;
              reflectedLight.directSpecular*=1.-shadeHigh;
              reflectedLight.indirectSpecular*=1.-shadeHigh;
            }
            float hc = mix(1.0, h_contact, 1.0 - smoothstep(0.0, 0.01, vHW.y));
            reflectedLight.directDiffuse *= hc; reflectedLight.indirectDiffuse *= hc;
            reflectedLight.directSpecular *= hc; reflectedLight.indirectSpecular *= hc;
          }
        }`),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",I+`
#include <opaque_fragment>`)},v.customProgramCacheKey=()=>"ardelle-sweep-vista",v}import{WG as k,wineGlassProfile as oe}from"./stemware.js";function ae(){const{bowlC:p,a:e,b:a,level:o}=k,v=[],i=3e-4,l=(u,d)=>v.push(new t.Vector2(Math.max(0,u),d)),r=Math.asin((o-p)/a);for(let u=0;u<=30;u++){const d=-Math.PI/2+u/30*(r+Math.PI/2);l((e-i)*Math.cos(d),p+(a-i)*Math.sin(d))}const g=(e-i)*Math.cos(r);for(let u=1;u<=8;u++){const d=u/8;l(g-.0022*d,o+.0011*Math.pow(1-d,2.2))}return l(g*.5,o),l(0,o),v}function de({U:p,env:e,sunDir:a}){const o=new t.Group;o.name="wineglass";const v=new t.LatheGeometry(oe(t),128),i=new t.MeshPhysicalMaterial({color:0,roughness:.03,metalness:0,ior:1.5,specularIntensity:1,envMap:e,envMapIntensity:1,transparent:!0,depthWrite:!1});i.blending=t.CustomBlending,i.blendSrc=t.OneFactor,i.blendDst=t.OneMinusSrcAlphaFactor,i.blendSrcAlpha=t.OneFactor,i.blendDstAlpha=t.OneMinusSrcAlphaFactor,i.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
      {
        float h_nv = abs(dot(normal, normalize(vViewPosition)));
        gl_FragColor.a = clamp(0.035 + 0.55*pow(1.0 - h_nv, 3.0), 0.0, 0.7);
      }`)},i.customProgramCacheKey=()=>"ardelle-wineglass";const l=new t.Mesh(v,i);l.renderOrder=6,o.add(l);const r=new t.LatheGeometry(ae(),96),g=new t.Vector3(70,430,390),u=.01,d=new t.MeshPhysicalMaterial({color:16777215,roughness:0,metalness:0,transmission:1,ior:1.34,thickness:.05,attenuationColor:new t.Color().setRGB(Math.exp(-g.x*u),Math.exp(-g.y*u),Math.exp(-g.z*u),t.LinearSRGBColorSpace),attenuationDistance:u,specularIntensity:1,envMap:e,envMapIntensity:1});d.onBeforeCompile=n=>{n.uniforms.uBowl={value:new t.Vector4(k.bowlC,k.a,k.b,k.level)},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWL;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWL = transformed;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWL; uniform vec4 uBowl;`).replace("#include <transmission_fragment>",t.ShaderChunk.transmission_fragment.replace("material.thickness = thickness;",`
        {
          vec3 vv = normalize(cameraPosition - vWorldPosition);
          vec3 nn = inverseTransformDirection(normal, viewMatrix);
          vec3 D = refract(-vv, nn, 1.0/1.34); if (dot(D, D) < 0.5) D = -vv;
          D = normalize(transpose(mat3(modelMatrix))*D);
          vec3 s = vec3(1.0/uBowl.y, 1.0/uBowl.z, 1.0/uBowl.y);
          vec3 o = (vWL - vec3(0.0, uBowl.x, 0.0))*s, d = D*s;
          float A = dot(d, d), B = dot(o, d), Cc = dot(o, o) - 1.0;
          float t = (-B + sqrt(max(B*B - A*Cc, 0.0)))/A;
          if (D.y > 1e-4) t = min(t, (uBowl.w - vWL.y)/D.y);
          material.thickness = clamp(t, 0.0, 0.12);
        }`))},d.customProgramCacheKey=()=>"ardelle-wine-in-glass";const w=new t.Mesh(r,d);return w.renderOrder=5,o.add(w),Object.assign(p,{uWG:{value:new t.Vector3},uWGBowl:{value:new t.Vector4(k.bowlC,k.a,k.b,k.level)},uWGSigma:{value:g.clone()},uWGLens:{value:new t.Vector2(1.34*k.a/(2*.34),1)},uCorkA:{value:new t.Vector4(0,0,1,0)},uCorkH:{value:.0245}}),{group:o,glass:l,wine:w,place:(n,h)=>{o.position.set(n,0,h),p.uWG.value.set(n,0,h)},materials:[i,d],geometries:[v,r],textures:[]}}function re(){const a=document.createElement("canvas");a.width=1024,a.height=256;const o=a.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,1024,256);const v=(g,u,d,w,s)=>{o.save(),o.translate(u*1024,256/2),o.rotate(Math.PI/2),o.font=`500 ${d}px ${s||'Alpino, "Avenir Next", system-ui, sans-serif'}`,"letterSpacing"in o&&(o.letterSpacing=`${w}px`),o.textAlign="center",o.textBaseline="middle",o.fillStyle="#fff",o.fillText(g,0,0),o.restore()};v("CLOS ARDELLE",.235,21,5),v("2021",.282,25,4,"Boska, Georgia, serif"),o.fillStyle="#fff",o.fillRect(.205*1024,22,1.6,212),o.fillRect(.31*1024,22,1.6,212);const i=document.createElement("canvas");i.width=1024,i.height=256;const l=i.getContext("2d");l.filter="blur(0.8px)",l.drawImage(a,0,0);const r=new t.CanvasTexture(i);return r.colorSpace=t.NoColorSpace,r.wrapS=t.RepeatWrapping,r.generateMipmaps=!0,r.minFilter=t.LinearMipmapLinearFilter,r}function me({env:p}){const o=new t.CylinderGeometry(.0121,.0121,.049,96,12,!1),v=o.attributes.position;for(let u=0;u<v.count;u++){const d=v.getX(u),w=v.getY(u),s=v.getZ(u),n=Math.hypot(d,s),h=Math.abs(w)-(.049/2-.0012);if(h>0&&n>.0121-.0012){const z=1-.07*Math.sqrt(h/.0012);v.setX(u,d*z),v.setZ(u,s*z)}}o.computeVertexNormals();const i=re(),l=new t.MeshStandardMaterial({color:16777215,roughness:.92,metalness:0,envMap:p,envMapIntensity:.8});l.onBeforeCompile=u=>{u.uniforms.uPrint={value:i},u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCL = position;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCL; uniform sampler2D uPrint;
${F}
        float h_cork(vec3 q, out float pores){
          float ph = atan(q.x, q.z);
          vec2 s = vec2(ph*${(.0121*1e3).toFixed(2)}, q.y);                    
          float cells = h_vnoise(s*vec2(3.2, 3.2)) * 0.5 + h_vnoise(s*vec2(7.0, 7.0))*0.25;
          float len = h_vnoise(vec2(s.x*0.35, s.y*1.6) + 9.0);                 
          pores = smoothstep(0.78, 0.92, len)*smoothstep(0.35, 0.7, h_vnoise(s*vec2(0.9, 2.4) + 3.0));
          float spk = smoothstep(0.86, 0.97, h_vnoise(s*vec2(2.2, 2.6) + 21.0));
          pores = max(pores, spk);
          return cells;
        }`).replace("#include <map_fragment>",`#include <map_fragment>
        float h_pores;
        vec3 h_q = vCL*1000.0;
        float h_cells = h_cork(h_q, h_pores);
        float h_ang = atan(vCL.x, vCL.z);
        vec2 h_puv = vec2(fract(h_ang/6.2831853 + 0.5), vCL.y/${.049.toFixed(4)} + 0.5);
        float h_cap = step(${(.049/2-4e-4).toFixed(5)}, abs(vCL.y));
        float h_ink = texture2D(uPrint, h_puv).r*(1.0 - h_cap)*(0.75 + 0.25*h_vnoise(h_q.xy*3.0));
        vec3 h_ck = mix(vec3(0.52, 0.33, 0.17), vec3(0.66, 0.46, 0.27), h_cells);
        h_ck *= 1.0 - 0.55*h_pores;
        float h_stainEdge = -${(.049/2).toFixed(4)}*1000.0 + 2.2 + 2.6*h_fbm(vec2(h_ang*3.0, 1.7));
        float h_stain = smoothstep(h_stainEdge + 0.5, h_stainEdge - 0.4, h_q.y);
        h_ck = mix(h_ck, vec3(0.16, 0.02, 0.05)*(0.75 + 0.5*h_cells), h_stain*0.92);
        h_ck = mix(h_ck, vec3(0.12, 0.055, 0.03), h_ink*0.9);
        diffuseColor.rgb = h_ck*0.85;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(0.95, 0.55, h_stain*0.7);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          vec3 sX = dFdx(-vViewPosition), sY = dFdy(-vViewPosition);
          float hh = (h_cells - 0.5)*0.00008 - h_pores*0.00012;
          vec3 R1 = cross(sY, normal), R2 = cross(normal, sX);
          float det = dot(sX, R1);
          normal = normalize(abs(det)*normal - sign(det)*(dFdx(hh)*R1 + dFdy(hh)*R2));
        }`)},l.customProgramCacheKey=()=>"ardelle-cork";const r=new t.Mesh(o,l);r.castShadow=!0,r.receiveShadow=!0;const g=new t.Group;return g.name="cork",r.rotation.set(0,0,Math.PI/2),r.rotateY(-Math.PI/2+.25*2*Math.PI-Math.PI),r.position.y=.0121,g.add(r),{group:g,cork:r,materials:[l],geometries:[o],textures:[i]}}function ne(){const e=document.createElement("canvas");e.width=e.height=256;const a=e.getContext("2d");a.fillStyle="#000",a.fillRect(0,0,256,256),a.strokeStyle="#fff",a.lineWidth=3,a.beginPath(),a.arc(256/2,256/2,256*.4,0,6.283),a.stroke(),a.lineWidth=1.5,a.beginPath(),a.arc(256/2,256/2,256*.36,0,6.283),a.stroke(),a.fillStyle="#fff",a.textAlign="center",a.textBaseline="middle",a.font="400 58px Boska, Georgia, serif",a.fillText("CA",256/2,256/2+3);const o=new t.CanvasTexture(e);return o.colorSpace=t.NoColorSpace,o.generateMipmaps=!0,o.minFilter=t.LinearMipmapLinearFilter,o}function pe({env:p}){const i=[],l=[],r=[],g=f=>{let m=Math.imul(f|0,374761393);return m=Math.imul(m^m>>>13,1274126177),((m^m>>>16)>>>0)/4294967296},u=(f,m,S)=>{for(let c=0;c<=96;c++){const x=c/96*Math.PI*2;i.push(Math.sin(x)*f,m,Math.cos(x)*f),l.push(c/96,S)}};for(let f=0;f<=5;f++)u((.0161-.0012)*(f/5),0,f/5*.4);for(let f=1;f<=3;f++){const m=f/3*Math.PI/2;u(.0161-.0012+.0012*Math.sin(m),-.0012*(1-Math.cos(m)),.4+.05*f)}for(let f=1;f<=14;f++)u(.0161+2e-4*f/14,-.0012-(.0105-.0012)*(f/14),.55+.45*f/14);const d=i.length/3/97;for(let f=0;f<d-1;f++)for(let m=0;m<96;m++){const S=f*97+m,c=S+1,x=S+96+1,M=x+1;r.push(S,x,c,c,x,M)}for(let f=0;f<i.length/3;f++){const m=i[f*3],S=i[f*3+1],c=i[f*3+2],x=Math.atan2(m,c),M=Math.hypot(m,c),_=Math.max(0,-S-.0012)/(.0105-.0012),B=.0011*Math.sin(x*3+1.3)+6e-4*Math.sin(x*11+g(7))+4e-4*(g(Math.floor((x+4)*30))-.5);let C=S;_>.999&&(C=S+B);const P=_*_*(6e-4*Math.sin(x*5+.4)+4e-4*Math.sin(x*13+2))-_*.0012*Math.max(0,Math.cos(x-.9))**3,G=M+P;i[f*3]=M>1e-6?m/M*G:0,i[f*3+2]=M>1e-6?c/M*G:0,i[f*3+1]=C}const w=new t.BufferGeometry;w.setAttribute("position",new t.Float32BufferAttribute(i,3)),w.setAttribute("uv",new t.Float32BufferAttribute(l,2)),w.setIndex(r),w.computeVertexNormals();const s=ne(),n=new t.MeshPhysicalMaterial({color:new t.Color().setRGB(.13,.012,.02,t.LinearSRGBColorSpace),metalness:1,roughness:.28,clearcoat:.25,clearcoatRoughness:.25,envMap:p,envMapIntensity:1,side:t.DoubleSide});n.onBeforeCompile=f=>{f.uniforms.uPrint={value:s},f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFL = position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFL; uniform sampler2D uPrint;
${F}`).replace("#include <map_fragment>",`#include <map_fragment>
        float h_top = step(-0.0004, vFL.y);
        float h_gold = texture2D(uPrint, vFL.xz/${(2*.0161).toFixed(4)} + 0.5).r*h_top;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.42, 0.17), h_gold*0.85);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          float a = atan(vFL.x, vFL.z);
          float sk = smoothstep(-0.0010, -0.003, vFL.y);
          float hh = sk*0.00006*sin(a*44.0 + 3.0*h_vnoise(vec2(a*4.0, vFL.y*600.0))) + 0.00002*(h_vnoise(vFL.xz*2400.0 + vFL.y*900.0) - 0.5);
          vec3 sX = dFdx(-vViewPosition), sY = dFdy(-vViewPosition);
          vec3 R1 = cross(sY, normal), R2 = cross(normal, sX);
          float det = dot(sX, R1);
          normal = normalize(abs(det)*normal - sign(det)*(dFdx(hh)*R1 + dFdy(hh)*R2));
        }`)},n.customProgramCacheKey=()=>"ardelle-foiltop";const h=new t.Mesh(w,n);h.castShadow=!0,h.receiveShadow=!0;const z=new t.Group;return z.name="foiltop",z.add(h),{group:z,mesh:h,materials:[n],geometries:[w],textures:[s]}}export{te as H_GLASSLIGHT,D as ROOM,H as SWEEP,k as WG,$ as backdropMesh,Q as beamMaterial,me as buildCork,pe as buildFoilTop,ce as buildRoom,de as buildWineGlass,ee as dustPoints,j as makeCookie,U as makeEnv,K as makeGlassEnv,X as paintBackdrop,V as receiverMaterial,J as sillGeometry,ue as sweepGeometry,he as sweepMaterial,Z as wallGeometry};
