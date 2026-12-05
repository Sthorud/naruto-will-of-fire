"use client";

import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

const seals = [
  { kanji: "子", name: "Rat", reading: "Ne" },
  { kanji: "丑", name: "Ox", reading: "Ushi" },
  { kanji: "寅", name: "Tiger", reading: "Tora" },
  { kanji: "卯", name: "Hare", reading: "U" },
  { kanji: "辰", name: "Dragon", reading: "Tatsu" },
  { kanji: "巳", name: "Snake", reading: "Mi" },
  { kanji: "午", name: "Horse", reading: "Uma" },
  { kanji: "未", name: "Ram", reading: "Hitsuji" },
  { kanji: "申", name: "Monkey", reading: "Saru" },
  { kanji: "酉", name: "Bird", reading: "Tori" },
  { kanji: "戌", name: "Dog", reading: "Inu" },
  { kanji: "亥", name: "Boar", reading: "I" },
];

export function Seals() {
  const [active, setActive] = useState(0);
  const seal = seals[active];

  return (
    <section id="seals" className="seals section">
      <div className="container-wide">
        <div className="seals-grid-layout">
          <div className="seals-visual" data-reveal>
            <div className="seals-ring">
              <span className="seals-orbit" aria-hidden="true" />
              <span className="seals-orbit seals-orbit-2" aria-hidden="true" />
              <div className="seals-center" aria-live="polite">
                <span className="seals-center-kanji jp" lang="ja">
                  {seal.kanji}
                </span>
                <span className="seals-center-name">{seal.name}</span>
                <span className="seals-center-reading">{seal.reading}</span>
                <span className="seals-center-n">
                  {String(active + 1).padStart(2, "0")} / 12
                </span>
              </div>
              {seals.map((item, index) => {
                const angle = (index / seals.length) * Math.PI * 2 - Math.PI / 2;
                // Rounded so server and client render identical style strings.
                const x = (50 + 42 * Math.cos(angle)).toFixed(3);
                const y = (50 + 42 * Math.sin(angle)).toFixed(3);
                return (
                  <button
                    key={item.name}
                    type="button"
                    className={cn("seal-node", index === active && "is-active")}
                    style={{ left: `${x}%`, top: `${y}%` } as CSSProperties}
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    aria-pressed={index === active}
                    aria-label={`Seal ${index + 1}, ${item.name}`}
                  >
                    <span className="jp" lang="ja">
                      {item.kanji}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="seals-copy">
            <p className="eyebrow" data-reveal>
              Interlude · 印
            </p>
            <h2 className="seals-title display" data-reveal>
              Shape the chakra.
            </h2>
            <p className="seals-lede" data-reveal>
              Twelve hand seals, borrowed from the earthly branches. A rat, a
              tiger, a boar — and the world changes shape. Ninjutsu is a language
              spoken with the hands.
            </p>
            <div className="seals-active" data-reveal>
              <span className="seals-active-kanji jp" lang="ja">
                {seal.kanji}
              </span>
              <div>
                <p className="seals-active-name">{seal.name}</p>
                <p className="seals-active-meta">
                  Seal {String(active + 1).padStart(2, "0")} · {seal.reading}
                </p>
              </div>
            </div>
            <ul className="seals-list" data-reveal>
              {seals.map((item, index) => (
                <li key={item.name}>
                  <button
                    type="button"
                    className={cn("seals-list-item", index === active && "is-active")}
                    onClick={() => setActive(index)}
                  >
                    <span className="jp" lang="ja">
                      {item.kanji}
                    </span>
                    <span>{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
