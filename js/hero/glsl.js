const t=`
float h_hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float h_hash13(vec3 p3){ p3 = fract(p3 * .1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
float h_vnoise(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); vec2 u = f*f*(3. - 2.*f);
  return mix(mix(h_hash12(i), h_hash12(i + vec2(1., 0.)), u.x), mix(h_hash12(i + vec2(0., 1.)), h_hash12(i + vec2(1., 1.)), u.x), u.y); }
float h_vnoise3(vec3 p){ vec3 i = floor(p); vec3 f = fract(p); vec3 u = f*f*(3. - 2.*f);
  float a = mix(mix(h_hash13(i), h_hash13(i + vec3(1,0,0)), u.x), mix(h_hash13(i + vec3(0,1,0)), h_hash13(i + vec3(1,1,0)), u.x), u.y);
  float b = mix(mix(h_hash13(i + vec3(0,0,1)), h_hash13(i + vec3(1,0,1)), u.x), mix(h_hash13(i + vec3(0,1,1)), h_hash13(i + vec3(1,1,1)), u.x), u.y);
  return mix(a, b, u.z); }
float h_fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++){ s += a*h_vnoise(p); p = p*2.03 + 17.1; a *= .5; } return s/.9375; }
vec2 h_g2(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p)*43758.5453)*2. - 1.; }
float h_gnoise(vec2 x){ vec2 p = floor(x), w = fract(x); vec2 u = w*w*w*(w*(w*6. - 15.) + 10.);
  float a = dot(h_g2(p), w), b = dot(h_g2(p + vec2(1,0)), w - vec2(1,0));
  float c = dot(h_g2(p + vec2(0,1)), w - vec2(0,1)), d = dot(h_g2(p + vec2(1,1)), w - vec2(1,1));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y)*.7 + .5; }
float h_ridged(vec2 p){ float s = 0., a = .5, n = 0.; for (int i = 0; i < 3; i++){ s += a*(1. - abs(h_gnoise(p)*2. - 1.)); n += a; p = p*2.11 + 5.3; a *= .5; } return s/n; }
float h_ign(vec2 px){ return fract(52.9829189*fract(dot(px, vec2(0.06711056, 0.00583715)))); }
`,e=`
uniform float uBotRot;      
uniform float uLevel;       
uniform float uWall;        
uniform vec3 uGlassAtt;     
uniform float uGlassAttD;
uniform vec3 uWineSigma;    
uniform vec4 uLabelBox;     
uniform float uCapY;        
float h_bottleR(float y){
  if (y < 0.0 || y > 0.3006) return 0.0;
  if (y < 0.007) return 0.030 + sqrt(max(0.0, 0.007*0.007 - (0.007 - y)*(0.007 - y)));
  const float Rb = 0.037, yb = 0.171, yn = 0.236, Rn = 0.0149, bS = 3.0, yg = 0.2868, Rg = 0.0155, Rt = 0.01425;
  if (y < yb) return Rb;
  if (y < yn) { float t = (y - yb)/(yn - yb); return Rn + (Rb - Rn)*pow(max(1.0 - pow(t, 2.6), 0.0), bS); }
  if (y < yg - 0.0016) return Rn + (Rt - Rn)*(y - yn)/(yg - 0.0016 - yn);
  if (y < yg) { float u = (y - yg + 0.0016)/0.0016; return Rt + (Rg - Rt)*u*u*(3.0 - 2.0*u); }   
  if (y < 0.2992) return Rg;
  return Rg - 0.0012*smoothstep(0.2992, 0.3006, y);
}
vec4 h_bottleLight(vec3 P, vec3 L){
  vec2 l = L.xz; float ll = max(dot(l, l), 1e-5);
  float s = -dot(P.xz, l)/ll;
  if (s <= 0.0) return vec4(1.0, 1.0, 1.0, 0.0);
  vec2 c = P.xz + s*l;
  float b = length(c);
  float y = P.y + s*L.y;
  float R = h_bottleR(y);
  if (R <= 0.0 || b >= R) return vec4(1.0, 1.0, 1.0, 0.0);
  float edge = smoothstep(R, R - 0.0012, b);
  if (y > uCapY) return vec4(0.0, 0.0, 0.0, edge);                 
  float x = b/R;
  float half_ = sqrt(max(R*R - b*b, 0.0));
  vec2 ln = l/sqrt(ll);
  if (y > uLabelBox.x && y < uLabelBox.y) {                         
    vec2 eIn = c + ln*half_, eOut = c - ln*half_;
    float pIn = atan(eIn.x, eIn.y) - uBotRot, pOut = atan(eOut.x, eOut.y) - uBotRot;
    pIn = mod(pIn + 3.14159265, 6.2831853) - 3.14159265;
    pOut = mod(pOut + 3.14159265, 6.2831853) - 3.14159265;
    if (abs(pIn) < uLabelBox.z || abs(pOut) < uLabelBox.z) return vec4(0.0, 0.0, 0.0, edge);
  }
  float path = 2.0*uWall/max(sqrt(1.0 - x*x), 0.14);
  vec3 Tg = pow(uGlassAtt, vec3(path/uGlassAttD));
  vec3 T;
  if (y > uLevel) {
    float rim = 1.0 - smoothstep(0.78, 0.97, x);
    float line = exp(-pow((x - 0.72)/0.07, 2.0))*0.6;
    T = Tg*(0.8*rim + line);
  } else {
    float Ri = R - uWall;
    float chord = 2.0*sqrt(max(Ri*Ri - b*b, 0.0));
    vec3 Tw = exp(-uWineSigma*chord);
    float focus = (9.0*exp(-pow(x/0.34, 2.0)) + 4.0*exp(-pow(x/0.6, 2.0)))*smoothstep(0.03, 0.06, s);
    focus += 3.0*smoothstep(0.172, 0.2, y)*exp(-pow(x/0.5, 2.0));
    T = Tg*Tw*focus;
  }
  return vec4(T, edge);
}
vec3 h_sunThrough(vec3 P, vec3 L){ vec4 b = h_bottleLight(P, L); return mix(vec3(1.0), b.rgb, b.a); }
float h_hitCyl(vec3 ro, vec3 rd, float r, float y0, float y1){
  float a = dot(rd.xz, rd.xz), b = dot(ro.xz, rd.xz), c = dot(ro.xz, ro.xz) - r*r;
  float d = b*b - a*c; if (d < 0.0 || a < 1e-8) return 1e9;
  float t = (-b - sqrt(d))/a; float y = ro.y + t*rd.y;
  return (t > 0.0 && y > y0 && y < y1) ? t : 1e9;
}
float h_bottleHit(vec3 ro, vec3 rd){
  float t = h_hitCyl(ro, rd, 0.0370, 0.0, 0.180);
  t = min(t, h_hitCyl(ro, rd, 0.0300, 0.180, 0.212));
  t = min(t, h_hitCyl(ro, rd, 0.0160, 0.212, 0.3018));
  return t;
}
`,o=`
float h_bottleContact(vec3 P){
  float r = length(P.xz);
  float seam = smoothstep(0.0298, 0.0335, r);              
  float skirt = mix(0.55, 1.0, smoothstep(0.031, 0.075, r));
  float lift = smoothstep(0.0, 0.03, P.y);                 
  return mix(mix(0.25, 1.0, seam)*skirt, 1.0, lift);
}
`,a=`
uniform mat4 uSpotMat;
uniform sampler2D uCookie;
float h_cookie(vec3 P, float bias){
  vec4 s = uSpotMat*vec4(P, 1.0);
  vec2 uv = s.xy/s.w;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 0.0;
#ifdef H_VERTEX
  return textureLod(uCookie, uv, bias).r;
#else
  return texture2D(uCookie, uv, bias).r;
#endif
}
`;export{e as H_BOTTLE,o as H_BOTTLE_CONTACT,a as H_COOKIE,t as H_NOISE};
