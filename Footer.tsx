import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter, Youtube, Mail } from "lucide-react";

const sections = [
  {
    title: "ZetCart",
    links: ["About Us", "Careers", "Press", "Corporate Information"],
  },
  {
    title: "Help",
    links: ["Payments", "Shipping", "Cancellation & Returns", "FAQ"],
  },
  {
    title: "Policy",
    links: ["Return Policy", "Terms Of Use", "Security", "Privacy"],
  },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-primary font-display font-bold">
                Z
              </div>
              <span className="font-display text-xl font-bold">
                Zet<span className="text-primary-glow">Cart</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-background/70 leading-relaxed">
              India's premium shopping destination — curated products, secure payments and lightning-fast delivery to your doorstep.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-background/10 transition hover:bg-primary"
                  aria-label="social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {sections.map((s) => (
            <div key={s.title}>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-background/60">
                {s.title}
              </h4>
              <ul className="space-y-2.5 text-sm text-background/80">
                {s.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="transition hover:text-primary-glow">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 border-t border-background/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-background/60">
            © {new Date().getFullYear()} ZetCart Retail Pvt Ltd · Bengaluru, India
          </p>
          <div className="flex items-center gap-2 text-xs text-background/70">
            <Mail className="h-3.5 w-3.5" /> support@zetcart.in
          </div>
        </div>
      </div>
    </footer>
  );
}
