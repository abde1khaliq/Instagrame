import { Plus } from "lucide-react";

export function StoryHighlights() {
  return (
    <div className="py-4">
      <button className="flex flex-col items-center gap-1">
        <span className="flex size-16 items-center justify-center rounded-full border-2 border-border text-muted-foreground transition-colors hover:bg-accent">
          <Plus className="size-8" strokeWidth={1} />
        </span>
        <span className="text-xs text-foreground">New</span>
      </button>
    </div>
  );
}
