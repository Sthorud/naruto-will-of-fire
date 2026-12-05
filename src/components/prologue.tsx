import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/section-heading";

const milestones = [
  {
    year: "1999",
    title: "The manga begins",
    text: "Masashi Kishimoto's Naruto debuts in Weekly Shōnen Jump.",
  },
  {
    year: "2002",
    title: "The anime",
    text: "Studio Pierrot brings the Hidden Leaf to television.",
  },
  {
    year: "2007",
    title: "Shippūden",
    text: "The time skip arrives and the stakes turn global.",
  },
  {
    year: "2014",
    title: "The finale",
    text: "700 chapters, 72 volumes, one last Rasengan.",
  },
  {
    year: "2017",
    title: "A new era",
    text: "Boruto picks up the next generation of the Leaf.",
  },
];

const stats = [
  { value: "72", label: "volumes" },
  { value: "700", label: "chapters" },
  { value: "720", label: "episodes" },
  { value: "20", label: "prints" },
];

export function Prologue() {
  return (
    <section id="prologue" className="prologue section">
      <div className="container-wide">
        <SectionHeading
          index="01"
          kicker="Prologue"
          title={
            <>
              A village. A fox.
              <br />
              <em>A promise.</em>
            </>
          }
          intro={
            <p>
              Before the wars and the legends, there was a boy who wanted to be
              seen. Everything in this exhibition starts there.
            </p>
          }
        />

        <div className="prologue-grid">
          <div className="prologue-story">
            <p className="prologue-lead" data-reveal>
              Naruto Uzumaki was born with a demon sealed inside him and a
              village that looked away. He decided, against all evidence, that
              he would become its Hokage.
            </p>
            <p data-reveal style={{ "--delay": "90ms" } as CSSProperties}>
              What followed was not a straight line. It was a long, stubborn
              argument about what a shinobi owes the people around them — told
              through rivals, teachers, wars and one very persistent fox. The
              people in this room are the ones who made that argument worth
              following.
            </p>
            <p className="prologue-note" data-reveal style={{ "--delay": "160ms" } as CSSProperties}>
              This is not a wiki. It is a room with twenty walls, one for each
              name that changed the shape of the Leaf.
            </p>
          </div>

          <aside className="prologue-aside" data-reveal style={{ "--delay": "120ms" } as CSSProperties}>
            <p className="eyebrow">The work</p>
            <p className="prologue-aside-title">
              Naruto
              <span className="jp" lang="ja">ナルト</span>
            </p>
            <dl className="prologue-facts">
              <div>
                <dt>Author</dt>
                <dd>Masashi Kishimoto</dd>
              </div>
              <div>
                <dt>Serialised</dt>
                <dd>1999 — 2014</dd>
              </div>
              <div>
                <dt>Studio</dt>
                <dd>Pierrot</dd>
              </div>
              <div>
                <dt>Villages</dt>
                <dd>Five great nations</dd>
              </div>
            </dl>
            <p className="prologue-sign jp" lang="ja">だってばよ。</p>
          </aside>
        </div>

        <div className="prologue-stats" data-reveal>
          {stats.map((stat) => (
            <div key={stat.label} className="stat">
              <span className="stat-value display">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="timeline" data-reveal>
          <div className="timeline-line" aria-hidden="true" />
          {milestones.map((item, index) => (
            <article
              key={item.year}
              className="timeline-item"
              style={{ "--i": index } as CSSProperties}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <span className="timeline-year">{item.year}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
