'use client';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import katex from 'katex';
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  Camera,
  Save,
  SlidersHorizontal,
  X,
  Trophy,
  CheckCircle2,
  Lightbulb,
  BookOpen,
  HelpCircle,
  Eye,
  Grid3X3,
  ArrowUpRight,
} from 'lucide-react';
import { useProgressStore } from '@/store/useProgressStore';
import { saveTopicProgress } from '@/services/api';

function KatexFormula({ tex }) {
  const html = katex.renderToString(tex, { throwOnError: false, displayMode: false });
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function SimulationLayout({
  slug,
  title,
  section,
  grade,
  // Playback & visual toggles
  playing,
  onTogglePlay,
  onReset,
  onStep,
  speed = 1,
  onSpeedChange,
  showVectors = true,
  onToggleVectors,
  showGrid = true,
  onToggleGrid,
  showValues = true,
  onToggleValues,
  // Slots
  canvas,
  controls,
  metrics = [], // [{ label, value, unit, color }]
  chart,
  formulas = [], // [{ title, tex, liveTex }]
  explanation, // string
  challenge, // { title, description, solved, points }
  theory, // string
  didYouKnow = [], // string[]
  examples = [], // string[]
  quiz = [], // [{ question, options, correctIndex }]
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [answers, setAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const canvasWrapRef = useRef(null);

  const markCompleted = useProgressStore((s) => s.markCompleted);
  const saveQuizScore = useProgressStore((s) => s.saveQuizScore);

  const handleScreenshot = () => {
    const canvasEl = canvasWrapRef.current?.querySelector('canvas');
    if (!canvasEl) return;
    try {
      const url = canvasEl.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `${slug || 'fizikalab'}-tajriba.png`;
      a.click();
    } catch {}
  };

  const handleSave = async () => {
    markCompleted(slug, 10);
    try {
      await saveTopicProgress(slug, { completed: true });
    } catch {}
    setSavedMsg('Natija saqlandi!');
    setTimeout(() => setSavedMsg(''), 2500);
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    let score = 0;
    quiz.forEach((q, i) => {
      if (answers[i] === q.correctIndex) score++;
    });
    saveQuizScore(slug, score, quiz.length);
  };

  return (
    <div className="space-y-6">
      {/* 3-qismli Virtual Laboratoriya */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* CHAP/MARKAZ: Simulyatsiya oynasi */}
        <div className="lg:col-span-8 flex flex-col gap-3">
          <div
            ref={canvasWrapRef}
            className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--card)] shadow-sm min-h-[420px] sm:min-h-[480px]"
          >
            {canvas}

            {/* Mobil uchun boshqaruv tugmasi */}
            <button
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden absolute bottom-3 right-3 z-20 inline-flex items-center gap-2 rounded-2xl bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-white shadow-lg"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Parametrlar</span>
            </button>
          </div>

          {/* Animatsiya va ko'rsatkichlar paneli */}
          <div className="panel flex flex-wrap items-center justify-between gap-3 py-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={onTogglePlay}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-95 transition-opacity"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{playing ? 'Pauza' : 'Boshlash'}</span>
              </button>

              {onStep && (
                <button
                  onClick={onStep}
                  title="Qadamma-qadam"
                  className="inline-flex items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--hover)] px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
                >
                  <StepForward className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Qadam</span>
                </button>
              )}

              <button
                onClick={onReset}
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--hover)] px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Qayta</span>
              </button>

              {onSpeedChange && (
                <div className="flex items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--card)] px-2.5 py-1.5 text-xs">
                  <span className="text-[var(--muted)]">Tezlik:</span>
                  {[0.25, 0.5, 1, 2].map((s) => (
                    <button
                      key={s}
                      onClick={() => onSpeedChange(s)}
                      className={`rounded-lg px-1.5 py-0.5 font-semibold ${
                        speed === s
                          ? 'bg-[var(--accent)] text-white'
                          : 'text-[var(--muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {onToggleVectors && (
                <button
                  onClick={onToggleVectors}
                  className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    showVectors
                      ? 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]'
                      : 'border-[var(--line)] text-[var(--muted)]'
                  }`}
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  <span>Vektorlar</span>
                </button>
              )}

              {onToggleGrid && (
                <button
                  onClick={onToggleGrid}
                  className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    showGrid
                      ? 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]'
                      : 'border-[var(--line)] text-[var(--muted)]'
                  }`}
                >
                  <Grid3X3 className="h-3.5 w-3.5" />
                  <span>To&apos;r</span>
                </button>
              )}

              {onToggleValues && (
                <button
                  onClick={onToggleValues}
                  className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    showValues
                      ? 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]'
                      : 'border-[var(--line)] text-[var(--muted)]'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Qiymatlar</span>
                </button>
              )}

              <button
                onClick={handleScreenshot}
                title="Skrinshot olish"
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--card)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--hover)]"
              >
                <Camera className="h-3.5 w-3.5" />
              </button>

              <button
                onClick={handleSave}
                className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{savedMsg || 'Saqlash'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* O'NG: Boshqaruv paneli (Desktop) */}
        <aside className="hidden lg:block lg:col-span-4">
          <div className="panel sticky top-20 space-y-4 max-h-[calc(100vh-6rem)] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
              <h2 className="text-sm font-bold text-[var(--ink)] flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-[var(--accent)]" />
                <span>Parametrlarni boshqarish</span>
              </h2>
              <span className="text-[11px] font-semibold text-[var(--muted)]">{grade}-sinf</span>
            </div>
            {controls}
          </div>
        </aside>
      </div>

      {/* Mobil Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-0 left-0 right-0 max-h-[82vh] overflow-y-auto rounded-t-3xl border-t border-[var(--line)] bg-[var(--card)] p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-[var(--ink)]">Parametrlarni boshqarish</h3>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="grid h-8 w-8 place-items-center rounded-xl bg-[var(--hover)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {controls}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PASTDA: Jonli ko'rsatkichlar */}
      {metrics.length > 0 && (
        <div className="grid gap-3 grid-cols-2 sm:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="panel py-3">
              <p className="text-xs text-[var(--muted)]">{m.label}</p>
              <p className="mt-1 text-xl font-extrabold tabular-nums text-[var(--ink)]">
                {m.value}{' '}
                <span className="text-xs font-semibold text-[var(--muted)]">{m.unit}</span>
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Nima bo'ldi? + Challenge */}
      <div className="grid gap-5 lg:grid-cols-2">
        {explanation && (
          <div className="panel border-l-4 border-l-[var(--accent)] space-y-1.5">
            <h3 className="text-sm font-bold text-[var(--ink)] flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-amber-500" />
              <span>Nima bo&apos;ldi?</span>
            </h3>
            <p className="text-sm text-[var(--muted)] leading-relaxed">{explanation}</p>
          </div>
        )}

        {challenge && (
          <div
            className={`panel border-l-4 space-y-1.5 transition-colors ${
              challenge.solved
                ? 'border-l-emerald-500 bg-emerald-500/5'
                : 'border-l-amber-500'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[var(--ink)] flex items-center gap-2">
                <Trophy className={`h-4 w-4 ${challenge.solved ? 'text-emerald-500' : 'text-amber-500'}`} />
                <span>Mini-vazifa: {challenge.title}</span>
              </h3>
              {challenge.solved && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Bajarildi! +{challenge.points || 15} ball
                </span>
              )}
            </div>
            <p className="text-sm text-[var(--muted)]">{challenge.description}</p>
          </div>
        )}
      </div>

      {/* Jonli grafik va Formulalar */}
      <div className="grid gap-5 lg:grid-cols-12">
        {chart && (
          <div className="panel lg:col-span-7 space-y-3">
            <h3 className="text-sm font-bold text-[var(--ink)]">Jonli grafik</h3>
            <div className="h-64 w-full">{chart}</div>
          </div>
        )}

        {formulas.length > 0 && (
          <div className={`panel space-y-3 ${chart ? 'lg:col-span-5' : 'lg:col-span-12'}`}>
            <h3 className="text-sm font-bold text-[var(--ink)]">Formulalar va jonli hisob</h3>
            <div className="space-y-3">
              {formulas.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--hover)]/60 p-3 space-y-1.5"
                >
                  <p className="text-xs font-semibold text-[var(--muted)]">{f.title}</p>
                  <div className="text-sm text-[var(--ink)] overflow-x-auto">
                    <KatexFormula tex={f.tex} />
                  </div>
                  {f.liveTex && (
                    <div className="text-xs font-medium text-[var(--accent)] overflow-x-auto pt-1 border-t border-[var(--line)]">
                      <KatexFormula tex={f.liveTex} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Nazariya, Bilasizmi, Hayotdagi misollar */}
      {(theory || didYouKnow.length > 0 || examples.length > 0) && (
        <div className="grid gap-5 md:grid-cols-3">
          {theory && (
            <div className="panel space-y-2">
              <h3 className="text-sm font-bold text-[var(--ink)] flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[var(--accent)]" />
                <span>Qisqa nazariya</span>
              </h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{theory}</p>
            </div>
          )}
          {didYouKnow.length > 0 && (
            <div className="panel space-y-2">
              <h3 className="text-sm font-bold text-[var(--ink)]">Bilasizmi?</h3>
              <ul className="space-y-1.5 text-sm text-[var(--muted)] list-disc pl-4">
                {didYouKnow.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          {examples.length > 0 && (
            <div className="panel space-y-2">
              <h3 className="text-sm font-bold text-[var(--ink)]">Hayotdagi misollar</h3>
              <ul className="space-y-1.5 text-sm text-[var(--muted)] list-disc pl-4">
                {examples.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* 5 ta savoldan iborat mini-test */}
      {quiz.length > 0 && (
        <div id="quiz" className="panel space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[var(--ink)] flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-[var(--accent)]" />
              <span>Mavzu bo&apos;yicha mini-test ({quiz.length} ta savol)</span>
            </h3>
            {quizSubmitted && (
              <span className="rounded-full bg-[var(--accent)]/10 px-3 py-1 text-xs font-bold text-[var(--accent)]">
                Natija:{' '}
                {quiz.reduce((acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0), 0)} /{' '}
                {quiz.length}
              </span>
            )}
          </div>

          <div className="space-y-4">
            {quiz.map((q, qi) => (
              <div key={qi} className="rounded-2xl border border-[var(--line)] p-4 space-y-2.5">
                <p className="text-sm font-semibold text-[var(--ink)]">
                  {qi + 1}. {q.question}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, oi) => {
                    const selected = answers[qi] === oi;
                    const isCorrect = q.correctIndex === oi;
                    let cls = 'border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:bg-[var(--hover)]';
                    if (quizSubmitted) {
                      if (isCorrect) cls = 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400';
                      else if (selected) cls = 'border-rose-500 bg-rose-500/10 text-rose-600 dark:text-rose-400';
                    } else if (selected) {
                      cls = 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]';
                    }
                    return (
                      <button
                        key={oi}
                        disabled={quizSubmitted}
                        onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                        className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {!quizSubmitted ? (
            <button
              onClick={handleQuizSubmit}
              className="rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
            >
              Testni tekshirish
            </button>
          ) : (
            <button
              onClick={() => {
                setAnswers({});
                setQuizSubmitted(false);
              }}
              className="rounded-xl border border-[var(--line)] bg-[var(--hover)] px-4 py-2 text-xs font-semibold text-[var(--ink)]"
            >
              Qayta topshirish
            </button>
          )}
        </div>
      )}
    </div>
  );
}
