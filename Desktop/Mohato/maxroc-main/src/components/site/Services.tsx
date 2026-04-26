import { ArrowRight } from "lucide-react";
import sourcing from "@/assets/service-sourcing.jpg";
import warehousing from "@/assets/service-warehousing.jpg";
import callcenter from "@/assets/service-callcenter.jpg";
import packaging from "@/assets/service-packaging.jpg";
import shipping from "@/assets/service-shipping.jpg";
import remittance from "@/assets/service-remittance.jpg";

const services = [
  {
    title: "Sourcing",
    image: sourcing,
    text: "We connect you with a curated network of trusted suppliers across multiple product categories. Whether you're launching a new brand or scaling an existing one, our sourcing agents help you find the right products at competitive prices — tailored specifically to the Latin American market.",
  },
  {
    title: "Warehousing",
    image: warehousing,
    text: "Our strategically located warehouses ensure your inventory is stored securely and ready to ship when orders come in. With real-time inventory tracking and optimized fulfillment workflows, we help you reduce delays and improve customer satisfaction.",
  },
  {
    title: "Call Center",
    image: callcenter,
    text: "Give your customers a real human experience. Our dedicated call center team handles inquiries, manages orders, and supports your buyers with native-language service — building trust, reducing returns, and driving repeat business.",
  },
  {
    title: "Packaging",
    image: packaging,
    text: "We offer custom packaging solutions that protect your products in transit and elevate the unboxing experience. Choose eco-friendly options and branded designs that reflect your identity and leave a lasting impression.",
  },
  {
    title: "Shipping",
    image: shipping,
    text: "Partnering with top-tier carriers, we handle your regional logistics to ensure fast, reliable deliveries. Whether you're targeting metro areas or remote regions, we provide flexible options that match your speed, cost and coverage requirements.",
  },
  {
    title: "Remittance",
    image: remittance,
    text: "We manage the full cash-on-delivery (COD) process, from secure payment collection at the doorstep to fast settlement into your account. Our system ensures you get paid quickly and reliably — so your cash flow stays strong as your business grows.",
  },
];

const Services = () => (
  <section id="services" className="py-24 md:py-32">
    <div className="container">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Our Solutions
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight md:text-5xl">
          Built to Handle Everything <br className="hidden md:block" />
          <span className="text-gradient-amber">You Don't Want To</span>
        </h2>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <article
            key={s.title}
            className="group overflow-hidden rounded-3xl bg-gradient-card shadow-card transition-smooth hover:-translate-y-1 hover:shadow-glow animate-fade-up"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={s.image}
                alt={`${s.title} for LATAM ecommerce`}
                loading="lazy"
                width={1024}
                height={768}
                className="h-full w-full object-cover transition-smooth duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
            </div>
            <div className="p-7">
              <h3 className="font-display text-2xl font-bold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {s.text}
              </p>
              <a
                href={`#${s.title.toLowerCase()}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-smooth hover:gap-2.5"
              >
                Explore {s.title} services <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <a
          href="#cta"
          className="inline-flex rounded-full bg-amber-gradient px-8 py-4 text-base font-semibold text-primary-foreground shadow-amber transition-smooth hover:scale-[1.04]"
        >
          Get Started Today
        </a>
      </div>
    </div>
  </section>
);

export default Services;
