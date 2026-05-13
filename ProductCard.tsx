import { Link } from "@tanstack/react-router";
import { Heart, Star } from "lucide-react";
import { type Product } from "@/lib/products";
import { discount, inr } from "@/lib/format";
import { useCart, useWishlist } from "@/lib/store";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const { has, toggle } = useWishlist();
  const wished = has(product.id);
  const off = discount(product.mrp, product.price);

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border bg-gradient-card card-lift">
      <Link
        to="/products/$id"
        params={{ id: product.id }}
        className="relative block aspect-square overflow-hidden bg-secondary"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-foreground/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-background backdrop-blur">
            {product.badge}
          </span>
        )}
        {off > 0 && (
          <span className="absolute right-3 top-3 rounded-md bg-success px-2 py-1 text-[11px] font-bold text-success-foreground">
            {off}% OFF
          </span>
        )}
      </Link>

      <button
        onClick={(e) => {
          e.preventDefault();
          toggle(product.id);
          toast.success(wished ? "Removed from wishlist" : "Added to wishlist");
        }}
        className="absolute right-3 top-14 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 shadow-md backdrop-blur transition hover:scale-110"
        aria-label="Wishlist"
      >
        <Heart
          className={`h-4 w-4 transition ${wished ? "fill-destructive text-destructive" : "text-foreground/60"}`}
        />
      </button>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {product.brand}
        </p>
        <Link
          to="/products/$id"
          params={{ id: product.id }}
          className="mt-1 line-clamp-2 text-sm font-medium leading-snug text-foreground transition hover:text-primary"
        >
          {product.name}
        </Link>

        <div className="mt-2 flex items-center gap-1.5">
          <span className="flex items-center gap-0.5 rounded bg-success px-1.5 py-0.5 text-[11px] font-semibold text-success-foreground">
            {product.rating} <Star className="h-2.5 w-2.5 fill-current" />
          </span>
          <span className="text-[11px] text-muted-foreground">
            ({product.ratingsCount.toLocaleString("en-IN")})
          </span>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-bold text-foreground">{inr(product.price)}</span>
          {product.mrp > product.price && (
            <span className="text-xs text-muted-foreground line-through">{inr(product.mrp)}</span>
          )}
        </div>

        <button
          onClick={() => {
            add(product.id);
            toast.success("Added to cart");
          }}
          className="mt-4 inline-flex h-9 items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground shadow-sm transition hover:bg-primary/90 active:scale-[0.98]"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
