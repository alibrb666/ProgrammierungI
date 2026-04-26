import { Link } from "react-router-dom";
import {
  DollarSign,
  Phone,
  ShoppingBag,
  Ship,
  Lock,
  Sheet,
} from "lucide-react";

const FloatingIcon = ({
  className,
  children,
  delay = 0,
  color,
}: {
  className: string;
  children: React.ReactNode;
  delay?: number;
  color: string;
}) => (
  <div
    className={`absolute hidden md:flex h-14 w-14 items-center justify-center rounded-full glass shadow-card animate-float ${className}`}
    style={{ animationDelay: `${delay}s`, color }}
  >
    {children}
  </div>
);

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-hero pt-32 pb-24 md:pt-40 md:pb-32"
    >
      {/* Decorative orbital rings */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin-slow">
        <div className="orbit-ring h-[420px] w-[420px] md:h-[680px] md:w-[680px]" />
        <div className="orbit-ring left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[260px] w-[260px] md:h-[480px] md:w-[480px]" />
        <div className="orbit-ring left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[120px] w-[120px] md:h-[300px] md:w-[300px]" />
      </div>

      {/* Floating tech icons orbiting the hero */}
      <FloatingIcon className="left-[10%] top-[28%]" color="hsl(var(--brand-emerald))">
        <Phone className="h-6 w-6" />
      </FloatingIcon>
      <FloatingIcon
        className="left-[18%] bottom-[18%]"
        delay={1.2}
        color="hsl(var(--brand-emerald))"
      >
        <Sheet className="h-6 w-6" />
      </FloatingIcon>
      <FloatingIcon
        className="left-[45%] top-[10%]"
        delay={0.6}
        color="hsl(var(--brand-amber))"
      >
        <DollarSign className="h-6 w-6" />
      </FloatingIcon>
      <FloatingIcon
        className="right-[10%] top-[22%]"
        delay={1.8}
        color="hsl(var(--brand-emerald))"
      >
        <ShoppingBag className="h-6 w-6" />
      </FloatingIcon>
      <FloatingIcon
        className="right-[6%] top-[48%]"
        delay={2.4}
        color="hsl(var(--brand-cyan))"
      >
        <Ship className="h-6 w-6" />
      </FloatingIcon>
      <FloatingIcon
        className="right-[18%] bottom-[18%]"
        delay={3}
        color="hsl(var(--brand-rose))"
      >
        <Lock className="h-6 w-6" />
      </FloatingIcon>

      <div className="container relative z-10">
        <div className="mx-auto max-w-3xl text-center animate-fade-up">
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            Launch Your eCommerce
            <br />
            Business in
            <br />
            <span className="text-gradient-amber">Latin America (LATAM)</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
            We take care of sourcing, shipping, customer support, and
            cash-on-delivery, so you can focus on selling.
          </p>

          <div className="mt-10 flex items-center justify-center">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-full bg-amber-gradient px-8 py-4 text-base font-semibold text-primary-foreground shadow-amber transition-smooth hover:scale-[1.04]"
            >
              Get started
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
