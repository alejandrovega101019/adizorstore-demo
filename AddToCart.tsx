"use client";
import { useState } from "react";
import { useCart } from "./CartContext";

export function AddToCart({ product, compact = false }: { product: any; compact?: boolean }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState(product.sizes?.[0] ?? "42");

  const onAdd = () => {
    add({ slug: product.slug, name: product.name, size, qty, price: product.price ?? 0 });
  };

  if (compact) {
    return (
      <button className="px-3 py-2 rounded-lg border border-white/10 hover:border-white/20" onClick={onAdd}>
        Agregar
      </button>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
      <div className="space-y-1">
        <label className="block text-sm text-gray-300">Cantidad</label>
        <input type="number" min={1} value={qty} onChange={e=>setQty(parseInt(e.target.value || '1',10))} className="w-24" />
      </div>
      <div className="space-y-1">
        <label className="block text-sm text-gray-300">Talle</label>
        <select value={size} onChange={e=>setSize(e.target.value)} className="w-28">
          {product.sizes?.map((s:string)=> <option key={s}>{s}</option>)}
        </select>
      </div>
      <button className="btn" onClick={onAdd}>Agregar al carrito</button>
    </div>
  );
}
