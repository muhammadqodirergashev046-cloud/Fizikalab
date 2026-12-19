// Arximed kuchi fizikasi (SI birliklari: kg, m, s, N). React/Three'ga bog'liq emas.

export const G = 9.81;

export const MATERIALS = {
  foam:     { label: "Penoplast",  density: 30,   color: "#f3efe6", metalness: 0,   roughness: 0.9 },
  wood:     { label: "Yog'och",    density: 700,  color: "#b9814a", metalness: 0,   roughness: 0.75 },
  ice:      { label: "Muz",        density: 917,  color: "#bfe6ff", metalness: 0,   roughness: 0.15 },
  plastic:  { label: "Plastik",    density: 1150, color: "#ff6b6b", metalness: 0,   roughness: 0.4 },
  aluminum: { label: "Alyuminiy",  density: 2700, color: "#c9d1d9", metalness: 0.9, roughness: 0.3 },
  iron:     { label: "Temir",      density: 7800, color: "#6b7280", metalness: 0.95, roughness: 0.35 },
  custom:   { label: "O'zim tanlayman", density: 1000, color: "#ffc93c", metalness: 0.1, roughness: 0.5 },
};

export const FLUIDS = {
  water: { label: "Suv",        density: 1000, color: "#3aa7ff", opacity: 0.38 },
  oil:   { label: "Yog' (o'simlik)", density: 920, color: "#e8c547", opacity: 0.5 },
  alcohol: { label: "Spirt",    density: 790,  color: "#b8e6ff", opacity: 0.3 },
  brine: { label: "Tuzli suv",  density: 1200, color: "#58b6e8", opacity: 0.45 },
  mercury: { label: "Simob",    density: 13600, color: "#aab4c0", opacity: 0.85 },
};

export const TANK = { width: 0.4, height: 0.6, baseLevel: 0.3 }; // metr
export const TANK_AREA = TANK.width * TANK.width;

/** Hajm (m³) bo'yicha jism o'lchamlari. height — vertikal o'lcham. */
export function dimensions(shape, V) {
  if (shape === "sphere") { const r = Math.cbrt((3 * V) / (4 * Math.PI)); return { height: 2 * r, r }; }
  if (shape === "cylinder") { const r = Math.cbrt(V / (2 * Math.PI)); return { height: 2 * r, r }; } // h = 2r
  const a = Math.cbrt(V); return { height: a, side: a };
}

/** Jismning suyuqlik sirtidan pastdagi chuqurligi d (0..height) bo'yicha botgan hajm. */
export function submergedVolume(shape, V, d) {
  const { height } = dimensions(shape, V);
  const x = Math.min(Math.max(d, 0), height);
  if (x <= 0) return 0;
  if (x >= height) return V;
  if (shape === "sphere") { const r = height / 2; return (Math.PI * x * x * (3 * r - x)) / 3; }
  return V * (x / height); // kub va silindr: ko'ndalang kesim doimiy
}

export function classify(rhoObj, rhoFluid, tol = 0.01) {
  const ratio = rhoObj / rhoFluid;
  if (Math.abs(ratio - 1) <= tol) return "neutral";
  return ratio > 1 ? "sink" : "float";
}

/** Muvozanatdagi botgan hajm ulushi (suzayotgan jism uchun ρ_jism / ρ_suyuqlik). */
export function equilibriumFraction(rhoObj, rhoFluid) {
  return Math.min(1, rhoObj / rhoFluid);
}

export function forces({ shape, V, rhoObj, rhoFluid, y, level }) {
  const { height } = dimensions(shape, V);
  const depth = level - (y - height / 2);
  const Vb = submergedVolume(shape, V, depth);
  const FA = rhoFluid * G * Vb;
  const W = rhoObj * V * G;
  return { Vb, FA, W, height, mass: rhoObj * V };
}

/**
 * Bitta vaqt qadami (yarim-oshkor Eyler). state: {y, v}. Qaytaradi yangi state va kuchlar.
 * Hisobga olinadi: Arximed kuchi, og'irlik, qo'shilgan massa, suyuqlik qarshiligi, tank tubi.
 */
export function step(state, p, dt) {
  const { shape, V, rhoObj, rhoFluid, level } = p;
  const f = forces({ shape, V, rhoObj, rhoFluid, y: state.y, level });
  const m = f.mass;
  const submergedRatio = f.Vb / V;
  const aProj = V / f.height; // taxminiy ko'ndalang kesim yuzasi
  const Cd = shape === "sphere" ? 0.47 : 1.05;
  const mEff = m + 0.5 * rhoFluid * f.Vb; // qo'shilgan massa
  // qarshilik: faqat botgan qismga; kvadratik + kichik chiziqli (tebranishni so'ndiradi)
  const drag = -(0.5 * rhoFluid * Cd * aProj * Math.abs(state.v) * state.v + 0.6 * rhoFluid * aProj * state.v) * Math.min(1, submergedRatio * 2);
  let net = f.FA - f.W + drag;
  let { y, v } = state;
  let normal = 0;
  const floor = f.height / 2;
  v += (net / mEff) * dt;
  y += v * dt;
  if (y <= floor) {
    y = floor;
    if (v < 0) v = 0;
    if (f.FA - f.W < 0) normal = f.W - f.FA; // tayanch reaksiyasi
  }
  return { y, v, Vb: f.Vb, FA: f.FA, W: f.W, normal, net: f.FA - f.W + normal, mass: m, height: f.height };
}

export function waterLevel(Vb) {
  return TANK.baseLevel + Vb / TANK_AREA;
}
