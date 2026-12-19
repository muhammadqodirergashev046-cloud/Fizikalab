import { test } from "node:test";
import assert from "node:assert/strict";
import { G, step, classify, submergedVolume, waterLevel } from "./archimedes.js";

test("F_A = rho*g*V to'liq botganda", () => {
  const V = 0.002;
  const s = step({ y: 0.1, v: 0 }, { shape: "cube", V, rhoObj: 2700, rhoFluid: 1000, level: 0.35 }, 0.001);
  assert.ok(Math.abs(s.FA - 1000 * G * V) < 1e-9);
});

test("yog'och suzadi: muvozanatda botgan ulush ~ 0.7", () => {
  const V = 0.002; let st = { y: 0.3, v: 0 }; let level = 0.3;
  for (let i = 0; i < 60000; i++) {
    const r = step(st, { shape: "cube", V, rhoObj: 700, rhoFluid: 1000, level }, 1 / 240);
    st = { y: r.y, v: r.v }; level = waterLevel(r.Vb);
  }
  const fr = step(st, { shape: "cube", V, rhoObj: 700, rhoFluid: 1000, level }, 1e-6).Vb / V;
  assert.ok(Math.abs(fr - 0.7) < 0.02, `ulush ${fr}`);
});

test("temir cho'kadi va tubida to'xtaydi", () => {
  const V = 0.001; let st = { y: 0.4, v: 0 }; let level = 0.3;
  for (let i = 0; i < 20000; i++) {
    const r = step(st, { shape: "sphere", V, rhoObj: 7800, rhoFluid: 1000, level }, 1 / 240);
    st = { y: r.y, v: r.v }; level = waterLevel(r.Vb);
  }
  assert.ok(st.v === 0 && st.y > 0);
});

test("classify va shar kesimi", () => {
  assert.equal(classify(700, 1000), "float");
  assert.equal(classify(1000, 1000), "neutral");
  assert.equal(classify(2700, 1000), "sink");
  const V = 0.001, h = 2 * Math.cbrt((3 * V) / (4 * Math.PI));
  assert.ok(Math.abs(submergedVolume("sphere", V, h / 2) - V / 2) < 1e-12);
});
