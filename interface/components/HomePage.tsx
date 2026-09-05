import {
  Heart,
  Home,
  Menu,
  MessageCircle,
  PlusSquare,
  Search,
  Send,
  Tv,
  UserCircle,
  MoreHorizontal,
  Bookmark,
  Smile,
} from "lucide-react";
import { InstagramLogo } from "@/components/InstagramLogo";
import Link from "next/link";

const STORIES = [
  { id: "add", username: "Your story", isAdd: true },
  { id: "1", username: "nouran_a...", hasStory: true },
  { id: "2", username: "eyaaddd__", hasStory: true },
  { id: "3", username: "malakk.za...", hasStory: true },
  { id: "4", username: "amr__ma...", hasStory: true },
  { id: "5", username: "omvr_cap...", hasStory: true },
  { id: "6", username: "xx___el3l...", hasStory: true, isLive: true },
];

const POSTS = [
  {
    id: "p1",
    username: "eyaaddd__",
    time: "2h",
    likes: "1,234",
    caption: "Weekend vibes ✨",
    comments: "56",
  },
  {
    id: "p2",
    username: "malakk.za...",
    time: "5h",
    likes: "892",
    caption: "Sunset moments",
    comments: "23",
  },
];

const SUGGESTIONS = [
  { username: "قِرش 🍒", followedBy: "jana_islam34", avatar: "QC" },
  { username: "__youssefkassem__", followedBy: "fahd_shahin1 +", avatar: "YK" },
  { username: "Suzu", followedBy: "alimohamed0_", avatar: "SZ" },
  { username: "Rahaf mohamed", followedBy: "jana_islam34", avatar: "RM" },
];

