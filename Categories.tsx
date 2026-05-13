import { Link } from "@tanstack/react-router";
import { categories } from "@/lib/products";

export function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Shop by category</h2>
          <p className="mt-1 text-sm text-muted-foreground">Pick a category and start exploring.</p>
        </div>
        <Link to="/products" className="hidden text-sm font-medium text-primary hover:underline sm:block">
          View all →
        </Link>
      </div>

      <div className="grid grid-cols-4 gap-3 sm:gap-4 md:grid-cols-8">
        {categories.map((c) => (
          <Link
            key={c.slug}
            to="/products"
            search={{ category: c.slug } as never}
            className="group flex flex-col items-center gap-2 rounded-2xl border bg-background p-4 text-center card-lift"
          >
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${c.color} text-2xl transition-transform group-hover:scale-110`}
            >
              {c.emoji}
            </div>
            <span className="text-xs font-semibold text-foreground sm:text-sm">{c.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
