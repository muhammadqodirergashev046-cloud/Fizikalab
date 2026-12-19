import { create } from 'zustand';

const initial = {
  shape: 'cube',
  material: 'wood',
  customDensity: 1000,
  fluid: 'water',
  volumeL: 2, // litr
  status: 'held', // held | running | paused
  showVectors: true,
  showWaves: true,
  resetToken: 0,
  readout: null,
  history: [],
};

// Simulyatsiya holati. Parametrlar sahnada useFrame ichida getState() orqali o'qiladi (re-render yo'q).
export const useArchimedesStore = create((set, get) => ({
  ...initial,
  set: (patch) => set(patch),
  release: () => set({ status: 'running' }),
  togglePause: () => set((s) => ({ status: s.status === 'running' ? 'paused' : s.status === 'paused' ? 'running' : s.status })),
  reset: () => set((s) => ({ status: 'held', resetToken: s.resetToken + 1, history: [], readout: null })),
  setReadout: (readout, point) =>
    set((s) => ({ readout, history: point ? [...s.history.slice(-79), point] : s.history })),
}));
