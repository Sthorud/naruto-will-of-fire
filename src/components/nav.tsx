"use client";

import { useEffect, useRef, useState } from "react";
import { KonohaMark } from "@/components/konoha-mark";
import { SoundToggle } from "@/components/sound-toggle";
import { useLenis } from "@/components/lenis-provider";
import { cn } from "@/lib/utils";

const links = [
  { href: "#prologue", label: "Prologue", n: "01" },
  { href: "#roster", label: "The Twenty", n: "02" },
  { href: "#exhibition", label: "Exhibition", n: "03" },
  { href: "#villages", label: "Villages", n: "04" },
  { href: "#akatsuki", label: "Akatsuki", n: "05" },
];

export function Nav() {
  const lenis = useLenis();
  const header = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) {
        progress.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      }
      header.current?.classList.toggle("is-scrolled", window.scrollY > 28);
      const akatsuki = document.getElementById("akatsuki");
      const rect = akatsuki?.getBoundingClientRect();
      header.current?.classList.toggle(
        "is-dark",
        Boolean(rect && rect.top < 100 && rect.bottom > 100)
      );
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (open) {
      header.current?.classList.remove("is-dark");
      lenis?.stop();
    } else lenis?.start();
    return () => {
      document.documentElement.classList.remove("menu-open");
      lenis?.start();
    };
  }, [open, lenis]);

  return (
    <>
      <div ref={progress} className="scroll-progress" aria-hidden="true" />
      <header
        ref={header}
        className={cn("site-header", open && "is-menu-open")}
      >
        <div className="site-header-inner">
          <a href="#top" className="brand" aria-label="Naruto — The Will of Fire, back to top">
            <KonohaMark className="brand-mark" strokeWidth={8} />
            <span className="brand-text">
              <span className="brand-title">Naruto</span>
              <span className="brand-sub">The Will of Fire</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Sections">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                <span className="nav-n">{link.n}</span>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <SoundToggle />
            <button
              type="button"
              className={cn("burger", open && "is-open")}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        className={cn("site-menu", open && "is-open")}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="site-menu-inner">
          <p className="eyebrow text-ink/45">Index</p>
          <nav aria-label="Menu">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="menu-link"
                onClick={() => {
                  lenis?.start();
                  setOpen(false);
                }}
              >
                <span>{link.label}</span>
                <span className="menu-n">{link.n}</span>
              </a>
            ))}
            <a
              href="#legacy"
              className="menu-link"
              onClick={() => {
                lenis?.start();
                setOpen(false);
              }}
            >
              <span>Credits</span>
              <span className="menu-n">06</span>
            </a>
          </nav>
          <div className="site-menu-foot">
            <span className="eyebrow">火の意志</span>
            <span className="eyebrow">Unofficial fan project</span>
          </div>
        </div>
        <div className="site-menu-kanji" aria-hidden="true">
          忍
        </div>
      </div>
    </>
  );
}
