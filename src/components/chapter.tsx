"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import art from "@/data/art.json";
import type { Character } from "@/data/characters";
import { Poster } from "@/components/poster";

gsap.registerPlugin(ScrollTrigger);

export function Chapter({
  character,
  index,
  next,
}: {
  character: Character;
  index: number;
  next?: Character;
}) {
  const section = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || window.innerWidth < 1024) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        inner.current,
        { yPercent: -3.5 },
        {
          yPercent: 3.5,
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, section);
    return () => context.revert();
  }, []);

  return (
    <article
      id={character.slug}
      ref={section}
      data-chapter-index={index}
      className="chapter"
      style={
        {
          "--accent": character.accent,
          "--tint": art[character.slug].tint,
        } as CSSProperties
      }
    >
      <div className="chapter-media">
        <figure className="chapter-figure" data-reveal>
          <div className="chapter-print">
            <div ref={inner} className="chapter-print-inner">
              <Poster
                slug={character.slug}
                alt={`${character.name} — exhibition print`}
                sizes="(min-width: 1024px) 46vw, 92vw"
              />
            </div>
          </div>
          <figcaption className="chapter-plate">
            <span className="chapter-plate-n">Pl. {character.number}</span>
            <span>
              {character.name}{" "}
              <span className="jp" lang="ja">
                {character.kanji}
              </span>
            </span>
            <span className="chapter-plate-medium">Digital print · 2160 × 3840</span>
          </figcaption>
        </figure>
      </div>

      <div className="chapter-copy">
        <span className="chapter-bg-number display" aria-hidden="true">
          {character.number}
        </span>
        <div className="chapter-copy-inner">
          <p className="chapter-eyebrow" data-reveal>
            <span>{character.number}</span>
            <span className="chapter-eyebrow-rule" aria-hidden="true" />
            <span>{character.epithet}</span>
          </p>

          <h3 className="chapter-name display" data-reveal>
            {character.name}
          </h3>
          <p className="chapter-kanji jp" lang="ja" data-reveal>
            {character.kanji}
          </p>

          <dl className="chapter-stats" data-reveal>
            <div>
              <dt>Village</dt>
              <dd>{character.village}</dd>
            </div>
            <div>
              <dt>Rank</dt>
              <dd>{character.rank}</dd>
            </div>
            <div>
              <dt>Kekkei genkai</dt>
              <dd>{character.kekkei}</dd>
            </div>
            <div>
              <dt>Signature</dt>
              <dd>{character.jutsu}</dd>
            </div>
          </dl>

          <blockquote className="chapter-quote" data-reveal>
            <span className="chapter-quote-mark" aria-hidden="true">
              “
            </span>
            <p>{character.quote}</p>
            <footer>— {character.name.split(" ")[0]}</footer>
          </blockquote>

          <p className="chapter-bio" data-reveal>
            {character.bio}
          </p>

          <div className="chapter-foot" data-reveal>
            <span className="chapter-era">
              {character.era}
              <span aria-hidden="true"> · </span>
              {character.affiliation}
            </span>
            {next ? (
              <a href={`#${next.slug}`} className="text-link" data-cursor-label="Next">
                <span>Next — {next.name}</span>
                <span aria-hidden="true">→</span>
              </a>
            ) : (
              <a href="#roster" className="text-link">
                <span>Back to the twenty</span>
                <span aria-hidden="true">↑</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
