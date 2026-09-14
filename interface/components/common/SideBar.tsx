"use client";

import { useState } from "react";
import {
  Home,
  Clapperboard,
  Send,
  Search,
  Heart,
  SquarePlus,
  CircleUser,
  Menu,
  LayoutGrid,
  Camera,
} from "lucide-react";
import Link from "next/link";

const navItems = [
  { icon: Home, label: "Home", link: "/" },
  { icon: Search, label: "Search", link: "/search" },
  { icon: Clapperboard, label: "Reels", link: "/" },
  { icon: Send, label: "Messages", link: "/", badge: 1 },
  { icon: Heart, label: "Notifications", link: "/" },
  { icon: SquarePlus, label: "Create", link: "/" },
  { icon: CircleUser, label: "Profile", link: "/profile" },
];

export function Sidebar() {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className={`fixed inset-y-0 left-0 z-50 flex flex-col overflow-hidden bg-background px-2 py-4 transition-[width] duration-200 ease-out ${
        expanded ? "w-64" : "w-16"
      }`}
    >
      <button className="mb-10 flex h-12 w-12 shrink-0 items-center justify-center text-foreground">
        <Camera className="size-6" strokeWidth={1.5} />
      </button>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map(({ icon: Icon, label, badge, link }) => (
          <Link
            href={link}
            key={label}
            aria-label={label}
            className="relative flex h-12 items-center gap-4 rounded-md px-3 text-foreground transition-colors hover:bg-accent"
          >
            <span className="relative flex size-6 shrink-0 items-center justify-center">
              <Icon className="size-6" strokeWidth={1.5} />
              {badge ? (
                <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
                  {badge}
                </span>
              ) : null}
            </span>
            <span
              className={`whitespace-nowrap text-sm transition-opacity duration-150 ${
                expanded ? "opacity-100 delay-100" : "opacity-0"
              }`}
            >
              {label}
            </span>
          </Link>
        ))}
      </nav>

      <div className="flex flex-col gap-1">
        <button
          aria-label="More"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent"
        >
          <Menu className="size-6" strokeWidth={1.5} />
        </button>
        <button
          aria-label="Also from Meta"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent"
        >
          <LayoutGrid className="size-6" strokeWidth={1.5} />
        </button>
      </div>
    </aside>
  );
}