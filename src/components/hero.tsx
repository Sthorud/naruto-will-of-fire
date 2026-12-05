import type { CSSProperties } from "react";
import { KonohaMark } from "@/components/konoha-mark";
import { Poster } from "@/components/poster";

export function Hero() {
  return (
    <section id="top" className="hero">
      <span className="hero-watermark jp" aria-hidden="true">
        火
      </span>
      <span className="hero-vertical jp" aria-hidden="true">
        木ノ葉隠れの里
      </span>

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow hero-anim" style={{ "--d": "60ms" } as CSSProperties}>
            <span className="hero-dot" aria-hidden="true" />
            <span>An unofficial exhibition</span>
            <span className="hero-eyebrow-sep" aria-hidden="true" />
            <span>20 prints</span>
          </p>

          <h1 className="hero-title display">
            <span className="hero-line" style={{ "--d": "140ms" } as CSSProperties}>
              <span>Naruto</span>
            </span>
          </h1>

          <div className="hero-subline hero-anim" style={{ "--d": "320ms" } as CSSProperties}>
            <span className="hero-rule" aria-hidden="true" />
            <p>The Will of Fire</p>
            <span className="jp hero-subline-jp" lang="ja">
              火の意志
            </span>
          </div>

          <p className="hero-lede hero-anim" style={{ "--d": "420ms" } as CSSProperties}>
            Twenty shinobi. One village. One dream that refused to die.
            An exhibition of the people who carried the Leaf — in ink, fog and
            a little chakra.
          </p>

          <div className="hero-meta hero-anim" style={{ "--d": "500ms" } as CSSProperties} aria-label="Exhibition facts">
            <span>
              <strong>20</strong> prints
            </span>
            <span>
              <strong>05</strong> nations
            </span>
            <span>
              <strong>01</strong> dream
            </span>
            <span className="hero-meta-since">since 1999</span>
          </div>

          <a
            href="#prologue"
            className="hero-cta hero-anim"
            style={{ "--d": "580ms" } as CSSProperties}
            data-cursor-label="Enter"
          >
            <span>Enter the exhibition</span>
            <span className="hero-cta-arrow" aria-hidden="true">
              ↓
            </span>
          </a>
        </div>

        <div className="hero-art hero-anim" style={{ "--d": "260ms" } as CSSProperties}>
          <span className="hero-sun" aria-hidden="true" />
          <span className="hero-stamp" aria-hidden="true">
            <KonohaMark className="h-full w-full" strokeWidth={6} />
          </span>
          <figure className="hero-figure">
            <div className="hero-print">
              <Poster
                slug="naruto"
                alt="Naruto Uzumaki seated in fog before the Nine-Tails"
                sizes="(min-width: 1024px) 32vw, 82vw"
                priority
              />
            </div>
            <figcaption className="hero-plate">
              <span className="hero-plate-n">Pl. 01</span>
              <span>
                <strong>Naruto Uzumaki</strong>
                <span className="jp" lang="ja">
                  うずまきナルト
                </span>
              </span>
              <span className="hero-plate-medium">Digital print · 2160 × 3840</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span className="hero-scroll-line">
          <span />
        </span>
        <span className="eyebrow">Scroll</span>
      </div>

      <div className="hero-fade" aria-hidden="true" />
    </section>
  );
}
