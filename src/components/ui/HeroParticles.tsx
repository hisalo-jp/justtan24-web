"use client";

import { useRef, useMemo, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 120;

/* -------------------------------------------------- */
/* 浮遊パーティクル                                      */
/* -------------------------------------------------- */
function Particles() {
  const mesh = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const { viewport } = useThree();

  /* パーティクルの初期配置・速度・サイズ */
  const { positions, velocities, sizes, colors } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const vel = new Float32Array(PARTICLE_COUNT * 3);
    const sz = new Float32Array(PARTICLE_COUNT);
    const col = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      /* 画面全体に散らす */
      pos[i3] = (Math.random() - 0.5) * 14;
      pos[i3 + 1] = (Math.random() - 0.5) * 8;
      pos[i3 + 2] = (Math.random() - 0.5) * 6;

      /* 緩やかな上昇ドリフト */
      vel[i3] = (Math.random() - 0.5) * 0.003;
      vel[i3 + 1] = Math.random() * 0.004 + 0.001;
      vel[i3 + 2] = (Math.random() - 0.5) * 0.002;

      sz[i] = Math.random() * 4 + 1.5;

      /* ティール系を中心にダーク背景映えするカラー */
      const t = Math.random();
      if (t < 0.55) {
        /* ティール系 (#00C9A7) — メイン */
        col[i3] = 0.0 + Math.random() * 0.15;
        col[i3 + 1] = 0.75 + Math.random() * 0.2;
        col[i3 + 2] = 0.65 + Math.random() * 0.2;
      } else if (t < 0.8) {
        /* ライトティール/シアン — アクセント */
        col[i3] = 0.2 + Math.random() * 0.2;
        col[i3 + 1] = 0.85 + Math.random() * 0.15;
        col[i3 + 2] = 0.9 + Math.random() * 0.1;
      } else {
        /* 白系ハイライト — スパークル */
        col[i3] = 0.85 + Math.random() * 0.15;
        col[i3 + 1] = 0.95 + Math.random() * 0.05;
        col[i3 + 2] = 0.95 + Math.random() * 0.05;
      }
    }
    return { positions: pos, velocities: vel, sizes: sz, colors: col };
  }, []);

  /* マウス追従 */
  const handlePointerMove = useCallback(
    (e: THREE.Event & { point: THREE.Vector3 }) => {
      mouseRef.current.x = (e.point.x / viewport.width) * 2;
      mouseRef.current.y = (e.point.y / viewport.height) * 2;
    },
    [viewport],
  );

  /* 毎フレーム更新 */
  useFrame((_, delta) => {
    if (!mesh.current) return;
    const geo = mesh.current.geometry;
    const posAttr = geo.getAttribute("position") as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const clampedDelta = Math.min(delta, 0.05);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;

      /* マウスから微弱な引力 */
      const dx = mouseRef.current.x * 3 - arr[i3];
      const dy = mouseRef.current.y * 3 - arr[i3 + 1];
      const dist = Math.sqrt(dx * dx + dy * dy) + 0.1;
      const force = 0.02 / dist;

      arr[i3] += (velocities[i3] + dx * force * 0.3) * clampedDelta * 60;
      arr[i3 + 1] +=
        (velocities[i3 + 1] + dy * force * 0.3) * clampedDelta * 60;
      arr[i3 + 2] += velocities[i3 + 2] * clampedDelta * 60;

      /* 画面外に出たらリセット */
      if (arr[i3 + 1] > 5) {
        arr[i3 + 1] = -5;
        arr[i3] = (Math.random() - 0.5) * 14;
      }
      if (arr[i3] > 8 || arr[i3] < -8) {
        arr[i3] = (Math.random() - 0.5) * 14;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={mesh} onPointerMove={handlePointerMove}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={PARTICLE_COUNT}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          count={PARTICLE_COUNT}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
          count={PARTICLE_COUNT}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* -------------------------------------------------- */
/* 中央の光源グロウ                                      */
/* -------------------------------------------------- */
function GlowOrb() {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.getElapsedTime();
    /* ゆっくり脈動 */
    const s = 1 + Math.sin(t * 0.5) * 0.15;
    mesh.current.scale.set(s, s, s);
  });

  return (
    <mesh ref={mesh} position={[3, 0.5, -2]}>
      <sphereGeometry args={[1.2, 32, 32]} />
      <meshBasicMaterial
        color="#00C9A7"
        transparent
        opacity={0.08}
      />
    </mesh>
  );
}

/* -------------------------------------------------- */
/* 光のリング                                            */
/* -------------------------------------------------- */
function LightRing() {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.getElapsedTime();
    mesh.current.rotation.x = Math.PI * 0.45 + Math.sin(t * 0.3) * 0.05;
    mesh.current.rotation.z = t * 0.08;
    const s = 1 + Math.sin(t * 0.4) * 0.1;
    mesh.current.scale.set(s, s, s);
  });

  return (
    <mesh ref={mesh} position={[3, 0.5, -2]}>
      <torusGeometry args={[2.2, 0.015, 16, 100]} />
      <meshBasicMaterial color="#00C9A7" transparent opacity={0.25} />
    </mesh>
  );
}

/* -------------------------------------------------- */
/* エクスポート: Canvas ラッパー                            */
/* -------------------------------------------------- */
export function HeroParticles() {
  return (
    <div className="absolute inset-0 z-[1]">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ pointerEvents: "auto" }}
      >
        <Particles />
        <GlowOrb />
        <LightRing />
      </Canvas>
    </div>
  );
}
