/**
 * High-precision procedural 3D particle sculpture generator:
 *  - Mode 0: 3D Samurai Warrior Bust (Suji-bachi fluted Kabuto, balanced Kuwagata
 *            crescent horns, Maedate sun disc, tiered Shikoro neck plates, sculpted
 *            Menpo iron mask + glowing ember eyes, layered Sode pauldrons, armored
 *            O-Yoroi cuirass with diagonal haori lapels, and Katana hilt).
 *  - Mode 1: 3D Volumetric Extruded Name Sculpture ("ASMIT" + "SMITRONIX" + crescent crown).
 *  - Mode 2: 3D Samurai Enso Ring & Twin Crossed Katanas Crest.
 */

export interface ParticleMorphData {
  count: number;
  samuraiPos: Float32Array;
  samuraiNorm: Float32Array;
  samuraiAccent: Float32Array;
  namePos: Float32Array;
  nameNorm: Float32Array;
  nameAccent: Float32Array;
  crestPos: Float32Array;
  crestNorm: Float32Array;
  crestAccent: Float32Array;
  seeds: Float32Array;
}

function createRng(seed = 0x5a3b19c7) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function normalize3(x: number, y: number, z: number): [number, number, number] {
  const len = Math.hypot(x, y, z) || 1;
  return [x / len, y / len, z / len];
}

function pushPoint(
  pos: Float32Array,
  norm: Float32Array,
  accent: Float32Array,
  idx: number,
  x: number,
  y: number,
  z: number,
  nx: number,
  ny: number,
  nz: number,
  acc: number
) {
  const i3 = idx * 3;
  pos[i3] = x;
  pos[i3 + 1] = y;
  pos[i3 + 2] = z;
  const [unx, uny, unz] = normalize3(nx, ny, nz);
  norm[i3] = unx;
  norm[i3 + 1] = uny;
  norm[i3 + 2] = unz;
  accent[idx] = acc;
}

/**
 * Mode 0: 3D Sculpted Samurai Warrior Bust (all parts balanced within y ∈ [-1.85, +1.68])
 */
