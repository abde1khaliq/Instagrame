import {
  Heart,
  MessageCircle,
  RefreshCw,
  Send,
  Bookmark,
  MoreHorizontal,
} from "lucide-react";

export function FeedPost() {
  return (
    <article className="flex flex-col gap-3 border-b border-border pb-6">
      {/* Post header */}
      <div className="flex items-center gap-3">
        <span className="rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600 p-[2px]">
          <span className="flex size-8 items-center justify-center overflow-hidden rounded-full border-2 border-background bg-muted">
            {/* <img
              className="size-full object-cover"
              loading="lazy"
            /> */}
          </span>
        </span>
        <div className="flex flex-col">
          <p className="text-sm font-semibold text-foreground">
            _________
            <span className="font-normal text-muted-foreground">• ___</span>
          </p>
          <p className="text-xs text-muted-foreground">Location</p>
        </div>
        <button aria-label="More options" className="ml-auto text-foreground">
          <MoreHorizontal className="size-5" />
        </button>
      </div>

      {/* Post image */}
      <div className="relative overflow-hidden rounded-md border border-border">
        <img
          //   src={postImage}
          className="w-full object-cover"
          width={768}
          height={1024}
        />
        <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
          <span className="size-1.5 rounded-full bg-link" />
          <span className="size-1.5 rounded-full bg-muted-foreground/50" />
          <span className="size-1.5 rounded-full bg-muted-foreground/50" />
          <span className="size-1.5 rounded-full bg-muted-foreground/50" />
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <button
          className="flex items-center gap-1.5 text-foreground transition-colors hover:text-muted-foreground"
          aria-label="Like"
        >
          <Heart className="size-6" strokeWidth={1.5} />
          <span className="text-sm">0</span>
        </button>
        <button
          className="flex items-center gap-1.5 text-foreground transition-colors hover:text-muted-foreground"
          aria-label="Comment"
        >
          <MessageCircle className="size-6 -scale-x-100" strokeWidth={1.5} />
          <span className="text-sm">0</span>
        </button>
        <button
          className="flex items-center gap-1.5 text-foreground transition-colors hover:text-muted-foreground"
          aria-label="Repost"
        >
          <RefreshCw className="size-6" strokeWidth={1.5} />
          <span className="text-sm">0</span>
        </button>
        <button
          className="text-foreground transition-colors hover:text-muted-foreground"
          aria-label="Share"
        >
          <Send className="size-6" strokeWidth={1.5} />
        </button>
        <button
          className="ml-auto text-foreground transition-colors hover:text-muted-foreground"
          aria-label="Save"
        >
          <Bookmark className="size-6" strokeWidth={1.5} />
        </button>
      </div>

      {/* Caption */}
      <p className="text-sm text-foreground">
        <span className="font-semibold">Author Caption</span> _____{" "}
      </p>
      {/* <button className="self-start text-sm text-muted-foreground">more</button> */}
    </article>
  );
}
