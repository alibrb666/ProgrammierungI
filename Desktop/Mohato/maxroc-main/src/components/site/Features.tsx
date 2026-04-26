import { Zap, ShieldCheck, Sparkles } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Fast",
    color: "hsl(var(--brand-amber))",
    text: "Source, sell, and start your business quickly. Our efficient system ensures everything moves fast, so you can grow without delay.",
  },
  {
    icon: ShieldCheck,
    title: "Safe",
    color: "hsl(var(--brand-emerald))",
    text: "Our service keeps your products, inventory, invoices, and payments secure. We ensure everything is protected every step of the way.",
  },
  {
    icon: Sparkles,
    title: "Reliable",
    color: "hsl(var(--brand-amber-soft))",
    text: "Source as much as you need and expand with confidence. Our dedicated support team is here to help you scale and succeed.",
  },
];

const Features = () => (
  <section className="relative -mt-12 pb-20">
    <div className="container">
      <div className="grid gap-5 md:grid-cols-3">
        {features.map((f) => (
          <article
            key={f.title}
            className="group relative overflow-hidden rounded-3xl bg-gradient-card p-8 shadow-card transition-smooth hover:-translate-y-1 hover:shadow-glow"
          >
            <div className="absolute inset-0 -z-10 opacity-0 transition-smooth group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(circle at 50% 0%, hsl(var(--primary) / 0.20), transparent 70%)",
              }}
            />
            <div className="flex items-center gap-4">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl"
                style={{ background: `${f.color.replace(")", " / 0.15)")}`, color: f.color }}
              >
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl font-bold">{f.title}</h3>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {f.text}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
