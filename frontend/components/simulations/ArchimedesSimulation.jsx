'use client';
import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { LineChart, Line, XAxis, YAxis, Tooltip as RTooltip, ResponsiveContainer, Legend } from 'recharts';
import Scene from './archimedes/Scene.jsx';
import { useArchimedesStore } from '@/store/useArchimedesStore';
import { MATERIALS, FLUIDS, equilibriumFraction } from '@/lib/physics/archimedes';
import { useQuality, hasWebGL } from '@/hooks/useQuality';
import { useActive } from '@/hooks/useInView';
import { Slider, Segmented, Toggle, Button } from '@/components/ui/controls';

const VERDICT = {
  float: { text: 'Jism suzadi', cls: 'bg-sky-500' },
  sink: { text: "Jism cho'kadi", cls: 'bg-rose-500' },
  neutral: { text: 'Jism muallaq qoladi', cls: 'bg-emerald-500' },
};

export default function ArchimedesSimulation() {
  const [quality, setQuality] = useQuality();
  const [webgl, setWebgl] = useState(true);
  const [wrap, active] = useActive();
  const s = useArchimedesStore();
  useEffect(() => setWebgl(hasWebGL()), []);
  useEffect(() => () => useArchimedesStore.getState().reset(), []);
  const r = s.readout;
  const verdict = r && VERDICT[r.verdict];
  const density = s.material === 'custom' ? s.customDensity : MATERIALS[s.material].density;
  const mass = (density * s.volumeL) / 1000;

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div ref={wrap} className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-gradient-to-b from-sky-100 to-white dark:from-slate-800 dark:to-slate-950" style={{ minHeight: 420 }}>
        {webgl ? (
          <Canvas
            className="!absolute inset-0"
            shadows={quality === 'high'}
            dpr={quality === 'high' ? [1, 2] : 1}
            frameloop={active ? 'always' : 'never'}
            camera={{ position: [3.4, 2.4, 3.8], fov: 40 }}
            gl={{ antialias: quality === 'high', powerPreference: 'high-performance', alpha: true }}
          >
            <Scene quality={quality} />
          </Canvas>
        ) : (
          <Fallback2D density={density} fluidDensity={FLUIDS[s.fluid].density} />
        )}

        {verdict && (
          <div className={`absolute left-3 top-3 rounded-full px-4 py-1.5 text-sm font-bold text-white shadow ${verdict.cls}`} role="status">
            {verdict.text}
          </div>
        )}
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-3 rounded-xl bg-white/80 px-3 py-2 text-xs font-semibold backdrop-blur dark:bg-slate-900/70">
          <Legend3 c="#ff4d5e" t="Og'irlik kuchi" /><Legend3 c="#1f8bff" t="Arximed kuchi" /><Legend3 c="#22c08a" t="Teng ta'sir etuvchi" />
        </div>
        <button onClick={() => setQuality(quality === 'high' ? 'low' : 'high')}
          className="absolute right-3 top-3 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold backdrop-blur dark:bg-slate-900/70"
          title="Telefon sekin ishlasa, 'Yengil' rejimni tanlang">
          Sifat: {quality === 'high' ? "Yuqori" : 'Yengil'}
        </button>
      </div>

      <aside className="flex flex-col gap-4">
        <section className="panel space-y-4">
          <div className="flex gap-2">
            {s.status === 'held'
              ? <Button onClick={s.release} variant="primary" className="flex-1">Jismni qo'yib yuborish</Button>
              : <Button onClick={s.togglePause} variant="primary" className="flex-1">{s.status === 'running' ? 'Pauza' : 'Davom etish'}</Button>}
            <Button onClick={s.reset}>Reset</Button>
          </div>
          <Segmented label="Jism shakli" value={s.shape} onChange={(v) => s.set({ shape: v })}
            options={[['cube', 'Kub'], ['sphere', 'Shar'], ['cylinder', 'Silindr']]} />
          <label className="block text-sm font-semibold">Material
            <select className="field mt-1 w-full" value={s.material} onChange={(e) => s.set({ material: e.target.value })}>
              {Object.entries(MATERIALS).map(([k, m]) => <option key={k} value={k}>{m.label}{k !== 'custom' ? ` — ${m.density} kg/m³` : ''}</option>)}
            </select>
          </label>
          {s.material === 'custom' && (
            <Slider label="Jism zichligi" unit="kg/m³" min={10} max={9000} step={10} value={s.customDensity} onChange={(v) => s.set({ customDensity: v })}
              hint="Zichlik = massa / hajm" />
          )}
          <Slider label="Hajm" unit="litr" min={0.2} max={6} step={0.1} value={s.volumeL} onChange={(v) => s.set({ volumeL: v })}
            hint={`Massa = zichlik × hajm = ${mass.toFixed(2)} kg`} />
          <label className="block text-sm font-semibold">Suyuqlik
            <select className="field mt-1 w-full" value={s.fluid} onChange={(e) => s.set({ fluid: e.target.value })}>
              {Object.entries(FLUIDS).map(([k, f]) => <option key={k} value={k}>{f.label} — {f.density} kg/m³</option>)}
            </select>
          </label>
          <div className="flex flex-col gap-2">
            <Toggle label="Kuch vektorlarini ko'rsat" checked={s.showVectors} onChange={(v) => s.set({ showVectors: v })} />
            <Toggle label="Suv to'lqinlari" checked={s.showWaves} onChange={(v) => s.set({ showWaves: v })} />
          </div>
        </section>

        <section className="panel">
          <h3 className="mb-2 font-bold">Hisoblangan qiymatlar</h3>
          <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm">
            <Row k="Massa m" v={r ? `${r.mass.toFixed(2)} kg` : '—'} />
            <Row k="Zichlik ρ jism" v={r ? `${Math.round(r.rhoObj)} kg/m³` : '—'} />
            <Row k="Botgan hajm V_b" v={r ? `${(r.Vb * 1000).toFixed(2)} L` : '—'} />
            <Row k="Botgan ulush" v={r ? `${Math.round((r.Vb / r.V) * 100)} %` : '—'} />
            <Row k="F_og'irlik" v={r ? `${r.W.toFixed(2)} N` : '—'} color="#ff4d5e" />
            <Row k="F_A (Arximed)" v={r ? `${r.FA.toFixed(2)} N` : '—'} color="#1f8bff" />
            <Row k="Teng ta'sir etuvchi" v={r ? `${r.net.toFixed(2)} N` : '—'} color="#22c08a" />
            <Row k="Tezlik" v={r ? `${r.v.toFixed(2)} m/s` : '—'} />
          </dl>
          {r && r.verdict === 'float' && (
            <p className="mt-3 rounded-lg bg-sky-50 p-2 text-xs dark:bg-sky-950">
              Muvozanatda jismning <b>{Math.round(equilibriumFraction(r.rhoObj, r.rhoF) * 100)}%</b> qismi suvga botadi (ρ_jism / ρ_suyuqlik).
            </p>
          )}
        </section>

        <section className="panel">
          <h3 className="mb-2 font-bold">Kuch–vaqt grafigi</h3>
          <div style={{ height: 150 }}>
            <ResponsiveContainer>
              <LineChart data={s.history} margin={{ left: -18, right: 6, top: 4 }}>
                <XAxis dataKey="t" tick={{ fontSize: 10 }} unit=" s" />
                <YAxis tick={{ fontSize: 10 }} unit=" N" />
                <RTooltip /><Legend wrapperStyle={{ fontSize: 11 }} />
                <Line dataKey="W" name="F_og'" stroke="#ff4d5e" dot={false} isAnimationActive={false} />
                <Line dataKey="FA" name="F_A" stroke="#1f8bff" dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </aside>
    </div>
  );
}

