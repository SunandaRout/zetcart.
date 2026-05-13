export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  mrp: number;
  rating: number;
  ratingsCount: number;
  image: string;
  description: string;
  highlights: string[];
  badge?: string;
};


export const categories = [
  { slug: "mobiles", name: "Mobiles", emoji: "📱", color: "from-sky-100 to-sky-50" },
  { slug: "fashion", name: "Fashion", emoji: "👗", color: "from-rose-100 to-rose-50" },
  { slug: "electronics", name: "Electronics", emoji: "🎧", color: "from-indigo-100 to-indigo-50" },
  { slug: "home", name: "Home & Kitchen", emoji: "🏠", color: "from-amber-100 to-amber-50" },
  { slug: "beauty", name: "Beauty", emoji: "💄", color: "from-pink-100 to-pink-50" },
  { slug: "appliances", name: "Appliances", emoji: "🧺", color: "from-emerald-100 to-emerald-50" },
  { slug: "grocery", name: "Grocery", emoji: "🥦", color: "from-lime-100 to-lime-50" },
  { slug: "toys", name: "Toys", emoji: "🧸", color: "from-orange-100 to-orange-50" },
];

export const seedProducts: Product[] = [
  {
    id: "p1", name: "Galaxy M55 5G (Light Green, 128GB)", brand: "Samsung", category: "mobiles",
    price: 18999, mrp: 26999, rating: 4.4, ratingsCount: 12483,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
    description: "Sleek 6.7\" Super AMOLED display, 50MP OIS camera and a 5000mAh battery built for all-day power.",
    highlights: ["8GB RAM • 128GB Storage", "50MP + 8MP + 2MP Triple Camera", "Snapdragon 7 Gen 1", "5000 mAh Battery"],
    badge: "Bestseller",
  },
  {
    id: "p2", name: "boAt Rockerz 450 Wireless Headphones", brand: "boAt", category: "electronics",
    price: 1499, mrp: 3990, rating: 4.2, ratingsCount: 88210,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    description: "40mm drivers, 15-hour playback and plush ear cushions for marathon listening sessions.",
    highlights: ["15 Hrs Playtime", "Bluetooth 5.0", "40mm Dynamic Drivers", "Built-in Mic"],
    badge: "62% OFF",
  },
  {
    id: "p3", name: "Noise ColorFit Pro 5 Smartwatch", brand: "Noise", category: "electronics",
    price: 2799, mrp: 7999, rating: 4.1, ratingsCount: 41027,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
    description: "1.85\" AMOLED, Bluetooth calling, 100+ sports modes and SpO2 tracking.",
    highlights: ["1.85\" AMOLED Display", "Bluetooth Calling", "7-Day Battery", "IP68 Water Resistant"],
  },
  {
    id: "p4", name: "Levi's Men's Slim Fit Jeans", brand: "Levi's", category: "fashion",
    price: 1799, mrp: 3499, rating: 4.3, ratingsCount: 9842,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
    description: "Iconic 511 slim fit in stretch denim. Built to move with you, all day long.",
    highlights: ["98% Cotton, 2% Elastane", "Slim Fit", "Mid Rise", "Machine Wash"],
    badge: "Trending",
  },
  {
    id: "p5", name: "Nike Revolution 7 Running Shoes", brand: "Nike", category: "fashion",
    price: 2995, mrp: 4995, rating: 4.5, ratingsCount: 15403,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    description: "Soft foam midsole and a breathable mesh upper for your daily miles.",
    highlights: ["Lightweight Mesh", "Foam Midsole", "Rubber Outsole", "Lace-up Closure"],
  },
  {
    id: "p6", name: "Prestige Iris 750W Mixer Grinder", brand: "Prestige", category: "appliances",
    price: 2299, mrp: 4395, rating: 4.2, ratingsCount: 23110,
    image: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=800&q=80",
    description: "750W heavy-duty motor with 4 stainless steel jars for everyday Indian cooking.",
    highlights: ["750W Motor", "4 Jars Included", "2 Year Warranty", "Overload Protector"],
  },
  {
    id: "p7", name: "Lakmé Absolute Skin Gloss Foundation", brand: "Lakmé", category: "beauty",
    price: 749, mrp: 1300, rating: 4.0, ratingsCount: 5621,
    image: "https://images.unsplash.com/photo-1522335789203-aaa7e1ba7e4d?auto=format&fit=crop&w=800&q=80",
    description: "Luminous, weightless coverage with a dewy finish that lasts 16 hours.",
    highlights: ["16 Hr Wear", "Dewy Finish", "Hyaluronic Acid", "Cruelty Free"],
  },
  {
    id: "p8", name: "Philips 1.5 Ton 3 Star Inverter AC", brand: "Philips", category: "appliances",
    price: 32990, mrp: 49990, rating: 4.3, ratingsCount: 1820,
    image: "https://images.unsplash.com/photo-1585338447937-7082f8fc763d?auto=format&fit=crop&w=800&q=80",
    description: "Inverter compressor, copper coils and self-clean technology for cool, fresh air.",
    highlights: ["1.5 Ton Capacity", "3 Star Energy", "Copper Coil", "Inverter Compressor"],
    badge: "Deal of the Day",
  },
  {
    id: "p9", name: "Apple iPhone 15 (128GB, Blue)", brand: "Apple", category: "mobiles",
    price: 69900, mrp: 79900, rating: 4.7, ratingsCount: 28714,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80",
    description: "Dynamic Island, 48MP main camera, A16 Bionic and USB-C — all in one stunning design.",
    highlights: ["6.1\" Super Retina XDR", "48MP Main Camera", "A16 Bionic Chip", "USB-C"],
    badge: "Premium",
  },
  {
    id: "p10", name: "Sony WH-1000XM5 Noise Cancelling", brand: "Sony", category: "electronics",
    price: 26990, mrp: 34990, rating: 4.6, ratingsCount: 9213,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80",
    description: "Industry-leading noise cancellation, 30-hour battery and crystal-clear hands-free calls.",
    highlights: ["30 Hrs Battery", "Adaptive ANC", "Multipoint Connection", "LDAC Hi-Res"],
  },
  {
    id: "p11", name: "Fabindia Cotton Anarkali Kurta", brand: "Fabindia", category: "fashion",
    price: 1499, mrp: 2799, rating: 4.4, ratingsCount: 3120,
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80",
    description: "Hand-block printed cotton anarkali — breathable, beautiful and built for Indian summers.",
    highlights: ["100% Cotton", "Hand Block Print", "Anarkali Cut", "Machine Wash Cold"],
  },
  {
    id: "p12", name: "Tata Salt Lite Low Sodium 1kg (Pack of 4)", brand: "Tata", category: "grocery",
    price: 220, mrp: 300, rating: 4.5, ratingsCount: 18920,
    image: "https://images.unsplash.com/photo-1518110925495-b37653d6f1c2?auto=format&fit=crop&w=800&q=80",
    description: "15% less sodium with the same Tata Salt taste you trust.",
    highlights: ["Low Sodium", "Iodised", "Pack of 4", "1 kg each"],
  },
];

export function loadProducts(): Product[] {
  if (typeof window === "undefined") return seedProducts;
  try {
    const raw = localStorage.getItem("zetcart_products");
    if (!raw) return seedProducts;
    const custom = JSON.parse(raw) as Product[];
    return [...custom, ...seedProducts];
  } catch {
    return seedProducts;
  }
}

export function saveCustomProduct(p: Product) {
  if (typeof window === "undefined") return;
  const raw = localStorage.getItem("zetcart_products");
  const list: Product[] = raw ? JSON.parse(raw) : [];
  list.unshift(p);
  localStorage.setItem("zetcart_products", JSON.stringify(list));
}

export function getProduct(id: string): Product | undefined {
  return loadProducts().find((p) => p.id === id);
}
