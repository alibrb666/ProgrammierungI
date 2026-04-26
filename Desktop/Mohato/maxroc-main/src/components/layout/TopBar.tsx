import { Bell, Maximize2, Moon, Sun } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useTheme } from "@/components/ThemeProvider";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function TopBar() {
  const { theme, toggle } = useTheme();

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <header className="relative bg-header text-header-foreground">
      {/* subtle emerald glow accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      />
      <div className="container flex items-center justify-between py-3">
        <Logo />

        <div className="flex items-center gap-3 sm:gap-5">
          <button
            onClick={handleFullscreen}
            aria-label="Toggle fullscreen"
            className="rounded-md p-1.5 text-header-foreground/85 transition hover:bg-white/10 hover:text-header-foreground"
          >
            <Maximize2 className="h-4 w-4" />
          </button>

          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="rounded-md p-1.5 text-header-foreground/85 transition hover:bg-white/10 hover:text-header-foreground"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            aria-label="Notifications"
            className="relative rounded-md p-1.5 text-header-foreground/85 transition hover:bg-white/10 hover:text-header-foreground"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">
              2
            </span>
          </button>

          <div className="flex items-center gap-2 rounded-md bg-white/5 px-2 py-1.5 ring-1 ring-white/10 transition hover:bg-white/10">
            <Avatar className="h-8 w-8 ring-2 ring-primary/40">
              <AvatarFallback className="bg-gradient-emerald text-[11px] font-bold text-white">
                MR
              </AvatarFallback>
            </Avatar>
            <div className="hidden text-left leading-tight sm:block">
              <div className="max-w-[110px] truncate text-xs font-semibold">
                maxroc user
              </div>
              <div className="text-[10px] text-header-foreground/70">My account</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}