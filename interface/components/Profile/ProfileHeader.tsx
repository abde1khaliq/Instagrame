"use client";

import { Settings } from "lucide-react";
import { useEffect, useState } from "react";

interface ProfileHeaderProps {
  onEditProfile?: () => void;
}

export function ProfileHeader({ onEditProfile }: ProfileHeaderProps) {
  const [username, setUsername] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [bio, setBio] = useState<string>("");

  useEffect(() => {
    async function GetUserData() {
      try {
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "";
        const [Userresponse, Profileresponse] = await Promise.all([
          fetch(`${backendUrl}/api/users/me`, {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
          }),
          fetch(`${backendUrl}/api/profiles/me`, {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
          }),
        ]);

        if (Userresponse.ok) {
          const data = await Userresponse.json();
          setUsername(data.username || "");
          setFullName(data.full_name || "");
        }

        if (Profileresponse.ok) {
          const data = await Profileresponse.json();
          setBio(data.bio || "");
        }
      } catch (err) {
        console.error("Failed to fetch user or profile data", err);
      }
    }
    GetUserData();
  }, []);

  return (
    <header className="flex flex-col gap-6">
      <div className="flex items-start gap-8">
        <div className="relative">
          <div className="flex size-36 items-center justify-center rounded-full bg-muted">
            <span className="flex size-12 items-center justify-center rounded-full bg-muted-foreground/30">
              <svg
                viewBox="0 0 24 24"
                className="size-7 text-background"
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
          </div>
          <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-lg bg-muted px-2 py-1 text-xs text-muted-foreground">
            Note...
          </span>
        </div>

        {/* Identity */}
        <div className="flex flex-col gap-2 pt-2">
          <div className="flex items-center gap-4">
            <h1 className="text-xl text-foreground">{username}</h1>
            <button
              type="button"
              onClick={onEditProfile}
              aria-label="Settings"
              className="text-foreground transition-colors hover:text-muted-foreground"
            >
              <Settings className="size-5" strokeWidth={1.5} />
            </button>
          </div>
          <p className="text-base text-foreground">{fullName}</p>
          <div className="flex items-center gap-8 text-base">
            <span className="text-muted-foreground">
              <strong className="font-semibold text-foreground">0</strong> posts
            </span>
            <span className="text-muted-foreground">
              <strong className="font-semibold text-foreground">0</strong>{" "}
              followers
            </span>
            <span className="text-muted-foreground">
              <strong className="font-semibold text-foreground">0</strong>{" "}
              following
            </span>
          </div>
          <p className="mt-2 text-sm text-foreground">{bio || "No bio yet."}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onEditProfile}
          className="flex-1 rounded-lg bg-surface-raised py-2 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
        >
          Edit profile
        </button>
        <button
          type="button"
          className="flex-1 rounded-lg bg-surface-raised py-2 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
        >
          View archive
        </button>
      </div>
    </header>
  );
}
