/**
 * Custom GLSL shaders for the 3D Samurai Particle Bust & Name Reveal Morph.
 * Rich stippled volcanic-ember surface grain with incandescent vermilion-orange
 * Fresnel rim silhouette glow — zero blocky occlusion meshes required.
 */

export const SAMURAI_VERTEX_SHADER = /* glsl */ `
  attribute vec3 aNamePos;
  attribute vec3 aNameNorm;
  attribute float aNameAccent;

  attribute vec3 aCrestPos;
  attribute vec3 aCrestNorm;
  attribute float aCrestAccent;

  attribute vec3 aSamuraiNorm;
  attribute float aSamuraiAccent;
  attribute vec3 aSeed;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uMorphName;
  uniform float uMorphCrest;
  uniform float uBurst;
  uniform float uSlash;
  uniform vec3 uMouse3D;
  uniform float uMouseActive;

  varying float vRim;
  varying float vAccent;
  varying float vAlpha;
  varying float vSlashGlow;
  varying float vSpark;
  varying float vFrontDepth;

  vec3 swirlField(vec3 p, float t, vec3 seed) {
    float a = p.y * 2.1 + t * 2.4 + seed.x * 6.2831;
    float b = p.x * 1.9 - t * 1.8 + seed.y * 6.2831;
    return vec3(
      sin(a) * cos(b),
      cos(a * 0.8 + seed.z * 6.2831) + 0.35,
      sin(b + p.z * 1.7)
    );
  }

  void main() {
    float wSamurai = max(0.0, 1.0 - uMorphName - uMorphCrest);
    vec3 pos = position * wSamurai + aNamePos * uMorphName + aCrestPos * uMorphCrest;
    vec3 norm = normalize(aSamuraiNorm * wSamurai + aNameNorm * uMorphName + aCrestNorm * uMorphCrest + vec3(0.0001));
    float accent = aSamuraiAccent * wSamurai + aNameAccent * uMorphName + aCrestAccent * uMorphCrest;

    // Gentle living breathing & subtle thermal shimmer
    float breath = sin(uTime * 1.45 + aSeed.x * 6.2831) * 0.012;
    pos.y += breath * (1.0 - uMorphName * 0.5);
    pos += norm * (sin(uTime * 2.5 + aSeed.y * 24.0) * 0.005);

    // Katana diagonal slash wave
    float diagCoord = pos.x * 0.65 - pos.y * 0.76;
    float slashFront = mix(-2.6, 2.6, uSlash);
    float distToBlade = abs(diagCoord - slashFront);
    float slashBand = smoothstep(0.40, 0.0, distToBlade) * sin(uSlash * 3.14159);
    float sideSign = diagCoord >= slashFront ? 1.0 : -1.0;
    pos += vec3(0.76, 0.65, 0.22) * sideSign * slashBand * 0.16;
    vSlashGlow = slashBand;

    // Explosive swirling ember scatter during Reveal/Morph
    if (uBurst > 0.001) {
      vec3 swirl = swirlField(pos, uTime, aSeed);
      float radialBoost = 0.55 + aSeed.z * 1.05;
      pos += swirl * uBurst * radialBoost * 0.85;
      pos.z += (aSeed.x - 0.5) * uBurst * 1.35;
    }

    // Cursor 3D ember ripple
    if (uMouseActive > 0.01) {
      vec3 diff = pos - uMouse3D;
      float dist = length(diff);
      float repel = smoothstep(0.95, 0.0, dist) * uMouseActive;
      pos += normalize(diff + vec3(0.001)) * repel * 0.22;
      pos.z += repel * 0.15;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vec3 viewDir = normalize(-mvPosition.xyz);
    vec3 viewNormal = normalize(normalMatrix * norm);

    // Fresnel rim lighting for incandescent orange silhouette edges
    float ndotv = abs(dot(viewNormal, viewDir));
    float fresnel = pow(1.0 - clamp(ndotv, 0.0, 1.0), 1.85);

    // Subtle front-facing depth shading (backside particles stay dim charcoal-crimson)
    float facing = dot(viewNormal, viewDir);
    vFrontDepth = smoothstep(-0.35, 0.65, facing);

    vRim = clamp(fresnel, 0.0, 1.0);
    vAccent = accent;
    vSpark = aSeed.z;

    // Smooth mist dissolution at very bottom of Samurai torso
    float bottomFade = smoothstep(-1.95, -1.18, pos.y);
    float bustMist = mix(bottomFade, 1.0, clamp(uMorphName + uMorphCrest, 0.0, 1.0));
    vAlpha = bustMist * mix(0.45, 1.0, max(vFrontDepth * 0.85, max(vRim, accent)));

    // Crisp dense stippled particle sizing matching the reference point-cloud aesthetic
    float baseSize = mix(2.35, 3.85, max(vRim, accent * 0.85));
    baseSize += vSlashGlow * 2.5 + uBurst * 0.9;
    gl_PointSize = clamp(baseSize * uPixelRatio * (4.9 / max(1.2, -mvPosition.z)), 1.5, 9.5);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const SAMURAI_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying float vRim;
  varying float vAccent;
  varying float vAlpha;
  varying float vSlashGlow;
  varying float vSpark;
  varying float vFrontDepth;

  void main() {
    vec2 cxy = 2.0 * gl_PointCoord - 1.0;
    float r2 = dot(cxy, cxy);
    if (r2 > 1.0) discard;

    float core = exp(-r2 * 2.25);

    // Rich fiery terracotta-crimson front grain -> blazing orange Fresnel rim -> molten gold crest
    vec3 backDark   = vec3(0.24, 0.045, 0.025);   // #3D0B06 deep volcanic shadow
    vec3 emberBase  = vec3(0.68, 0.17, 0.045);    // #AD2B0B rich glowing ember grain (front surface!)
    vec3 emberWarm  = vec3(0.92, 0.30, 0.04);     // #EB4C0A vibrant burnt orange
    vec3 rimFire    = vec3(1.00, 0.45, 0.04);     // #FF730A blazing incandescent rim
    vec3 moltenGold = vec3(1.00, 0.80, 0.34);     // #FFCC57 crest & eyes
    vec3 bladeWhite = vec3(1.00, 0.96, 0.88);     // #FFF5E0 katana slash

    // Combine front surface visibility, Fresnel silhouette rim, armor accent, and grain variation
    float heat = clamp(
      vFrontDepth * 0.38 +
      vRim * 0.88 +
      vAccent * 0.56 +
      vSpark * 0.18,
      0.0,
      1.0
    );

    vec3 col = mix(backDark, emberBase, smoothstep(0.02, 0.32, heat));
    col = mix(col, emberWarm, smoothstep(0.28, 0.62, heat));
    col = mix(col, rimFire, smoothstep(0.58, 0.86, heat));
    col = mix(col, moltenGold, smoothstep(0.84, 1.0, heat));
    col = mix(col, bladeWhite, clamp(vSlashGlow * 1.15 + smoothstep(0.96, 1.0, vAccent), 0.0, 1.0));

    float alpha = core * vAlpha * (0.78 + 0.22 * heat);
    gl_FragColor = vec4(col, alpha);
  }
`;

