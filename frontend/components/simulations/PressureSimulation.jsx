'use client';
import { useMemo, useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import SimulationLayout from '@/components/SimulationLayout';
import { computePressure, LIQUIDS_PRESSURE } from '@/lib/physics/pressure';
import { PRESSURE_CONFIG } from '@/lib/physics/labConfigs';

const PRESETS = [
  { name: 'O‘tkir mix (kichik yuza)', force: 100, area: 0.005, liquid: 'water', depth: 1 },
  { name: 'Chang‘i (katta yuza)', force: 600, area: 0.25, liquid: 'water', depth: 0.5 },
  { name: 'Chuqur suv osti', force: 200, area: 0.05, liquid: 'water', depth: 10 },
];

export default function PressureSimulation() {
  const [force, setForce] = useState(200);
  const [area, setArea] = useState(0.05);
  const [liquid, setLiquid] = useState('water');
  const [depth, setDepth] = useState(2);
  const [playing, setPlaying] = useState(true);
  const [showVectors, setShowVectors] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [showValues, setShowValues] = useState(true);

  const density = LIQUIDS_PRESSURE[liquid].density;
  const phys = useMemo(
    () => computePressure({ force, area, density, depth }),
    [force, area, density, depth]
  );

  const depthData = useMemo(() => {
    return Array.from({ length: 11 }, (_, h) => ({
      h,
      p: Number(((density * 9.8 * h) / 1000).toFixed(2)),
    }));
  }, [density]);

  const applyPreset = (p) => {
    setForce(p.force);
    setArea(p.area);
    setLiquid(p.liquid);
    setDepth(p.depth);
  };

  const challengeSolved = phys.solidPressure >= 10000 && phys.solidPressure <= 15000;

  const canvas = (
    <div className="relative h-full min-h-[420px] w-full grid sm:grid-cols-2 gap-4 items-center bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 p-6">
      {showGrid && (
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: 'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      )}

      {/* Qattiq jism bosimi */}
      <div className="relative z-10 flex flex-col items-center gap-3">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Qattiq jism bosimi</p>
        <svg viewBox="0 0 220 200" className="w-48 h-48">
          {/* Kuch strelkasi */}
          {showVectors && (
            <g>
              <line x1="110" y1="15" x2="110" y2="65" stroke="#ef4444" strokeWidth="4" />
              <polygon points="103,60 117,60 110,72" fill="#ef4444" />
              {showValues && (
                <text x="122" y="42" fill="#ef4444" fontSize="12" fontWeight="bold">
                  F = {force} N
                </text>
              )}
            </g>
          )}
          {/* Jism */}
          <rect
            x={110 - Math.max(16, Math.min(80, area * 280)) / 2}
            y="75"
            width={Math.max(16, Math.min(80, area * 280))}
            height="55"
            rx="6"
            fill="#4f46e5"
          />
          {/* Tayanch */}
          <rect x="20" y="130" width="180" height="16" rx="4" fill="#94a3b8" />
          <text x="110" y="168" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="bold">
            p = {(phys.solidPressure / 1000).toFixed(2)} kPa
          </text>
        </svg>
      </div>

      {/* Gidrostatik bosim */}
      <div className="relative z-10 flex flex-col items-center gap-3">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Suyuqlik bosimi (p = ρgh)</p>
        <svg viewBox="0 0 220 200" className="w-48 h-48">
          <rect x="40" y="30" width="140" height="140" rx="10" fill="none" stroke="#64748b" strokeWidth="3" />
          <rect
            x="42"
            y="45"
            width="136"
            height="123"
            rx="8"
            fill={LIQUIDS_PRESSURE[liquid].color}
            fillOpacity="0.35"
          />
          {/* Chuqurlik nuqtasi */}
          <circle cx="110" cy={45 + (depth / 15) * 115} r="8" fill="#f59e0b" stroke="#fff" strokeWidth="2" />
          {showValues && (
            <text x="110" y="190" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="bold">
              h = {depth} m → {(phys.hydrostaticPressure / 1000).toFixed(2)} kPa
            </text>
          )}
        </svg>
      </div>
    </div>
  );

  const controls = (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-[var(--muted)]">Tayyor tajribalar</label>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.name}
              onClick={() => applyPreset(p)}
              className="rounded-xl border border-[var(--line)] bg-[var(--hover)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex justify-between text-xs font-semibold mb-1">
          <span>Bosim kuchi (F)</span>
          <span>{force} N</span>
        </div>
        <input type="range" min="10" max="1000" step="10" value={force} onChange={(e) => setForce(Number(e.target.value))} className="range" />
      </div>

      <div>
        <div className="flex justify-between text-xs font-semibold mb-1">
          <span>Tayanch yuzasi (S)</span>
          <span>{area} m²</span>
        </div>
        <input type="range" min="0.005" max="0.3" step="0.005" value={area} onChange={(e) => setArea(Number(e.target.value))} className="range" />
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-[var(--muted)]">Suyuqlik turi</label>
        <div className="grid grid-cols-3 gap-1.5">
          {Object.entries(LIQUIDS_PRESSURE).map(([k, l]) => (
            <button
              key={k}
              onClick={() => setLiquid(k)}
              className={`rounded-xl border px-2 py-1.5 text-xs font-semibold ${
                liquid === k ? 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]' : 'border-[var(--line)]'
              }`}
            >
              {l.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex justify-between text-xs font-semibold mb-1">
          <span>Chuqurlik (h)</span>
          <span>{depth} m</span>
        </div>
        <input type="range" min="0" max="15" step="0.5" value={depth} onChange={(e) => setDepth(Number(e.target.value))} className="range" />
      </div>
    </div>
  );

  return (
    <SimulationLayout
      {...PRESSURE_CONFIG}
      playing={playing}
      onTogglePlay={() => setPlaying((p) => !p)}
      onReset={() => applyPreset({ force: 200, area: 0.05, liquid: 'water', depth: 2 })}
      showVectors={showVectors}
      onToggleVectors={() => setShowVectors((v) => !v)}
      showGrid={showGrid}
      onToggleGrid={() => setShowGrid((g) => !g)}
      showValues={showValues}
      onToggleValues={() => setShowValues((v) => !v)}
      canvas={canvas}
      controls={controls}
      metrics={[
        { label: 'Qattiq jism bosimi', value: (phys.solidPressure / 1000).toFixed(2), unit: 'kPa' },
        { label: 'Gidrostatik bosim', value: (phys.hydrostaticPressure / 1000).toFixed(2), unit: 'kPa' },
        { label: 'Umumiy bosim', value: (phys.totalPressure / 1000).toFixed(2), unit: 'kPa' },
        { label: 'Suyuqlik zichligi', value: density, unit: 'kg/m³' },
      ]}
      chart={
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={depthData}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis dataKey="h" fontSize={11} unit="m" />
            <YAxis fontSize={11} unit="kPa" />
            <Tooltip />
            <Area type="monotone" dataKey="p" name="Bosim (kPa)" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.2} />
          </AreaChart>
        </ResponsiveContainer>
      }
      formulas={[
        {
          title: 'Qattiq jism bosimi',
          tex: 'p = \\frac{F}{S}',
          liveTex: `p = \\frac{${force}}{${area}} = ${phys.solidPressure.toFixed(0)}\\text{ Pa}`,
        },
        {
          title: 'Gidrostatik bosim',
          tex: 'p_h = \\rho \\cdot g \\cdot h',
          liveTex: `p_h = ${density} \\cdot 9.8 \\cdot ${depth} = ${phys.hydrostaticPressure.toFixed(0)}\\text{ Pa}`,
        },
      ]}
      explanation={`Kuch ${force} N va yuza ${area} m² bo'lganda qattiq jism bosimi ${(phys.solidPressure / 1000).toFixed(2)} kPa ga teng. ${depth} m chuqurlikdagi ${LIQUIDS_PRESSURE[liquid].name.toLowerCase()} bosimi esa ${(phys.hydrostaticPressure / 1000).toFixed(2)} kPa.`}
      challenge={{
        title: 'Aniq bosim',
        description: 'Kuch va yuzani shunday sozlangki, qattiq jism bosimi 10 kPa dan 15 kPa gacha bo‘lsin.',
        solved: challengeSolved,
        points: 15,
      }}
    />
  );
}
