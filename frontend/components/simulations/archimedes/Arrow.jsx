'use client';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

const SCALE = 0.035; // sahna birligi / N
const MAX_LEN = 2.4;
const HEAD = 0.16;

/**
 * Kuch vektori. getForce() har kadrda ishorali kuchni (N) qaytaradi (+ yuqoriga).
 * Uzunligi kattalikka proporsional (MAX_LEN gacha), silliq interpolyatsiya qilinadi.
 */
export default function Arrow({ getForce, getOrigin, color, label, offsetX = 0, visible = true }) {
  const group = useRef();
  const shaft = useRef();
  const head = useRef();
  const text = useRef();
  const len = useRef(0);

  useFrame((_, dt) => {
    const F = getForce();
    const target = Math.min(Math.abs(F) * SCALE, MAX_LEN);
    len.current = THREE.MathUtils.damp(len.current, target, 14, dt);
    const L = len.current;
    const dir = F >= 0 ? 1 : -1;
    const o = getOrigin();
    group.current.position.set(o.x + offsetX, o.y, o.z);
    group.current.visible = visible && L > 0.02;
    group.current.scale.y = dir;
    const shaftLen = Math.max(L - HEAD, 0.001);
    shaft.current.scale.set(1, shaftLen, 1);
    shaft.current.position.y = shaftLen / 2;
    head.current.position.y = shaftLen + HEAD / 2;
    if (text.current) text.current.textContent = `${label} = ${Math.abs(F).toFixed(1)} N`;
  });

  return (
    <group ref={group}>
      <mesh ref={shaft}>
        <cylinderGeometry args={[0.025, 0.025, 1, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} />
      </mesh>
      <mesh ref={head}>
        <coneGeometry args={[0.07, HEAD, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} />
      </mesh>
      <Html position={[0.12, 0.12, 0]} style={{ pointerEvents: 'none' }}>
        <span ref={text} className="vec-label" style={{ background: color }} />
      </Html>
    </group>
  );
}
