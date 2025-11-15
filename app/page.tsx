import HeroBanner from "@/components/HeroBanner";
import MovieRow from "@/components/MovieRow";
import { fetchMoviesByIds } from "@/lib/omdb";
import { curatedCategories, curatedMovies, FEATURED_IMDB_ID } from "@/lib/catalog";
import { OmdbMovie } from "@/types/movie";

export const revalidate = 3600;

export default async function Home() {
  const uniqueIds = Array.from(new Set(curatedMovies.map((entry) => entry.imdbID)));
  const fetched = await fetchMoviesByIds(uniqueIds);
  const movieMap = new Map(fetched.map((movie) => [movie.imdbID, movie]));
  const heroMovie = movieMap.get(FEATURED_IMDB_ID) ?? fetched[0] ?? null;

  const categoryData = curatedCategories
    .map((category) => {
      const movies = curatedMovies
        .filter((entry) => entry.tags.includes(category.key))
        .map((entry) => movieMap.get(entry.imdbID))
        .filter((movie): movie is OmdbMovie => Boolean(movie));
      return { ...category, movies };
    })
    .filter((category) => category.movies.length);

  return (
    <div className="pb-16">
      <HeroBanner movie={heroMovie} />
      {categoryData.map((category) => (
        <MovieRow key={category.key} title={category.title} movies={category.movies} anchor={category.anchor} />
      ))}
    </div>
  );
}
