"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { TeamMember } from "@/lib/data";

const ORBIT_LEAD_MS = 700;
const DROP_TRAVEL_MS = 550;
const AVATAR = 156;
const DROP_ANGLE = Math.PI;
const TWO_PI = Math.PI * 2;

type Pt = { x: number; y: number };

function normAngle(a: number) {
  return ((a % TWO_PI) + TWO_PI) % TWO_PI;
}

function memberAngle(index: number, count: number, spin: number) {
  return -Math.PI / 2 + (index / count) * TWO_PI + spin;
}

function ringPos(index: number, count: number, radius: number, spin: number): Pt {
  const a = memberAngle(index, count, spin);
  return { x: Math.cos(a) * radius, y: Math.sin(a) * radius };
}

function crossedDrop(prev: number, next: number, target: number) {
  const p = normAngle(prev);
  const n = normAngle(next);
  const t = normAngle(target);
  if (p < n) return t <= p || t >= n;
  return n <= t && t <= p;
}

function LinkedInIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M6.5 9.5H9v11H6.5v-11zM7.75 4a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM11.5 9.5H14v1.5h.05c.35-.66 1.2-1.35 2.47-1.35 2.64 0 3.13 1.74 3.13 4V20.5H17v-6.1c0-1.45-.03-3.32-2.02-3.32-2.02 0-2.33 1.58-2.33 3.21V20.5h-2.5v-11z" />
    </svg>
  );
}

type TeamRevealProps = {
  members: TeamMember[];
  /** Set true to restore circle → drop → grid. Default false while layout is locked. */
  enableAnimation?: boolean;
};

