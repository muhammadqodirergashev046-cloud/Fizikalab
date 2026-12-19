'use client';
import { useId } from 'react';

export function Button({ variant = 'ghost', className = '', ...p }) {
  const base = 'rounded-xl px-4 py-2.5 text-sm font-bold transition active:scale-[.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]';
  const v = variant === 'primary' ? 'bg-[var(--accent)] text-white hover:brightness-110' : 'border border-[var(--line)] bg-[var(--card)] hover:bg-[var(--hover)]';
  return <button type="button" className={`${base} ${v} ${className}`} {...p} />;
}

export function Slider({ label, unit, value, min, max, step, onChange, hint }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm font-semibold">
        <label htmlFor={id}>{label}</label>
        <span className="tabular-nums text-[var(--accent)]">{Number(value).toFixed(step < 1 ? 1 : 0)} {unit}</span>
      </div>
      <input id={id} type="range" className="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} />
      {hint && <p className="mt-0.5 text-xs text-[var(--muted)]">{hint}</p>}
    </div>
  );
}

export function Segmented({ label, value, onChange, options }) {
  return (
    <div role="radiogroup" aria-label={label}>
      <div className="mb-1 text-sm font-semibold">{label}</div>
      <div className="grid auto-cols-fr grid-flow-col gap-1 rounded-xl bg-[var(--hover)] p-1">
        {options.map(([k, t]) => (
          <button key={k} type="button" role="radio" aria-checked={value === k} onClick={() => onChange(k)}
            className={`rounded-lg py-1.5 text-sm font-semibold transition ${value === k ? 'bg-[var(--card)] shadow' : 'text-[var(--muted)]'}`}>{t}</button>
        ))}
      </div>
    </div>
  );
}

export function Toggle({ label, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between text-sm font-semibold">
      {label}
      <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition ${checked ? 'bg-[var(--accent)]' : 'bg-slate-300 dark:bg-slate-600'}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? 'left-[22px]' : 'left-0.5'}`} />
      </button>
    </label>
  );
}
