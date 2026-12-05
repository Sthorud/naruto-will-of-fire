import { characters } from "@/data/characters";
import { Poster } from "@/components/poster";

export function Legacy() {
  const strip = [...characters, ...characters];

  return (
    <section id="legacy" className="legacy section">
      <div className="legacy-halo" aria-hidden="true" />
      <div className="container-wide legacy-inner">
        <p className="eyebrow legacy-kicker" data-reveal>
          Epilogue · 終章
        </p>
        <h2 className="legacy-title display" data-reveal>
          The tale of
          <br />
          <em>Naruto Uzumaki.</em>
        </h2>
        <p className="legacy-lede" data-reveal>
          A boy who was alone became a man who carried a world. Twenty prints
          later, the promise still holds: you do not have to be born special to
          change everything.
        </p>

        <div className="legacy-stats" data-reveal>
          <div>
            <span className="display">72</span>
            <span>volumes</span>
          </div>
          <div>
            <span className="display">700</span>
            <span>chapters</span>
          </div>
          <div>
            <span className="display">720</span>
            <span>episodes</span>
          </div>
          <div>
            <span className="display">20</span>
            <span>shinobi</span>
          </div>
        </div>

        <div className="legacy-strip" aria-hidden="true">
          <div className="legacy-strip-track">
            {strip.map((character, index) => (
              <div
                key={`${character.slug}-${index}`}
                className="legacy-strip-item"
              >
                <Poster
                  slug={character.slug}
                  alt=""
                  sizes="150px"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="legacy-credits" data-reveal>
          <div>
            <p className="eyebrow">Artwork</p>
            <p>
              <a
                href="https://x.com/aestheticsguyz"
                target="_blank"
                rel="noreferrer noopener"
                className="credit-link"
              >
                @aestheticsguyz
              </a>
              <br />
              Twenty prints, one series.
            </p>
          </div>
          <div>
            <p className="eyebrow">Curation &amp; build</p>
            <p>
              An OpenCode experiment.
              <br />
              Front-end, motion and type.
            </p>
          </div>
          <div>
            <p className="eyebrow">Type</p>
            <p>
              Instrument Serif · Inter Tight
              <br />
              JetBrains Mono · Yu Mincho
            </p>
          </div>
          <div>
            <p className="eyebrow">Status</p>
            <p>
              Unofficial fan project.
              <br />
              Not affiliated with Shueisha,
              <br />
              Studio Pierrot or Masashi Kishimoto.
            </p>
          </div>
        </div>

        <a href="#top" className="back-top" data-cursor-label="Top">
          <span>Back to the top</span>
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </section>
  );
}
