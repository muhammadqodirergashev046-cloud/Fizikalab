'use client';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Lightformer, ContactShadows, Edges } from '@react-three/drei';
import * as THREE from 'three';
import { useArchimedesStore } from '@/store/useArchimedesStore';
import Arrow from './Arrow.jsx';
import { MATERIALS, FLUIDS, TANK, TANK_AREA, dimensions, step, waterLevel, classify } from '@/lib/physics/archimedes';

const S = 4; // 1 metr = 4 sahna birligi
const HOLD_Y = 0.46; // metr: jism qo'yib yuborilguncha turadigan balandlik
const damp = THREE.MathUtils.damp;

export default function Scene({ quality }) {
  const high = quality === 'high';
  const bodyRef = useRef();
  const waterBody = useRef();
  const waterSurf = useRef();
  const objectGroup = useRef();
  const meshes = { cube: useRef(), sphere: useRef(), cylinder: useRef() };

  // Fizik holat (ref'larda: React re-render bo'lmaydi)
  const sim = useRef({
    y: HOLD_Y, v: 0, level: TANK.baseLevel, V: 0.002, rho: 700,
    disturb: 0, lastReset: -1, acc: 0, readT: 0, t: 0, last: {}, wasIn: false,
  });

  const geo = useMemo(() => {
    const seg = high ? 48 : 20;
    const g = new THREE.PlaneGeometry(TANK.width * S - 0.02, TANK.width * S - 0.02, seg, seg);
    g.rotateX(-Math.PI / 2);
    g.userData.base = g.attributes.position.array.slice();
    return g;
  }, [high]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 20);
    const st = useArchimedesStore.getState();
    const s = sim.current;

    if (s.lastReset !== st.resetToken) {
      s.lastReset = st.resetToken; s.y = HOLD_Y; s.v = 0; s.level = TANK.baseLevel; s.disturb = 0; s.t = 0; s.wasIn = false;
      s.V = st.volumeL / 1000; s.rho = (st.material === 'custom' ? st.customDensity : MATERIALS[st.material].density);
    }

    // Parametrlar silliq o'zgaradi (sakrash yo'q)
    const targetV = st.volumeL / 1000;
    const targetRho = st.material === 'custom' ? st.customDensity : MATERIALS[st.material].density;
    s.V = damp(s.V, targetV, 8, dt);
    s.rho = damp(s.rho, targetRho, 8, dt);
    const fluid = FLUIDS[st.fluid];
    s.rhoF = damp(s.rhoF ?? fluid.density, fluid.density, 6, dt);
    const dims = dimensions(st.shape, s.V);

    const params = { shape: st.shape, V: s.V, rhoObj: s.rho, rhoFluid: s.rhoF, level: s.level };
    let r;
    if (st.status === 'running') {
      // Barqaror integratsiya: qat'iy qadam 1/240 s
      s.acc += dt;
      let n = 0;
      while (s.acc >= 1 / 240 && n < 12) {
        r = step({ y: s.y, v: s.v }, { ...params, level: s.level }, 1 / 240);
        s.y = r.y; s.v = r.v;
        const targetLevel = waterLevel(r.Vb);
        s.level += (targetLevel - s.level) * 0.08;
        s.acc -= 1 / 240; n++;
        s.t += 1 / 240;
      }
      if (n === 12) s.acc = 0;
    } else if (st.status === 'held') {
      s.y = damp(s.y, Math.max(HOLD_Y, dims.height / 2), 10, dt);
      s.v = 0;
      s.level = damp(s.level, TANK.baseLevel, 6, dt);
    }
    r = step({ y: s.y, v: s.v }, { ...params, level: s.level }, 0); // faqat kuchlarni hisoblash
    s.last = { ...r, net: st.status === 'held' ? 0 : r.net };

    // Sirt buzilishi: jism suvga kirganda/chiqqanda
    const bottom = s.y - dims.height / 2, top = s.y + dims.height / 2;
    const touching = bottom < s.level && top > s.level;
    if (touching && !s.wasIn) s.disturb = Math.min(0.03, Math.abs(s.v) * 0.012 + 0.004);
    s.wasIn = touching;
    s.disturb *= Math.exp(-dt * 1.6);

    // Jism
    Object.entries(meshes).forEach(([k, ref]) => {
      if (ref.current) ref.current.visible = k === st.shape;
    });
    const m = meshes[st.shape].current;
    if (m) {
      if (st.shape === 'cube') m.scale.set(dims.side * S, dims.side * S, dims.side * S);
      else m.scale.set(dims.r * S, st.shape === 'sphere' ? dims.r * S : dims.height * S, dims.r * S);
      const mat = MATERIALS[st.material];
      m.material.color.set(mat.color); m.material.metalness = mat.metalness; m.material.roughness = mat.roughness;
    }
    objectGroup.current.position.y = s.y * S;

    // Suv
    waterBody.current.scale.y = Math.max(s.level * S, 0.001);
    waterBody.current.position.y = (s.level * S) / 2;
    waterBody.current.material.color.set(fluid.color);
    waterBody.current.material.opacity = fluid.opacity;
    waterSurf.current.position.y = s.level * S;
    waterSurf.current.material.color.set(fluid.color);
    if (st.showWaves) {
      const pos = geo.attributes.position, base = geo.userData.base, t = state.clock.elapsedTime;
      for (let i = 0; i < pos.count; i++) {
        const x = base[i * 3], z = base[i * 3 + 2];
        const d = Math.hypot(x, z);
        const wave = Math.sin(d * 9 - t * 4.5) * Math.exp(-d * 0.9) * s.disturb * 2.2
          + Math.sin(x * 3 + t * 1.3) * 0.002 + Math.cos(z * 4 - t * 1.1) * 0.0015;
        pos.array[i * 3 + 1] = wave;
      }
      pos.needsUpdate = true;
      if (high) geo.computeVertexNormals();
    }

    // Panel uchun ~10 Gts
    s.readT += dt;
    if (s.readT > 0.1) {
      s.readT = 0;
      const verdict = classify(s.rho, s.rhoF);
      st.setReadout(
        { FA: r.FA, W: r.W, net: s.last.net, Vb: r.Vb, V: s.V, mass: r.mass, rhoObj: s.rho, rhoF: s.rhoF, verdict, y: s.y, v: s.v, resting: r.normal > 0 && st.status !== 'held' },
        st.status === 'running' ? { t: +s.t.toFixed(1), FA: +r.FA.toFixed(2), W: +r.W.toFixed(2) } : null
      );
    }
  });

  const getOrigin = () => {
    const s = sim.current;
    return { x: 0, y: s.y * S, z: 0 };
  };
  const showVec = useArchimedesStore((x) => x.showVectors);
  const shadowRes = high ? 1024 : 512;
  const W = TANK.width * S, H = TANK.height * S;

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 2]} intensity={2.2} castShadow={high}
        shadow-mapSize={[shadowRes, shadowRes]} shadow-camera-left={-2} shadow-camera-right={2}
        shadow-camera-top={3} shadow-camera-bottom={-1} shadow-bias={-0.0004} />
      <Environment resolution={high ? 256 : 64} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[8, 4, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[-5, 2, -2]} scale={[4, 4, 1]} />
        <Lightformer form="ring" intensity={2} position={[4, 1, 4]} scale={3} />
      </Environment>

      <group ref={bodyRef}>
        {/* Idish: shaffof shisha */}
        <mesh position={[0, H / 2, 0]}>
          <boxGeometry args={[W, H, W]} />
          <meshPhysicalMaterial color="#dff3ff" transparent opacity={0.07} roughness={0.05} side={THREE.DoubleSide} depthWrite={false} />
          <Edges color="#8fb8d9" />
        </mesh>
        {/* Suv hajmi */}
        <mesh ref={waterBody} position={[0, 0.5, 0]}>
          <boxGeometry args={[W - 0.02, 1, W - 0.02]} />
          <meshPhysicalMaterial transparent opacity={0.4} roughness={0.08} depthWrite={false} />
        </mesh>
        {/* Suv yuzasi (to'lqinli) */}
        <mesh ref={waterSurf} geometry={geo}>
          <meshPhysicalMaterial transparent opacity={0.55} roughness={0.04} metalness={0.1} envMapIntensity={1.4} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>

        {/* Jism */}
        <group ref={objectGroup}>
          <mesh ref={meshes.cube} castShadow><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial /></mesh>
          <mesh ref={meshes.sphere} castShadow visible={false}><sphereGeometry args={[1, high ? 48 : 24, high ? 32 : 16]} /><meshStandardMaterial /></mesh>
          <mesh ref={meshes.cylinder} castShadow visible={false}><cylinderGeometry args={[1, 1, 1, high ? 48 : 24]} /><meshStandardMaterial /></mesh>
        </group>

        {/* Vektorlar: og'irlik (qizil, pastga), Arximed (ko'k, yuqoriga), teng ta'sir etuvchi (yashil) */}
        <Arrow3 show={showVec} sim={sim} getOrigin={getOrigin} />
      </group>

      {high && <ContactShadows position={[0, -0.01, 0]} opacity={0.35} scale={6} blur={2.5} far={2} />}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <shadowMaterial opacity={0.18} />
      </mesh>

      <OrbitControls makeDefault enablePan={false} minDistance={2.5} maxDistance={8}
        minPolarAngle={0.2} maxPolarAngle={Math.PI / 2 + 0.05} target={[0, 1.0, 0]} enableDamping dampingFactor={0.08} />
    </>
  );
}

function Arrow3({ show, sim, getOrigin }) {
  const s = sim;
  return (
    <>
      <Arrow visible={show} color="#ff4d5e" label="F_og'" offsetX={-0.55} getOrigin={getOrigin} getForce={() => -(s.current.last.W || 0)} />
      <Arrow visible={show} color="#1f8bff" label="F_A" offsetX={0.55} getOrigin={getOrigin} getForce={() => s.current.last.FA || 0} />
      <Arrow visible={show} color="#22c08a" label="F_teng" offsetX={0} getOrigin={getOrigin}
        getForce={() => (s.current.last.net && Math.abs(s.current.last.net) > 0.05 ? s.current.last.net : 0)} />
    </>
  );
}
