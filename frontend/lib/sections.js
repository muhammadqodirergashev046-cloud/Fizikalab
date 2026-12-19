export const SECTION_META = {
  Mexanika: {
    color: '#2563eb',
    bg: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    dot: 'bg-blue-500',
    glow: 'group-hover:shadow-blue-500/10',
  },
  'Suyuqlik va gazlar': {
    color: '#06b6d4',
    bg: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
    dot: 'bg-cyan-500',
    glow: 'group-hover:shadow-cyan-500/10',
  },
  Issiqlik: {
    color: '#f97316',
    bg: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20',
    dot: 'bg-orange-500',
    glow: 'group-hover:shadow-orange-500/10',
  },
  Elektr: {
    color: '#eab308',
    bg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    dot: 'bg-amber-500',
    glow: 'group-hover:shadow-amber-500/10',
  },
  Optika: {
    color: '#9333ea',
    bg: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    dot: 'bg-purple-500',
    glow: 'group-hover:shadow-purple-500/10',
  },
};

export function getSectionMeta(section) {
  return (
    SECTION_META[section] || {
      color: '#4f46e5',
      bg: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
      dot: 'bg-indigo-500',
      glow: 'group-hover:shadow-indigo-500/10',
    }
  );
}

export const DIFFICULTY_META = {
  oson: { label: 'Oson', cls: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
  orta: { label: "O'rta", cls: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
  qiyin: { label: 'Qiyin', cls: 'bg-rose-500/10 text-rose-600 dark:text-rose-400' },
};
