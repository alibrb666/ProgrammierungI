const partners = [
  "UPS",
  "DHL",
  "FedEx",
  "EMS",
  "ONE",
  "Aramex",
  "Maersk",
  "Shopify",
  "WooCommerce",
];

const PartnersMarquee = () => (
  <section className="border-y border-border/60 bg-secondary/20 py-10">
    <div className="container">
      <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
        Working with most popular companies worldwide
      </p>
      <div className="relative overflow-hidden">
        <div className="absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max animate-marquee gap-16 whitespace-nowrap">
          {[...partners, ...partners].map((p, i) => (
            <span
              key={i}
              className="font-display text-2xl font-bold tracking-wider text-foreground/60 transition-smooth hover:text-foreground md:text-3xl"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default PartnersMarquee;
