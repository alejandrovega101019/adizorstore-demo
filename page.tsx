"use client";
import Link from "next/link";
import { useCart } from "@/components/cart/CartContext";


export default function CartPage() {
  const { items, remove, total } = useCart();
  const hasItems = items.length > 0;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Tu carrito</h1>
      {!hasItems ? (
        <div className="card p-8">
          <p className="text-gray-300">Todavía no agregaste productos.</p>
          <Link href="/products" className="btn mt-4">Ir al catálogo</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-3">
            {items.map((it, idx) => (
              <div key={idx} className="card p-4 flex items-center justify-between">
                <div>
                  <div className="font-semibold">{it.name}</div>
                  <div className="text-sm text-gray-400">Talle {it.size} • Cantidad {it.qty}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="font-semibold">${(it.price * it.qty).toLocaleString('es-AR')}</div>
                  <button className="px-3 py-1 rounded-lg border border-white/10 hover:border-white/20" onClick={() => remove(idx)}>Quitar</button>
                </div>
              </div>
            ))}
          </div>
          <div className="card p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-semibold">${total.toLocaleString('es-AR')}</span>
            </div>
            <Link href="/checkout" className="btn w-full text-center">Continuar al pago</Link>
          </div>
        </div>
      )}
    </div>
  );
}