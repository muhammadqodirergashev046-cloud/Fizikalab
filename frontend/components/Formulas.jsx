'use client';
import katex from 'katex';

const tex = (s, display = false) => katex.renderToString(s, { throwOnError: false, displayMode: display });

export default function Formulas({ formulas = [] }) {
  if (!formulas.length) return <p className="text-[var(--muted)]">Bu mavzuda formulalar yo'q.</p>;
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {formulas.map((f, i) => (
        <li key={i} className="panel">
          <div className="overflow-x-auto text-xl" dangerouslySetInnerHTML={{ __html: tex(f.latex, true) }} />
          {f.description && <p className="mt-2 text-sm">{f.description}</p>}
          {f.symbols?.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {f.symbols.map((s) => (
                <span key={s.symbol} tabIndex={0} title={s.meaning} aria-label={`${s.symbol}: ${s.meaning}`}
                  className="group relative cursor-help rounded-lg bg-[var(--hover)] px-2.5 py-1 text-sm">
                  <span dangerouslySetInnerHTML={{ __html: tex(s.symbol) }} />
                  <span role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden w-max max-w-[220px] -translate-x-1/2 rounded-lg bg-[var(--ink)] px-2.5 py-1.5 text-xs text-[var(--bg)] group-hover:block group-focus:block">{s.meaning}</span>
                </span>
              ))}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
