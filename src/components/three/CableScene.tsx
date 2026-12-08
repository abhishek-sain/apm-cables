"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import CableModel from "./CableModel";

export interface CableSceneHandle {
  progressRef: React.MutableRefObject<number>;
}

export default function CableScene({
  onReady,
  className,
}: {
  onReady?: (handle: CableSceneHandle) => void;
  className?: string;
}) {
  const progressRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    onReady?.({ progressRef });
  }, [onReady]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => setActive(entry.isIntersecting)),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={className}>
      <Canvas
        camera={{ position: [0, 0.6, 6.2], fov: 42 }}
        frameloop={active ? "always" : "never"}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 5, 6]} intensity={1.4} />
        <directionalLight position={[-5, -2, -3]} intensity={0.6} color="#dc2626" />
        <CableModel progressRef={progressRef} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2 - 0.4}
          maxPolarAngle={Math.PI / 2 + 0.4}
          minAzimuthAngle={-0.6}
          maxAzimuthAngle={0.6}
          enableDamping
          dampingFactor={0.08}
        />
      </Canvas>
    </div>
  );
}
