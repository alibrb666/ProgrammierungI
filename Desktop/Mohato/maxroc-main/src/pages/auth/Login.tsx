import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import logo from "@/assets/maxroc-logo.png";

const Login = () => {
  const navigate = useNavigate();
  const [remember, setRemember] = useState(false);

  return (
    <div className="min-h-screen bg-secondary/40 flex items-start justify-center px-4 py-16">
      <div className="w-full max-w-xl">
        <div className="overflow-hidden rounded-2xl bg-card shadow-xl ring-1 ring-border">
          {/* Header */}
          <div className="relative overflow-hidden bg-header px-8 py-10 text-center">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-90"
              style={{
                background:
                  "radial-gradient(ellipse 60% 70% at 50% 0%, hsl(var(--primary) / 0.35), transparent 70%)",
              }}
            />
            <div className="flex items-center justify-center">
              <img src={logo} alt="MaxRoc" className="h-10 w-auto" />
            </div>
            <h1 className="mt-6 text-2xl font-bold text-white">
              Welcome to MaxRoc — Your LATAM Ecommerce Partner
            </h1>
            <p className="mt-3 text-sm text-white/70">
              Sign in to access your dashboard, manage your orders,
              <br className="hidden sm:block" />
              and grow your online business with MaxRoc.
            </p>
          </div>

          {/* Form */}
          <form
            className="px-8 py-10 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              navigate("/sales/leads");
            }}
          >
            <div>
              <label className="text-sm font-semibold text-foreground/80">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter email"
                className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground/80">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter password"
                className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setRemember((v) => !v)}
                className="flex items-center gap-2"
              >
                <span
                  className={`h-5 w-9 rounded-full p-0.5 transition ${
                    remember ? "bg-primary" : "bg-muted"
                  }`}
                >
                  <span
                    className={`block h-4 w-4 rounded-full bg-white transition ${
                      remember ? "translate-x-4" : ""
                    }`}
                  />
                </span>
                <span className="text-sm text-muted-foreground">
                  Remember me
                </span>
              </button>
              <Link
                to="#"
                className="text-sm font-medium text-primary hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-md bg-primary py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Log In <LogIn className="h-4 w-4" />
            </button>

            <p className="pt-2 text-center text-sm text-muted-foreground">
              Don't have an account ?{" "}
              <Link
                to="/register"
                className="font-semibold text-primary hover:underline"
              >
                Free Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
