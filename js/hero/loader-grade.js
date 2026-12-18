const e=`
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
`;function r(c){return{uGrExposure:{value:1},uGrWhite:{value:new c.Vector3(1,1,1)},uGrSat:{value:1},uGrOp:{value:0},uGrLook:{value:new c.Vector4(1,1.3,1.32,0)},uGrLift:{value:new c.Vector3(.004,.003,.006)},uGrGain:{value:new c.Vector3(1,1,1)},uGrGamma:{value:new c.Vector3(1,1,1)},uGrShadowTint:{value:new c.Vector3(.98,1,1.03)},uGrHighTint:{value:new c.Vector3(1.02,1,.97)}}}export{e as GRADE_GLSL,r as makeGradeUniforms};