function buildSamuraiBust(
  count: number,
  rng: () => number
): { pos: Float32Array; norm: Float32Array; accent: Float32Array } {
  const pos = new Float32Array(count * 3);
  const norm = new Float32Array(count * 3);
  const accent = new Float32Array(count);

  let idx = 0;
  const emit = (
    x: number,
    y: number,
    z: number,
    nx: number,
    ny: number,
    nz: number,
    acc = 0.0
  ) => {
    if (idx >= count) return;
    pushPoint(pos, norm, accent, idx++, x, y, z, nx, ny, nz, acc);
  };

  // Weighted budgets emphasizing front-visible face, kabuto, horns, shikoro & dense armored chest
  const nKabuto = Math.floor(count * 0.16);
  const nVisor = Math.floor(count * 0.045);
  const nHorns = Math.floor(count * 0.10);
  const nSunCrest = Math.floor(count * 0.022);
  const nShikoro = Math.floor(count * 0.125);
  const nFaceMask = Math.floor(count * 0.13);
  const nEyes = Math.floor(count * 0.013);
  const nNeck = Math.floor(count * 0.035);
  const nSode = Math.floor(count * 0.11);
  const nKatana = Math.floor(count * 0.038);
  const nTorso =
    count -
    (nKabuto +
      nVisor +
      nHorns +
      nSunCrest +
      nShikoro +
      nFaceMask +
      nEyes +
      nNeck +
      nSode +
      nKatana);

  // 1. KABUTO HELMET DOME (Suji-bachi fluted armor bowl)
  for (let i = 0; i < nKabuto; i++) {
    // Slightly bias front hemisphere so portrait reads ultra-dense
    const theta =
      rng() < 0.65
        ? (rng() - 0.5) * Math.PI * 1.35
        : rng() * Math.PI * 2;
    const phi = Math.acos(1 - rng() * 1.08);
    const sinPhi = Math.sin(phi);
    const cosPhi = Math.cos(phi);

    const rib = 1.0 + 0.032 * Math.pow(Math.abs(Math.cos(theta * 9)), 2.4) * sinPhi;
    const rx = 0.60 * rib;
    const ry = 0.53 * rib;
    const rz = 0.66 * rib;

    const jitter = (rng() - 0.5) * 0.014;
    const x = (rx + jitter) * sinPhi * Math.sin(theta);
    const y = 0.78 + (ry + jitter) * cosPhi;
    const z = -0.02 + (rz + jitter) * sinPhi * Math.cos(theta);

    const isCrown = phi < 0.22 ? 0.55 : 0;
    const ribGlow = Math.pow(Math.abs(Math.cos(theta * 9)), 5) * 0.34;
    emit(x, y, z, x / rx, (y - 0.78) / ry, (z + 0.02) / rz, Math.min(1, isCrown + ribGlow));
  }

  // 2. KABUTO BROW VISOR (Mabizashi) & CURLED TEMPLE FLANGES (Fukigaeshi)
  for (let i = 0; i < nVisor; i++) {
    if (i < nVisor * 0.66) {
      const t = (rng() - 0.5) * 2;
      const angle = t * 1.15;
      const depth = rng();
      const radius = 0.61 + depth * 0.18 * Math.cos(angle * 0.8);
      const x = Math.sin(angle) * radius * 0.96;
      const z = -0.01 + Math.cos(angle) * radius * 1.05;
      const y = 0.73 - depth * 0.095 - 0.035 * (1 - Math.cos(angle));
      const edgeGlow = depth > 0.78 ? 0.72 : 0.22;
      emit(x, y, z, Math.sin(angle) * 0.5, 0.7, Math.cos(angle), edgeGlow);
    } else {
      const side = rng() < 0.5 ? -1 : 1;
      const u = rng();
      const v = rng();
      const x = side * (0.57 + u * 0.18);
      const y = 0.48 + v * 0.24 - u * 0.03;
      const z = 0.24 - u * 0.14 + Math.sin(v * Math.PI) * 0.06;
      emit(x, y, z, side * 0.85, 0.15, 0.5, u > 0.7 ? 0.62 : 0.24);
    }
  }

  // 3. BALANCED SWEEPING KUWAGATA CRESCENT HORNS (framed cleanly below navbar!)
  for (let i = 0; i < nHorns; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    const t = Math.pow(rng(), 0.9);
    const sweep = t * 2.18;
    // Graceful broad crescent sweep peaking around y = 1.66
    const cx = side * (0.08 + Math.sin(sweep * 0.76) * 0.82 - Math.pow(t, 3.0) * 0.14);
    const cy = 0.95 + Math.pow(t, 1.38) * 0.74 - Math.sin(t * Math.PI) * 0.08;
    const cz = 0.61 - Math.pow(t, 1.4) * 0.30;

    const width = (0.04 + Math.sin(t * Math.PI) * 0.105) * (1.0 - Math.pow(t, 3.0) * 0.84);
    const thickness = 0.026 * (1.0 - t * 0.65);

    const a = rng() * Math.PI * 2;
    const radial = 0.55 + 0.45 * Math.sqrt(rng());
    const x = cx + Math.cos(a) * width * 0.5 * radial;
    const y = cy + Math.sin(a) * width * 0.75 * radial;
    const z = cz + Math.cos(a) * thickness * radial;

    emit(x, y, z, side * Math.cos(a) * 0.78, Math.sin(a) * 0.65, 0.22, 0.65 + t * 0.3);
  }

  // 4. MAEDATE SUN CREST MEDALLION
  for (let i = 0; i < nSunCrest; i++) {
    const r = Math.sqrt(rng()) * 0.13;
    const a = rng() * Math.PI * 2;
    const x = Math.cos(a) * r;
    const y = 0.97 + Math.sin(a) * r;
    const z = 0.66 + Math.cos((r / 0.13) * Math.PI * 0.5) * 0.03;
    const ring = r > 0.095 ? 0.94 : 0.42;
    emit(x, y, z, Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0.85, ring);
  }

  // 5. TIERED FLARED SHIKORO NECK GUARD (4 overlapping flared armor plates)
  const tiers = 4;
  for (let i = 0; i < nShikoro; i++) {
    const tier = Math.floor(rng() * tiers);
    const tFrac = tier / (tiers - 1);
    const sideAngle = 0.38 * Math.PI + rng() * (1.24 * Math.PI);
    const plateH = rng();

    const baseR = 0.60 + tFrac * 0.25 + plateH * 0.055;
    const y = 0.64 - tFrac * 0.38 - plateH * 0.115;
    const sideFlare = 1.0 + 0.14 * Math.abs(Math.sin(sideAngle));

    const x = Math.sin(sideAngle) * baseR * sideFlare;
    const z = -0.05 + Math.cos(sideAngle) * baseR * 0.94;
    const rimBoost = plateH > 0.8 ? 0.62 : 0.18;
    emit(x, y, z, Math.sin(sideAngle), 0.24, Math.cos(sideAngle), rimBoost);
  }

  // 6. SCULPTED SAMURAI FACE & FIERCE MENPO IRON MASK
  for (let i = 0; i < nFaceMask; i++) {
    const u = (rng() - 0.5) * 2; // -1..1
    const v = rng(); // 0 = chin, 1 = upper brow
    const azimuth = u * 1.2;

    const jawWidth = 0.31 + 0.23 * Math.sin(v * Math.PI * 0.84);
    const y = 0.11 + v * 0.56;

    // Sculpted nose bridge, fierce cheek plates, and horizontal menpo mouth ridges
    const nose = Math.exp(-Math.pow(u * 6.2, 2)) * Math.exp(-Math.pow((v - 0.48) * 3.8, 2)) * 0.11;
    const cheek = Math.exp(-Math.pow((Math.abs(u) - 0.42) * 4.2, 2)) * Math.exp(-Math.pow((v - 0.46) * 3.5, 2)) * 0.06;
    const maskRidge = v < 0.52 ? 0.032 + Math.sin(v * 34.0) * 0.01 : -0.015;

    const r = jawWidth + nose + cheek + maskRidge;
    const x = Math.sin(azimuth) * r * 0.95;
    const z = 0.04 + Math.cos(azimuth) * (r * 1.08);

    const inEyeSocket = v > 0.65 && v < 0.84 && Math.abs(u) > 0.13 && Math.abs(u) < 0.52;
    const zFinal = inEyeSocket ? z - 0.075 : z;

    // Highlight cheekbones, nose ridge, and menpo mask seam
    const seamGlow =
      Math.abs(v - 0.52) < 0.035 || (v < 0.45 && Math.abs(u) < 0.35 && Math.sin(v * 34.0) > 0.65)
        ? 0.52
        : 0.16;
    emit(x, y, zFinal, Math.sin(azimuth), (v - 0.45) * 0.22, Math.cos(azimuth), seamGlow);
  }

  // 7. FIERCE GLOWING MOLTEN EMBER EYES UNDER VISOR
  for (let i = 0; i < nEyes; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    const t = (rng() - 0.5) * 2;
    const thickness = (rng() - 0.5) * 2;
    const eyeW = 0.088;
    const eyeH = 0.020 * (1.0 - t * t * 0.72);
    const slant = t * side * 0.018;
    const x = side * 0.165 + t * eyeW;
    const y = 0.545 + slant + thickness * eyeH;
    const z = 0.52 - Math.abs(t) * 0.024;
    emit(x, y, z, 0, 0, 1, 1.0);
  }

  // 8. NECK & SEGMENTED THROAT ARMOR (NODOWA)
  for (let i = 0; i < nNeck; i++) {
    const a = (rng() - 0.5) * Math.PI * 1.6;
    const v = rng();
    const r = 0.31 - v * 0.04 + Math.sin(v * Math.PI * 4) * 0.014;
    const x = Math.sin(a) * r;
    const y = -0.17 + v * 0.31;
    const z = 0.01 + Math.cos(a) * r * 0.94;
    emit(x, y, z, Math.sin(a), 0.1, Math.cos(a), Math.sin(v * Math.PI * 4) > 0.6 ? 0.42 : 0.14);
  }

  // 9. LAYERED SODE ARMOR PAULDRONS (Organic Curved Shoulder Armor)
  const sodeLames = 5;
  for (let i = 0; i < nSode; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    const lame = Math.floor(rng() * sodeLames);
    const lFrac = lame / (sodeLames - 1);
    const u = (rng() - 0.5) * 2;
    const v = rng();

    const arcAngle = u * 1.18;
    const shoulderX = side * (0.86 + lFrac * 0.52 + v * 0.09);
    const shoulderY = -0.24 - lFrac * 0.76 - v * 0.16 - Math.abs(u) * 0.11;
    const shoulderZ = 0.02 + Math.sin(arcAngle) * (0.44 + lFrac * 0.12);

    const x = shoulderX + side * (Math.cos(arcAngle) - 0.72) * 0.16;
    const y = shoulderY;
    const z = shoulderZ;

    const plateRim = v > 0.78 || Math.abs(u) > 0.86 ? 0.65 : 0.18;
    emit(x, y, z, side * 0.8, 0.26, Math.sin(arcAngle) * 0.55, plateRim);
  }

  // 10. KATANA HILT & TSUBA BEHIND RIGHT SHOULDER
  for (let i = 0; i < nKatana; i++) {
    const dirX = 0.52;
    const dirY = 0.84;
    const dirZ = -0.14;
    const baseX = 0.62;
    const baseY = 0.04;
    const baseZ = -0.42;

    if (i < nKatana * 0.22) {
      const t = 0.22;
      const r = Math.sqrt(rng()) * 0.14;
      const a = rng() * Math.PI * 2;
      const px = -dirY;
      const py = dirX;
      const x = baseX + dirX * t + px * Math.cos(a) * r;
      const y = baseY + dirY * t + py * Math.cos(a) * r;
      const z = baseZ + dirZ * t + Math.sin(a) * r;
      emit(x, y, z, dirX, dirY, 0.4, r > 0.10 ? 0.88 : 0.48);
    } else {
      const t = 0.24 + rng() * 1.15;
      const a = rng() * Math.PI * 2;
      const wrap = 1.0 + 0.1 * Math.sin(t * 42) * Math.cos(a * 2);
      const px = -dirY;
      const py = dirX;
      const x = baseX + dirX * t + px * Math.cos(a) * 0.046 * wrap;
      const y = baseY + dirY * t + py * Math.cos(a) * 0.046 * wrap;
      const z = baseZ + dirZ * t + Math.sin(a) * 0.062 * wrap;
      emit(x, y, z, px * Math.cos(a), py * Math.cos(a), Math.sin(a), t > 1.32 ? 0.85 : 0.42);
    }
  }

  // 11. SCULPTED ARMORED TORSO (O-Yoroi Cuirass + Diagonal Samurai Haori Lapels)
  for (let i = 0; i < nTorso; i++) {
    const v = rng(); // 0 = bottom mist (-1.92), 1 = collar (-0.12)
    // Focus 74% of torso particles on the camera-facing front hemisphere for rich portrait density!
    const theta =
      rng() < 0.74
        ? (rng() - 0.5) * Math.PI * 1.18
        : rng() * Math.PI * 2;

    const y = -1.92 + v * 1.80;

    // Natural anatomical shoulder trapezius curve -> broad armored chest
    let widthX: number;
    let depthZ: number;
    if (v > 0.72) {
      // Smooth curved slope from neck collar to deltoid shoulders
      const s = (v - 0.72) / 0.28; // 0 = shoulder line, 1 = neck
      const ease = Math.pow(s, 1.45);
      widthX = 1.40 - ease * 1.08;
      depthZ = 0.52 - ease * 0.20;
    } else {
      const s = v / 0.72;
      widthX = 1.50 - (1.0 - s) * 0.08 + Math.sin(s * Math.PI) * 0.09;
      depthZ = 0.54 + Math.sin(s * Math.PI * 0.85) * 0.08;
    }

    const armorBand = Math.sin(v * 26.0) > 0.74 ? 0.026 : 0.0;
    const x = Math.sin(theta) * (widthX + armorBand);
    const z = -0.02 + Math.cos(theta) * (depthZ + armorBand);

    // Classic samurai V-collar & diagonal haori lapel lines across the chest!
    const frontFacing = Math.cos(theta) > 0.25;
    const lapelRight = frontFacing && Math.abs(x - (0.30 - (y + 0.45) * 0.42)) < 0.065;
    const lapelLeft = frontFacing && Math.abs(x + (0.30 - (y + 0.45) * 0.42)) < 0.065;
    const collarRim = v > 0.90 && frontFacing;

    const acc =
      lapelRight || lapelLeft
        ? 0.62
        : collarRim
        ? 0.55
        : armorBand > 0
        ? 0.30
        : 0.14;

    emit(
      x,
      y,
      z,
      Math.sin(theta) / widthX,
      v > 0.74 ? 0.55 : 0.06,
      Math.cos(theta) / depthZ,
      acc
    );
  }

  return { pos, norm, accent };
}

