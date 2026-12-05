import type { CSSProperties } from "react";
import { characters } from "@/data/characters";
import { Poster } from "@/components/poster";
import { SectionHeading } from "@/components/section-heading";

export function Roster() {
  return (
    <section id="roster" className="roster section">
      <div className="container-wide">
        <SectionHeading
          index="02"
          kicker="The Twenty"
          title={
            <>
              Choose a shinobi.
              <br />
              <em>Enter their print.</em>
            </>
          }
          intro={
            <>
              <p>
                Twenty characters, twenty prints, one continuous exhibition.
                Start anywhere; the wall is yours.
              </p>
              <p className="roster-hint">Click a print to jump to its chapter.</p>
            </>
          }
        />

        <div className="roster-grid">
          {characters.map((character, index) => (
            <a
              key={character.slug}
              href={`#${character.slug}`}
              className="roster-card"
              data-reveal
              style={
                {
                  "--accent": character.accent,
                  "--i": index,
                  "--delay": `${(index % 5) * 60}ms`,
                } as CSSProperties
              }
              data-cursor-label="Open"
              aria-label={`${character.name} — ${character.epithet}`}
            >
              <div className="roster-media">
                <Poster
                  slug={character.slug}
                  alt={`${character.name} print`}
                  sizes="(min-width: 1280px) 18vw, (min-width: 768px) 22vw, 44vw"
                  imgClassName="roster-img"
                />
                <span className="roster-shade" aria-hidden="true" />
                <span className="roster-n">{character.number}</span>
                <span className="roster-open" aria-hidden="true">
                  View
                </span>
                <span className="roster-name">
                  {character.name}
                  <span className="jp" lang="ja">
                    {character.kanji}
                  </span>
                </span>
              </div>
              <div className="roster-meta">
                <span>{character.epithet}</span>
                <span className="roster-village">{character.village}</span>
              </div>
            </a>
          ))}
        </div>

        <div className="roster-foot" data-reveal>
          <a href="#exhibition" className="text-link">
            <span>Or scroll through all twenty, one by one</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
