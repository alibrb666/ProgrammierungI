import { Banners } from "@/components/leads/Banners";
import { Headphones, HelpCircle } from "lucide-react";

export default function Support() {
  return (
    <div className="container space-y-6 py-6">
      <Banners />

      <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">Support</span>
        <span>/</span>
        <span>Send Email To Support</span>
      </div>

      <div className="rounded-lg border border-border bg-card">
        <div className="flex items-center gap-2 border-b border-border px-5 py-4">
          <Headphones className="h-4 w-4 text-brand-orange" />
          <span className="text-sm font-semibold">Support</span>
        </div>

        <div className="grid gap-8 p-8 md:grid-cols-2 md:gap-6 md:p-12">
          {/* Left illustration + email */}
          <div className="relative flex flex-col items-center justify-center text-center">
            <div className="absolute left-4 top-2 h-32 w-32 rounded-tr-full bg-brand-orange/15" />
            <div className="absolute bottom-2 left-2 h-28 w-28 rounded-tr-full bg-brand-orange/10" />

            <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-brand-orange text-white shadow-lg">
              <Headphones className="h-20 w-20" strokeWidth={1.5} />
            </div>

            <div className="relative mt-6">
              <div className="text-xl font-bold text-brand-orange">Support</div>
              <div className="mt-1 text-sm text-muted-foreground">support@maxroc.com</div>
            </div>
          </div>

          {/* Right help content */}
          <div className="flex flex-col items-center justify-center text-center md:items-start md:text-left">
            <h2 className="text-2xl font-bold leading-snug">
              Get Answers to Your Questions:
              <br />
              Check Out Our Help Center
            </h2>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              Our help center is the go-to resource for all your queries and concerns. Before you
              reach out to our support team, be sure to check our help center for quick and easy
              solutions.
            </p>
            <button className="mt-6 inline-flex items-center gap-2 rounded-md bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-brand-orange/90">
              Help Center
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
                <HelpCircle className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
