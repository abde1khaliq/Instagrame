"use client"

import { useEffect, useState } from "react";

const suggestions = [{ name: "_______", note: "Followed by ______" }];

const footerLinks = [
  "About",
  "Help",
  "Press",
  "API",
  "Jobs",
  "Privacy",
  "Terms",
  "Locations",
  "Language",
  "Meta Verified",
];

export function SuggestionsPanel() {
  const [username, setUsername] = useState();
  const [fullName, setFullName] = useState();

  useEffect(() => {
    async function GetUserData() {
      let Userresponse = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users/me`,
        {
          method: "GET",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
        },
      );

      let Profileresponse = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/profiles/me`,
        {
          method: "GET",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
        },
      );

      if (Userresponse.ok) {
        const data = await Userresponse.json();
        console.log(data);
        setUsername(data.username);
        setFullName(data.full_name);
      }

      if (Profileresponse.ok) {
        const data = await Profileresponse.json();
        console.log(data);
      }
    }
    GetUserData();
  });
  return (
    <aside className="hidden w-80 shrink-0 flex-col gap-4 pt-6 lg:flex">
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-full bg-muted">
          <svg
            viewBox="0 0 24 24"
            className="size-6 text-muted-foreground"
            fill="currentColor"
          >
            <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5Z" />
          </svg>
        </span>
        <div className="flex flex-col">
          <p className="text-sm font-semibold text-foreground">{username}</p>
          <p className="text-sm text-muted-foreground truncate max-w-50">{fullName}</p>
        </div>
        <button className="ml-auto text-xs font-semibold text-link hover:opacity-80">
          Switch
        </button>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-muted-foreground">
          Suggested for you
        </h2>
        <button className="text-xs font-semibold text-foreground hover:opacity-80">
          See all
        </button>
      </div>
      <ul className="flex flex-col gap-3">
        {suggestions.map((s) => (
          <li key={s.name} className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-full bg-muted">
              <svg
                viewBox="0 0 24 24"
                className="size-6 text-muted-foreground"
                fill="currentColor"
              >
                <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5Z" />
              </svg>
            </span>
            <div className="flex min-w-0 flex-col">
              <p className="truncate text-sm font-semibold text-foreground">
                {s.name}
              </p>
              <p className="truncate text-xs text-muted-foreground">{s.note}</p>
            </div>
            <button className="ml-auto text-xs font-semibold text-link hover:opacity-80">
              Follow
            </button>
          </li>
        ))}
      </ul>

      <nav className="mt-4 flex max-w-xs flex-wrap gap-x-2 gap-y-1 text-xs text-muted-foreground/70">
        {footerLinks.map((l) => (
          <a key={l} href="#" className="hover:underline">
            {l} ·
          </a>
        ))}
      </nav>
      <p className="text-xs text-muted-foreground/70">
        © 2026 INSTAGRAME FROM META
      </p>
    </aside>
  );
}
