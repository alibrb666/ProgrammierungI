import { ArrowUpDown, Columns3 } from "lucide-react";

interface Column {
  label: string;
  sortable?: boolean;
}

interface Props {
  columns: Column[];
  message?: string;
}

export function EmptyTable({ columns, message = "No data available" }: Props) {
  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <div className="grid items-center gap-2 bg-secondary/40 px-4 py-3 text-sm font-semibold"
        style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr)) auto` }}>
        {columns.map((c) => (
          <div key={c.label} className="flex items-center justify-center gap-1">
            <span>{c.label}</span>
            {c.sortable && <ArrowUpDown className="h-3 w-3 opacity-60" />}
          </div>
        ))}
        <Columns3 className="h-4 w-4 opacity-60" />
      </div>
      <div className="bg-card px-4 py-10 text-center text-sm text-muted-foreground">
        {message}
      </div>
    </div>
  );
}
