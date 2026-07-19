"use client";

import { useEffect, useState } from "react";

export function MotionDirector() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    root.classList.add("motion-ready");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10%", threshold: 0.12 },
    );

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
      revealObserver.observe(element);
    });

    const progressSections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scroll-progress]"),
    );
    let frame = 0;

    const updateProgress = () => {
      frame = 0;
      const viewport = window.innerHeight;
      progressSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > viewport) return;
        const travel = viewport + rect.height;
        const progress = Math.max(0, Math.min(1, (viewport - rect.top) / travel));
        section.style.setProperty("--progress", progress.toFixed(4));
        section.style.setProperty(
          "--progress-scale",
          (1.015 + progress * 0.055).toFixed(4),
        );
        section.style.setProperty(
          "--progress-offset",
          `${((progress - 0.5) * 22).toFixed(2)}px`,
        );
      });
    };

    const onScroll = () => {
      if (
        !frame &&
        !root.classList.contains("motion-paused") &&
        finePointer.matches &&
        !reduceMotion.matches
      ) {
        frame = window.requestAnimationFrame(updateProgress);
      }
    };

    const hero = document.querySelector<HTMLElement>(".hero-cinema");
    let pointerFrame = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;

    const updatePointer = () => {
      pointerFrame = 0;
      hero?.style.setProperty("--pointer-x", `${pointerX * 100}%`);
      hero?.style.setProperty("--pointer-y", `${pointerY * 100}%`);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (
        !hero ||
        !finePointer.matches ||
        root.classList.contains("motion-paused") ||
        reduceMotion.matches
      ) return;
      pointerX = event.clientX / window.innerWidth;
      pointerY = event.clientY / window.innerHeight;
      if (!pointerFrame) pointerFrame = window.requestAnimationFrame(updatePointer);
    };

    if (finePointer.matches && !reduceMotion.matches) updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("orientationchange", onScroll, { passive: true });
    window.visualViewport?.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      root.classList.remove("motion-ready", "motion-paused");
      revealObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("orientationchange", onScroll);
      window.visualViewport?.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      if (frame) window.cancelAnimationFrame(frame);
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("motion-paused", paused);
    document.querySelectorAll<HTMLVideoElement>("video[data-motion-video]").forEach((video) => {
      if (paused) {
        video.pause();
      }
    });
    if (!paused) document.dispatchEvent(new Event("pie-motion-resume"));
  }, [paused]);

  return (
    <button
      className="motion-toggle"
      type="button"
      aria-pressed={paused}
      aria-label={paused ? "Play motion" : "Pause motion"}
      onClick={() => setPaused((current) => !current)}
    >
      <span className="motion-toggle__indicator" aria-hidden="true" />
      <span className="motion-toggle__label" aria-hidden="true">
        {paused ? "Play motion" : "Pause motion"}
      </span>
    </button>
  );
}
