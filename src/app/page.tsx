import { Hero } from "@/components/hero";
import { Prologue } from "@/components/prologue";
import { Roster } from "@/components/roster";
import { Exhibition } from "@/components/exhibition";
import { Villages } from "@/components/villages";
import { Seals } from "@/components/seals";
import { Akatsuki } from "@/components/akatsuki";
import { Legacy } from "@/components/legacy";

export default function Home() {
  return (
    <>
      <Hero />
      <Prologue />
      <Roster />
      <Exhibition />
      <Villages />
      <Seals />
      <Akatsuki />
      <Legacy />
    </>
  );
}
