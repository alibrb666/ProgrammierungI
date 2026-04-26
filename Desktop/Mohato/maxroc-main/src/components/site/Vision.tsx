import { Star, Package, Warehouse, Globe2 } from "lucide-react";

const stats = [
  { icon: Star, value: "1000+", label: "Satisfied Clients", color: "hsl(var(--brand-amber))" },
  { icon: Package, value: "7000", label: "Daily Orders", color: "hsl(var(--brand-emerald))" },
  { icon: Warehouse, value: "20", label: "Warehouses", color: "hsl(var(--brand-rose))" },
  { icon: Globe2, value: "16+", label: "Countries", color: "hsl(var(--brand-cyan))" },
];

const Vision = () => (
  <section id="about" className="py-24 md:py-32">
    <div className="container">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="animate-fade-up">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Our vision
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight md:text-5xl">
            Revolutionizing{" "}
            <span className="text-gradient-amber">e-commerce in LATAM</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            At Maxroc, our vision focuses on revolutionizing e-commerce in Latin
            America by providing an all-encompassing platform that simplifies
            and enhances the online selling process. Our commitment is to
            enable businesses to thrive — by offering innovative solutions for
            sourcing, logistics, and customer engagement, ensuring Maxroc
            remains at the forefront of e-commerce growth and sustainability in
            the region.
          </p>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-gradient text-lg font-bold text-primary-foreground">
              A
            </div>
            <div>
              <div className="text-sm font-semibold">Alex Navarro</div>
              <div className="text-xs text-muted-foreground">
                CEO &amp; Founder of Maxroc
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="group rounded-3xl bg-gradient-card p-7 text-center shadow-card transition-smooth hover:-translate-y-1 hover:shadow-glow animate-fade-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl"
                style={{
                  background: s.color.replace(")", " / 0.15)"),
                  color: s.color,
                }}
              >
                <s.icon className="h-6 w-6" />
              </div>
              <div className="mt-5 font-display text-4xl font-extrabold">
                {s.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Vision;
