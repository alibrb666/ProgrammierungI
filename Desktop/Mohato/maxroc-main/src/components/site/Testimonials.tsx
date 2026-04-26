import { Quote } from "lucide-react";

type Testimonial = {
  name: string;
  role: string;
  initials: string;
  color: string;
  text: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Mark Zellers",
    role: "Founder, NovaGoods",
    initials: "MZ",
    color: "hsl(var(--brand-amber))",
    text: "We're looking for people who share our vision! Most of our time used to be taken up by admin work — now we can focus on what matters.",
  },
  {
    name: "Jason Barella",
    role: "COO, Ridgepoint",
    initials: "JB",
    color: "hsl(var(--brand-emerald))",
    text: "This powerful platform eliminates friction. I can launch in a new LATAM country and get approval from my boss all within minutes.",
  },
  {
    name: "Sarah Edrissi",
    role: "CEO, Maison Atlas",
    initials: "SE",
    color: "hsl(var(--brand-rose))",
    text: "We looked for service suppliers that comply with regulation, and the support team here is just outstanding!",
  },
  {
    name: "Anna Yon",
    role: "Head of Ops",
    initials: "AY",
    color: "hsl(var(--brand-cyan))",
    text: "Now we can focus on building out the brand instead of chasing carriers and call centers across borders.",
  },
  {
    name: "Jaden Karl",
    role: "Founder, Kairo",
    initials: "JK",
    color: "hsl(var(--brand-amber-soft))",
    text: "Native-language confirmation calls dropped our RTO by double digits in the first 30 days.",
  },
  {
    name: "Matt Peterson",
    role: "Director, Halia",
    initials: "MP",
    color: "hsl(var(--accent))",
    text: "Settlements arrive on schedule, reconciliation is clean — exactly what a COD operator needs.",
  },
];

const Testimonials = () => (
  <section className="py-24 md:py-32">
    <div className="container">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Clients feedback
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight md:text-5xl">
          What our <span className="text-gradient-amber">satisfied clients</span>{" "}
          say about us
        </h2>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <figure
            key={t.name}
            className="group relative rounded-3xl bg-gradient-card p-7 shadow-card transition-smooth hover:-translate-y-1 hover:shadow-glow animate-fade-up"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <Quote
              className="absolute right-6 top-6 h-8 w-8 opacity-20"
              style={{ color: t.color }}
            />
            <blockquote className="text-sm leading-relaxed text-foreground/85">
              "{t.text}"
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-full font-semibold"
                style={{
                  background: t.color.replace(")", " / 0.18)"),
                  color: t.color,
                }}
              >
                {t.initials}
              </div>
              <div>
                <div className="text-sm font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
