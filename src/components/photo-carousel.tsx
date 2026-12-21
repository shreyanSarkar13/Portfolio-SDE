"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import photos from "./photos.json";

function shuffle() {
  const order = photos.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
const initial = {
  order: photos.map((_, i) => i),
  index: 0,
  previous: -1,
  back: false,
};
function step(state: typeof initial, direction: number) {
  return {
    ...state,
    previous: state.order[state.index],
    index: (state.index + direction + photos.length) % photos.length,
    back: direction < 0,
  };
}

export function PhotoCarousel() {
  const [state, set] = useState(initial);
  const [playing, play] = useState(false);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => play(!query.matches);
    const order = shuffle();
    const start = requestAnimationFrame(() => {
      set({ ...initial, order });
      sync();
    });
    query.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(start);
      query.removeEventListener("change", sync);
    };
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => set((old) => step(old, 1)), 6000);
    return () => clearTimeout(timer);
  }, [state, playing]);
  const current = state.order[state.index];
  return (
    <figure aria-label="Hero photographs" aria-roledescription="carousel">
      {photos.map((photo, i) => (
        <Image
          key={photo.code}
          src={`/hero/${photo.code}.jpg`}
          loading="eager"
          unoptimized
          fill
          alt={photo.name}
          aria-hidden={i !== current}
          className={
            i === current
              ? state.previous < 0
                ? "still"
                : state.back
                  ? "behind"
                  : "entering"
              : i === state.previous
                ? state.back
                  ? "leaving"
                  : "behind"
                : "hidden"
          }
        />
      ))}
      <figcaption className="photo-controls">
        <span aria-live={playing ? "off" : "polite"}>
          {String(state.index + 1).padStart(2, "0")} /{" "}
          {String(photos.length).padStart(2, "0")}
        </span>
        <button
          aria-label="Previous photograph"
          onClick={() => set((old) => step(old, -1))}
        >
          <ArrowLeft />
        </button>
        <button
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          onClick={() => play(!playing)}
        >
          {playing ? <Pause /> : <Play />}
        </button>
        <button
          aria-label="Next photograph"
          onClick={() => set((old) => step(old, 1))}
        >
          <ArrowRight />
        </button>
      </figcaption>
    </figure>
  );
}
