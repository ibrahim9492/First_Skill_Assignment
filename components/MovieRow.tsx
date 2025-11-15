"use client";

import { useRef } from "react";
import { OmdbMovie } from "@/types/movie";
import MovieCard from "./MovieCard";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

interface MovieRowProps {
  movies: OmdbMovie[];
  title: string;
  anchor?: string;
}

const MovieRow = ({ movies, title, anchor }: MovieRowProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const container = containerRef.current;
    if (!container) return;
    const offset = direction === "left" ? -container.clientWidth : container.clientWidth;
    container.scrollBy({ left: offset, behavior: "smooth" });
  };

  if (!movies?.length) return null;

  return (
    <section
      id={anchor}
      role="region"
      aria-labelledby={anchor ? `${anchor}-label` : undefined}
      aria-label={!anchor ? title : undefined}
      className="mb-10"
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 id={anchor ? `${anchor}-label` : undefined} className="text-xl font-semibold text-white">{title}</h2>
        <div className="flex gap-2 md:flex">
          <button
            type="button"
            onClick={() => scroll("left")}
            className="rounded-full border border-white/10 p-2 text-white/70 transition hover:bg-white/10"
            aria-label="Scroll left"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            className="rounded-full border border-white/10 p-2 text-white/70 transition hover:bg-white/10"
            aria-label="Scroll right"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div
        ref={containerRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
      >
        {movies.map((movie) => (
          <div key={movie.imdbID} className="snap-start">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default MovieRow;
