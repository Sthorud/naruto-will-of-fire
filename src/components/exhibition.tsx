import { characters } from "@/data/characters";
import { Chapter } from "@/components/chapter";
import { ChapterRail } from "@/components/chapter-rail";
import { SectionHeading } from "@/components/section-heading";

export function Exhibition() {
  return (
    <section id="exhibition" className="exhibition">
      <div className="container-wide">
        <SectionHeading
          index="03"
          kicker="The Exhibition"
          title={
            <>
              Twenty rooms.
              <br />
              <em>One wall.</em>
            </>
          }
          intro={
            <>
              <p>
                Each print is a world. Scroll slowly: the wall changes with you,
                and every shinobi gets the room they deserve.
              </p>
              <p className="exhibition-note">
                Plates run 01–20. The rail on the right keeps your place.
              </p>
            </>
          }
        />
      </div>

      <div className="chapters">
        {characters.map((character, index) => (
          <Chapter
            key={character.slug}
            character={character}
            index={index}
            next={characters[index + 1]}
          />
        ))}
      </div>

      <ChapterRail />
    </section>
  );
}
