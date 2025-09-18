import Link from "next/link";
import Image from "next/image";
import { AddToCart } from "./cart/AddToCart";

export function ProductCard({ product }: { product: any }) {
  return (
    <div className="card overflow-hidden">
      <div className="relative h-48">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <div className="p-4 space-y-2">
        <Link href={`/products/${product.slug}`} className="block font-semibold hover:underline">
          {product.name}
        </Link>
        <p className="text-sm text-gray-400 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-lg font-bold">${(product.price).toLocaleString('es-AR')}</span>
          <AddToCart product={product} compact />
        </div>
      </div>
    </div>
  );
}
