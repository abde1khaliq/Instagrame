import { Send } from "lucide-react";

export function MessagesPill() {
  return (
    <button className="fixed bottom-4 right-4 z-10 flex items-center gap-2 rounded-full bg-surface-raised px-4 py-3 text-sm font-semibold text-foreground shadow-lg transition-colors hover:bg-accent">
      <span className="relative">
        <Send className="size-5" strokeWidth={1.5} />
        <span className="absolute -right-1.5 -top-1.5 flex size-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
          6
        </span>
      </span>
      Messages
      <span className="flex -space-x-2">
        <span className="size-6 rounded-full border-2 border-surface-raised bg-muted" />
        <span className="size-6 rounded-full border-2 border-surface-raised bg-muted-foreground/40" />
        <span className="size-6 rounded-full border-2 border-surface-raised bg-muted" />
      </span>
    </button>
  );
}
