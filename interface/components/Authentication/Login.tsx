"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { Roboto } from "next/font/google";
import {
  ChevronDown,
  ChevronRight,
  Infinity as InfinityIcon,
  Settings,
} from "lucide-react";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

type SavedAccount =
  | {
      username?: string;
      name?: string;
    }
  | string;

const subscribeStorage = (callback: () => void) => {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
};

const getOneTapSnapshot = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("one_tap_storage");
};

const getServerSnapshot = (): string | null => null;

const FOOTER_LINKS = [
  "Meta",
  "About",
  "Blog",
  "Jobs",
  "Help",
  "API",
  "Privacy",
  "Terms",
  "Locations",
  "Popular",
  "Instagram Lite",
  "Meta AI",
  "Threads",
  "Contact Uploading & Non-Users",
  "Meta Verified",
];

function InstagramLogo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFD600" />
          <stop offset="50%" stopColor="#FF0100" />
          <stop offset="100%" stopColor="#D800B9" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="6"
        stroke="url(#ig-grad)"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="4.5" stroke="url(#ig-grad)" strokeWidth="2" />
      <circle cx="18" cy="6" r="1.5" fill="url(#ig-grad)" />
    </svg>
  );
}

function ProfileRow({ username }: { username: string }) {
  return (
    <button
      type="button"
      className="group flex w-full items-center justify-between rounded-xl p-2 transition-colors hover:bg-white/5"
    >
      <div className="flex items-center gap-3">
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
          <svg
            className="h-10 w-10 translate-y-1 text-[#8E8E8E]"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </div>
        <span className="text-sm font-semibold text-auth-foreground">
          {username}
        </span>
      </div>
      <ChevronRight className="h-5 w-5 text-auth-muted transition-colors group-hover:text-auth-foreground" />
    </button>
  );
}

function LoginComponent() {
  const [showOtherProfile, setShowOtherProfile] = useState(false);
  const rawStorage = useSyncExternalStore(
    subscribeStorage,
    getOneTapSnapshot,
    getServerSnapshot
  );

  const savedAccounts: SavedAccount[] = (() => {
    if (!rawStorage) return [];
    try {
      const parsed = JSON.parse(rawStorage);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  })();

  const hasSavedAccounts = savedAccounts.length > 0;

  return (
    <div
      className={`flex min-h-screen flex-col bg-auth-background font-sans ${roboto.className}`}
    >
      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Left Side (Illustration & Branding) */}
        <div className="hidden flex-1 flex-col justify-between p-8 lg:flex lg:p-12">
          <InstagramLogo className="h-12 w-12" />

          <div className="my-auto flex flex-col items-center gap-10 px-6 py-8">
            <h1 className="max-w-md text-center text-3xl font-semibold leading-tight text-auth-foreground md:text-4xl">
              See everyday moments from your close friends.
            </h1>
            <div className="relative w-full max-w-[460px] xl:max-w-[500px]">
              <Image
                src="/instagram_login.png"
                alt="Instagram preview"
                width={1646}
                height={1361}
                priority
                className="h-auto w-full object-contain"
              />
            </div>
          </div>

          <div aria-hidden="true" className="h-12 w-12" />
        </div>

        {/* Right Side (Authentication) */}
        <div className="flex w-full flex-col border-t border-white/5 lg:w-[480px] lg:border-l lg:border-t-0 xl:w-[520px]">
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
            <div className="w-full max-w-sm">
              <div className="mb-8 flex items-center justify-between">
                <h2 className="text-base font-semibold text-auth-foreground">
                  Log into Instagram
                </h2>
                <button
                  type="button"
                  aria-label="Settings"
                  className="text-auth-muted transition-colors hover:text-auth-foreground"
                >
                  <Settings className="h-5 w-5" />
                </button>
              </div>

              {hasSavedAccounts && !showOtherProfile ? (
                <>
                  <div className="flex flex-col gap-2">
                    {savedAccounts.map((account, index) => {
                      const username =
                        typeof account === "string"
                          ? account
                          : account.username ||
                            account.name ||
                            `Account ${index + 1}`;
                      return <ProfileRow key={index} username={username} />;
                    })}
                  </div>

                  <div className="mt-8 flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => setShowOtherProfile(true)}
                      className="w-full rounded-full bg-white/10 py-3 text-sm font-semibold text-auth-foreground transition-colors hover:bg-white/15"
                    >
                      Use another profile
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    className="w-full rounded-full bg-auth-primary py-3 text-sm font-semibold text-auth-primary-foreground transition-opacity hover:opacity-90 active:opacity-80"
                  >
                    Sign in
                  </button>
                  <Link
                    href="/register"
                    className="w-full rounded-full border border-auth-primary py-3 text-center text-sm font-semibold text-auth-primary transition-colors hover:bg-auth-primary/10"
                  >
                    Create new account
                  </Link>
                  {hasSavedAccounts && showOtherProfile && (
                    <button
                      type="button"
                      onClick={() => setShowOtherProfile(false)}
                      className="pt-2 text-center text-xs font-medium text-auth-muted transition-colors hover:text-auth-foreground"
                    >
                      Back to saved accounts
                    </button>
                  )}
                </div>
              )}

              <div className="mt-10 flex items-center justify-center gap-1.5 text-xs text-auth-muted">
                <InfinityIcon className="h-4 w-4" strokeWidth={2.5} />
                <span className="font-semibold tracking-tight">Meta</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile-only logo */}
      <div className="flex items-center justify-center py-6 lg:hidden">
        <InstagramLogo className="h-10 w-10" />
      </div>

      {/* Global Footer */}
      <footer className="w-full border-t border-white/5 px-6 py-8">
        <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link}
              href="/"
              className="text-xs text-auth-muted transition-colors hover:text-auth-foreground"
            >
              {link}
            </Link>
          ))}
        </nav>
        <div className="mt-4 flex items-center justify-center gap-4 text-xs text-auth-muted">
          <div className="flex items-center gap-1 cursor-pointer transition-colors hover:text-auth-foreground">
            <span>English</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </div>
          <span>© 2026 Instagram from Meta</span>
        </div>
      </footer>
    </div>
  );
}

export default LoginComponent;