export function TeamReveal({
  members,
  enableAnimation = false,
}: TeamRevealProps) {
  const team = useMemo(
    () => members.filter((m) => m.featured).slice(0, 10),
    [members],
  );
  const count = team.length;

  const stageRef = useRef<HTMLDivElement>(null);
  const avatarRefs = useRef<(HTMLDivElement | null)[]>([]);
  const angleRef = useRef<number[]>([]);
  const nextDrop = useRef(0);

  const [spin, setSpin] = useState(0);
  const [droppedAt, setDroppedAt] = useState<Record<number, number>>({});
  const [stageW, setStageW] = useState(800);
  const [gridPos, setGridPos] = useState<Pt[] | null>(null);
  const [gridOpen, setGridOpen] = useState(!enableAnimation);
  const [flyersDone, setFlyersDone] = useState(!enableAnimation);

  const radius = Math.min(stageW, 560) * 0.3;
  const orbitH = Math.max(420, radius * 2 + AVATAR + 56);
  const cx = stageW / 2;
  const cy = orbitH / 2;
  const exit = {
    x: cx + Math.cos(DROP_ANGLE) * radius - AVATAR / 2,
    y: cy + Math.sin(DROP_ANGLE) * radius - AVATAR / 2,
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const ro = new ResizeObserver(([entry]) => {
      setStageW(entry.contentRect.width || 800);
    });
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!enableAnimation) {
      setGridOpen(true);
      setFlyersDone(true);
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFlyersDone(true);
      setGridOpen(true);
      return;
    }

    let raf = 0;
    const start = performance.now();
    angleRef.current = Array.from({ length: count }, (_, i) =>
      memberAngle(i, count, 0),
    );
    nextDrop.current = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const nextSpin = -(elapsed / 1000) * 1.85;
      setSpin(nextSpin);

      if (elapsed >= ORBIT_LEAD_MS) {
        setGridOpen(true);

        if (nextDrop.current < count) {
          const i = nextDrop.current;
          const prevA = angleRef.current[i] ?? memberAngle(i, count, nextSpin);
          const curA = memberAngle(i, count, nextSpin);
          angleRef.current[i] = curA;

          if (crossedDrop(prevA, curA, DROP_ANGLE)) {
            const released = i;
            nextDrop.current = i + 1;
            setDroppedAt((map) => ({ ...map, [released]: performance.now() }));
          }
        } else {
          cancelAnimationFrame(raf);
          window.setTimeout(() => setFlyersDone(true), DROP_TRAVEL_MS + 80);
          return;
        }
      } else {
        for (let i = 0; i < count; i += 1) {
          angleRef.current[i] = memberAngle(i, count, nextSpin);
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [count, enableAnimation]);

  useLayoutEffect(() => {
    if (!gridOpen) return;
    const stage = stageRef.current;
    if (!stage) return;

    const measure = () => {
      const box = stage.getBoundingClientRect();
      setGridPos(
        team.map((_, i) => {
          const node = avatarRefs.current[i];
          if (!node) return { x: cx - AVATAR / 2, y: orbitH + 40 };
          const r = node.getBoundingClientRect();
          return { x: r.left - box.left, y: r.top - box.top };
        }),
      );
    };

    measure();
    const id = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(id);
  }, [gridOpen, team, cx, orbitH, stageW]);

  return (
    <div ref={stageRef} className="relative mx-auto max-w-6xl px-5 lg:px-8">
      {enableAnimation ? (
        <div
          style={{
            height: flyersDone ? 12 : orbitH,
            transition: "height 0.55s ease",
          }}
        />
      ) : null}

      <div
        className={`grid grid-cols-2 justify-items-center gap-x-8 gap-y-12 sm:grid-cols-3 sm:gap-x-10 sm:gap-y-14 lg:grid-cols-4 lg:gap-x-12 lg:gap-y-16 ${
          gridOpen ? "relative" : "pointer-events-none absolute inset-x-0 opacity-0"
        }`}
        style={!gridOpen ? { top: orbitH } : undefined}
      >
        {team.map((member) => (
          <article
            key={member.id}
            className="group flex w-full max-w-[200px] flex-col items-center text-center"
          >
            <div
              ref={(node) => {
                const i = team.findIndex((m) => m.id === member.id);
                avatarRefs.current[i] = node;
              }}
              className="relative overflow-hidden rounded-full bg-mist shadow-[0_12px_32px_rgba(14,28,38,0.14)] ring-[3px] ring-white transition-transform duration-300 ease-out group-hover:z-20 group-hover:scale-110 group-hover:shadow-[0_20px_48px_rgba(14,28,38,0.25)]"
              style={{
                width: AVATAR,
                height: AVATAR,
                opacity: flyersDone ? 1 : 0,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={member.image}
                alt={member.name}
                width={AVATAR}
                height={AVATAR}
                className="h-full w-full object-cover transition duration-300 group-hover:brightness-[0.5]"
                loading="eager"
                draggable={false}
              />
              <a
                href={member.socials?.linkedin || "#"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on LinkedIn`}
                className="absolute inset-0 z-10 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0a66c2] shadow-lg">
                  <LinkedInIcon className="h-5 w-5 fill-current" />
                </span>
              </a>
            </div>
            <h2 className="font-display mt-4 text-lg font-semibold text-steel">
              {member.name}
            </h2>
            <p className="mt-1 text-sm font-semibold text-accent">{member.role}</p>
          </article>
        ))}
      </div>

      {enableAnimation && !flyersDone
        ? team.map((member, index) => {
            const released = droppedAt[index] != null;
            const off = ringPos(index, count, radius, spin);

            if (!released) {
              return (
                <div
                  key={member.id}
                  className="pointer-events-none absolute overflow-hidden rounded-full bg-mist shadow-[0_12px_28px_rgba(14,28,38,0.16)] ring-[3px] ring-white"
                  style={{
                    width: AVATAR,
                    height: AVATAR,
                    left: cx + off.x - AVATAR / 2,
                    top: cy + off.y - AVATAR / 2,
                    zIndex: 20 + index,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.image}
                    alt=""
                    width={AVATAR}
                    height={AVATAR}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                </div>
              );
            }

            return (
              <DropFromExit
                key={`drop-${member.id}`}
                image={member.image}
                exit={exit}
                target={gridPos?.[index] ?? { x: exit.x, y: exit.y + 160 }}
                z={40 + index}
              />
            );
          })
        : null}
    </div>
  );
}

function DropFromExit({
  image,
  exit,
  target,
  z,
}: {
  image: string;
  exit: Pt;
  target: Pt;
  z: number;
}) {
  const [pos, setPos] = useState(exit);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setPos(exit);
    const arm = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setReady(true);
        setPos(target);
      });
    });
    return () => window.cancelAnimationFrame(arm);
  }, [exit.x, exit.y, target.x, target.y]);

  return (
    <div
      className="pointer-events-none absolute overflow-hidden rounded-full bg-mist shadow-[0_12px_28px_rgba(14,28,38,0.16)] ring-[3px] ring-white"
      style={{
        width: AVATAR,
        height: AVATAR,
        left: pos.x,
        top: pos.y,
        zIndex: z,
        transition: ready
          ? `left ${DROP_TRAVEL_MS}ms cubic-bezier(0.45, 0.02, 0.2, 1), top ${DROP_TRAVEL_MS}ms cubic-bezier(0.45, 0.02, 0.2, 1)`
          : "none",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image}
        alt=""
        width={AVATAR}
        height={AVATAR}
        className="h-full w-full object-cover"
        draggable={false}
      />
    </div>
  );
}
