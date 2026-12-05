"use client";

import { useState, type CSSProperties } from "react";
import { crests } from "@/components/crests";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";

const villages = [
  {
    slug: "konoha",
    name: "Konohagakure",
    short: "Konoha",
    kanji: "木ノ葉隠れの里",
    mark: "木",
    land: "Land of Fire",
    kage: "Hokage",
    head: "Naruto Uzumaki",
    specialty: "A balance of ninjutsu, genjutsu and taijutsu.",
    bloodline: "Wood Release · Sharingan · Byakugan",
    accent: "#6f7a54",
    x: 50,
    y: 50,
  },
  {
    slug: "kumo",
    name: "Kumogakure",
    short: "Kumo",
    kanji: "雲隠れの里",
    mark: "雲",
    land: "Land of Lightning",
    kage: "Raikage",
    head: "A · Fourth Raikage",
    specialty: "Speed, lightning armour and kenjutsu.",
    bloodline: "Storm Release",
    accent: "#9a7a3f",
    x: 50,
    y: 10,
  },
  {
    slug: "kiri",
    name: "Kirigakure",
    short: "Kiri",
    kanji: "霧隠れの里",
    mark: "霧",
    land: "Land of Water",
    kage: "Mizukage",
    head: "Mei Terumī · Fifth",
    specialty: "Silent killing and the Seven Swordsmen.",
    bloodline: "Ice Release",
    accent: "#4f7a8a",
    x: 90,
    y: 50,
  },
  {
    slug: "suna",
    name: "Sunagakure",
    short: "Suna",
    kanji: "砂隠れの里",
    mark: "砂",
    land: "Land of Wind",
    kage: "Kazekage",
    head: "Gaara",
    specialty: "Sand manipulation, puppetry and desert warfare.",
    bloodline: "Magnet Release",
    accent: "#a8794a",
    x: 50,
    y: 90,
  },
  {
    slug: "iwa",
    name: "Iwagakure",
    short: "Iwa",
    kanji: "岩隠れの里",
    mark: "岩",
    land: "Land of Earth",
    kage: "Tsuchikage",
    head: "Ōnoki · Third",
    specialty: "Earth Release, weight and explosive clay.",
    bloodline: "Explosion Release",
    accent: "#8a6a4a",
    x: 10,
    y: 50,
  },
] as const;

export function Villages() {
  const [active, setActive] = useState(0);
  const village = villages[active];
  const Crest = crests[village.slug];

  return (
    <section id="villages" className="villages section">
      <div className="container-wide">
        <SectionHeading
          index="04"
          kicker="The Five Great Nations"
          title={
            <>
              Five villages.
              <br />
              <em>One fragile peace.</em>
            </>
          }
          intro={
            <p>
              The shinobi world is held together by five great villages and the
              treaties between them. Hover a crest to open its file.
            </p>
          }
        />

        <div className="villages-grid">
          <div className="villages-map" data-reveal>
            <div className="villages-radial">
              <svg className="villages-rings" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="40" />
                <circle cx="50" cy="50" r="30" />
                <circle cx="50" cy="50" r="20" />
                <circle cx="50" cy="50" r="10" />
                {villages
                  .filter((item) => item.slug !== "konoha")
                  .map((item) => (
                    <line
                      key={item.slug}
                      x1="50"
                      y1="50"
                      x2={item.x}
                      y2={item.y}
                    />
                  ))}
              </svg>
              <span className="villages-spinner" aria-hidden="true" />

              {villages.map((item, index) => {
                const ItemCrest = crests[item.slug];
                const isCenter = item.slug === "konoha";
                return (
                  <button
                    key={item.slug}
                    type="button"
                    className={cn(
                      "village-node",
                      isCenter && "is-center",
                      index === active && "is-active"
                    )}
                    style={
                      {
                        left: `${item.x}%`,
                        top: `${item.y}%`,
                        "--accent": item.accent,
                      } as CSSProperties
                    }
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    aria-pressed={index === active}
                    aria-label={`${item.name}, ${item.land}`}
                  >
                    <span className="village-crest">
                      <ItemCrest />
                    </span>
                    <span className="village-node-label">{item.short}</span>
                  </button>
                );
              })}
            </div>
            <p className="villages-map-note">
              A stylised map, not a geography lesson. The Leaf sits at the centre
              because every story in this room starts there.
            </p>
          </div>

          <article
            className="village-panel"
            key={village.slug}
            style={{ "--accent": village.accent } as CSSProperties}
            aria-live="polite"
          >
            <span className="village-watermark jp" aria-hidden="true">
              {village.mark}
            </span>
            <div className="village-panel-head">
              <span className="village-panel-crest">
                <Crest />
              </span>
              <div>
                <p className="eyebrow">{village.short} · {village.kanji}</p>
                <h3 className="village-name display">{village.name}</h3>
                <p className="village-land">{village.land}</p>
              </div>
            </div>
            <dl className="village-facts">
              <div>
                <dt>Kage</dt>
                <dd>{village.kage}</dd>
              </div>
              <div>
                <dt>Seat</dt>
                <dd>{village.head}</dd>
              </div>
              <div>
                <dt>Specialty</dt>
                <dd>{village.specialty}</dd>
              </div>
              <div>
                <dt>Bloodline</dt>
                <dd>{village.bloodline}</dd>
              </div>
            </dl>
            <div className="village-nav" role="tablist" aria-label="Villages">
              {villages.map((item, index) => (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={index === active}
                  className={cn("village-tab", index === active && "is-active")}
                  onClick={() => setActive(index)}
                >
                  {item.short}
                </button>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
