import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import hero from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-20 lg:py-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-background/70 px-3 py-1 text-xs font-medium text-primary backdrop-blur">
            <Sparkles className="h-3 w-3" /> Big Saving Days · Up to 80% off
          </span>
          <h1 className="mt-5 text-balance font-display text-4xl font-bold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
            Shop smarter.<br />
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Live brighter.
            </span>
          </h1>
          <p className="mt-5 max-w-md text-base text-muted-foreground sm:text-lg">
            From the latest mobiles to everyday essentials — discover handpicked deals across 8+ categories with free delivery in 24 hours.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/products"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-glow transition hover:bg-primary/90"
            >
              Shop the sale
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/products"
              className="inline-flex h-12 items-center rounded-full border border-foreground/15 bg-background px-6 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
            >
              Explore categories
            </Link>
          </div>

          <div className="mt-10 grid max-w-md grid-cols-3 gap-6">
            {[
              { v: "10M+", l: "Happy customers" },
              { v: "50K+", l: "Daily deliveries" },
              { v: "4.8★", l: "Avg rating" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-2xl font-bold text-foreground">{s.v}</div>
                <div className="text-xs text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-primary opacity-20 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl border bg-background shadow-card-hover animate-float">
            <img
              src={hero}
              alt="ZetCart featured products"
              width={1536}
              height={1024}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -left-4 bottom-6 hidden rounded-2xl border bg-background p-4 shadow-card-hover sm:block">
            <p className="text-xs text-muted-foreground">Free delivery on</p>
            <p className="font-display text-lg font-bold">orders ₹499+</p>
          </div>
          <div className="absolute -right-4 top-6 hidden rounded-2xl border bg-background p-4 shadow-card-hover sm:block">
            <p className="text-xs text-muted-foreground">Easy returns</p>
            <p className="font-display text-lg font-bold">7 day window</p>
          </div>
        </div>
      </div>
    </section>
  );
}
