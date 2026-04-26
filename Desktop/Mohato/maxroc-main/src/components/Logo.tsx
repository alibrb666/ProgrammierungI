import logo from "@/assets/maxroc-logo-full.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 leading-none ${className}`}>
      <img
        src={logo}
        alt="MaxRoc"
        className="h-9 w-auto"
        width={1024}
        height={1024}
      />
      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-header-foreground/70">
        Seller
      </span>
    </div>
  );
}
