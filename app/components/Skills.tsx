"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

import { skills } from "../content";

export default function Skills() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="
        relative overflow-hidden
        border-y-4 border-double py-3
        motion-reduce:overflow-auto
        print:hidden
      "
    >
      <span className="sr-only">
        {skills.join(", ")}
      </span>

      <div
        aria-hidden="true"
        className="
          flex w-max animate-ticker
          hover:[animation-play-state:paused]
          motion-reduce:animate-none
        "
        style={
          paused
            ? { animationPlayState: "paused" }
            : undefined
        }
      >
        {[0, 1, 2, 3].map((index) => (
          <div className="flex" key={index}>
            {skills.map((skill) => (
              <span
                key={skill}
                className="
                  flex items-center
                  whitespace-nowrap
                  font-serif text-2xl
                  font-bold tracking-tight
                  lg:text-3xl
                "
              >
                <span
                  className="
                    mx-[2.6vw]
                    text-xl text-accent
                  "
                >
                  ✳
                </span>

                {skill}
              </span>
            ))}
          </div>
        ))}
      </div>

      <button
        className="
          absolute right-0 top-1/2
          -translate-y-1/2
          border-l bg-paper p-3
          motion-reduce:hidden
        "
        aria-label={
          paused
            ? "Play skills ticker"
            : "Pause skills ticker"
        }
        onClick={() => setPaused(!paused)}
      >
        {paused ? (
          <Play size={16} />
        ) : (
          <Pause size={16} />
        )}
      </button>
    </div>
  );
}