"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// At 24 fps, frame 97 shows the battery rack clearly behind the open door.
const revealTime = 4;

export function CabinetReveal({ children }: { children: ReactNode }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<() => void>(() => {});
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const grid = gridRef.current;
    if (!video || !grid || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || video.error || typeof Element.prototype.animate !== "function") return;

    let started = false;
    let finished = false;
    let timeout: number | undefined;
    const animations: Animation[] = [];

    function reveal(animate: boolean) {
      if (finished || !video || !grid) return;
      finished = true;
      observer.disconnect();
      window.clearTimeout(timeout);
      video.pause();
      setPending(false);

      if (!animate || motion.matches) return;

      const frame = video.getBoundingClientRect();
      const originX = frame.left + frame.width * 0.46;
      const originY = frame.top + frame.height * 0.52;

      const cards = Array.from(grid.children, (card) => {
        const bounds = card.getBoundingClientRect();
        return { card, bounds };
      });

      cards.forEach(({ card, bounds }, index) => {
        const x = originX - bounds.left - bounds.width / 2;
        const y = originY - bounds.top - bounds.height / 2;
        const tilt = Math.abs(x) > 40 ? Math.sign(x) * 12 : (index % 2 === 0 ? -9 : 9);
        const lift = Math.min(110, 32 + Math.abs(y) * 0.16);
        const transform = (dx: number, dy: number, rotation: number, scale: number) =>
          `translate(${dx}px, ${dy}px) rotate(${rotation}deg) scale(${scale})`;

        animations.push(
          card.animate(
            [
              { opacity: 0, transform: transform(x, y, tilt, 0.14), easing: "ease-out" },
              {
                opacity: 1,
                transform: transform(x * 0.63, y * 0.72 - lift, tilt, 0.52),
                offset: 0.26,
                easing: "cubic-bezier(.32,.12,.42,1)",
              },
              {
                transform: transform(0, 5, tilt * -0.1, 1.015),
                offset: 0.82,
                easing: "ease-out",
              },
              { opacity: 1, transform: transform(0, 0, 0, 1) },
            ],
            { duration: 760, delay: index * 68, fill: "backwards" },
          ),
        );
      });
    }

    const showImmediately = () => reveal(false);
    const onMotionChange = () => {
      if (!motion.matches) return;
      showImmediately();
      animations.forEach((animation) => animation.cancel());
    };

    const observer = new IntersectionObserver((entries) => {
      if (finished) return;
      if (video.getBoundingClientRect().bottom <= 0) {
        showImmediately();
        return;
      }
      if (started || !entries.some((entry) => entry.target === video && entry.isIntersecting)) return;
      started = true;
      timeout = window.setTimeout(showImmediately, 5000);
      video.playbackRate = 1.5;
      void video.play().catch(showImmediately);
    }, { rootMargin: "0px 0px -12% 0px" });

    revealRef.current = showImmediately;
    const onTimeUpdate = () => {
      if (video.currentTime >= revealTime) reveal(true);
    };
    const onGridFocus = () => showImmediately();
    setPending(true);
    observer.observe(video);
    observer.observe(grid);
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("error", showImmediately);
    video.addEventListener("ended", showImmediately);
    grid.addEventListener("focusin", onGridFocus);
    motion.addEventListener("change", onMotionChange);

    return () => {
      finished = true;
      observer.disconnect();
      video.pause();
      window.clearTimeout(timeout);
      animations.forEach((animation) => animation.cancel());
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("error", showImmediately);
      video.removeEventListener("ended", showImmediately);
      grid.removeEventListener("focusin", onGridFocus);
      motion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div className="mt-10 [overflow-x:clip]">
      <div className="relative mx-auto max-w-2xl motion-reduce:hidden">
        <video
          ref={videoRef}
          className="block aspect-video w-full"
          style={{
            // Feather the frame edges to hide slight color shifts from video compression.
            maskImage:
              "linear-gradient(to right, transparent, black 3%, black 97%, transparent), linear-gradient(to bottom, transparent, black 3%, black 97%, transparent)",
            maskComposite: "intersect",
          }}
          src="/cabinet-reveal.mp4"
          poster="/cabinet-reveal.png"
          width={960}
          height={540}
          preload="metadata"
          muted
          playsInline
          aria-hidden="true"
        />
        {pending && (
          <button
            type="button"
            className="absolute right-3 bottom-3 z-20 rounded-md bg-steel-deep/90 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/30 hover:bg-steel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-4 sm:bottom-4"
            onClick={() => {
              revealRef.current();
              gridRef.current?.focus({ preventScroll: true });
            }}
          >
            Skip animation
          </button>
        )}
      </div>
      <div
        ref={gridRef}
        tabIndex={-1}
        className={`relative z-10 mt-6 grid gap-5 md:grid-cols-2 ${pending ? "motion-safe:pointer-events-none motion-safe:opacity-0" : ""}`}
      >
        {children}
      </div>
    </div>
  );
}
