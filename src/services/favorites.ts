import type {
  FavoriteItem,
  FavoritesStorage,
  FavoriteType,
} from '../types/favorites';

const FAVORITES_KEY = 'cineverse:favorites';
const FAVORITES_UPDATED_EVENT = 'favoritesUpdated';

const EMPTY_FAVORITES: FavoritesStorage = {
  movies: [],
  tv: [],
};

export function getFavorites(): FavoritesStorage {
  try {
    const stored = localStorage.getItem(FAVORITES_KEY);

    if (!stored) {
      return EMPTY_FAVORITES;
    }

    const parsed = JSON.parse(stored);

    return {
      movies: Array.isArray(parsed.movies) ? parsed.movies : [],
      tv: Array.isArray(parsed.tv) ? parsed.tv : [],
    };
  } catch {
    return EMPTY_FAVORITES;
  }
}

function saveFavorites(favorites: FavoritesStorage) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));

  // Нужно для обновления React-компонентов
  // в пределах той же вкладки.
  window.dispatchEvent(new Event(FAVORITES_UPDATED_EVENT));
}

export function addFavorite(type: FavoriteType, item: FavoriteItem) {
  const favorites = getFavorites();

  const collection = type === 'movie' ? favorites.movies : favorites.tv;

  const alreadyExists = collection.some(favorite => favorite.id === item.id);

  if (alreadyExists) {
    return;
  }

  collection.push({
    ...item,
    addedAt: Date.now(),
  });

  saveFavorites(favorites);
}

export function removeFavorite(type: FavoriteType, id: number) {
  const favorites = getFavorites();

  if (type === 'movie') {
    favorites.movies = favorites.movies.filter(item => item.id !== id);
  } else {
    favorites.tv = favorites.tv.filter(item => item.id !== id);
  }

  saveFavorites(favorites);
}

export function isFavorite(type: FavoriteType, id: number) {
  const favorites = getFavorites();

  const collection = type === 'movie' ? favorites.movies : favorites.tv;

  return collection.some(item => item.id === id);
}

export function toggleFavorite(type: FavoriteType, item: FavoriteItem) {
  if (isFavorite(type, item.id)) {
    removeFavorite(type, item.id);
  } else {
    addFavorite(type, item);
  }
}

export function normalizeFavorite(
  content: any,
  type: FavoriteType
): FavoriteItem {
  return {
    id: content.id,

    title: type === 'movie' ? content.title : content.name,

    poster_path: content.poster_path ?? null,

    backdrop_path: content.backdrop_path ?? null,

    overview: content.overview ?? '',

    vote_average: content.vote_average ?? 0,

    release_date:
      type === 'movie'
        ? (content.release_date ?? '')
        : (content.first_air_date ?? ''),

    genre_ids: content.genre_ids ?? [],

    addedAt: Date.now(),
  };
}

// Подписка на изменения избранного
export function subscribeFavorites(callback: () => void): () => void {
  window.addEventListener(FAVORITES_UPDATED_EVENT, callback);

  window.addEventListener('storage', callback);

  return () => {
    window.removeEventListener(FAVORITES_UPDATED_EVENT, callback);

    window.removeEventListener('storage', callback);
  };
}
