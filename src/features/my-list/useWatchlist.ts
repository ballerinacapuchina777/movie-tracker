import { useState, useEffect, useCallback } from 'react';

export interface WatchlistItem {
  id: number;
  title: string;
  posterPath: string | null;
  releaseDate: string;
  voteAverage: number;
  addedAt: string;
}

export type WatchlistKey = 'to-watch' | 'watched';

function storageKey(list: WatchlistKey): string {
  return list === 'to-watch' ? 'watchlist:to-watch' : 'watchlist:watched';
}

function readList(list: WatchlistKey): WatchlistItem[] {
  try {
    const raw = localStorage.getItem(storageKey(list));
    if (!raw) return [];
    return JSON.parse(raw) as WatchlistItem[];
  } catch {
    return [];
  }
}

function writeList(list: WatchlistKey, items: WatchlistItem[]): void {
  localStorage.setItem(storageKey(list), JSON.stringify(items));
}

export function useWatchlist() {
  const [toWatch, setToWatch] = useState<WatchlistItem[]>(() => readList('to-watch'));
  const [watched, setWatched] = useState<WatchlistItem[]>(() => readList('watched'));

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === storageKey('to-watch')) setToWatch(readList('to-watch'));
      if (event.key === storageKey('watched')) setWatched(readList('watched'));
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const addToList = useCallback(
    (list: WatchlistKey, item: Omit<WatchlistItem, 'addedAt'>) => {
      const newItem: WatchlistItem = { ...item, addedAt: new Date().toISOString() };

      if (list === 'to-watch') {
        setToWatch((prev) => {
          const updated = [...prev.filter((i) => i.id !== item.id), newItem];
          writeList('to-watch', updated);
          return updated;
        });
        setWatched((prev) => {
          const updated = prev.filter((i) => i.id !== item.id);
          writeList('watched', updated);
          return updated;
        });
      } else {
        setWatched((prev) => {
          const updated = [...prev.filter((i) => i.id !== item.id), newItem];
          writeList('watched', updated);
          return updated;
        });
        setToWatch((prev) => {
          const updated = prev.filter((i) => i.id !== item.id);
          writeList('to-watch', updated);
          return updated;
        });
      }
    },
    [],
  );

  const removeFromList = useCallback((list: WatchlistKey, id: number) => {
    if (list === 'to-watch') {
      setToWatch((prev) => {
        const updated = prev.filter((i) => i.id !== id);
        writeList('to-watch', updated);
        return updated;
      });
    } else {
      setWatched((prev) => {
        const updated = prev.filter((i) => i.id !== id);
        writeList('watched', updated);
        return updated;
      });
    }
  }, []);

  const isInList = useCallback(
    (list: WatchlistKey, id: number): boolean => {
      return list === 'to-watch' ? toWatch.some((i) => i.id === id) : watched.some((i) => i.id === id);
    },
    [toWatch, watched],
  );

  const getList = useCallback(
    (list: WatchlistKey): WatchlistItem[] => {
      return list === 'to-watch' ? toWatch : watched;
    },
    [toWatch, watched],
  );

  return { addToList, removeFromList, isInList, getList };
}
