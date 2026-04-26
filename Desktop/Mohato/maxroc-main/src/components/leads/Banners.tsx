import { ArrowLeft } from "lucide-react";

export function Banners() {
  return (
    <div className="space-y-3">
      <div className="flex flex-col items-stretch gap-3 rounded-lg bg-success/15 p-4 text-success-foreground ring-1 ring-success/30 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-sans font-extralight leading-relaxed text-foreground text-left">
          Important Notice! Are you a serious seller looking to make a real fortune in the Latin? MAXROC
          Network is giving you a golden opportunity: Bring a brand new product from 1688 that hasn't
          been sold before in the Latin, and we'll give you exclusive support and free shipping on your
          first 100 orders!
        </p>
        <button className="inline-flex w-fit items-center gap-2 rounded-md bg-success/30 px-3 py-1.5 text-xs font-semibold text-success hover:bg-success/40 text-left">
          <ArrowLeft className="h-3.5 w-3.5" />
          Learn more
        </button>
      </div>

      <div className="flex flex-col items-stretch gap-3 rounded-lg bg-warning/15 p-4 ring-1 ring-warning/30 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-foreground text-left">
          Important Notice! Because we believe that financing is the foundation of our clients' success,
          in the event of any delay, refusal, or prevention from benefiting from the financing
          allocated to you, please fill out this form at any time.
        </p>
        <button className="inline-flex w-fit items-center gap-2 rounded-md bg-warning/30 px-3 py-1.5 text-xs font-semibold text-warning hover:bg-warning/40 text-left">
          <ArrowLeft className="h-3.5 w-3.5" />
          Survey
        </button>
      </div>
    </div>
  );
}