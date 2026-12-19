'use client';
import { useEffect, useState } from 'react';

// 'low' | 'high' — telefon yoki kuchsiz qurilmada sifat avtomatik pasayadi
export function detectQuality() {
  if (typeof navigator === 'undefined') return 'high';
  const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.matchMedia('(pointer: coarse)').matches;
  const weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  return mobile || weak ? 'low' : 'high';
}

export function useQuality() {
  const [q, setQ] = useState('high');
  useEffect(() => setQ(detectQuality()), []);
  return [q, setQ];
}

export function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}
