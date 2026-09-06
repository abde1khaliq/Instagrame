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
  { icon: Search, label: "Search", link: "/" },
  { icon: Clapperboard, label: "Reels", link: "/" },
  { icon: Send, label: "Messages", link: "/", badge: 6 },
  { icon: Heart, label: "Notifications", link: "/" },
  { icon: SquarePlus, label: "Create", link: "/" },
  { icon: CircleUser, label: "Profile", link: "/" },
];

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-10 flex w-16 flex-col bg-background px-2 py-4">
      <button className="mb-10 flex h-12 items-center justify-center text-foreground">
        <Camera className="size-6" strokeWidth={1.5} />
      </button>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map(({ icon: Icon, label, badge, link }) => (
          <Link
            href={link}
            key={label}
            aria-label={label}
            className="relative flex h-12 items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent"
          >
            <Icon className="size-6" strokeWidth={1.5} />
            {badge ? (
              <span className="absolute right-2.5 top-2 flex size-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
                {badge}
              </span>
            ) : null}
          </Link>
        ))}
      </nav>

      <div className="flex flex-col gap-1">
        <button
          aria-label="More"
          className="flex h-12 items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent"
        >
          <Menu className="size-6" strokeWidth={1.5} />
        </button>
        <button
          aria-label="Also from Meta"
          className="flex h-12 items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent"
        >
          <LayoutGrid className="size-6" strokeWidth={1.5} />
        </button>
      </div>
    </aside>
  );
}
