import Image from "next/image";
import Link from "next/link";
import { OmdbMovie } from "@/types/movie";

interface HeroBannerProps {
  movie: OmdbMovie | null;
}

const HeroBanner = ({ movie }: HeroBannerProps) => {
  if (!movie) {
    return null;
  }

  return (
    <section className="relative mb-12 min-h-[70vh] overflow-hidden rounded-3xl bg-[var(--color-elevated)] shadow-2xl">
      {movie.Poster && movie.Poster !== "N/A" && (
        <Image src={movie.Poster} alt={movie.Title} fill priority className="object-cover" sizes="100vw" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-[var(--color-bg)]/80" />
      <div className="relative z-10 flex h-full flex-col justify-end gap-6 p-8 sm:p-14">
        <div className="text-sm uppercase tracking-[0.3em] text-white/70">Most Watched This Week</div>
        <h1 className="text-4xl font-bold text-white drop-shadow md:text-5xl lg:text-6xl">{movie.Title}</h1>
        <p className="max-w-2xl text-lg text-white/80">{movie.Plot || "Dive into a new world of stories curated for you."}</p>
        <div className="flex flex-wrap gap-4">
          <Link
            href={`/movie/${movie.imdbID}`}
            className="inline-flex h-12 items-center rounded-full bg-white px-6 text-base font-semibold text-brand-dark transition hover:bg-white/90"
          >
            Watch Trailer
          </Link>
          <a
            href={`https://www.imdb.com/title/${movie.imdbID}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center rounded-full border border-white/40 px-6 text-base font-semibold text-white transition hover:bg-white/10"
          >
            View on IMDb
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
