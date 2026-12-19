"use client";
import dynamic from 'next/dynamic';

// simulationKey -> komponent. Yangi animatsiya qo'shish: komponent yozing va shu yerga qo'shing.
// SSR o'chirilgan (WebGL faqat brauzerda).
const loading = () => <div className="sim-skeleton" aria-busy="true">Simulyatsiya yuklanmoqda…</div>;

export const simulations = {
  archimedes: dynamic(() => import('./ArchimedesSimulation.jsx'), { ssr: false, loading }),
  friction: dynamic(() => import('./FrictionSimulation.jsx'), { ssr: false, loading }),
  pressure: dynamic(() => import('./PressureSimulation.jsx'), { ssr: false, loading }),
};
