"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export interface FavoriteItem {
  id: string;
  name: string;
  image: string;
  price: number;
  category: string;
}

interface FavoritesContextValue {
  items: FavoriteItem[];
  count: number;
  hasFavorite: (id: string) => boolean;
  addItem: (item: FavoriteItem) => void;
  removeItem: (id: string) => void;
  toggle: (item: FavoriteItem) => void;
  clear: () => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

const STORAGE_KEY = "hexashop-favorites";

export function FavoritesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<FavoriteItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as FavoriteItem[];
        if (Array.isArray(parsed)) {
          setItems(parsed.filter((it) => it && it.id));
        }
      }
    } catch {
      setItems([]);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const value = useMemo<FavoritesContextValue>(() => {
    const count = items.length;
    return {
      items,
      count,
      hasFavorite: (id) => items.some((it) => it.id === id),
      addItem: (item) =>
        setItems((prev) => {
          if (prev.some((it) => it.id === item.id)) return prev;
          return [...prev, item];
        }),
      removeItem: (id) =>
        setItems((prev) => prev.filter((it) => it.id !== id)),
      toggle: (item) =>
        setItems((prev) => {
          if (prev.some((it) => it.id === item.id)) {
            return prev.filter((it) => it.id !== item.id);
          }
          return [...prev, item];
        }),
      clear: () => setItems([]),
    };
  }, [items]);

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within a FavoritesProvider");
  return ctx;
}
