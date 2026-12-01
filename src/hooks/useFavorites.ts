import { useEffect, useState } from 'react';

import {
  getFavorites,
  isFavorite,
  subscribeFavorites,
  toggleFavorite,
} from '../services/favorites';

import type {
  FavoriteType,
  FavoriteItem,
  FavoritesStorage,
} from '../types/favorites';

export function useFavoriteItem(type: FavoriteType, id: number) {
  const [favorite, setFavorite] = useState(() => isFavorite(type, id));

  useEffect(() => {
    const updateFavorite = () => {
      setFavorite(isFavorite(type, id));
    };

    return subscribeFavorites(updateFavorite);
  }, [type, id]);

  const toggle = (item: FavoriteItem) => {
    toggleFavorite(type, item);
    setFavorite(isFavorite(type, id));
  };

  return {
    favorite,
    toggle,
  };
}

// Hook для страницы избранного
export function useFavoritesList() {
  const [favorites, setFavorites] = useState<FavoritesStorage>(() =>
    getFavorites()
  );

  useEffect(() => {
    const updateFavorites = () => {
      setFavorites(getFavorites());
    };

    return subscribeFavorites(updateFavorites);
  }, []);

  return favorites;
}
