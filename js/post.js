import{proceduralTour as et}from"./tour-settings.js";import*as e from"three";const Ve=typeof location<"u"?new URLSearchParams(location.search):new URLSearchParams(""),tt=Ve.get("noshafts")==="1",at=Ve.get("noao")==="1",Oe=`
uniform float uGrExposure;
uniform vec3 uGrWhite;
uniform float uGrSat;
uniform float uGrOp;
uniform vec4 uGrLook;
uniform vec3 uGrLift;
uniform vec3 uGrGain;
uniform vec3 uGrGamma;
uniform vec3 uGrShadowTint;
uniform vec3 uGrHighTint;
const vec3 grLumW = vec3(0.2126, 0.7152, 0.0722);
vec3 grAgX(vec3 c) {
  const mat3 toR = mat3(vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956));
  const mat3 fromR = mat3(vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
  const mat3 inset = mat3(vec3(0.856627153315983, 0.137318972929847, 0.11189821299995),
    vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903),
    vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
  const mat3 outset = mat3(vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826),
    vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294),
    vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));
  c = inset * (toR * c);
  c = clamp((log2(max(c, vec3(1e-10))) + 12.47393) / 16.5, 0.0, 1.0);
  vec3 x2 = c * c, x4 = x2 * x2;
  c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + 0.4298 * x2 + 0.1191 * c - 0.00232;
  c = pow(max(c * uGrLook.x + uGrLook.w, 0.0), vec3(uGrLook.y));
  float l = dot(c, grLumW);
  c = l + uGrLook.z * (c - l);
  c = outset * c;
  c = pow(max(c, 0.0), vec3(2.2));
  return clamp(fromR * c, 0.0, 1.0);
}
vec3 grACES(vec3 c) {
  const mat3 i = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
  const mat3 o = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
  c = i * (c / 0.6);
  vec3 a = c * (c + 0.0245786) - 0.000090537, b = c * (0.983729 * c + 0.4329510) + 0.238081;
  return clamp(o * (a / b), 0.0, 1.0);
}
vec3 grNeutral(vec3 c) {
  float x = min(c.r, min(c.g, c.b));
  float off = x < 0.08 ? x - 6.25 * x * x : 0.04;
  c -= off;
  float peak = max(c.r, max(c.g, c.b));
  if (peak < 0.76) return c;
  const float d = 0.24;
  float np = 1.0 - d * d / (peak + d - 0.76);
  c *= np / peak;
  float g = 1.0 - 1.0 / (0.15 * (peak - np) + 1.0);
  return mix(c, vec3(np), g);
}
vec3 gradeColor(vec3 hdr) {
  vec3 c = max(hdr, 0.0) * uGrExposure * uGrWhite;
  float l = dot(c, grLumW);
  c = max(l + uGrSat * (c - l), 0.0);
  if (uGrOp < 0.5) c = grAgX(c);
  else if (uGrOp < 1.5) c = grACES(c);
  else c = clamp(grNeutral(c), 0.0, 1.0);
  float y = dot(c, grLumW);
  c *= mix(uGrShadowTint, uGrHighTint, smoothstep(0.04, 0.6, y));
  c = c * uGrGain + uGrLift * (1.0 - c);
  c = pow(max(c, 0.0), 1.0 / uGrGamma);
  return clamp(c, 0.0, 1.0);
}
vec3 grSRGB(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c)); }
float grIGN(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
vec3 gradeOutput(vec3 hdr, vec2 fragCoord) {
  vec3 c = grSRGB(gradeColor(hdr));
  float n = grIGN(fragCoord) + grIGN(fragCoord.yx + 41.7) - 1.0;
  return c + n / 255.0;
}
`;function ut(){return{uGrExposure:{value:1},uGrWhite:{value:new e.Vector3(1,1,1)},uGrSat:{value:1},uGrOp:{value:0},uGrLook:{value:new e.Vector4(1,1.3,1.32,0)},uGrLift:{value:new e.Vector3(.004,.003,.006)},uGrGain:{value:new e.Vector3(1,1,1)},uGrGamma:{value:new e.Vector3(1,1,1)},uGrShadowTint:{value:new e.Vector3(.98,1,1.03)},uGrHighTint:{value:new e.Vector3(1.02,1,.97)}}}function ot(o,C,F=new e.Vector3){F.set(1+.15*o+.03*C,1-.07*C,1-.24*o+.03*C);const U=.2126*F.x+.7152*F.y+.0722*F.z;return F.multiplyScalar(1/U)}const rt="varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",G=`
varying vec2 vUv;
float pIGN(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float pLin(float z, float p10, float p14) { return p14 / (2.0 * z - 1.0 + p10); }
float pLum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,lt=`
#include <packing>
${G}
uniform sampler2D tDepth;
uniform mat4 uInvVP;
uniform vec3 uCam;
uniform float uP10;
uniform float uP14;
uniform sampler2D tSh0;
uniform sampler2D tSh1;
uniform sampler2D tSh2;
uniform mat4 uM0;
uniform mat4 uM1;
uniform mat4 uM2;
uniform vec3 uBias;
uniform vec3 uLDir;
uniform vec3 uLCol;
uniform float uDens;
uniform float uG;
uniform float uMax;
uniform float uDust;
uniform float uTime;
uniform float uSteps;
uniform float uIso;
uniform vec4 uFocus;
uniform float uSoft;
uniform float uCellarWindowY;
float pierAir(vec3 surface) {
  if (uCellarWindowY == 0.0 || surface.z < -79.0 || surface.z > -64.2) return 1.0;
  float height = surface.y - (uCellarWindowY - 4.0);
  float xGap = min(abs(surface.x - 54.95), abs(surface.x - 61.05));
  float zGap = abs(mod(surface.z + 71.6 + 3.2, 6.4) - 3.2);
  float halfWidth = .47 + .18 * smoothstep(1.92, 3.25, height);
  float stone = (1.0 - smoothstep(halfWidth, halfWidth + .045, max(xGap, zGap)))
              * smoothstep(.03, .12, height) * (1.0 - smoothstep(2.98, 3.32, height));
  return mix(1.0, .06, stone);
}
float windowSun(vec3 p) {
  if (uCellarWindowY == 0.0 || uLDir.x >= -.001) return 1.;
  float windowZ = p.z < -84.4 ? -89.0 : -68.4;
  float t = (51.8 - p.x) / uLDir.x;
  vec3 windowHit = p + max(t,0.) * uLDir;
  vec2 edge = abs(windowHit.yz - vec2(uCellarWindowY,windowZ));
  float aperture = (1.-smoothstep(.51,.67,edge.x)) * (1.-smoothstep(.34,.50,edge.y));
  if (p.x > 54.95 && p.z > -84.0) {
    vec3 crossing = p + ((54.95-p.x)/uLDir.x) * uLDir;
    float fromPier = abs(mod(crossing.z + 71.6 + 3.2,6.4)-3.2);
    aperture *= smoothstep(.34,.46,fromPier);
  }
  return aperture;
}
float vis(vec3 p) {
  vec4 c = uM0 * vec4(p, 1.0); vec3 s = c.xyz / c.w;
  if (all(greaterThan(s, vec3(0.002))) && all(lessThan(s, vec3(0.998)))) return step(s.z + uBias.x, unpackRGBAToDepth(textureLod(tSh0, s.xy, 0.0)));
  c = uM1 * vec4(p, 1.0); s = c.xyz / c.w;
  if (all(greaterThan(s, vec3(0.002))) && all(lessThan(s, vec3(0.998)))) return step(s.z + uBias.y, unpackRGBAToDepth(textureLod(tSh1, s.xy, 0.0)));
  c = uM2 * vec4(p, 1.0); s = c.xyz / c.w;
  if (all(greaterThan(s, vec3(0.002))) && all(lessThan(s, vec3(0.998)))) return step(s.z + uBias.z, unpackRGBAToDepth(textureLod(tSh2, s.xy, 0.0)));
  return 1.0;
}
float h13(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vn3(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h13(i), h13(i + vec3(1, 0, 0)), f.x), mix(h13(i + vec3(0, 1, 0)), h13(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(h13(i + vec3(0, 0, 1)), h13(i + vec3(1, 0, 1)), f.x), mix(h13(i + vec3(0, 1, 1)), h13(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float hg(float c, float g) { float g2 = g * g; return (1.0 - g2) / (12.566371 * pow(max(1.0 + g2 - 2.0 * g * c, 1e-4), 1.5)); }
void main() {
  float z = texture2D(tDepth, vUv).x;
  float lin = pLin(z, uP10, uP14);
  vec4 wp = uInvVP * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
  wp /= wp.w;
  vec3 rd = wp.xyz - uCam;
  float dist = length(rd); rd /= dist;
  if (z >= 1.0) dist = 1e6;
  float tEnd = min(dist, uMax);
  float mu = dot(rd, uLDir);
  float ph = mix(hg(mu, uG), 0.0795775, uIso);
  float j = pIGN(gl_FragCoord.xy);
  float acc = 0.0;
  vec3 drift = vec3(0.07, 0.015, 0.04) * uTime;
  for (int i = 0; i < 64; i++) {
    if (float(i) >= uSteps) break;
    float u = (float(i) + j) / uSteps;
    float t = tEnd * u * u;
    float dt = 2.0 * tEnd * u / uSteps;
    vec3 p = uCam + rd * t;
    float d = uDens * (1.0 - smoothstep(0.65 * uMax, uMax, t)) * exp(-max(p.y - uCam.y, 0.0) / 30.0);
    if (uDust > 0.0) d *= mix(1.0, 0.15 + 2.2 * vn3(p * 0.32 + drift) * (0.45 + 0.55 * vn3(p * 1.3 - drift * 1.7)), uDust);
    if (uFocus.w > 0.0) { float r = length(p - uFocus.xyz) / uFocus.w; d *= mix(0.22, 1.6, exp(-r * r)); }
    if (uFocus.w < 0.0) {
      vec3 delta=(p-uFocus.xyz)*vec3(.31,.63,.21);
      d*=mix(1.,.10+1.56*exp(-dot(delta,delta)),-uFocus.w);
    }
    vec3 jit = (vec3(pIGN(gl_FragCoord.xy + float(i) * 7.13), pIGN(gl_FragCoord.yx + float(i) * 3.71), pIGN(gl_FragCoord.xy * 1.37 + float(i) * 5.3)) - 0.5) * uSoft;
    acc += windowSun(p) * vis(p + jit) * d * dt;
  }
  gl_FragColor = vec4(uLCol * ph * acc * pierAir(wp.xyz), lin);
}`,nt=`
${G}
uniform sampler2D tSrc;
uniform vec2 uStep;
void main() {
  vec4 c = texture2D(tSrc, vUv);
  float d0 = c.a;
  vec3 sum = c.rgb; float ws = 1.0;
  for (int i = 1; i <= 4; i++) {
    float g = exp(-float(i * i) / 8.0);
    vec4 a = texture2D(tSrc, vUv + uStep * float(i));
    vec4 b = texture2D(tSrc, vUv - uStep * float(i));
    float wa = g * exp(-abs(a.a - d0) / (0.06 * d0 + 0.08));
    float wb = g * exp(-abs(b.a - d0) / (0.06 * d0 + 0.08));
    sum += a.rgb * wa + b.rgb * wb; ws += wa + wb;
  }
  gl_FragColor = vec4(sum / ws, d0);
}`,st=`
${G}
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform vec2 uFullTexel;
uniform float uThr;
uniform float uCap;
vec3 tap(vec2 o) {
  vec2 uv = vUv + o * uFullTexel;
  float sky = step(0.999999, texture2D(tDepth, uv).x);
  vec3 c = texture2D(tColor, uv).rgb;
  float l = pLum(c);
  return c * (max(l - uThr, 0.0) / max(l, 1e-4)) * sky;
}
void main() {
  vec3 c = 0.25 * (tap(vec2(-0.5, -0.5)) + tap(vec2(0.5, -0.5)) + tap(vec2(-0.5, 0.5)) + tap(vec2(0.5, 0.5)));
  float m = max(max(c.r, c.g), c.b);
  gl_FragColor = vec4(c * min(1.0, uCap / max(m, 1e-4)), 1.0);
}`,it=`
${G}
uniform sampler2D tSrc;
uniform vec2 uSun;
uniform float uDensity;
uniform float uDecay;
uniform float uSamples;
void main() {
  vec2 delta = (vUv - uSun) * uDensity / uSamples;
  vec2 p = vUv - delta * pIGN(gl_FragCoord.xy);
  float w = 1.0, ws = 0.0;
  vec3 sum = vec3(0.0);
  for (int i = 0; i < 64; i++) {
    if (float(i) >= uSamples) break;
    p -= delta;
    if (p.x > 0.0 && p.y > 0.0 && p.x < 1.0 && p.y < 1.0) sum += texture2D(tSrc, p).rgb * w;
    ws += w; w *= uDecay;
  }
  gl_FragColor = vec4(sum / max(ws, 1e-4), 1.0);
}`,ct=`
${G}
uniform sampler2D tColor,tDepth;
uniform vec4 uPane;
uniform vec4 uSource;
uniform float uP10,uP14;
void main(){
  vec2 d=(uSource.xy-vUv)*vec2(uSource.z,1.)*uSource.w;
  float jamb=(vUv.x-uPane.x)*uSource.z;
  float opening=min(jamb,min(vUv.y-uPane.y,uPane.z-vUv.y))*uSource.w;
  float r=length(d);
  float gate=smoothstep(.016,.04,opening)*(1.-smoothstep(.074,.183,r));
  if(gate<=0.){gl_FragColor=vec4(0.);return;}
  float depth=pLin(texture2D(tDepth,vUv).r,uP10,uP14);
  float visible=smoothstep(uPane.w-.14,uPane.w-.055,depth);
  float radiance=clamp(pLum(texture2D(tColor,vUv).rgb)-.62,0.,3.4);
  gl_FragColor=vec4(vec3(visible*gate*radiance),1.);
}`,ft=`
${G}
uniform sampler2D tSrc;
uniform vec4 uSource,uAxes;
uniform vec2 uLimit;
float gaussian(float x){return exp(-x*x);}
void main(){
  vec2 d=(uSource.xy-vUv)*vec2(uSource.z,1.)*uSource.w;
  float extent=length(d);
  float bounds=smoothstep(uLimit.x-.066,uLimit.x+.012,vUv.x)
              *smoothstep(uLimit.y-.07,uLimit.y+.010,vUv.y);
  if(d.x<-.036||d.y<-.03||bounds==0.||extent>.60){
    gl_FragColor=vec4(0.);return;
  }
  vec2 lateral=vec2(-d.y,d.x)/max(.012,extent);
  float a=dot(lateral,uAxes.xy), b=dot(lateral,uAxes.zw);
  float fan=.48*gaussian((a+.045)*7.7)+.27*gaussian((a-.108)*21.)
           +.74*gaussian((b-.038)*6.1)+.26*gaussian((b+.175)*14.);
  fan*=1.-.18*gaussian((a+.032)*23.);
  fan*=1.-.22*gaussian((b-.106)*18.);
  float fall=smoothstep(-.036,.035,d.x)*smoothstep(-.030,.043,d.y)
            *(1.-smoothstep(.32,.60,extent))*bounds;
  if(fan*fall<.001){gl_FragColor=vec4(0.);return;}
  vec2 stepUV=(uSource.xy-vUv)/24.;
  vec2 uv=vUv+stepUV*(.42+.16*pIGN(gl_FragCoord.xy));
  float energy=0.,weights=0.,w=1.;
  for(int i=0;i<24;i++){
    if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.)energy+=texture2D(tSrc,uv).r*w;
    weights+=w; w*=.978; uv+=stepUV;
  }
  float strength=(energy/weights)*fan*fall*(.72+.87*smoothstep(.05,.30,extent));
  gl_FragColor=vec4(vec3(1.,.739,.424)*strength,1.);
}`,vt=`
${G}
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform vec2 uFullTexel;
uniform float uP10;
uniform float uP14;
uniform float uFocus;
uniform float uK;
uniform float uMaxBlur;
void main() {
  vec3 c = vec3(0.0); float zmin = 1.0;
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(float(i & 1) - 0.5, float(i >> 1) - 0.5) * uFullTexel;
    c += min(texture2D(tColor, vUv + o).rgb, vec3(64.0));
    zmin = min(zmin, texture2D(tDepth, vUv + o).x);
  }
  float d = pLin(zmin, uP10, uP14);
  float coc = clamp(uK * (1.0 - uFocus / d) * 0.5, -uMaxBlur, uMaxBlur);
  gl_FragColor = vec4(c * 0.25, coc);
}`,mt=`
${G}
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uMaxBlur;
void main() {
  vec4 c0 = texture2D(tSrc, vUv);
  float cs = abs(c0.a);
  vec3 col = c0.rgb; float tot = 1.0;
  float radius = 0.5;
  for (int i = 0; i < 160; i++) {
    if (radius >= uMaxBlur) break;
    float ang = float(i) * 2.39996323;
    vec4 s = texture2D(tSrc, vUv + vec2(cos(ang), sin(ang)) * uTexel * radius);
    float ss = abs(s.a);
    if (s.a > c0.a) ss = min(ss, cs * 2.0);
    float m = smoothstep(radius - 0.5, radius + 0.5, ss);
    col += mix(col / tot, s.rgb, m);
    tot += 1.0;
    radius += 1.0 / radius;
  }
  gl_FragColor = vec4(col / tot, c0.a);
}`,pt=`
#include <packing>
${G}
uniform sampler2D tDepth;
uniform mat4 uInvProj;
uniform mat4 uProj;
uniform mat4 uCamWorld;
uniform vec2 uFullTexel;
uniform float uRadius;
uniform float uStrength;
uniform float uSunOn;
uniform vec3 uLDirV;
uniform sampler2D tSh0;
uniform sampler2D tSh1;
uniform sampler2D tSh2;
uniform mat4 uM0;
uniform mat4 uM1;
uniform mat4 uM2;
vec3 vpos(vec2 uv) { float z = texture2D(tDepth, uv).x; vec4 p = uInvProj * vec4(uv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
float sunVis(vec3 p) {
  vec4 c = uM0 * vec4(p, 1.0); vec3 s = c.xyz / c.w;
  if (all(greaterThan(s, vec3(0.002))) && all(lessThan(s, vec3(0.998)))) return step(s.z - 0.0004, unpackRGBAToDepth(textureLod(tSh0, s.xy, 0.0)));
  c = uM1 * vec4(p, 1.0); s = c.xyz / c.w;
  if (all(greaterThan(s, vec3(0.002))) && all(lessThan(s, vec3(0.998)))) return step(s.z - 0.0004, unpackRGBAToDepth(textureLod(tSh1, s.xy, 0.0)));
  c = uM2 * vec4(p, 1.0); s = c.xyz / c.w;
  if (all(greaterThan(s, vec3(0.002))) && all(lessThan(s, vec3(0.998)))) return step(s.z - 0.0004, unpackRGBAToDepth(textureLod(tSh2, s.xy, 0.0)));
  return 1.0;
}
void main() {
  float z = texture2D(tDepth, vUv).x;
  if (z >= 1.0) { gl_FragColor = vec4(1.0, 1.0, 0.0, 6e4); return; }
  vec3 P = vpos(vUv);
  ${et?`
  float contact = 1.0 - smoothstep(130.0, 225.0, -P.z);
  if (contact <= 0.0) { gl_FragColor = vec4(1.0, 1.0, 0.0, -P.z); return; }
  `:"const float contact = 1.0;"}
  vec2 ox = vec2(uFullTexel.x * 2.0, 0.0), oy = vec2(0.0, uFullTexel.y * 2.0);
  vec3 px = vpos(vUv + ox), nx = vpos(vUv - ox), py = vpos(vUv + oy), ny = vpos(vUv - oy);
  vec3 dx = abs(px.z - P.z) < abs(nx.z - P.z) ? px - P : P - nx;
  vec3 dy = abs(py.z - P.z) < abs(ny.z - P.z) ? py - P : P - ny;
  vec3 N = normalize(cross(dx, dy));
  if (dot(N, P) > 0.0) N = -N;
  float lin = -P.z;
  vec2 scale = vec2(uProj[0][0], uProj[1][1]) * 0.5 * uRadius / lin;
  float a0 = pIGN(gl_FragCoord.xy) * 6.2831853, occ = 0.0;
  for (int i = 0; i < 12; i++) {
    float t = (float(i) + 0.5) / 12.0, a = a0 + float(i) * 2.39996323;
    vec3 v = vpos(vUv + vec2(cos(a), sin(a)) * sqrt(t) * scale) - P;
    float d = length(v);
    occ += max(dot(N, v) / max(d, 1e-4) - 0.1, 0.0) * (1.0 - smoothstep(uRadius * 0.7, uRadius * 1.8, d));
  }
  float ao = clamp(1.0 - occ / 12.0 * uStrength * contact, 0.0, 1.0);
  float sun = 0.0;
  if (uSunOn > 0.5) {
    float ndl = dot(N, uLDirV);
    if (ndl > 0.0) sun = sunVis((uCamWorld * vec4(P + N * (0.05 + lin * 0.004), 1.0)).xyz) * smoothstep(0.0, 0.3, ndl);
  }
  gl_FragColor = vec4(ao, sun, 0.0, lin);
}`,xt=`
${G}
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform sampler2D tDof;
uniform sampler2D tShafts;
uniform sampler2D tRays;
uniform sampler2D tAO;
uniform float uAoOn;
uniform float uDofOn;
uniform float uShaftsOn;
uniform float uRaysAmt, uWindowDepth;
uniform vec2 uHalf;
uniform float uP10;
uniform float uP14;
uniform float uFocus;
uniform float uK;
vec4 upHalf(sampler2D tex, vec2 uv, float lin) {
  vec2 p = uv * uHalf - 0.5;
  vec2 f = fract(p);
  vec2 b = (floor(p) + 0.5) / uHalf;
  vec2 t = 1.0 / uHalf;
  vec4 s0 = texture2D(tex, b), s1 = texture2D(tex, b + vec2(t.x, 0.0)), s2 = texture2D(tex, b + vec2(0.0, t.y)), s3 = texture2D(tex, b + t);
  float k = 0.08 * lin + 0.05;
  float w0 = (1.0 - f.x) * (1.0 - f.y) * exp(-abs(s0.a - lin) / k);
  float w1 = f.x * (1.0 - f.y) * exp(-abs(s1.a - lin) / k);
  float w2 = (1.0 - f.x) * f.y * exp(-abs(s2.a - lin) / k);
  float w3 = f.x * f.y * exp(-abs(s3.a - lin) / k);
  float ws = w0 + w1 + w2 + w3;
  if (ws < 1e-4) return texture2D(tex, uv);
  return (s0 * w0 + s1 * w1 + s2 * w2 + s3 * w3) / ws;
}
void main() {
  float z = texture2D(tDepth, vUv).x;
  float lin = pLin(z, uP10, uP14);
  vec3 c = texture2D(tColor, vUv).rgb;
  if (uDofOn > 0.5) {
    float coc = abs(uK * (1.0 - uFocus / lin));
    vec4 b = texture2D(tDof, vUv);
    c = mix(c, b.rgb, smoothstep(0.8, 2.2, max(coc, abs(b.a) * 2.0)));
  }
  if (uAoOn > 0.0 && z < 1.0) { vec4 a = upHalf(tAO, vUv, lin); c *= mix(1.0, a.r, uAoOn * (1.0 - 0.85 * a.g)); }
  if (uShaftsOn > 0.5) c += upHalf(tShafts, vUv, lin).rgb;
  if (uRaysAmt > 0.0) {
    float air=uWindowDepth>0. ? smoothstep(uWindowDepth-.46,uWindowDepth-.16,lin) : 1.;
    c += texture2D(tRays, vUv).rgb * (uRaysAmt*air);
  }
  gl_FragColor = vec4(c, 1.0);
  gl_FragDepth = z;
}`,dt=`
${G}
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uKaris;
uniform float uClamp;
vec3 s(float x, float y) { vec3 c = texture2D(tSrc, vUv + vec2(x, y) * uTexel).rgb; if (!(c.r == c.r && c.g == c.g && c.b == c.b) || max(max(c.r, c.g), c.b) > 6e4) c = vec3(0.); c = max(c, vec3(0.)); float m = max(max(c.r, c.g), c.b); return c * min(1.0, uClamp / max(m, 1e-6)); }
float kw(vec3 c) { return 1.0 / (1.0 + pLum(c)); }
void main() {
  vec3 a = s(-2., 2.), b = s(0., 2.), c = s(2., 2.), d = s(-2., 0.), e = s(0., 0.), f = s(2., 0.), g = s(-2., -2.), h = s(0., -2.), i = s(2., -2.);
  vec3 j = s(-1., 1.), k = s(1., 1.), l = s(-1., -1.), m = s(1., -1.);
  vec3 r;
  if (uKaris > 0.5) {
    vec3 g0 = (a + b + d + e) * 0.25, g1 = (b + c + e + f) * 0.25, g2 = (d + e + g + h) * 0.25, g3 = (e + f + h + i) * 0.25, g4 = (j + k + l + m) * 0.25;
    float w0 = kw(g0) * 0.125, w1 = kw(g1) * 0.125, w2 = kw(g2) * 0.125, w3 = kw(g3) * 0.125, w4 = kw(g4) * 0.5;
    r = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4);
  } else {
    r = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  }
  gl_FragColor = vec4(r, 1.0);
}`,Be=`
${G}
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uScale;
uniform float uAlpha;
void main() {
  vec2 o = uTexel;
  vec3 r = texture2D(tSrc, vUv).rgb * 4.0;
  r += (texture2D(tSrc, vUv + vec2(-o.x, 0.)).rgb + texture2D(tSrc, vUv + vec2(o.x, 0.)).rgb + texture2D(tSrc, vUv + vec2(0., o.y)).rgb + texture2D(tSrc, vUv + vec2(0., -o.y)).rgb) * 2.0;
  r += texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb + texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb + texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb + texture2D(tSrc, vUv + vec2(o.x, o.y)).rgb;
  gl_FragColor = vec4(r / 16.0 * uScale, uAlpha);
}`,ht=`
${G}
${Oe}
uniform sampler2D tHDR;
uniform float uScreen;
void main() {
  vec3 hdr = texture2D(tHDR, vUv).rgb;
  gl_FragColor = vec4(uScreen > 0.5 ? gradeOutput(hdr, gl_FragCoord.xy) : gradeColor(hdr), 1.0);
}`,Ie=new e.BufferGeometry;Ie.setAttribute("position",new e.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));const b=(o,C,F={})=>new e.ShaderMaterial({vertexShader:rt,fragmentShader:o,uniforms:C,depthTest:!1,depthWrite:!1,toneMapped:!1,...F}),A=(o,C,F={})=>new e.WebGLRenderTarget(o,C,{type:e.HalfFloatType,format:e.RGBAFormat,magFilter:e.LinearFilter,minFilter:e.LinearFilter,generateMipmaps:!1,depthBuffer:!1,wrapS:e.ClampToEdgeWrapping,wrapT:e.ClampToEdgeWrapping,...F});function yt(o,C={}){const U=o.capabilities.isWebGL2?o.capabilities.maxSamples:0,l={msaa:Math.min(C.msaa??4,U),renderScale:C.renderScale??1,bloom:{enabled:!0,strength:.045,heroStrength:.014,levels:6,clamp:3e3,radius:1},shafts:{enabled:!0,steps:28,strength:1},ao:{enabled:!0,radius:.9,strength:2.2,amount:1},rays:{enabled:!0,samples:44,threshold:.9,cap:24,density:.9,decay:.968,strength:.8},dof:{enabled:!0,focus:60,fstop:16,sensor:24,maxBlur:10},governor:{enabled:C.governor??!0,budget:1e3/56,recover:1e3/59},lookPower:1.3},E=ut(),Ce=new e.Scene,je=new e.OrthographicCamera(-1,1,1,-1,0,1),pe=new e.Mesh(Ie);pe.frustumCulled=!1,Ce.add(pe);function f(t,a){pe.material=t,o.setRenderTarget(a),o.render(Ce,je)}const p={p10:{value:0},p14:{value:0},focus:{value:60},K:{value:0}},le=b(lt,{tDepth:{value:null},uInvVP:{value:new e.Matrix4},uCam:{value:new e.Vector3},uP10:p.p10,uP14:p.p14,tSh0:{value:null},tSh1:{value:null},tSh2:{value:null},uM0:{value:new e.Matrix4},uM1:{value:new e.Matrix4},uM2:{value:new e.Matrix4},uBias:{value:new e.Vector3},uLDir:{value:new e.Vector3},uLCol:{value:new e.Color},uCellarWindowY:{value:0},uDens:{value:0},uG:{value:.6},uMax:{value:70},uDust:{value:0},uTime:{value:0},uSteps:{value:28},uIso:{value:.2},uFocus:{value:new e.Vector4},uSoft:{value:.1}}),T=b(nt,{tSrc:{value:null},uStep:{value:new e.Vector2}}),V=b(st,{tColor:{value:null},tDepth:{value:null},uFullTexel:{value:new e.Vector2},uThr:{value:1},uCap:{value:20}}),O=b(it,{tSrc:{value:null},uSun:{value:new e.Vector2},uDensity:{value:.9},uDecay:{value:.97},uSamples:{value:44}}),H=new e.Vector4,K=new e.Vector4,xe=new e.Vector4,Te=new e.Vector2,i=new e.Vector4,ne=b(ct,{tColor:{value:null},tDepth:{value:null},uPane:{value:H},uSource:{value:K},uP10:p.p10,uP14:p.p14}),de=b(ft,{tSrc:{value:null},uSource:{value:K},uAxes:{value:xe},uLimit:{value:Te}}),$=b(vt,{tColor:{value:null},tDepth:{value:null},uFullTexel:{value:new e.Vector2},uP10:p.p10,uP14:p.p14,uFocus:p.focus,uK:p.K,uMaxBlur:{value:10}}),ee=b(mt,{tSrc:{value:null},uTexel:{value:new e.Vector2},uMaxBlur:{value:10}}),se=b(pt,{tDepth:{value:null},uInvProj:{value:new e.Matrix4},uProj:{value:new e.Matrix4},uCamWorld:{value:new e.Matrix4},uFullTexel:{value:new e.Vector2},uRadius:{value:.9},uStrength:{value:1.6},uSunOn:{value:0},uLDirV:{value:new e.Vector3},tSh0:{value:null},tSh1:{value:null},tSh2:{value:null},uM0:{value:new e.Matrix4},uM1:{value:new e.Matrix4},uM2:{value:new e.Matrix4}}),Y=b(xt,{tColor:{value:null},tDepth:{value:null},tDof:{value:null},tShafts:{value:null},tRays:{value:null},tAO:{value:null},uAoOn:{value:0},uDofOn:{value:0},uShaftsOn:{value:0},uRaysAmt:{value:0},uWindowDepth:{value:0},uHalf:{value:new e.Vector2(1,1)},uP10:p.p10,uP14:p.p14,uFocus:p.focus,uK:p.K},{depthTest:!0,depthWrite:!0,depthFunc:e.AlwaysDepth}),q=b(dt,{tSrc:{value:null},uTexel:{value:new e.Vector2},uKaris:{value:1},uClamp:{value:3e3}}),ie=b(Be,{tSrc:{value:null},uTexel:{value:new e.Vector2},uScale:{value:1},uAlpha:{value:1}},{blending:e.CustomBlending,blendEquation:e.AddEquation,blendSrc:e.OneFactor,blendDst:e.OneFactor,transparent:!0}),X=b(Be,{tSrc:{value:null},uTexel:{value:new e.Vector2},uScale:{value:1},uAlpha:{value:.05}},{blending:e.CustomBlending,blendEquation:e.AddEquation,blendSrc:e.SrcAlphaFactor,blendDst:e.OneMinusSrcAlphaFactor,transparent:!0}),ce=b(ht,{...E,tHDR:{value:null},uScreen:{value:1}});let he=0,ge=0,we=1,x=0,v=0,w=0,y=0,ye=-1,c=null,R=null,Z=null,B=null,I=null,te=null,Q=null,W=null,ae=null,m=[];const N=[],r={level:0,scale:1,ema:16.7,last:0,hold:0,good:0,slow:0},fe=[{scale:1,msaa:4,steps:28},{scale:.85,msaa:4,steps:22},{scale:.72,msaa:4,steps:16},{scale:.6,msaa:4,steps:12}];function Ee(){const t=A(x,v,{depthBuffer:!0});return t.depthTexture=new e.DepthTexture(x,v,e.FloatType),t.depthTexture.minFilter=t.depthTexture.magFilter=e.NearestFilter,{rt:t,get hdrTexture(){return t.texture},get depthTexture(){return t.depthTexture}}}function Me(){const t=Math.max(.25,l.renderScale*r.scale),a=Math.max(2,Math.round(he*we*t)),s=Math.max(2,Math.round(ge*we*t)),d=Math.min(l.msaa,fe[r.level].msaa,U);if(a===x&&s===v&&d===ye&&c)return;const h=a!==x||s!==v;if(x=a,v=s,w=Math.max(1,x>>1),y=Math.max(1,v>>1),c&&(c.depthTexture?.dispose(),c.dispose()),ye=d,c=A(x,v,{depthBuffer:!0,samples:d}),c.depthTexture=new e.DepthTexture(x,v,e.FloatType),!h&&R)return;for(const L of[R,Z,B,I,te,Q,W,ae,...m])L?.dispose();W=A(w,y),ae=A(w,y),R=A(w,y),Z=A(w,y),B=A(w,y),I=A(w,y),te=A(w,y),Q=A(w,y),m=[];let _=x,k=v;for(let L=0;L<8;L++)_=Math.max(1,_>>1),k=Math.max(1,k>>1),m.push(A(_,k));for(const L of N)L&&L.rt.setSize(x,v)}function Ge(t,a,s=o.getPixelRatio()){he=t,ge=a,we=s,Me()}function ue(t){return N[t]||(c||Ge(o.domElement.clientWidth||innerWidth,o.domElement.clientHeight||innerHeight),N[t]=Ee()),N[t]}function He(){if(!l.governor.enabled)return;const t=performance.now(),a=t-r.last;if(r.last=t,a>120||a<=0){r.slow=0;return}if(r.ema+=(a-r.ema)*.06,t<r.hold){r.slow=0;return}if(r.slow=r.ema>l.governor.budget?r.slow+a:0,r.ema>l.governor.budget&&r.level<fe.length-1){if(r.slow<(r.ema>31?340:770)){r.good=0;return}r.level++,r.hold=t+2500,r.good=0}else if(r.ema<l.governor.recover&&r.level>0)if(r.good+=a,r.good>2600)r.level--,r.hold=t+2150,r.good=0;else return;else{r.good=0;return}r.scale=fe[r.level].scale,l.shafts.steps=fe[r.level].steps,Me()}const De=new e.Matrix4,Fe=new e.Matrix4,ve=new e.Matrix4,J=new e.Vector4,ze=new e.Color;let Se=null;function oe(t,a,s){i.set(t,a,s,1).applyMatrix4(ve),i.x=.5+.5*i.x/i.w,i.y=.5+.5*i.y/i.w}function Pe(t,a,s,d){oe(t,a,s);const h=(K.x-i.x)*K.z,_=K.y-i.y,k=Math.max(.001,Math.hypot(h,_));xe.setComponent(d,h/k),xe.setComponent(d+1,_/k)}function Ke(t,a){if(!t||t.origin.w<.001||!l.rays.enabled)return 0;const s=t.origin,d=t.frame;if(ve.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),oe(s.x,s.y,s.z),i.w<=.001)return 0;const h=1-Ne(.01,.15,Math.max(i.x-1,i.y-1,-i.x,-i.y));return h?(K.set(i.x,i.y,x/v,2*i.w/a.projectionMatrix.elements[5]),H.w=i.w,oe(d.x,d.y,s.z),H.x=i.x,H.y=i.y,oe(s.x,d.w,s.z),H.z=i.y,Pe(.026,.192,0,0),Pe(t.glassX+.014,.148,.2,2),oe(.005,.007,0),Te.set(i.x,i.y),ne.uniforms.tColor.value=c.texture,ne.uniforms.tDepth.value=c.depthTexture,f(ne,B),de.uniforms.tSrc.value=B.texture,f(de,I),1.03*h*s.w):0}function $e(t,a,s={}){const d=s.slot|0,h=ue(d),_=s.atmosphere!==void 0?s.atmosphere:t.userData.atmosphere,k=o.getRenderTarget(),L=o.autoClear,Je=o.getClearAlpha();o.getClearColor(ze),o.autoClear=!0,o.setClearColor(0,1),o.setRenderTarget(c),o.render(t,a),o.autoClear=!1;const be=a.projectionMatrix.elements;p.p10.value=be[10],p.p14.value=be[14],De.copy(a.projectionMatrix).invert(),Fe.multiplyMatrices(a.matrixWorld,De);const n=_?.volume,g=n?.lights,Re=!!(l.shafts.enabled&&n&&n.on&&n.density>0&&g&&g[0].shadow.map&&g[1]?.shadow.map&&g[2]?.shadow.map&&g[0].castShadow);if(Re){const u=le.uniforms;u.tDepth.value=c.depthTexture,u.uInvVP.value.copy(Fe),u.uCam.value.setFromMatrixPosition(a.matrixWorld);for(let M=0;M<3;M++)u["tSh"+M].value=g[M].shadow.map.texture,u["uM"+M].value.copy(g[M].shadow.matrix),u.uBias.value.setComponent(M,g[M].shadow.bias*2);u.uLDir.value.copy(n.dir),u.uLCol.value.copy(n.color).multiplyScalar(l.shafts.strength);const D=n.cellarWindows?Math.min(1,Math.max(.56,he/ge)):1;u.uDens.value=n.density*D,u.uG.value=n.g,u.uMax.value=n.maxDist,u.uDust.value=n.dust,u.uCellarWindowY.value=n.cellarWindows||0,u.uTime.value=n.time,u.uIso.value=n.iso??.2,n.focus?u.uFocus.value.copy(n.focus):u.uFocus.value.set(0,0,0,0),u.uSoft.value=n.soft??.1,u.uSteps.value=Math.round(l.shafts.steps*(n.density>.01?1:.6)),f(le,R),T.uniforms.tSrc.value=R.texture,T.uniforms.uStep.value.set(1/w,0),f(T,Z),T.uniforms.tSrc.value=Z.texture,T.uniforms.uStep.value.set(0,1/y),f(T,R)}const Le=!!(l.ao.enabled&&n&&g&&g[0].shadow.map&&g[1]?.shadow.map&&g[2]?.shadow.map);if(Le){const u=se.uniforms;u.tDepth.value=c.depthTexture,u.uInvProj.value.copy(De),u.uProj.value.copy(a.projectionMatrix),u.uCamWorld.value.copy(a.matrixWorld),u.uFullTexel.value.set(1/x,1/v),u.uRadius.value=l.ao.radius,u.uStrength.value=l.ao.strength,u.uSunOn.value=n.on&&g[0].castShadow?1:0,u.uLDirV.value.copy(n.dir).transformDirection(a.matrixWorldInverse);for(let D=0;D<3;D++)u["tSh"+D].value=g[D].shadow.map.texture,u["uM"+D].value.copy(g[D].shadow.matrix);f(se,W),T.uniforms.tSrc.value=W.texture,T.uniforms.uStep.value.set(1/w,0),f(T,ae),T.uniforms.tSrc.value=ae.texture,T.uniforms.uStep.value.set(0,1/y),f(T,W)}let re=Ke(s.daylight,a);if(Y.uniforms.uWindowDepth.value=re>0?H.w:0,l.rays.enabled&&n&&n.rays>0&&n.sunVisible>0&&(ve.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),J.set(n.sunDir.x,n.sunDir.y,n.sunDir.z,0).applyMatrix4(ve),J.w>1e-4)){const u=J.x/J.w,D=J.y/J.w,M=Math.max(Math.abs(u),Math.abs(D));re=n.rays*n.sunVisible*l.rays.strength*(1-Ne(1,1.7,M)),re>.001?(V.uniforms.tColor.value=c.texture,V.uniforms.tDepth.value=c.depthTexture,V.uniforms.uFullTexel.value.set(1/x,1/v),V.uniforms.uThr.value=l.rays.threshold,V.uniforms.uCap.value=l.rays.cap,f(V,B),O.uniforms.tSrc.value=B.texture,O.uniforms.uSun.value.set(u*.5+.5,D*.5+.5),O.uniforms.uDensity.value=l.rays.density,O.uniforms.uDecay.value=l.rays.decay,O.uniforms.uSamples.value=l.rays.samples,f(O,I)):re=0}const j=l.dof,me=.5*j.sensor*be[5]/1e3,Ue=Math.max(j.focus,me*1.5),We=me*me/(j.fstop*(Ue-me))*.5*v/(j.sensor/1e3);p.focus.value=Ue,p.K.value=We;const _e=j.enabled&&We>.9&&s.dof!==!1&&d!==1;_e&&($.uniforms.tColor.value=c.texture,$.uniforms.tDepth.value=c.depthTexture,$.uniforms.uFullTexel.value.set(1/x,1/v),$.uniforms.uMaxBlur.value=j.maxBlur,f($,te),ee.uniforms.tSrc.value=te.texture,ee.uniforms.uTexel.value.set(1/w,1/y),ee.uniforms.uMaxBlur.value=j.maxBlur,f(ee,Q));const z=Y.uniforms;z.tColor.value=c.texture,z.tDepth.value=c.depthTexture,z.tDof.value=Q.texture,z.tShafts.value=R.texture,z.tRays.value=I.texture,z.uDofOn.value=_e?1:0,z.uShaftsOn.value=Re&&!tt?1:0,z.uRaysAmt.value=re,z.uHalf.value.set(w,y),z.tAO.value=W.texture,z.uAoOn.value=Le&&!at?l.ao.amount:0,f(Y,h.rt);const P=l.bloom;if(P.enabled&&P.strength>0){const u=Math.min(P.levels,m.length);let D=h.rt.texture,M=x,ke=v;for(let S=0;S<u;S++)q.uniforms.tSrc.value=D,q.uniforms.uTexel.value.set(1/M,1/ke),q.uniforms.uKaris.value=S===0?1:0,q.uniforms.uClamp.value=P.clamp,f(q,m[S]),D=m[S].texture,M=m[S].width,ke=m[S].height;for(let S=u-1;S>0;S--)ie.uniforms.tSrc.value=m[S].texture,ie.uniforms.uTexel.value.set(P.radius/m[S].width,P.radius/m[S].height),f(ie,m[S-1]);X.uniforms.tSrc.value=m[0].texture,X.uniforms.uTexel.value.set(P.radius/m[0].width,P.radius/m[0].height),X.uniforms.uScale.value=1/u,X.uniforms.uAlpha.value=d===1?P.heroStrength??P.strength:P.strength,f(X,h.rt)}return o.setRenderTarget(k),o.autoClear=L,o.setClearColor(ze,Je),Se=h,h}function Ye(t=null,a={}){const s=a.texture||(Se||ue(0)).rt.texture,d=o.getRenderTarget(),h=o.autoClear;o.autoClear=!1,ce.uniforms.tHDR.value=s,ce.uniforms.uScreen.value=t?0:1,f(ce,t),o.setRenderTarget(d),o.autoClear=h}const qe=new e.Vector3;function Xe(t){t&&(t.exposure!==void 0&&(E.uGrExposure.value=t.exposure),t.gTemp!==void 0&&E.uGrWhite.value.copy(ot(t.gTemp,t.gTint||0,qe)),t.gSat!==void 0&&(E.uGrSat.value=t.gSat),t.gContrast!==void 0&&(E.uGrLook.value.y=l.lookPower*t.gContrast),t.focus!==void 0&&(l.dof.focus=t.focus),t.fstop!==void 0&&(l.dof.fstop=t.fstop))}function Ze(){for(const t of[c,R,Z,B,I,te,Q,W,ae,...m])t?.depthTexture?.dispose(),t?.dispose();for(const t of N)t&&(t.rt.depthTexture.dispose(),t.rt.dispose());for(const t of[se,le,T,V,O,ne,de,$,ee,Y,q,ie,X,ce])t.dispose()}function Qe(t){const a=N[t];return a?a===Se?!1:(a.rt.depthTexture.dispose(),a.rt.dispose(),N[t]=null,!0):!0}const Ae={setSize:Ge,beginFrame:He,render:$e,present:Ye,applyState:Xe,dispose:Ze,releaseSlot:Qe,get hdrTexture(){return ue(0).rt.texture},get depthTexture(){return ue(0).rt.depthTexture},slot:ue,gradeUniforms:E,GRADE_GLSL:Oe,settings:l,_dbg:()=>({shaftMat:le,compMat:Y,aoMat:se,aoA:W,shA:R,shB:Z,ryB:I,dfB:Q,msaa:c,mips:m}),get stats(){return{studioRays:Y.uniforms.uWindowDepth.value>0?[w,y]:null,width:x,height:v,samples:ye,level:r.level,scale:r.scale*l.renderScale,frameMs:r.ema}}};return typeof window<"u"&&(window.__post=Ae),Ae}function Ne(o,C,F){const U=Math.min(1,Math.max(0,(F-o)/(C-o)));return U*U*(3-2*U)}export{Oe as GRADE_GLSL,yt as createPost,ot as whiteBalance};
