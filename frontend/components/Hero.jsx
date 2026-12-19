'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--card)]/90 px-6 py-12 sm:px-12 sm:py-16 mt-4 shadow-sm">
      {/* Animated physics background: orbital rings & floating particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute -left-24 -bottom-24 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
        <svg
          className="absolute right-6 top-6 h-64 w-64 text-[var(--accent)] opacity-20 dark:opacity-25 hidden md:block"
          viewBox="0 0 200 200"
          fill="none"
        >
          <ellipse cx="100" cy="100" rx="82" ry="30" stroke="currentColor" strokeWidth="1.5" transform="rotate(-25 100 100)" />
          <ellipse cx="100" cy="100" rx="82" ry="30" stroke="currentColor" strokeWidth="1.5" transform="rotate(35 100 100)" />
          <ellipse cx="100" cy="100" rx="82" ry="30" stroke="currentColor" strokeWidth="1.5" transform="rotate(95 100 100)" />
          <circle cx="100" cy="100" r="10" fill="currentColor" />
          <circle cx="165" cy="70" r="4.5" fill="#06b6d4" className="hero-block" />
          <circle cx="52" cy="138" r="4" fill="#f59e0b" className="hero-ripple" />
        </svg>
      </div>

      <div className="relative z-10 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--hover)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent)] mb-5"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>7–9-sinf fizikasi • 3D va 2D Virtual Laboratoriya</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--ink)] leading-[1.12]"
        >
          Fizika qonunlarini{' '}
          <span className="bg-gradient-to-r from-indigo-500 via-cyan-500 to-indigo-500 bg-clip-text text-transparent">
            ko&apos;rib va sinab
          </span>{' '}
          o&apos;rganing
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-4 text-base sm:text-lg text-[var(--muted)] leading-relaxed"
        >
          Massa, zichlik, ishqalanish yoki bosimni o&apos;zgartiring — kuch vektorlari,
          jonli grafiklar va formulalar natijasini real vaqtda kuzating.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-7 flex flex-wrap items-center gap-3"
        >
          <Link
            href="#mavzular"
            className="inline-flex items-center gap-2 rounded-2xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 hover:opacity-95 transition-all active:scale-[0.98]"
          >
            <span>Boshlash</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/topics/arximed-kuchi"
            className="inline-flex items-center gap-2 rounded-2xl border border-[var(--line)] bg-[var(--card)] px-5 py-3 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--hover)] transition-colors"
          >
            <Play className="h-4 w-4 text-[var(--accent)]" />
            <span>Arximed laboratoriyasi</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
