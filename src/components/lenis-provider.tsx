"use client";

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";

gsap.registerPlugin(ScrollTrigger);

type LenisApi = {
  scrollTo: (target: HTMLElement) => void;
  stop: () => void;
  start: () => void;
};

const LenisContext = createContext<LenisApi | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

export function LenisProvider({ children }: { children: ReactNode }) {
  const instance = useRef<Lenis | null>(null);

  // Stable API: components never wait for the instance to exist.
  const api = useMemo<LenisApi>(
    () => ({
      scrollTo: (target) => {
        if (instance.current) {
          instance.current.scrollTo(target, { offset: -84, duration: 1.5 });
        } else {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      },
      stop: () => instance.current?.stop(),
      start: () => instance.current?.start(),
    }),
    []
  );

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (!target) return;
      event.preventDefault();
      api.scrollTo(target as HTMLElement);
      window.history.replaceState(null, "", hash);
    };

    document.addEventListener("click", onClick);

    if (reduced) {
      return () => document.removeEventListener("click", onClick);
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    instance.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      instance.current = null;
    };
  }, [api]);

  return <LenisContext.Provider value={api}>{children}</LenisContext.Provider>;
}
