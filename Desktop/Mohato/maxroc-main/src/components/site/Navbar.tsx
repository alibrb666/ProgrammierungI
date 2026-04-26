import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown, Globe } from "lucide-react";
import logo from "@/assets/maxroc-logo.png";

const nav = [
  { label: "Home", href: "#home" },
  { label: "About us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Countries", href: "#countries" },
  { label: "Blog", href: "#blog" },
  { label: "Academy", href: "#academy" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-smooth ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="container">
        <nav
          className={`flex items-center justify-between rounded-full px-4 py-2 transition-smooth md:px-6 ${
            scrolled ? "glass shadow-card" : "bg-transparent"
          }`}
        >
          <a href="#home" className="flex items-center gap-2" aria-label="Maxroc">
            <img
              src={logo}
              alt="Maxroc logo"
              className="h-9 w-auto md:h-10"
              width={1584}
              height={672}
            />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="group flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition-smooth hover:bg-secondary/60 hover:text-foreground"
                >
                  {item.label}
                  {(item.label === "Our Services" ||
                    item.label === "Countries" ||
                    item.label === "Blog") && (
                    <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-smooth group-hover:opacity-100" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-foreground/80 transition-smooth hover:bg-secondary/60 md:flex"
              aria-label="Change language"
            >
              <Globe className="h-4 w-4" />
              English
              <ChevronDown className="h-3.5 w-3.5 opacity-60" />
            </button>

            <Link
              to="/login"
              className="hidden rounded-full px-4 py-2 text-sm font-semibold text-foreground/85 transition-smooth hover:text-foreground md:inline-block"
            >
              Log In
            </Link>

            <Link
              to="/register"
              className="hidden rounded-full bg-amber-gradient px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-amber transition-smooth hover:scale-[1.03] md:inline-block"
            >
              Get Started
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-full bg-secondary/60 p-2 text-foreground lg:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="mt-2 rounded-3xl glass p-4 lg:hidden">
            <ul className="flex flex-col gap-1">
              {nav.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-foreground/85 hover:bg-secondary/60"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="mt-2 block rounded-full border border-border px-5 py-3 text-center text-sm font-semibold"
                >
                  Log In
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  onClick={() => setOpen(false)}
                  className="mt-2 block rounded-full bg-amber-gradient px-5 py-3 text-center text-sm font-semibold text-primary-foreground"
                >
                  Get Started
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
