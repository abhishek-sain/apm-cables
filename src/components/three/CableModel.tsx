"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const LAYERS = [
  { name: "Copper Conductor", radius: 0.45, color: "#d98b4a", metalness: 0.85, roughness: 0.25, explodeOffset: 0 },
  { name: "PVC Insulation", radius: 0.68, color: "#dc2626", metalness: 0.05, roughness: 0.55, explodeOffset: 0.9 },
  { name: "Inner Sheath", radius: 0.86, color: "#1f2937", metalness: 0.1, roughness: 0.6, explodeOffset: 1.8 },
  { name: "Outer Sheath", radius: 1.05, color: "#111318", metalness: 0.15, roughness: 0.4, explodeOffset: 2.7 },
] as const;

export interface CableModelProps {
  /** Mutable ref holding 0 (assembled) to 1 (fully exploded); read every frame. */
  progressRef: React.MutableRefObject<number>;
  length?: number;
  autoRotate?: boolean;
}

export default function CableModel({ progressRef, length = 6, autoRotate = true }: CableModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const layerRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((_, delta) => {
    const progress = progressRef.current;
    layerRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const target = LAYERS[i].explodeOffset * progress;
      mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, target, 0.15);
    });
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group ref={groupRef} rotation={[0, 0.4, 0]}>
      {LAYERS.map((layer, i) => (
        <mesh
          key={layer.name}
          ref={(el) => {
            layerRefs.current[i] = el;
          }}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[layer.radius, layer.radius, length, 48, 1, i === 0]} />
          <meshStandardMaterial color={layer.color} metalness={layer.metalness} roughness={layer.roughness} />
        </mesh>
      ))}
    </group>
  );
}

export { LAYERS };
