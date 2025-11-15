import { OmdbMovie } from "@/types/movie";

const OMDB_API_BASE = "https://www.omdbapi.com/";
const IMDB_ID_REGEX = /^tt\d{7,}$/i;

const ensureApiKey = () => {
  const key = process.env.OMDB_API_KEY;
  if (!key) {
    throw new Error("OMDB_API_KEY is not set. Add it to your .env.local file.");
  }
  return key;
};

const fetchFromOmdb = async (params: Record<string, string>): Promise<OmdbMovie | null> => {
  const url = new URL(OMDB_API_BASE);
  url.searchParams.set("apikey", ensureApiKey());
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));

  const response = await fetch(url.toString(), {
    next: { revalidate: 60 * 60 },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`OMDb request failed (${response.status}): ${message}`);
  }

  const raw = await response.text();
  const trimmed = raw.trim();
  if (!trimmed.startsWith("{") && !trimmed.startsWith("[")) {
    throw new Error(`Unexpected OMDb payload: ${trimmed.slice(0, 120)}…`);
  }

  try {
    const data = JSON.parse(trimmed) as OmdbMovie & { Response?: string; Error?: string };
    if (data.Response === "False") {
      if (data.Error) {
        throw new Error(data.Error);
      }
      return null;
    }
    return data;
  } catch (parseError) {
    console.error("Failed to parse OMDb response", parseError);

    if (trimmed.includes('Conversion from string "undefined"')) {
      throw new Error("Invalid IMDb identifier provided.");
    }

    throw new Error(`Failed to parse OMDb response: ${trimmed.slice(0, 120)}…`);
  }
};

export const fetchMovieById = async (imdbID: string) => {
  const trimmedId = imdbID?.trim();
  if (!trimmedId || !IMDB_ID_REGEX.test(trimmedId)) {
    throw new Error(`Invalid IMDb ID: ${imdbID}`);
  }

  const normalizedId = trimmedId.toLowerCase();
  const movie = await fetchFromOmdb({ i: normalizedId });
  if (!movie) {
    throw new Error(`Movie ${imdbID} not found`);
  }
  return movie;
};

export const fetchMovieByTitle = async (title: string) => fetchFromOmdb({ t: title });

export const fetchMoviesByIds = async (ids: string[]) => {
  const results = await Promise.allSettled(ids.map((id) => fetchMovieById(id)));
  return results
    .filter((result): result is PromiseFulfilledResult<OmdbMovie> => result.status === "fulfilled")
    .map((result) => result.value);
};
