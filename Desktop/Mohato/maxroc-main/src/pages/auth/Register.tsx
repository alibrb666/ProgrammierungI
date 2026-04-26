import { Link, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import logo from "@/assets/maxroc-logo.png";

const Field = ({
  label,
  type = "text",
  placeholder,
}: {
  label: string;
  type?: string;
  placeholder: string;
}) => (
  <div>
    <label className="text-sm font-semibold text-foreground/80">{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
    />
  </div>
);

const Register = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-secondary/40 flex items-start justify-center px-4 py-12">
      <div className="w-full max-w-3xl">
        <div className="overflow-hidden rounded-2xl bg-card shadow-xl ring-1 ring-border">
          {/* Header */}
          <div className="relative overflow-hidden bg-header px-8 py-10 text-center">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-90"
              style={{
                background:
                  "radial-gradient(ellipse 60% 70% at 50% 0%, hsl(var(--accent) / 0.30), transparent 70%)",
              }}
            />
            <div className="flex items-center justify-center">
              <img src={logo} alt="MaxRoc" className="h-10 w-auto" />
            </div>
            <h1 className="mt-6 text-2xl font-bold text-white">
              Create an account and join us
            </h1>
            <p className="mt-3 text-sm text-white/70">
              Create your account and start paying on delivery in many countries
              supported by MaxRoc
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="First Name" placeholder="Enter your first name" />
              <Field label="Last Name" placeholder="Enter your last name" />
              <Field
                label="Email"
                type="email"
                placeholder="Enter your email"
              />
              <div>
                <label className="text-sm font-semibold text-foreground/80">
                  Phone Number
                </label>
                <div className="mt-2 flex">
                  <span className="inline-flex items-center gap-1 rounded-l-md border border-r-0 border-border bg-muted px-3 text-sm">
                    🇲🇦
                  </span>
                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    className="w-full rounded-r-md border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </div>
              </div>
              <Field
                label="Password"
                type="password"
                placeholder="Enter your password"
              />
              <Field
                label="Confirm Password"
                type="password"
                placeholder="Confirm your password"
              />
            </div>

            <label className="flex items-center gap-3 rounded-md border border-border bg-muted/40 px-4 py-3">
              <input type="checkbox" className="h-4 w-4 accent-primary" />
              <span className="text-sm">I am human</span>
            </label>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-md bg-primary py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Register <LogIn className="h-4 w-4" />
            </button>

            <p className="pt-2 text-center text-sm text-muted-foreground">
              Already have an account ?{" "}
              <Link
                to="/login"
                className="font-semibold text-primary hover:underline"
              >
                Log in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
