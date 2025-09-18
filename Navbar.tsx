"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./cart/CartContext";

export function Navbar() {
  const pathname = usePathname();
  const { items } = useCart();
  const count = items.reduce((a,b)=>a+b.qty,0);

  const links = [
    { href: "/", label: "Inicio" },
    { href: "/products", label: "Catálogo" },
    { href: "/cart", label: `Carrito (${count})` },
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-black/30 border-b border-white/10">
      <nav className="container flex items-center justify-between py-4">
        <Link href="/" className="font-extrabold tracking-tight text-xl">
          Adize<span className="text-[var(--brand)]">Store</span>
        </Link>
        <div className="flex items-center gap-2">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-3 py-2 rounded-lg hover:bg-white/5 ${pathname===l.href?"bg-white/10":""}`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
