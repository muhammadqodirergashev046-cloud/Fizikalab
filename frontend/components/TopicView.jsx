'use client';
import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'framer-motion';
import Formulas from './Formulas';
import { simulations } from './simulations/registry';
import { Button } from './ui/controls';
import { useProgressStore } from '@/store/useProgressStore';

const TABS = [['theory', 'Qisqacha nazariya'], ['formulas', 'Formulalar']];

export default function TopicView({ topic }) {
  const [tab, setTab] = useState('theory');
  const modal = useRef(null);
  const Sim = simulations[topic.simulationKey];
  const markVisited = useProgressStore((s) => s.markVisited);

  useEffect(() => {
    markVisited(topic);
  }, [topic, markVisited]);

  return (
    <div className="space-y-6 py-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[var(--accent)]">{topic.grade}-sinf · {topic.chapter}</p>
          <h1 className="text-3xl font-extrabold sm:text-4xl">{topic.icon} {topic.title}</h1>
        </div>
        {Sim && <Button onClick={() => modal.current?.showModal()}>Qanday ishlatiladi?</Button>}
      </header>

      {Sim ? <Sim /> : (
        <div className="panel grid min-h-60 place-items-center text-center text-[var(--muted)]">
          <p>Bu mavzu uchun simulyatsiya tayyorlanmoqda.<br />Hozircha nazariya va formulalar bilan tanishing.</p>
        </div>
      )}

      <div>
        <div role="tablist" className="mb-4 inline-flex gap-1 rounded-xl bg-[var(--hover)] p-1">
          {TABS.map(([k, t]) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
              className={`rounded-lg px-4 py-2 text-sm font-bold ${tab === k ? 'bg-[var(--card)] shadow' : 'text-[var(--muted)]'}`}>{t}</button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .18 }}>
            {tab === 'theory'
              ? <div className="panel prose-fizika max-w-3xl"><ReactMarkdown>{topic.content}</ReactMarkdown></div>
              : <Formulas formulas={topic.formulas} />}
          </motion.div>
        </AnimatePresence>
      </div>

      <dialog ref={modal} className="m-auto w-[min(92vw,460px)] rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 text-[var(--ink)] backdrop:bg-black/50">
        <h2 className="text-xl font-bold">Qanday ishlatiladi?</h2>
        <ul className="prose-fizika mt-3 text-sm">
          <li>Material, hajm va suyuqlikni tanlang.</li>
          <li><b>Jismni qo'yib yuborish</b> tugmasini bosing.</li>
          <li>Qizil strelka — og'irlik, ko'k — Arximed kuchi, yashil — ularning farqi.</li>
          <li>Sahnani sichqoncha yoki barmoq bilan aylantiring.</li>
        </ul>
        <form method="dialog" className="mt-4 text-right"><Button variant="primary">Tushundim</Button></form>
      </dialog>
    </div>
  );
}
