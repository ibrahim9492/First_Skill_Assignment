export interface CategoryConfig {
  key: string;
  title: string;
  anchor: string;
  description?: string;
}

interface CatalogMovie {
  imdbID: string;
  tags: string[];
  featured?: boolean;
}

export const curatedCategories: CategoryConfig[] = [
  {
    key: "fan-favorites",
    title: "Fan Favorites",
    anchor: "fan-favorites",
    description: "Most-loved epics and box-office juggernauts.",
  },
  {
    key: "mind-bending",
    title: "Mind-Bending Sci-Fi",
    anchor: "mind-bending",
    description: "Galaxy-brained journeys through space and time.",
  },
  {
    key: "award-spotlight",
    title: "Award Winners",
    anchor: "award-spotlight",
    description: "Critically acclaimed standouts and Oscar darlings.",
  },
];

export const curatedMovies: CatalogMovie[] = [
  { imdbID: "tt4154796", tags: ["fan-favorites"], featured: true },
  { imdbID: "tt0468569", tags: ["fan-favorites"] },
  { imdbID: "tt1375666", tags: ["fan-favorites", "mind-bending"] },
  { imdbID: "tt0120338", tags: ["fan-favorites", "award-spotlight"] },
  { imdbID: "tt2395427", tags: ["fan-favorites"] },
  { imdbID: "tt2582802", tags: ["fan-favorites"] },
  { imdbID: "tt0133093", tags: ["mind-bending"] },
  { imdbID: "tt0816692", tags: ["mind-bending"] },
  { imdbID: "tt2543164", tags: ["mind-bending"] },
  { imdbID: "tt1856101", tags: ["mind-bending"] },
  { imdbID: "tt4912910", tags: ["mind-bending", "award-spotlight"] },
  { imdbID: "tt4154756", tags: ["mind-bending", "fan-favorites"] },
  { imdbID: "tt6751668", tags: ["award-spotlight"] },
  { imdbID: "tt0108052", tags: ["award-spotlight"] },
  { imdbID: "tt0993846", tags: ["award-spotlight"] },
  { imdbID: "tt0102926", tags: ["award-spotlight"] },
  { imdbID: "tt0109830", tags: ["award-spotlight", "fan-favorites"] },
  { imdbID: "tt0110912", tags: ["award-spotlight"] },
];

export const FEATURED_IMDB_ID = curatedMovies.find((movie) => movie.featured)?.imdbID ?? curatedMovies[0].imdbID;

export const getCategoryMovieIds = (categoryKey: string) =>
  curatedMovies.filter((movie) => movie.tags.includes(categoryKey)).map((movie) => movie.imdbID);

export const getAllCuratedIds = () => Array.from(new Set(curatedMovies.map((movie) => movie.imdbID)));

export const findRelatedIds = (currentId: string) => {
  const current = curatedMovies.find((movie) => movie.imdbID === currentId);
  const overlap =
    current?.tags ?? [];

  const primaryPool = curatedMovies.filter(
    (movie) => movie.imdbID !== currentId && movie.tags.some((tag) => overlap.includes(tag))
  );

  if (primaryPool.length) {
    return primaryPool.map((movie) => movie.imdbID);
  }

  return curatedMovies.filter((movie) => movie.imdbID !== currentId).map((movie) => movie.imdbID);
};
