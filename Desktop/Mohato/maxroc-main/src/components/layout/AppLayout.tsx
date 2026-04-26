import { Outlet } from "react-router-dom";
import { TopBar } from "./TopBar";
import { MainNav } from "./MainNav";
import { MessageCircle } from "lucide-react";

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopBar />
      <MainNav />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border py-4">
        <div className="container text-xs text-muted-foreground">
          2026 © MaxRoc.
        </div>
      </footer>

      <a
        href="#"
        aria-label="WhatsApp support"
        className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-success text-success-foreground shadow-lg transition hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}