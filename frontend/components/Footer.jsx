import Link from 'next/link';
import { Atom } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--line)] bg-[var(--card)]/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent)] text-white shadow-sm">
            <Atom className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-[var(--ink)]">FizikaLab</p>
            <p className="text-xs text-[var(--muted)]">
              7–9-sinf o&apos;quvchilari uchun interaktiv virtual fizika laboratoriyasi
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-5 text-sm text-[var(--muted)]">
          <Link href="/#mavzular" className="hover:text-[var(--ink)] transition-colors">
            Mavzular
          </Link>
          <Link href="/topics/arximed-kuchi" className="hover:text-[var(--ink)] transition-colors">
            Tajribalar
          </Link>
          <Link href="/#formulalar" className="hover:text-[var(--ink)] transition-colors">
            Formulalar
          </Link>
          <Link href="/topics/arximed-kuchi#quiz" className="hover:text-[var(--ink)] transition-colors">
            Mini-test
          </Link>
        </nav>

        <p className="text-xs text-[var(--muted)]">
          © {new Date().getFullYear()} FizikaLab. SI birliklar tizimida.
        </p>
      </div>
    </footer>
  );
}
