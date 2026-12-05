"use client";

import { useEffect, useRef, useState } from "react";
import { Ambient } from "@/lib/audio";
import { cn } from "@/lib/utils";

export function SoundToggle({ className }: { className?: string }) {
  const [on, setOn] = useState(false);
  const ambient = useRef<Ambient | null>(null);

  useEffect(() => {
    return () => {
      ambient.current?.dispose();
      ambient.current = null;
    };
  }, []);

  const toggle = () => {
    if (!ambient.current) ambient.current = new Ambient();
    if (on) {
      ambient.current.stop();
      setOn(false);
    } else {
      void ambient.current.start();
      setOn(true);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Mute ambient sound" : "Play ambient sound"}
      className={cn("sound-toggle", on && "is-on", className)}
    >
      <span className="sound-bars" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span className="sound-label">Sound {on ? "on" : "off"}</span>
    </button>
  );
}
