import Image from "next/image";
import Link from "next/link";
import { OmdbMovie } from "@/types/movie";

interface MovieCardProps {
  movie: OmdbMovie;
}

const MovieCard = ({ movie }: MovieCardProps) => {
  const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : null;

  return (
    <Link
      href={`/movie/${movie.imdbID}`}
      className="group relative inline-flex w-[160px] flex-col gap-2 rounded-2xl bg-[var(--color-elevated)] p-2 ring-1 ring-white/5 transition hover:-translate-y-1 hover:ring-white/20 sm:w-[180px]"
    >
      {poster ? (
        <Image
          src={poster}
          alt={movie.Title}
          width={200}
          height={300}
          className="aspect-[2/3] w-full rounded-xl object-cover shadow-poster-glow transition group-hover:shadow-brand-red/30"
          sizes="(max-width: 640px) 160px, 180px"
        />
      ) : (
        <div className="aspect-[2/3] w-full rounded-xl bg-white/10" />
      )}
      <div>
        <p className="text-sm font-semibold text-white">{movie.Title}</p>
        {movie.Year && <p className="text-xs uppercase tracking-wide text-white/60">{movie.Year}</p>}
      </div>
    </Link>
  );
};

export default MovieCard;
