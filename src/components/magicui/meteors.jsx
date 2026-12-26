"use client";
import React, { useMemo } from "react"

import { cn } from "@/lib/utils"

export const Meteors = ({
  number = 20,
  minDelay = 0.2,
  maxDelay = 1.2,
  minDuration = 2,
  maxDuration = 10,
  angle = 215,
  className
}) => {
  const meteorStyles = useMemo(() => {
    return [...new Array(number)].map((_, index) => ({
      "--angle": -angle + "deg",
      top: "-5%",
      left: `${(index * 37) % 100}%`,
      animationDelay: (((index * 53) % 100) / 100) * (maxDelay - minDelay) + minDelay + "s",
      animationDuration:
        Math.floor(((index * 67) % 100) / 100 * (maxDuration - minDuration) + minDuration) + "s",
    }))
  }, [number, minDelay, maxDelay, minDuration, maxDuration, angle])

  return (
    <>
      {[...meteorStyles].map((style, idx) => (
        // Meteor Head
        <span
          key={idx}
          style={{ ...style }}
          className={cn(
            "animate-meteor pointer-events-none absolute size-0.5 rotate-(--angle) rounded-full bg-zinc-500 shadow-[0_0_0_1px_#ffffff10] motion-reduce:hidden",
            className
          )}
        >
          {/* Meteor Tail */}
          <div className="pointer-events-none absolute top-1/2 -z-10 h-px w-12.5 -translate-y-1/2 bg-linear-to-r from-zinc-500 to-transparent" />
        </span>
      ))}
    </>
  )
}
