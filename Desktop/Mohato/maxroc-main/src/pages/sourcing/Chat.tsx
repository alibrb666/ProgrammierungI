import { MessageCircle, Search } from "lucide-react";
import { Banners } from "@/components/leads/Banners";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { cn } from "@/lib/utils";

const chats = [
  { id: "SR-JQRPhsfHLCg", name: "Laila" },
  { id: "SR-uIota7JhLDB", name: "Imad A" },
];

export default function Chat() {
  const [tab, setTab] = useState<"chats" | "details">("chats");

  return (
    <div className="container space-y-6 py-6">
      <Banners />
      <PageBreadcrumb parent="Sourcing" child="Chat" />

      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center gap-2 border-b border-border p-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-orange/15 text-brand-orange">
            <MessageCircle className="h-4 w-4" />
          </span>
          <h2 className="text-base font-semibold">Chat</h2>
        </div>

        <div className="grid min-h-[500px] grid-cols-1 md:grid-cols-[320px_1fr]">
          <aside className="border-r border-border p-4">
            <div className="mb-4 flex gap-4 border-b border-border">
              <button
                onClick={() => setTab("chats")}
                className={cn(
                  "flex items-center gap-2 border-b-2 pb-2 text-sm font-medium",
                  tab === "chats"
                    ? "border-info text-info"
                    : "border-transparent text-muted-foreground",
                )}
              >
                Chats
                <span className="rounded-full bg-info/20 px-2 text-xs text-info">2</span>
              </button>
              <button
                onClick={() => setTab("details")}
                className={cn(
                  "border-b-2 pb-2 text-sm font-medium",
                  tab === "details"
                    ? "border-info text-info"
                    : "border-transparent text-muted-foreground",
                )}
              >
                Details
              </button>
            </div>

            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search here..." className="pl-10" />
            </div>

            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Direct Messages
            </p>
            <ul className="space-y-1">
              {chats.map((c) => (
                <li
                  key={c.id}
                  className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 text-sm hover:bg-secondary"
                >
                  <span className="relative h-2 w-2">
                    <span className="absolute inset-0 rounded-full bg-success" />
                  </span>
                  <span className="text-brand-orange">{c.id}</span>
                  <span className="text-muted-foreground">( {c.name} )</span>
                </li>
              ))}
            </ul>
          </aside>

          <section className="flex flex-col items-center justify-center p-8 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-info/15 text-info">
              <MessageCircle className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-semibold">No conversation selected</h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Please select a chat from the sidebar to start messaging or view conversation history.
            </p>
            <div className="mt-6 max-w-md rounded-md bg-info/10 p-4 text-xs text-info">
              Tip: You can view all your sourcing requests and their status in the chat list.
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
