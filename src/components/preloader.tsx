"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const finished = useRef(false);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    document.documentElement.classList.remove("is-loading");
    document.documentElement.classList.add("is-ready");
    setDone(true);
  }, []);

  useEffect(() => {
    const skip =
      window.location.search.includes("skipintro") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (skip) {
      finish();
      return;
    }

    document.documentElement.classList.add("is-loading");
    const start = performance.now();
    let frame = 0;
    let timeout = 0;

    const tick = (now: number) => {
      const progress = Math.min(100, Math.round(((now - start) / 1500) * 100));
      setCount(progress);
      if (progress < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        timeout = window.setTimeout(finish, 260);
      }
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [finish]);

  return (
    <div
      className={cn("preloader", done && "is-done")}
      aria-hidden={done}
      role="status"
      aria-label="Loading the exhibition"
    >
      <div className="preloader-mark">
        <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path
            pathLength={1}
            d="M50 7c23.7 0 43 19.3 43 43S73.7 93 50 93 7 73.7 7 50c0-18.4 12-34 29.4-38.6C50.8 7.2 65.4 16.5 69.6 30.8c3.6 12.2-3.4 24.7-15.6 28.2-10.1 2.9-20.7-3-23.4-13.1-2.3-8.4 3.2-17 11.7-19.1 6.4-1.6 13 1.4 15.9 7.4"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="preloader-copy">
        <span className="eyebrow">An unofficial exhibition</span>
        <span className="preloader-title">火の意志</span>
      </div>
      <div className="preloader-count" aria-hidden="true">
        {String(count).padStart(3, "0")}
      </div>
      <button type="button" className="preloader-skip" onClick={finish}>
        Skip intro
      </button>
    </div>
  );
}
