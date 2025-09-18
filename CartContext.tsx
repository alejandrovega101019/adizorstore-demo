"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

type CartItem = { slug: string; name: string; size: string; qty: number; price: number; };
type CartContextType = {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (index: number) => void;
  clear: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | null>(null);

function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    try {
      if (typeof window === 'undefined') return;
      const v = window.localStorage.getItem(key);
      if (v) {
        try { setValue(JSON.parse(v)); } catch { setValue(initial); }
      }
    } catch {}
  }, [key]);
  useEffect(() => {
    try {
      if (typeof window === 'undefined') return;
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, setValue] as const;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>("adize:cart", []);

  const add = (item: CartItem) => {
    setItems(prev => {
      const idx = prev.findIndex(p => p.slug===item.slug && p.size===item.size);
      if (idx >= 0) {
        const copy = [...prev]; copy[idx] = { ...copy[idx], qty: copy[idx].qty + item.qty };
        return copy;
      }
      return [...prev, item];
    });
  };
  const remove = (index: number) => setItems(prev => prev.filter((_,i)=>i!==index));
  const clear = () => setItems([]);
  const total = useMemo(() => items.reduce((a,b)=>a + b.qty * b.price, 0), [items]);

  return (
    <CartContext.Provider value={{ items, add, remove, clear, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}
