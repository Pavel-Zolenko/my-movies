export type FavoriteType = 'movie' | 'tv';

export interface FavoriteItem {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  vote_average: number;
  release_date: string;
  genre_ids: number[];
  addedAt: number;
}

export type FavoritesStorage = {
  movies: FavoriteItem[];
  tv: FavoriteItem[];
};
