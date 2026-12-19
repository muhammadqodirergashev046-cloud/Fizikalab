'use client';
import { useEffect, useRef, useState } from 'react';

// Sahna ko'rinmasa yoki tab yashirin bo'lsa render to'xtaydi
export function useActive() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    if (ref.current) io.observe(ref.current);
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', onVis); };
  }, []);
  return [ref, visible && tabVisible];
}
