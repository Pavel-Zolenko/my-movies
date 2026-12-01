export type ContentType = 'movie' | 'tv';
export type FavoriteFilter = 'all' | 'movies' | 'tv';

export interface Genre {
  id: number;
  name: string;
}

export interface TMDBContent {
  id: number;
  title?: string;
  name?: string;
  original_title?: string;
  original_name?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average: number;
  vote_count?: number;
  genre_ids?: number[];
  genres?: Genre[];
  episode_run_time?: number[];
  number_of_seasons?: number;
  tagline?: string;
  runtime?: number;
  original_language?: string;
  spoken_languages?: Array<{ english_name: string; name: string }>;
  production_countries?: Array<{ iso_3166_1: string; name: string }>;
}

export interface TMDBListResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface Person {
  id: number;
  name: string;
  profile_path: string | null;
  character?: string;
  job?: string;
}

export interface Credits {
  cast: Person[];
  crew: Person[];
}

export interface ImagesResponse {
  backdrops: Array<{ file_path: string; width: number; height: number }>;
}

export interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
}

export interface VideosResponse {
  results: Video[];
}
