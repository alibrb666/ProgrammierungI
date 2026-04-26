import { FileText, Info, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Props {
  placeholder?: string;
  showAdvanced?: boolean;
}

export function SearchRow({ placeholder = "Search...", showAdvanced = true }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative flex-1 min-w-[220px]">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder={placeholder} className="h-12 rounded-xl pl-10" />
      </div>
      {showAdvanced && (
        <Button className="h-12 gap-2 bg-info text-info-foreground hover:bg-info/90">
          <FileText className="h-4 w-4" /> Advanced Search
          <Info className="h-4 w-4 opacity-70" />
        </Button>
      )}
      <Button variant="destructive" className="h-12 px-6">
        Reset
      </Button>
      <Button className="h-12 bg-warning px-6 text-warning-foreground hover:bg-warning/90">
        Apply Filters
      </Button>
    </div>
  );
}
