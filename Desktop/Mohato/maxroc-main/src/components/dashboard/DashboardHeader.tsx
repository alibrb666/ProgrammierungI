import { LayoutGrid, PlayCircle } from "lucide-react";

interface Props {
  title: string;
}

export function DashboardHeader({ title }: Props) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border bg-card p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-orange/15 text-brand-orange">
          <LayoutGrid className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-lg font-semibold leading-tight">{title}</h1>
          <p className="text-xs text-muted-foreground">
            Dashboard <span className="text-brand-orange">&gt; {title}</span>
          </p>
        </div>
      </div>
      <button className="flex items-center gap-2 text-sm font-medium text-foreground/90 hover:text-brand-orange">
        <PlayCircle className="h-5 w-5 text-brand-orange" />
        Welcome to MaxRoc
      </button>
    </div>
  );
}