const FOOTER_LINKS = [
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

function NavItem({
  icon: Icon,
  label,
  active,
  badge,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active?: boolean;
  badge?: number;
}) {
  return (
    <Link
      href="/"
      className={`group flex items-center gap-4 rounded-lg px-3 py-3 transition-colors md:px-4 ${
        active ? "font-semibold" : "font-normal"
      } hover:bg-home-surface`}
    >
      <div className="relative">
        <Icon className="h-7 w-7 text-home-foreground" />
        {badge ? (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
            {badge}
          </span>
        ) : null}
      </div>
      <span className="hidden text-base text-home-foreground md:block">{label}</span>
    </Link>
  );
}

function StoryAvatar({
  username,
  hasStory,
  isAdd,
  isLive,
}: {
  username: string;
  hasStory?: boolean;
  isAdd?: boolean;
  isLive?: boolean;
}) {
  return (
    <button type="button" className="flex flex-col items-center gap-1.5 min-w-[72px]">
      <div
        className={`relative flex h-16 w-16 items-center justify-center rounded-full ${
          hasStory
            ? "bg-gradient-to-tr from-[#FFD600] via-[#FF0100] to-[#D800B9] p-[2px]"
            : isAdd
            ? "bg-home-border p-[2px]"
            : "bg-home-border p-[2px]"
        }`}
      >
        <div className="flex h-full w-full items-center justify-center rounded-full bg-home-background">
          <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-gradient-to-br from-home-surface-hover to-home-surface text-sm font-bold text-home-foreground">
            {username.slice(0, 2).toUpperCase()}
          </div>
        </div>
        {isAdd ? (
          <div className="absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-home-primary text-home-primary-foreground">
            <PlusSquare className="h-3.5 w-3.5" />
          </div>
        ) : null}
        {isLive ? (
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded bg-gradient-to-r from-[#FF0100] to-[#D800B9] px-1.5 py-0.5 text-[9px] font-bold text-white">
            LIVE
          </span>
        ) : null}
      </div>
      <span className="max-w-[72px] truncate text-xs text-home-foreground">{username}</span>
    </button>
  );
}

function PostCard({
  username,
  time,
  likes,
  caption,
  comments,
}: {
  username: string;
  time: string;
  likes: string;
  caption: string;
  comments: string;
}) {
  return (
    <article className="border-b border-home-border pb-4">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#FFD600] via-[#FF0100] to-[#D800B9] p-[2px]">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-home-background">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-home-surface text-[10px] font-bold text-home-foreground">
                {username.slice(0, 2).toUpperCase()}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-home-foreground">{username}</span>
            <span className="text-sm text-home-muted">• {time}</span>
          </div>
        </div>
        <button type="button" aria-label="More options" className="text-home-foreground hover:text-home-muted">
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </div>

      {/* Image placeholder */}
      <div className="relative aspect-[4/5] w-full bg-home-surface">
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-home-muted">
          <InstagramLogo className="h-16 w-16 opacity-20" />
          <p className="text-sm font-medium">Image placeholder</p>
        </div>
      </div>

      <div className="px-4 pt-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button type="button" aria-label="Like" className="text-home-foreground hover:text-home-muted">
              <Heart className="h-6 w-6" />
            </button>
            <button type="button" aria-label="Comment" className="text-home-foreground hover:text-home-muted">
              <MessageCircle className="h-6 w-6" />
            </button>
            <button type="button" aria-label="Share" className="text-home-foreground hover:text-home-muted">
              <Send className="h-6 w-6" />
            </button>
          </div>
          <button type="button" aria-label="Save" className="text-home-foreground hover:text-home-muted">
            <Bookmark className="h-6 w-6" />
          </button>
        </div>

        <p className="mt-2 text-sm font-semibold text-home-foreground">{likes} likes</p>
        <p className="mt-1 text-sm text-home-foreground">
          <span className="font-semibold">{username}</span>{" "}
          <span className="text-home-muted">{caption}</span>
        </p>
        <button type="button" className="mt-1 text-sm text-home-muted hover:text-home-foreground">
          View all {comments} comments
        </button>
        <div className="mt-2 flex items-center gap-2">
          <Smile className="h-4 w-4 text-home-muted" />
          <input
            type="text"
            placeholder="Add a comment..."
            className="flex-1 bg-transparent text-sm text-home-foreground placeholder:text-home-muted outline-none"
          />
          <button type="button" className="text-sm font-semibold text-home-primary hover:text-home-primary-foreground">
            Post
          </button>
        </div>
      </div>
    </article>
  );
}

function SuggestedUser({
  username,
  followedBy,
  avatar,
}: {
  username: string;
  followedBy: string;
  avatar: string;
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-home-surface text-xs font-bold text-home-foreground">
          {avatar}
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-home-foreground">{username}</span>
          <span className="text-xs text-home-muted">Followed by {followedBy}</span>
        </div>
      </div>
      <button type="button" className="text-xs font-semibold text-home-primary hover:text-home-foreground">
        Follow
      </button>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="fixed bottom-0 left-0 z-20 w-full border-t border-home-border bg-home-background md:top-0 md:h-screen md:w-16 md:border-r md:border-t-0 lg:w-64">
      <div className="flex h-16 items-center justify-around px-2 md:h-full md:flex-col md:items-start md:justify-start md:px-3 md:py-6 lg:px-6">
        <Link href="/" className="hidden md:mb-6 md:block lg:mb-8">
          <InstagramLogo className="h-8 w-8 lg:h-10 lg:w-10" />
        </Link>

        <nav className="flex w-full items-center justify-around md:flex-col md:gap-1">
          <NavItem icon={Home} label="Home" active />
          <NavItem icon={Search} label="Search" />
          <NavItem icon={Tv} label="Reels" />
          <NavItem icon={Send} label="Messages" badge={6} />
          <NavItem icon={Heart} label="Notifications" />
          <NavItem icon={PlusSquare} label="Create" />
          <NavItem icon={UserCircle} label="Profile" />
        </nav>

        <div className="hidden md:mt-auto md:block md:w-full">
          <NavItem icon={Menu} label="More" />
        </div>
      </div>
    </aside>
  );
}

function RightSidebar() {
  return (
    <aside className="fixed right-0 top-0 hidden h-screen w-80 border-l border-home-border bg-home-background px-6 py-10 lg:block">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-home-surface text-xs font-bold text-home-foreground">
            AA
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-home-foreground">abde1khaliq_</span>
            <span className="text-xs text-home-muted">أحمد</span>
          </div>
        </div>
        <button type="button" className="text-xs font-semibold text-home-primary hover:text-home-foreground">
          Switch
        </button>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <span className="text-sm font-semibold text-home-muted">Suggested for you</span>
        <button type="button" className="text-xs font-semibold text-home-foreground hover:text-home-muted">
          See all
        </button>
      </div>

      <div className="mt-2">
        {SUGGESTIONS.map((s) => (
          <SuggestedUser key={s.username} {...s} />
        ))}
      </div>

      <footer className="mt-8">
        <nav className="flex flex-wrap gap-x-2 gap-y-1">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="text-xs text-home-muted hover:text-home-foreground"
            >
              {link}
            </a>
          ))}
        </nav>
        <p className="mt-4 text-xs text-home-muted">© 2026 INSTAGRAM FROM META</p>
      </footer>
    </aside>
  );
}

function MessagesFab() {
  return (
    <button
      type="button"
      className="fixed bottom-20 right-4 z-30 flex items-center gap-2 rounded-full bg-home-surface px-4 py-2.5 shadow-lg transition-colors hover:bg-home-surface-hover md:bottom-6 md:right-6"
    >
      <div className="relative">
        <Send className="h-5 w-5 text-home-foreground" />
        <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
          6
        </span>
      </div>
      <span className="text-sm font-semibold text-home-foreground">Messages</span>
      <div className="flex -space-x-2">
        <div className="h-6 w-6 rounded-full bg-home-border" />
        <div className="h-6 w-6 rounded-full bg-home-muted" />
        <div className="h-6 w-6 rounded-full bg-home-border" />
      </div>
    </button>
  );
}

const HomePage = () => {
  return (
    <div className="min-h-screen bg-home-background pb-16 md:pb-0">
      <Sidebar />
      <RightSidebar />

      <main className="md:ml-16 lg:mr-80 lg:ml-64">
        <div className="mx-auto max-w-[470px] pt-6">
          {/* Stories */}
          <div className="flex gap-4 overflow-x-auto px-4 pb-4 scrollbar-hide">
            {STORIES.map((story) => (
              <StoryAvatar key={story.id} {...story} />
            ))}
          </div>

          {/* Feed */}
          <div className="mt-2">
            {POSTS.map((post) => (
              <PostCard key={post.id} {...post} />
            ))}
          </div>
        </div>
      </main>

      <MessagesFab />
    </div>
  );
}

export default HomePage;