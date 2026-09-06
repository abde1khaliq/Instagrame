import { useState } from "react";
import { LayoutGrid, Bookmark, RefreshCw, Contact } from "lucide-react";

const tabs = [
  { id: "posts", icon: LayoutGrid, label: "Posts" },
  { id: "saved", icon: Bookmark, label: "Saved" },
  { id: "reposts", icon: RefreshCw, label: "Reposts" },
  { id: "tagged", icon: Contact, label: "Tagged" },
];

export function ProfileTabs() {
  const [active, setActive] = useState("posts");

  return (
    <div>
      <div className="flex justify-center border-t border-border">
        <div className="flex gap-16">
          {tabs.map(({ id, icon: Icon, label }) => {
            const isActive = active === id;
            return (
              <button
                key={id}
                aria-label={label}
                onClick={() => setActive(id)}
                className={`-mt-px flex h-12 items-center border-t transition-colors ${
                  isActive
                    ? "border-foreground text-foreground"
                    : "border-transparent text-icon-dim"
                }`}
              >
                <Icon className="size-6" strokeWidth={1.5} />
              </button>
            );
          })}
        </div>
      </div>

      {active === "posts" ? (
        <div className="flex flex-col items-center gap-4 py-24 text-center">
          <span className="flex size-24 items-center justify-center rounded-full border-2 border-foreground">
            <svg
              viewBox="0 0 24 24"
              className="size-11 text-foreground"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
              />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </span>
          <h2 className="text-2xl font-bold text-foreground">Share Photos</h2>
          <p className="text-sm text-muted-foreground">
            When you share photos, they will appear on your profile.
          </p>
          <button className="text-sm font-semibold text-link hover:opacity-80">
            Share your first photo
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-center py-24 text-sm text-muted-foreground">
          Nothing here yet
        </div>
      )}
    </div>
  );
}
