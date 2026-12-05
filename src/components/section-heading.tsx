import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  index: string;
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  className?: string;
  id?: string;
};

export function SectionHeading({
  index,
  kicker,
  title,
  intro,
  dark,
  className,
  id,
}: Props) {
  return (
    <header className={cn("section-heading", dark && "is-dark", className)} id={id}>
      <div className="section-kicker" data-reveal>
        <span>{index}</span>
        <span className="section-rule" />
        <span>{kicker}</span>
      </div>
      <div className="section-heading-grid">
        <h2 className="section-title display" data-reveal style={{ "--delay": "90ms" } as CSSProperties}>
          {title}
        </h2>
        {intro ? (
          <div
            className="section-intro"
            data-reveal
            style={{ "--delay": "180ms" } as CSSProperties}
          >
            {intro}
          </div>
        ) : null}
      </div>
    </header>
  );
}
