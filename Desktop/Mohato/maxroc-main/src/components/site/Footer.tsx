import { Twitter, Instagram, Facebook } from "lucide-react";
import logo from "@/assets/maxroc-logo.png";

const cols = [
  {
    title: "Company",
    links: ["Home", "About us", "Contact Us", "Academy", "Blog"],
  },
  {
    title: "Services",
    links: [
      "Sourcing",
      "Warehousing",
      "Packaging",
      "Shipping",
      "Remittance",
      "Call Center",
    ],
  },
  {
    title: "Countries",
    links: ["Mexico", "Colombia", "Brazil", "Argentina", "Peru", "Chile"],
  },
];

const Footer = () => (
  <footer className="border-t border-border/60 bg-secondary/20 pt-16 pb-8">
    <div className="container">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <img
            src={logo}
            alt="Maxroc"
            className="h-10 w-auto"
            width={1584}
            height={672}
          />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Maxroc handles sourcing, warehousing, shipping, COD call center
            and remittance across Latin America so you can focus on selling.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[Twitter, Instagram, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/60 text-foreground/80 transition-smooth hover:bg-amber-gradient hover:text-primary-foreground"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-foreground">
              {c.title}
            </h4>
            <ul className="mt-5 space-y-3">
              {c.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground transition-smooth hover:text-primary"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground md:flex-row">
        <p>© {new Date().getFullYear()} Maxroc. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-foreground">Privacy Policy</a>
          <a href="#" className="hover:text-foreground">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
