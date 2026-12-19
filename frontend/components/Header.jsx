'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Atom, Moon, Sun, Trophy, Menu, X } from 'lucide-react';
import { useProgressStore } from '@/store/useProgressStore';

const NAV_LINKS = [
  { href: '/#mavzular', label: 'Mavzular' },
  { href: '/topics/arximed-kuchi', label: 'Tajribalar' },
  { href: '/#formulalar', label: 'Formulalar' },
  { href: '/topics/arximed-kuchi#quiz', label: 'Test' },
];

export default function Header() {
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const points = useProgressStore((s) => s.points);
  const completedCount = useProgressStore((s) => s.completedSlugs.length);

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {}
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'border-b border-[var(--line)] bg-[var(--card)]/80 backdrop-blur-xl shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent)] text-white shadow-sm transition-transform group-hover:rotate-12">
            <Atom className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight text-[var(--ink)]">
            Fizika<span className="text-[var(--accent)]">Lab</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-3.5 py-2 text-sm font-medium text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--ink)] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            title="Yig'ilgan ballar va tugatilgan mavzular"
            className="hidden sm:flex items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--card)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)]"
          >
            <Trophy className="h-3.5 w-3.5 text-amber-500" />
            <span>{points} ball</span>
            <span className="text-[var(--muted)]">• {completedCount} mavzu</span>
          </div>

          <button
            onClick={toggleTheme}
            aria-label="Mavzuni almashtirish"
            className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:bg-[var(--hover)] transition-colors"
          >
            {dark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menyu"
            className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--line)] bg-[var(--card)]/95 backdrop-blur-xl px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--ink)] hover:bg-[var(--hover)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
