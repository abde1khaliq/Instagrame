const stories = [
  { name: "a" },
  { name: "b" },
  { name: "c" },
  { name: "d" },
  { name: "e" },
  { name: "f" },
];

export function StoryRail() {
  return (
    <div className="flex gap-5 overflow-x-auto py-4">
      {stories.map((story) => (
        <button
          key={story.name}
          className="flex w-16 shrink-0 flex-col items-center gap-1.5"
        >
          <span className="rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600 p-[2.5px]">
            <span className="flex size-14 items-center justify-center overflow-hidden rounded-full border-2 border-background bg-muted">
            </span>
          </span>
          <span className="max-w-16 truncate text-xs text-foreground">
            ______
          </span>
        </button>
      ))}
    </div>
  );
}
