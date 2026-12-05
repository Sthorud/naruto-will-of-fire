"use client";

import { useEffect, useState } from "react";
import { characters } from "@/data/characters";
import { cn } from "@/lib/utils";

export function ChapterRail() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = document.getElementById("exhibition");
    const chapters = Array.from(
      document.querySelectorAll<HTMLElement>("[data-chapter-index]")
    );
    if (!section || !chapters.length) return;

    const chapterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number((entry.target as HTMLElement).dataset.chapterIndex);
          if (!Number.isNaN(index)) setActive(index);
        });
      },
      { rootMargin: "-46% 0px -46% 0px", threshold: 0 }
    );

    const sectionObserver = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "-18% 0px -18% 0px", threshold: 0 }
    );

    chapters.forEach((chapter) => chapterObserver.observe(chapter));
    sectionObserver.observe(section);

    return () => {
      chapterObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const current = characters[active];

  return (
    <nav
      className={cn("chapter-rail", visible && "is-visible")}
      aria-label="Character chapters"
      aria-hidden={!visible}
      inert={!visible}
    >
      <div className="chapter-rail-head">
        <span className="chapter-rail-index">{current.number}</span>
        <span className="chapter-rail-total">/ 20</span>
      </div>
      <ol className="chapter-rail-ticks">
        {characters.map((character, index) => (
          <li key={character.slug}>
            <a
              href={`#${character.slug}`}
              className={cn("chapter-tick", index === active && "is-active")}
              aria-label={`${character.number} — ${character.name}`}
              aria-current={index === active ? "true" : undefined}
            >
              <span />
            </a>
          </li>
        ))}
      </ol>
      <p className="chapter-rail-kanji jp" lang="ja">
        {current.kanji}
      </p>
    </nav>
  );
}
