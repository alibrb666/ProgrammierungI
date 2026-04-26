import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTA = () => (
  <section id="cta" className="py-20">
    <div className="container">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-card p-10 text-center shadow-card md:p-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 60% 100% at 50% 0%, hsl(var(--primary) / 0.35), transparent 70%)",
          }}
        />
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Ready to launch?
        </span>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-extrabold tracking-tight md:text-5xl">
          Start selling in LATAM <span className="text-gradient-amber">this week</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Join 1,000+ merchants shipping with Maxroc across 16 countries.
        </p>
        <Link
          to="/register"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-gradient px-8 py-4 text-base font-semibold text-primary-foreground shadow-amber transition-smooth hover:scale-[1.04]"
        >
          Get Started <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  </section>
);

export default CTA;
