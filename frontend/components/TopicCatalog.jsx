'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  FlaskConical,
  CheckCircle2,
  ArrowRight,
  Clock,
  Flame,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { fetchTopics } from '@/services/api';
import { getSectionMeta, DIFFICULTY_META } from '@/lib/sections';
import { useProgressStore } from '@/store/useProgressStore';

const GRADES = ['Barchasi', 7, 8, 9];
const SECTIONS = ['Barchasi', 'Mexanika', 'Suyuqlik va gazlar', 'Issiqlik', 'Elektr', 'Optika'];

function TopicSkeleton() {
  return (
    <div className="panel h-56 animate-pulse flex flex-col justify-between">
      <div className="flex justify-between">
        <div className="h-6 w-24 rounded-full bg-[var(--hover)]" />
        <div className="h-6 w-14 rounded-full bg-[var(--hover)]" />
      </div>
      <div className="space-y-2">
        <div className="h-5 w-3/4 rounded bg-[var(--hover)]" />
        <div className="h-4 w-full rounded bg-[var(--hover)]" />
      </div>
      <div className="h-9 w-full rounded-xl bg-[var(--hover)]" />
    </div>
  );
}

export default function TopicCatalog() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [grade, setGrade] = useState('Barchasi');
  const [section, setSection] = useState('Barchasi');

  const completedSlugs = useProgressStore((s) => s.completedSlugs);
  const lastTopic = useProgressStore((s) => s.lastTopic);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchTopics()
      .then((data) => {
        if (active) {
          setTopics(Array.isArray(data) ? data : data?.items || []);
          setError('');
        }
      })
      .catch(() => {
        if (active) {
          setError("Serverga ulanib bo'lmadi. Backend ishlayotganini va NEXT_PUBLIC_API_URL to'g'riligini tekshiring.");
        }
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return topics.filter((t) => {
      if (grade !== 'Barchasi' && Number(t.grade) !== Number(grade)) return false;
      if (section !== 'Barchasi' && t.section !== section) return false;
      if (q) {
        const hay = `${t.title} ${t.summary || ''} ${t.section || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [topics, search, grade, section]);

  const popularTopics = useMemo(() => topics.slice(0, 3), [topics]);

  const resetFilters = () => {
    setSearch('');
    setGrade('Barchasi');
    setSection('Barchasi');
  };

  return (
    <div id="mavzular" className="mt-10 space-y-8">
      {/* Davom ettirish & Eng ko'p ko'rilganlar */}
      {(lastTopic || popularTopics.length > 0) && !loading && !error && (
        <div className="grid gap-4 md:grid-cols-2">
          {lastTopic && (
            <Link
              href={`/topics/${lastTopic.slug}`}
              className="panel group flex items-center justify-between gap-4 hover:border-[var(--accent)]"
            >
              <div className="flex items-center gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Davom ettirish
                  </p>
                  <p className="font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    {lastTopic.title}
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-[var(--muted)] group-hover:translate-x-1 group-hover:text-[var(--accent)] transition-all" />
            </Link>
          )}

          {popularTopics.length > 0 && (
            <div className="panel flex flex-col justify-center gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                <Flame className="h-3.5 w-3.5 text-orange-500" />
                <span>Eng ko&apos;p ko&apos;rilgan mavzular</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {popularTopics.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/topics/${t.slug}`}
                    className="rounded-xl border border-[var(--line)] bg-[var(--hover)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    {t.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Qidiruv va filtrlar */}
      <div className="panel space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Mavzu yoki bo'lim qidirish (masalan: Arximed, ishqalanish, bosim)..."
              className="field w-full pl-10"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {GRADES.map((g) => (
              <button
                key={g}
                onClick={() => setGrade(g)}
                className={`rounded-xl px-3 py-2 text-xs font-semibold transition-all ${
                  grade === g
                    ? 'bg-[var(--accent)] text-white shadow-sm'
                    : 'bg-[var(--hover)] text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {g === 'Barchasi' ? 'Barcha sinflar' : `${g}-sinf`}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {SECTIONS.map((s) => {
            const meta = getSectionMeta(s);
            const active = section === s;
            return (
              <button
                key={s}
                onClick={() => setSection(s)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                    : 'border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {s !== 'Barchasi' && (
                  <span className={`h-2 w-2 rounded-full ${active ? 'bg-white' : meta.dot}`} />
                )}
                <span>{s}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Xatolik holati */}
      {error && (
        <div className="panel border-rose-500/30 bg-rose-500/5 text-rose-600 dark:text-rose-400 text-sm">
          {error}
        </div>
      )}

      {/* Skeleton loader */}
      {loading && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <TopicSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Mavzular ro'yxati */}
      {!loading && !error && filtered.length > 0 && (
        <motion.div
          layout
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence>
            {filtered.map((topic, idx) => {
              const sec = getSectionMeta(topic.section);
              const diff = DIFFICULTY_META[topic.difficulty || 'orta'] || DIFFICULTY_META.orta;
              const isDone = completedSlugs.includes(topic.slug);

              return (
                <motion.div
                  key={topic.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.04, 0.24) }}
                  className={`panel group flex flex-col justify-between gap-4 hover:border-[var(--accent)]/60 hover:shadow-lg ${sec.glow}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${sec.bg}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${sec.dot}`} />
                        {topic.section}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <span className="rounded-full bg-[var(--hover)] px-2.5 py-1 text-[11px] font-semibold text-[var(--muted)]">
                          {topic.grade}-sinf
                        </span>
                        <span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${diff.cls}`}>
                          {diff.label}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[var(--hover)] text-[var(--accent)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                        <FlaskConical className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors flex items-center gap-1.5">
                          <span>{topic.title}</span>
                          {isDone && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" title="Tugatilgan" />
                          )}
                        </h3>
                        <p className="mt-1 text-xs text-[var(--muted)] line-clamp-2 leading-relaxed">
                          {topic.summary}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/topics/${topic.slug}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--hover)] px-4 py-2.5 text-xs font-semibold text-[var(--ink)] group-hover:bg-[var(--accent)] group-hover:text-white transition-all"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Tajriba qilish</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Bo'sh holat (Empty state) */}
      {!loading && !error && filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="panel py-14 text-center flex flex-col items-center gap-3"
        >
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--hover)] text-[var(--muted)]">
            <Search className="h-6 w-6" />
          </span>
          <h3 className="text-base font-bold text-[var(--ink)]">Hech qanday mavzu topilmadi</h3>
          <p className="text-sm text-[var(--muted)] max-w-md">
            Qidiruv so&apos;zini yoki sinf/bo&apos;lim filtrlarini o&apos;zgartirib ko&apos;ring.
          </p>
          <button
            onClick={resetFilters}
            className="mt-1 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Filtrlarni tozalash</span>
          </button>
        </motion.div>
      )}
    </div>
  );
}
