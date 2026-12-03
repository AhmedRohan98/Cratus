"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatedCounter } from "./AnimatedCounter";

type Figure = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

type FigureStripProps = {
  figures: readonly Figure[];
  light?: boolean;
};

export function FigureStrip({ figures, light = false }: FigureStripProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (light) {
    return (
      <div
        ref={rootRef}
        className="grid gap-px overflow-hidden border border-white/12 bg-white/15 sm:grid-cols-2 lg:grid-cols-4"
      >
        {figures.map((figure, index) => (
          <StatCell
            key={figure.label}
            figure={figure}
            index={index}
            visible={visible}
            light
          />
        ))}
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className="w-full rounded-[10px] bg-surface-elevated p-3 shadow-[0_2px_8px_rgba(0,0,0,0.05)] md:p-4"
    >
      <div className="hidden lg:flex lg:items-stretch lg:justify-between">
        {figures.map((figure, index) => (
          <div key={figure.label} className="flex min-w-0 flex-1 items-stretch">
            <StatCell
              figure={figure}
              index={index}
              visible={visible}
            />
            {index < figures.length - 1 ? (
              <div className="my-4 w-px shrink-0 bg-[#e5e5e5]" aria-hidden />
            ) : null}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden">
        {figures.map((figure, index) => (
          <StatCell
            key={figure.label}
            figure={figure}
            index={index}
            visible={visible}
          />
        ))}
      </div>
    </div>
  );
}

function StatCell({
  figure,
  index,
  visible,
  light = false,
}: {
  figure: Figure;
  index: number;
  visible: boolean;
  light?: boolean;
}) {
  const delay = index * 180;

  return (
    <div
      className={`flex w-full flex-1 flex-col items-center justify-center px-5 py-6 text-center md:px-6 md:py-7 ${
        light ? "bg-steel-deep/70" : ""
      }`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateX(0)" : "translateX(-18px)",
        transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
      }}
    >
      <p
        className={`font-display text-2xl font-semibold tracking-wide md:text-[28px] ${
          light ? "text-white" : "text-steel"
        }`}
      >
        <AnimatedCounter
          value={figure.value}
          prefix={figure.prefix}
          suffix={figure.suffix}
          delay={visible ? delay + 80 : 99999}
          duration={1200}
        />
      </p>
      <p
        className={`mt-2 text-xs tracking-[0.06em] md:text-sm ${
          light ? "text-white/60" : "text-muted"
        }`}
      >
        {figure.label}
      </p>
    </div>
  );
}