/**
 * Mode 1: 3D Volumetric Extruded Particle Name ("ASMIT" + "SMITRONIX" + Samurai Crest Arc)
 */
function buildNameSculpture(
  count: number,
  rng: () => number,
  primaryName = 'ASMIT',
  subtitle = 'SMITRONIX'
): { pos: Float32Array; norm: Float32Array; accent: Float32Array } {
  const pos = new Float32Array(count * 3);
  const norm = new Float32Array(count * 3);
  const accent = new Float32Array(count);

  const width = 1024;
  const height = 460;

  interface SamplePixel {
    x: number;
    y: number;
    isEdge: boolean;
    isPrimary: boolean;
  }

  const pixels: SamplePixel[] = [];

  if (typeof document !== 'undefined') {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Bold wide geometric display letters so "ASMIT" reads razor-sharp in 3D particles
      ctx.font = '900 220px "Arial Black", "Impact", sans-serif';
      ctx.fillText(primaryName, width / 2, height * 0.43);

      // Spaced handle underneath
      ctx.font = '700 48px "Space Grotesk", "Arial Black", sans-serif';
      ctx.fillText(subtitle.split('').join('  '), width / 2, height * 0.79);

      // Katana divider rule
      ctx.fillRect(width * 0.20, height * 0.65, width * 0.60, 6);

      const img = ctx.getImageData(0, 0, width, height).data;
      const alphaAt = (px: number, py: number) => {
        if (px < 0 || py < 0 || px >= width || py >= height) return 0;
        return img[(py * width + px) * 4 + 3];
      };

      for (let py = 2; py < height - 2; py += 2) {
        for (let px = 2; px < width - 2; px += 2) {
          if (alphaAt(px, py) > 120) {
            const isEdge =
              alphaAt(px - 3, py) < 100 ||
              alphaAt(px + 3, py) < 100 ||
              alphaAt(px, py - 3) < 100 ||
              alphaAt(px, py + 3) < 100;
            pixels.push({ x: px, y: py, isEdge, isPrimary: py < height * 0.63 });
          }
        }
      }
    }
  }

  const edgePixels = pixels.filter((p) => p.isEdge);
  const fillPixels = pixels.filter((p) => !p.isEdge);

  const nCrestArc = Math.floor(count * 0.11);
  const nNamePoints = count - nCrestArc;
  let idx = 0;

  for (let i = 0; i < nNamePoints; i++) {
    const useEdge = edgePixels.length > 0 && (rng() < 0.56 || fillPixels.length === 0);
    const pool = useEdge ? edgePixels : fillPixels.length > 0 ? fillPixels : pixels;

    if (pool.length === 0) {
      const a = rng() * Math.PI * 2;
      pushPoint(pos, norm, accent, idx++, Math.cos(a) * 1.2, Math.sin(a) * 1.2, 0, Math.cos(a), Math.sin(a), 0.3, 0.8);
      continue;
    }

    const p = pool[Math.floor(rng() * pool.length)];
    const wx = ((p.x / width) - 0.5) * 4.45 + (rng() - 0.5) * 0.012;
    const wy = (0.5 - (p.y / height)) * 2.02 + 0.08 + (rng() - 0.5) * 0.012;

    const depth = p.isPrimary ? 0.34 : 0.16;
    let wz: number;
    let nx: number;
    let ny: number;
    let nz: number;

    if (p.isEdge) {
      wz = (rng() - 0.5) * depth;
      const angle = rng() * Math.PI * 2;
      nx = Math.cos(angle) * 0.92;
      ny = Math.sin(angle) * 0.92;
      nz = 0.25;
    } else {
      const face = rng() < 0.82 ? 1 : -1;
      wz = face * (depth * 0.5 - rng() * 0.03);
      nx = (rng() - 0.5) * 0.25;
      ny = (rng() - 0.5) * 0.25;
      nz = face * 0.92;
    }

    const curveZ = -Math.pow(wx * 0.22, 2) * 0.4;
    const acc = p.isEdge ? (p.isPrimary ? 0.92 : 0.78) : (p.isPrimary ? 0.48 : 0.55);

    pushPoint(pos, norm, accent, idx++, wx, wy, wz + curveZ, nx, ny, nz, acc);
  }

  // Samurai Crescent Crown Arc floating above "ASMIT"
  for (let i = 0; i < nCrestArc; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    const t = Math.pow(rng(), 0.9);
    const sweep = t * 1.95;
    const cx = side * (0.14 + Math.sin(sweep * 0.72) * 1.15);
    const cy = 0.96 + Math.pow(t, 1.35) * 0.55 - Math.sin(t * Math.PI) * 0.07;
    const cz = -0.06 - t * 0.2;
    const w = (0.025 + Math.sin(t * Math.PI) * 0.06) * (1 - t * 0.72);
    const a = rng() * Math.PI * 2;
    pushPoint(
      pos,
      norm,
      accent,
      idx++,
      cx + Math.cos(a) * w,
      cy + Math.sin(a) * w,
      cz + (rng() - 0.5) * 0.03,
      side * 0.85,
      0.45,
      0.25,
      0.86 + t * 0.14
    );
  }

  return { pos, norm, accent };
}

