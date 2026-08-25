"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Product } from "@/data/products";

export interface CartItem {
  key: string;
  id: string;
  name: string;
  image: string;
  price: number;
  color?: string;
  size?: string;
  qty: number;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  total: number;
  addItem: (item: Omit<CartItem, "key">) => void;
  removeItem: (key: string) => void;
  updateQty: (key: string, qty: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "hexashop-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) {
          setItems(parsed.filter((it) => it && it.id && it.qty > 0));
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

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((n, it) => n + it.qty, 0);
    const total = items.reduce((sum, it) => sum + it.qty * it.price, 0);
    return {
      items,
      count,
      total,
      addItem: (item) =>
        setItems((prev) => {
          const key = [item.id, item.color ?? "", item.size ?? ""].join("|");
          const existing = prev.find((it) => it.key === key);
          if (existing) {
            return prev.map((it) =>
              it.key === key
                ? { ...it, qty: Math.min(it.qty + item.qty, 99) }
                : it
            );
          }
          return [...prev, { ...item, key }];
        }),
      removeItem: (key) =>
        setItems((prev) => prev.filter((it) => it.key !== key)),
      updateQty: (key, qty) =>
        setItems((prev) =>
          qty <= 0
            ? prev.filter((it) => it.key !== key)
            : prev.map((it) =>
                it.key === key ? { ...it, qty: Math.min(qty, 99) } : it
              )
        ),
      clear: () => setItems([]),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
