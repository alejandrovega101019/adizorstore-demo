export type Product = {
  slug: string;
  name: string;
  description: string;
  price: number;
  image: string;
  sizes: string[];
};

export const products: Product[] = [
  {
    slug: "ultra-boost-pulse",
    name: "Ultra Boost Pulse",
    description: "Amortiguación reactiva y ajuste calcetín para correr todos los días.",
    price: 159999,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1600&auto=format&fit=crop",
    sizes: ["39","40","41","42","43","44"]
  },
  {
    slug: "street-rider-v2",
    name: "Street Rider V2",
    description: "Look urbano con suela de alto agarre y capellada resistente.",
    price: 129999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop",
    sizes: ["38","39","40","41","42","43"]
  },
  {
    slug: "trailhawk-gtx",
    name: "TrailHawk GTX",
    description: "Impermeables y livianas para senderos exigentes.",
    price: 174999,
    image: "https://images.unsplash.com/photo-1520256862855-398228c41684?q=80&w=1600&auto=format&fit=crop",
    sizes: ["40","41","42","43","44"]
  },
  {
    slug: "court-classic",
    name: "Court Classic",
    description: "Inspiradas en el tenis, minimalistas y versátiles.",
    price: 114999,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop",
    sizes: ["37","38","39","40","41","42"]
  },
  {
    slug: "runner-lite",
    name: "Runner Lite",
    description: "Transpirables y con suela EVA para máxima comodidad.",
    price: 99999,
    image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=1600&auto=format&fit=crop",
    sizes: ["39","40","41","42","43","44"]
  },
  {
    slug: "primeknit-pro",
    name: "Primeknit Pro",
    description: "Tejido flexible y ajuste premium para entrenamientos intensos.",
    price: 189999,
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1600&auto=format&fit=crop",
    sizes: ["39","40","41","42","43","44"]
  }
];
