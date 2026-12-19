'use client';
import { useEffect, useMemo, useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import SimulationLayout from '@/components/SimulationLayout';
import { computeFriction, SURFACES } from '@/lib/physics/friction';
import { FRICTION_CONFIG } from '@/lib/physics/labConfigs';

const PRESETS = [
  { name: 'Muz ustida chanada', surface: 'ice', angle: 5, mass: 4, force: 5 },
  { name: "Qiyalikda sirpanish", surface: 'wood', angle: 25, mass: 6, force: 0 },
  { name: 'Og‘ir quti asfaltda', surface: 'asphalt', angle: 0, mass: 12, force: 60 },
];

export default function FrictionSimulation() {
  const [surface, setSurface] = useState('wood');
  const [mu, setMu] = useState(SURFACES.wood.mu);
  const [mass, setMass] = useState(5);
  const [angle, setAngle] = useState(10);
  const [appliedForce, setAppliedForce] = useState(15);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [showVectors, setShowVectors] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [showValues, setShowValues] = useState(true);

  const [pos, setPos] = useState(0); // 0..100% along track
  const [vel, setVel] = useState(0);
  const [history, setHistory] = useState([]);

  const phys = useMemo(
    () => computeFriction({ mass, mu, angleDeg: angle, appliedForce }),
    [mass, mu, angle, appliedForce]
  );

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      const dt = 0.05 * speed;
      setVel((v) => {
        const nextV = phys.isMoving ? Math.max(-25, Math.min(25, v + phys.acceleration * dt)) : 0;
        setPos((p) => {
          let nextP = p + nextV * dt * 4;
          if (nextP > 90) nextP = 10;
          if (nextP < 5) nextP = 85;
          return nextP;
        });
        setHistory((h) => [...h.slice(-29), { t: h.length + 1, v: Number(nextV.toFixed(2)), a: Number(phys.acceleration.toFixed(2)) }]);
        return nextV;
      });
    }, 50);
    return () => clearInterval(id);
  }, [playing, speed, phys]);

  const handleReset = () => {
    setPos(15);
    setVel(0);
    setHistory([]);
  };

  const applyPreset = (p) => {
    setSurface(p.surface);
    setMu(SURFACES[p.surface].mu);
    setAngle(p.angle);
    setMass(p.mass);
    setAppliedForce(p.force);
    handleReset();
  };

  const challengeSolved = phys.isMoving && phys.acceleration > 0 && phys.acceleration < 1.5;

  const canvas = (
    <div className="relative h-full min-h-[420px] w-full flex items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 p-6">
      {showGrid && (
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      )}

      <svg viewBox="0 0 600 320" className="w-full max-w-2xl overflow-visible">
        <g transform={`translate(300, 210) rotate(${angle}) translate(-300, -210)`}>
          {/* Sirt */}
          <rect x="40" y="210" width="520" height="18" rx="6" fill={SURFACES[surface]?.color || '#64748b'} />
          {/* Jism */}
          <g transform={`translate(${60 + (pos / 100) * 420}, 158)`}>
            <rect width="56" height="52" rx="8" fill="#4f46e5" stroke="#fff" strokeWidth="2" />
            <text x="28" y="31" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">
              {mass} kg
            </text>

            {showVectors && (
              <>
                {/* Og'irlik kuchi */}
                <line x1="28" y1="26" x2="28" y2={26 + Math.min(70, phys.weight * 0.6)} stroke="#ef4444" strokeWidth="3" />
                {showValues && (
                  <text x="34" y={36 + Math.min(60, phys.weight * 0.5)} fill="#ef4444" fontSize="11" fontWeight="bold">
                    mg={phys.weight.toFixed(1)}N
                  </text>
                )}

                {/* Ishqalanish kuchi */}
                <line x1="28" y1="45" x2={28 - Math.min(80, phys.frictionForce * 1.1)} y2="45" stroke="#f59e0b" strokeWidth="3" />
                {showValues && (
                  <text x="0" y="64" fill="#f59e0b" fontSize="11" fontWeight="bold">
                    F_ishq={phys.frictionForce.toFixed(1)}N
                  </text>
                )}

                {/* Tortish kuchi */}
                {appliedForce > 0 && (
                  <line x1="56" y1="26" x2={56 + Math.min(90, appliedForce * 1.1)} y2="26" stroke="#10b981" strokeWidth="3" />
                )}
              </>
            )}
          </g>
        </g>
      </svg>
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

      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-[var(--muted)]">Sirt turi</label>
        <div className="grid grid-cols-2 gap-1.5">
          {Object.entries(SURFACES).map(([k, s]) => (
            <button
              key={k}
              onClick={() => {
                setSurface(k);
                setMu(s.mu);
              }}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                surface === k ? 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]' : 'border-[var(--line)]'
              }`}
            >
              {s.name} (μ={s.mu})
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex justify-between text-xs font-semibold mb-1">
          <span>Massa (m)</span>
          <span>{mass} kg</span>
        </div>
        <input type="range" min="1" max="20" step="1" value={mass} onChange={(e) => setMass(Number(e.target.value))} className="range" />
      </div>

      <div>
        <div className="flex justify-between text-xs font-semibold mb-1">
          <span>Qiyalik burchagi (α)</span>
          <span>{angle}°</span>
        </div>
        <input type="range" min="0" max="45" step="1" value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="range" />
      </div>

      <div>
        <div className="flex justify-between text-xs font-semibold mb-1">
          <span>Tortish kuchi (F)</span>
          <span>{appliedForce} N</span>
        </div>
        <input type="range" min="0" max="120" step="1" value={appliedForce} onChange={(e) => setAppliedForce(Number(e.target.value))} className="range" />
      </div>
    </div>
  );

  return (
    <SimulationLayout
      {...FRICTION_CONFIG}
      playing={playing}
      onTogglePlay={() => setPlaying((p) => !p)}
      onReset={handleReset}
      speed={speed}
      onSpeedChange={setSpeed}
      showVectors={showVectors}
      onToggleVectors={() => setShowVectors((v) => !v)}
      showGrid={showGrid}
      onToggleGrid={() => setShowGrid((g) => !g)}
      showValues={showValues}
      onToggleValues={() => setShowValues((v) => !v)}
      canvas={canvas}
      controls={controls}
      metrics={[
        { label: 'Normal bosim (N)', value: phys.normal.toFixed(1), unit: 'N' },
        { label: 'Ishqalanish (F_ishq)', value: phys.frictionForce.toFixed(1), unit: 'N' },
        { label: 'Teng ta’sir (F_net)', value: phys.netForce.toFixed(1), unit: 'N' },
        { label: 'Tezlanish (a)', value: phys.acceleration.toFixed(2), unit: 'm/s²' },
      ]}
      chart={
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis dataKey="t" hide />
            <YAxis fontSize={11} />
            <Tooltip />
            <Line type="monotone" dataKey="v" name="Tezlik (m/s)" stroke="#4f46e5" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      }
      formulas={[
        {
          title: 'Ishqalanish kuchi',
          tex: 'F_{\\text{ishq}} = \\mu \\cdot m \\cdot g \\cdot \\cos(\\alpha)',
          liveTex: `F_{\\text{ishq}} = ${mu} \\cdot ${mass} \\cdot 9.8 \\cdot \\cos(${angle}^\\circ) = ${phys.maxFriction.toFixed(2)}\\text{ N}`,
        },
        {
          title: 'Nyutonning 2-qonuni',
          tex: 'a = \\frac{F_{\\text{net}}}{m}',
          liveTex: `a = \\frac{${phys.netForce.toFixed(2)}}{${mass}} = ${phys.acceleration.toFixed(2)}\\text{ m/s}^2`,
        },
      ]}
      explanation={
        phys.isMoving
          ? `Harakatlantiruvchi kuch maksimal ishqalanish kuchidan (${phys.maxFriction.toFixed(1)} N) katta, shuning uchun jism ${phys.acceleration.toFixed(2)} m/s² tezlanish bilan harakatlanmoqda.`
          : `Harakatlantiruvchi kuch tinchlikdagi maksimal ishqalanish kuchidan (${phys.maxFriction.toFixed(1)} N) oshmadi — jism joyida turibdi.`
      }
      challenge={{
        title: 'Sekin sirpanish',
        description: 'Parametrlarni shunday sozlangki, jism 0 dan katta, lekin 1.5 m/s² dan kichik tezlanish bilan harakatlansin.',
        solved: challengeSolved,
        points: 15,
      }}
    />
  );
}
