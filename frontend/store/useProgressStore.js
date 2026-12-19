'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useProgressStore = create(
  persist(
    (set, get) => ({
      completedSlugs: [],
      lastTopic: null, // { slug, title, section, grade, visitedAt }
      points: 0,
      quizScores: {}, // { [slug]: { score, total } }

      markVisited: (topic) => {
        if (!topic?.slug) return;
        set({
          lastTopic: {
            slug: topic.slug,
            title: topic.title,
            section: topic.section,
            grade: topic.grade,
            visitedAt: Date.now(),
          },
        });
      },

      markCompleted: (slug, bonusPoints = 10) => {
        const { completedSlugs, points } = get();
        if (completedSlugs.includes(slug)) return;
        set({
          completedSlugs: [...completedSlugs, slug],
          points: points + bonusPoints,
        });
      },

      saveQuizScore: (slug, score, total) => {
        const { quizScores, points, completedSlugs } = get();
        const prev = quizScores[slug]?.score || 0;
        const diff = Math.max(0, score - prev);
        const nextCompleted =
          score >= Math.ceil(total * 0.6) && !completedSlugs.includes(slug)
            ? [...completedSlugs, slug]
            : completedSlugs;
        set({
          quizScores: { ...quizScores, [slug]: { score, total } },
          points: points + diff * 5,
          completedSlugs: nextCompleted,
        });
      },
    }),
    { name: 'fizikalab-progress' }
  )
);
