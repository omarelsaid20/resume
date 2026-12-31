"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { PauseIcon, PlayIcon } from "@/components/icons";
import type { Project } from "@/data/projects";
import { useLessMotion } from "@/lib/use-less-motion";

/**
 * A silent film that plays while it is on screen.
 * The pause button sits in the corner of the nearest positioned parent, so a cropped film keeps it.
 */
export default function Film({
  film,
  className = "",
  onTime,
}: {
  film: Project["film"];
  className?: string;
  onTime?: (seconds: number) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const lessMotion = useLessMotion();
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const playing = choice ? choice === "play" : !lessMotion;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // A browser may refuse to autoplay, for example to save power. The still image stays.
    if (inView && playing) video.play().catch(() => {});
    else video.pause();
  }, [inView, playing]);

  return (
    <>
      <video
        ref={ref}
        src={film.src}
        poster={film.poster}
        width={film.width}
        height={film.height}
        aria-label={film.label}
        onTimeUpdate={onTime && ((event) => onTime(event.currentTarget.currentTime))}
        muted
        loop
        playsInline
        preload="none"
        className={`block w-full h-auto ${className}`}
      />
      <button
        type="button"
        onClick={() => setChoice(playing ? "pause" : "play")}
        aria-label={playing ? "Pause the film" : "Play the film"}
        className="absolute left-4 bottom-4 z-10 flex items-center justify-center size-11 rounded-full border border-line bg-ground/80 text-ink backdrop-blur hover:bg-ground"
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
    </>
  );
}
