"use client";
import { useEffect, useRef } from "react";

export default function VantaBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const vantaRef = useRef<{ destroy: () => void } | null>(null);

  useEffect(() => {
    let mounted = true;
    async function init() {
      if (!ref.current || vantaRef.current) return;
      const THREE = await import("three");
      const VANTA = (await import("vanta/dist/vanta.waves.min")).default;
      if (!mounted) return;
      vantaRef.current = VANTA({
        el: ref.current,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
        scale: 1.0,
        scaleMobile: 1.0,
        color: 0xff4500,
        shininess: 40,
        waveHeight: 18,
        waveSpeed: 1.2,
        zoom: 0.75,
      });
    }
    init();
    return () => {
      mounted = false;
      vantaRef.current?.destroy();
      vantaRef.current = null;
    };
  }, []);

  return <div ref={ref} className="absolute inset-0 w-full h-full" />;
}