/**
 * Mode 2: 3D Samurai Enso Ring & Crossed Katanas Crest
 */
function buildKatanaCrest(
  count: number,
  rng: () => number
): { pos: Float32Array; norm: Float32Array; accent: Float32Array } {
  const pos = new Float32Array(count * 3);
  const norm = new Float32Array(count * 3);
  const accent = new Float32Array(count);

  const nRing = Math.floor(count * 0.52);
  const nBlades = count - nRing;
  let idx = 0;

  for (let i = 0; i < nRing; i++) {
    const t = rng();
    const theta = -0.35 + t * Math.PI * 1.82;
    const majorR = 1.32 + Math.sin(t * 7.0) * 0.025;
    const brushR = (0.045 + Math.sin(t * Math.PI) * 0.15) * (0.65 + 0.35 * rng());
    const phi = rng() * Math.PI * 2;

    const r = majorR + Math.cos(phi) * brushR;
    const x = Math.cos(theta) * r;
    const y = 0.08 + Math.sin(theta) * r;
    const z = Math.sin(phi) * brushR * 0.75 + Math.cos(theta * 2) * 0.08;

    pushPoint(
      pos,
      norm,
      accent,
      idx++,
      x,
      y,
      z,
      Math.cos(theta) * Math.cos(phi),
      Math.sin(theta) * Math.cos(phi),
      Math.sin(phi),
      0.48 + Math.sin(t * Math.PI) * 0.45
    );
  }

  for (let i = 0; i < nBlades; i++) {
    const sword = i % 2 === 0 ? 1 : -1;
    const s = (rng() - 0.5) * 2;
    const isBlade = s > -0.42;
    const isTsuba = Math.abs(s + 0.42) < 0.035;

    const length = 1.92;
    const localX = s * length;
    const sori = isBlade ? Math.pow((s + 0.42) / 1.42, 2.0) * 0.14 : 0;

    let localY: number;
    let localZ: number;
    let acc: number;

    if (isTsuba) {
      const a = rng() * Math.PI * 2;
      const r = Math.sqrt(rng()) * 0.16;
      localY = Math.cos(a) * r;
      localZ = Math.sin(a) * r;
      acc = 0.94;
    } else if (isBlade) {
      const taper = 1.0 - Math.pow(Math.max(0, (s - 0.55) / 0.45), 1.6) * 0.92;
      const bladeW = 0.068 * taper;
      const edgeBias =
        rng() < 0.5
          ? (rng() < 0.5 ? 1 : -1) * (0.75 + rng() * 0.25)
          : (rng() - 0.5) * 2;
      localY = sori + edgeBias * bladeW;
      localZ = (rng() - 0.5) * 0.028 * taper;
      acc = Math.abs(edgeBias) > 0.72 ? 0.98 : 0.55;
    } else {
      const a = rng() * Math.PI * 2;
      localY = Math.cos(a) * 0.055;
      localZ = Math.sin(a) * 0.045;
      acc = 0.45;
    }

    const rot = sword * 0.68;
    const cosR = Math.cos(rot);
    const sinR = Math.sin(rot);

    const x = localX * cosR - localY * sinR;
    const y = 0.08 + localX * sinR + localY * cosR;
    const z = localZ + sword * 0.08;

    pushPoint(pos, norm, accent, idx++, x, y, z, -sinR * 0.7, cosR * 0.7, 0.35, acc);
  }

  return { pos, norm, accent };
}

export function createSamuraiParticleData(count = 50000): ParticleMorphData {
  const rng = createRng(0x20260409);

  const samurai = buildSamuraiBust(count, rng);
  const name = buildNameSculpture(count, rng, 'ASMIT', 'SMITRONIX');
  const crest = buildKatanaCrest(count, rng);

  const seeds = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    seeds[i * 3] = rng();
    seeds[i * 3 + 1] = rng();
    seeds[i * 3 + 2] = rng();
  }

  return {
    count,
    samuraiPos: samurai.pos,
    samuraiNorm: samurai.norm,
    samuraiAccent: samurai.accent,
    namePos: name.pos,
    nameNorm: name.norm,
    nameAccent: name.accent,
    crestPos: crest.pos,
    crestNorm: crest.norm,
    crestAccent: crest.accent,
    seeds,
  };
}
