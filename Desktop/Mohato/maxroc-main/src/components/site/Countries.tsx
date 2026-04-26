const countries = [
  { name: "Mexico", flag: "🇲🇽" },
  { name: "Colombia", flag: "🇨🇴" },
  { name: "Argentina", flag: "🇦🇷" },
  { name: "Honduras", flag: "🇭🇳" },
  { name: "Peru", flag: "🇵🇪" },
  { name: "Guatemala", flag: "🇬🇹" },
  { name: "Bolivia", flag: "🇧🇴" },
  { name: "El Salvador", flag: "🇸🇻" },
  { name: "Chile", flag: "🇨🇱" },
  { name: "Ecuador", flag: "🇪🇨" },
  { name: "Costa Rica", flag: "🇨🇷" },
  { name: "Panama", flag: "🇵🇦" },
  { name: "Brazil", flag: "🇧🇷" },
  { name: "Nicaragua", flag: "🇳🇮" },
  { name: "Dominican Rep.", flag: "🇩🇴" },
  { name: "Puerto Rico", flag: "🇵🇷" },
];

const Countries = () => (
  <section id="countries" className="relative py-24 md:py-32">
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 opacity-60"
      style={{
        background:
          "radial-gradient(ellipse 60% 50% at 50% 50%, hsl(var(--primary) / 0.30), transparent 70%)",
      }}
    />
    <div className="container">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Solutions
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight md:text-5xl">
          Active across Latin America's top{" "}
          <span className="text-gradient-amber">e-commerce markets</span>
        </h2>
        <p className="mt-5 text-muted-foreground">
          A unified platform that fosters innovation while providing end-to-end
          data management.
        </p>
      </div>

      <div className="mt-14 flex flex-wrap justify-center gap-3">
        {countries.map((c) => (
          <a
            key={c.name}
            href="#"
            className="group inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-medium text-foreground/85 transition-smooth hover:-translate-y-0.5 hover:bg-secondary/70 hover:text-foreground"
          >
            <span className="text-lg">{c.flag}</span>
            {c.name}
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default Countries;