export const EMBER_FIELD_VERTEX = /* glsl */ `
  attribute float aScale;
  attribute float aSpeed;
  attribute float aPhase;

  uniform float uTime;
  uniform float uPixelRatio;

  varying float vLife;

  void main() {
    vec3 pos = position;
    float cycle = fract(aPhase + uTime * aSpeed * 0.045);
    pos.y = mix(-2.6, 2.8, cycle);
    pos.x += sin(uTime * 0.7 + aPhase * 12.0) * 0.35;
    pos.z += cos(uTime * 0.5 + aPhase * 9.0) * 0.25;

    vLife = sin(cycle * 3.14159);
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = clamp(aScale * uPixelRatio * (5.2 / max(1.5, -mvPos.z)), 1.5, 9.0);
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const EMBER_FIELD_FRAGMENT = /* glsl */ `
  precision mediump float;
  varying float vLife;

  void main() {
    vec2 cxy = 2.0 * gl_PointCoord - 1.0;
    float r2 = dot(cxy, cxy);
    if (r2 > 1.0) discard;
    float glow = exp(-r2 * 3.1);
    vec3 color = mix(vec3(0.95, 0.24, 0.04), vec3(1.0, 0.72, 0.25), glow);
    gl_FragColor = vec4(color, glow * vLife * 0.72);
  }
`;
