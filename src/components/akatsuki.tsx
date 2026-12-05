import type { CSSProperties } from "react";
import { characters } from "@/data/characters";
import { Poster } from "@/components/poster";
import { SectionHeading } from "@/components/section-heading";

const cloudPattern = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 140 140">
  <g fill="none" stroke="#8e1f1b" stroke-width="2" opacity=".22">
    <path d="M28 86c-9 0-16-7-16-16 0-10 9-18 19-15 2-13 13-22 26-22 13 0 23 8 26 20 10-2 20 6 20 16 0 10-8 17-18 17H28Z"/>
    <path d="M46 68c5-4 12-4 17 0M62 58c4-2 8-1 11 2" stroke-linecap="round"/>
  </g>
</svg>`)}`;

export function Akatsuki() {
  const members = characters.filter((character) => character.akatsuki);

  return (
    <section id="akatsuki" className="akatsuki">
      <div className="akatsuki-bg" aria-hidden="true">
        <span className="akatsuki-kanji jp">暁</span>
        <span className="akatsuki-clouds" style={{ backgroundImage: `url("${cloudPattern}")` }} />
        <span className="akatsuki-glow" />
      </div>

      <div className="container-wide akatsuki-inner">
        <SectionHeading
          index="05"
          kicker="The Akatsuki"
          dark
          title={
            <>
              Dawn of a
              <br />
              <em>new world.</em>
            </>
          }
          intro={
            <>
              <p>
                Ten rings. Nine beasts. One moon. The Akatsuki sold wars, hunted
                jinchūriki and promised a dream without pain. The bill came due
                in the Fourth Shinobi World War.
              </p>
              <p className="akatsuki-note">Red clouds on black. Nothing about them was subtle.</p>
            </>
          }
        />

        <div className="akatsuki-grid">
          {members.map((member, index) => (
            <a
              key={member.slug}
              href={`#${member.slug}`}
              className="akatsuki-card"
              data-reveal
              style={
                {
                  "--i": index,
                  "--delay": `${index * 55}ms`,
                } as CSSProperties
              }
              data-cursor-label="Open"
            >
              <div className="akatsuki-card-media">
                <Poster
                  slug={member.slug}
                  alt={`${member.name} in Akatsuki robes`}
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 44vw"
                />
              </div>
              <div className="akatsuki-card-meta">
                <span>{member.name}</span>
                <span>{member.rank.split(" · ")[0]}</span>
              </div>
            </a>
          ))}

          <div className="akatsuki-card akatsuki-card-text">
            <p className="eyebrow">The quiet ones</p>
            <h3>Former &amp; affiliate</h3>
            <p>
              Orochimaru wore the ring before he left. Sasuke wore the cloak
              without ever taking a ring. The Akatsuki was always a coalition of
              people who wanted the same moon for different reasons.
            </p>
            <span className="akatsuki-card-stamp jp" lang="ja">
              暁
            </span>
          </div>
        </div>

        <blockquote className="akatsuki-quote" data-reveal>
          <span className="akatsuki-quote-mark" aria-hidden="true">
            “
          </span>
          <p>The world shall know pain.</p>
          <footer>— Pain</footer>
        </blockquote>

        <div className="akatsuki-marquee" aria-hidden="true">
          <div>
            <span>暁 · AKATSUKI · DAWN OF A NEW WORLD · </span>
            <span>暁 · AKATSUKI · DAWN OF A NEW WORLD · </span>
          </div>
        </div>
      </div>
    </section>
  );
}