const Row = ({ k, v, color }) => (
  <>
    <dt className="text-[var(--muted)]">{k}</dt>
    <dd className="text-right font-bold tabular-nums" style={color ? { color } : undefined}>{v}</dd>
  </>
);
const Legend3 = ({ c, t }) => <span className="flex items-center gap-1.5"><i className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: c }} />{t}</span>;

// WebGL yo'q qurilmalar uchun oddiy 2D (muvozanat holati)
function Fallback2D({ density, fluidDensity }) {
  const frac = Math.min(1, density / fluidDensity);
  const size = 90, water = 190, top = water - size * frac;
  return (
    <svg viewBox="0 0 300 300" className="absolute inset-0 h-full w-full" role="img" aria-label="Muvozanat holati">
      <rect x="40" y="60" width="220" height="200" rx="8" fill="none" stroke="#8fb8d9" strokeWidth="3" />
      <rect x="42" y={water} width="216" height={258 - water} fill="#3aa7ff" opacity=".4" />
      <rect x="105" y={frac < 1 ? top : 258 - size} width={size} height={size} fill={density > fluidDensity ? '#6b7280' : '#b9814a'} />
      <text x="150" y="40" textAnchor="middle" fontSize="14" fill="currentColor">WebGL qo'llab-quvvatlanmaydi — 2D ko'rinish</text>
    </svg>
  );
}
