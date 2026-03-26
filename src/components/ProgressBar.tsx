"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Stat {
  label: string;
  value: number;
  suffix: string;
  color: string;
}

const stats: Stat[] = [
  { label: "Miembros activos", value: 850, suffix: "+", color: "#ff4500" },
  { label: "Instructores certificados", value: 24, suffix: "", color: "#ff6b35" },
  { label: "Clases por semana", value: 60, suffix: "+", color: "#ff8c00" },
  { label: "Años de experiencia", value: 12, suffix: "", color: "#ffa500" },
];

export default function ProgressBar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const numbersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      numbersRef.current.forEach((el, i) => {
        if (!el) return;
        const stat = stats[i];
        gsap.fromTo(
          el,
          { innerText: 0 },
          {
            innerText: stat.value,
            duration: 2,
            ease: "power2.out",
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-2 md:grid-cols-4 gap-6"
    >
      {stats.map((stat, i) => (
        <div key={stat.label} className="text-center">
          <div
            className="text-5xl font-black mb-1"
            style={{ color: stat.color }}
          >
            <span
              ref={(el) => { numbersRef.current[i] = el; }}
            >
              0
            </span>
            {stat.suffix}
          </div>
          <p className="text-gray-400 text-sm">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
