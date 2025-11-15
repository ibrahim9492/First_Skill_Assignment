import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { fetchMovieById, fetchMoviesByIds } from "@/lib/omdb";
import MovieRow from "@/components/MovieRow";
import { findRelatedIds } from "@/lib/catalog";

type MoviePageParams = { id: string };

interface MoviePageProps {
  params?: Promise<MoviePageParams>;
}

const resolveMovieId = async (params?: Promise<MoviePageParams>) => {
  if (!params) {
    throw new Error("Missing movie identifier");
  }
  const resolved = await params;
  return resolved.id;
};

export async function generateMetadata({ params }: MoviePageProps): Promise<Metadata> {
  try {
    const movieId = await resolveMovieId(params);
    const movie = await fetchMovieById(movieId);
    return {
      title: `${movie.Title} | StoryBit Stream`,
      description: movie.Plot?.slice(0, 150),
    };
  } catch {
    return {
      title: "Movie Not Found | StoryBit Stream",
    };
  }
}

const formatRuntime = (runtime?: string) => {
  if (!runtime) return "—";
  const minutes = parseInt(runtime, 10);
  if (Number.isNaN(minutes)) return runtime;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
};

const MoviePage = async ({ params }: MoviePageProps) => {
  const movieId = await resolveMovieId(params);
  const movie = await fetchMovieById(movieId).catch(() => null);
  if (!movie) notFound();
  const genres = movie.Genre?.split(",").map((genre) => genre.trim()).filter(Boolean) ?? [];
  const relatedIds = findRelatedIds(movieId).slice(0, 6);
  const similar = await fetchMoviesByIds(relatedIds);

  return (
    <div className="pb-16">
      <section className="relative mb-10 overflow-hidden rounded-3xl">
        {movie.Poster && movie.Poster !== "N/A" && (
          <Image src={movie.Poster} alt={movie.Title} fill className="object-cover" sizes="100vw" />
        )}
        <div className="absolute inset-0 bg-fade-bottom" />
        <div className="relative z-10 flex flex-col gap-4 p-6 sm:p-10 lg:p-16">
          <Link href="/" className="text-sm text-white/70 hover:text-white">
            ← Back to home
          </Link>
          <p className="text-sm uppercase tracking-[0.5em] text-white/60">
            {movie.Year || "Premiere"}
          </p>
          <h1 className="text-4xl font-bold text-white lg:text-6xl">{movie.Title}</h1>
          {movie.Awards && <p className="text-lg italic text-white/70">{movie.Awards}</p>}
          <div className="flex flex-wrap gap-3 text-sm text-white/80">
            {genres.length ? (
              genres.map((genre) => (
                <span key={genre} className="rounded-full border border-white/30 px-3 py-1">
                  {genre}
                </span>
              ))
            ) : (
              <span className="text-white/60">Genre TBA</span>
            )}
          </div>
        </div>
      </section>

      <div className="grid gap-8 rounded-3xl bg-white/5 p-6 text-white md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Overview</h2>
          <p className="text-white/80">{movie.Plot || "No synopsis provided for this title yet."}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-white/60">Runtime</p>
            <p className="text-lg font-semibold">{formatRuntime(movie.Runtime)}</p>
          </div>
          <div>
            <p className="text-sm text-white/60">IMDb Rating</p>
            <p className="text-lg font-semibold">{movie.imdbRating ? `${movie.imdbRating} / 10` : "Not rated"}</p>
          </div>
          <div>
            <p className="text-sm text-white/60">Box Office</p>
            <p className="text-lg font-semibold">{movie.BoxOffice || "—"}</p>
          </div>
          <div>
            <p className="text-sm text-white/60">Director</p>
            <p className="text-lg font-semibold">{movie.Director || "—"}</p>
          </div>
        </div>
      </div>

      <MovieRow title="You May Also Like" movies={similar} />
    </div>
  );
};

export default MoviePage;
