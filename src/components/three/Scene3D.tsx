"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CableSceneHandle } from "./CableScene";

const CableScene = dynamic(() => import("./CableScene"), { ssr: false });

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function Scene3D({
  mode,
  scrollTriggerSelector,
  className,
}: {
  mode: "hero" | "exploded";
  scrollTriggerSelector?: string;
  className?: string;
}) {
  // Client-only capability check (WebGL support, prefers-reduced-motion): the server-rendered
  // fallback must match the client's first render to avoid a hydration mismatch, so this is
  // deliberately set after mount rather than during render.
  const [canRender, setCanRender] = useState(false);
  const handleRef = useRef<CableSceneHandle | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing with a client-only external capability (WebGL/reduced-motion), not derivable during SSR
    setCanRender(!reducedMotion && supportsWebGL());
  }, []);

  useEffect(() => {
    if (mode !== "exploded" || !scrollTriggerSelector || !canRender) return;
    const trigger = ScrollTrigger.create({
      trigger: scrollTriggerSelector,
      start: "top 70%",
      end: "bottom 30%",
      scrub: true,
      onUpdate: (self) => {
        if (handleRef.current) handleRef.current.progressRef.current = self.progress;
      },
    });
    return () => trigger.kill();
  }, [mode, scrollTriggerSelector, canRender]);

  if (!canRender) {
    return (
      <div
        aria-hidden="true"
        className={`${className ?? ""} bg-[radial-gradient(120%_120%_at_20%_0%,_#1f2937_0%,_#0b0f14_60%,_#000_100%)]`}
      />
    );
  }

  return (
    <CableScene
      className={className}
      onReady={(handle) => {
        handleRef.current = handle;
        if (mode === "hero") handle.progressRef.current = 0;
      }}
    />
  );
}
