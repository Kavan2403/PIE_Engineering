"use client";

import { useEffect, useRef, useState } from "react";

type CinematicVideoProps = {
  poster: string;
  webm: string;
  mp4: string;
  className?: string;
  priority?: boolean;
};

export function CinematicVideo({
  poster,
  webm,
  mp4,
  className = "",
  priority = false,
}: CinematicVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [nearViewport, setNearViewport] = useState(priority);
  const [ready, setReady] = useState(false);
  const enabled = motionAllowed && nearViewport;

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & {
      connection?: EventTarget & { saveData?: boolean };
    }).connection;

    const updateMotionPreference = () => {
      setMotionAllowed(!reduceMotion.matches && !connection?.saveData);
    };

    const frame = window.requestAnimationFrame(updateMotionPreference);
    reduceMotion.addEventListener("change", updateMotionPreference);
    connection?.addEventListener("change", updateMotionPreference);

    return () => {
      window.cancelAnimationFrame(frame);
      reduceMotion.removeEventListener("change", updateMotionPreference);
      connection?.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || priority || nearViewport) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px", threshold: 0 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [nearViewport, priority]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let inView = false;

    const syncPlayback = () => {
      const pausedByUser = document.documentElement.classList.contains("motion-paused");
      if (inView && !pausedByUser && document.visibilityState === "visible") {
        void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.24;
        syncPlayback();
      },
      { threshold: [0, 0.24] },
    );

    observer.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);
    document.addEventListener("pie-motion-resume", syncPlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      document.removeEventListener("pie-motion-resume", syncPlayback);
    };
  }, [enabled]);

  return (
    <div
      ref={containerRef}
      className={`cinematic-video ${ready ? "is-ready" : ""} ${className}`}
    >
      <img
        className="cinematic-video__poster"
        src={poster}
        alt=""
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
      {enabled ? (
        <video
          ref={videoRef}
          className="cinematic-video__element"
          autoPlay={priority}
          muted
          loop
          playsInline
          preload={priority ? "metadata" : "none"}
          poster={poster}
          aria-hidden="true"
          tabIndex={-1}
          data-motion-video
          onCanPlay={() => setReady(true)}
        >
          <source src={webm} type="video/webm" />
          <source src={mp4} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
