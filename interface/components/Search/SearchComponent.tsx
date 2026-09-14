"use client";

import { useEffect, useState, useMemo } from "react";
import { Sidebar } from "../common/SideBar";
import { ProfileFooter } from "../Profile/ProfileFooter";
import { Search as SearchIcon, X, Loader2, User as UserIcon } from "lucide-react";
import Link from "next/link";

interface UserItem {
  id: number;
  username: string;
  full_name: string;
  email: string;
  profile_id: number;
  created_at?: string;
  updated_at?: string;
}

export default function SearchComponent() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [query, setQuery] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      setError("");
      try {
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "";
        const res = await fetch(`${backendUrl}/api/users`, {
          method: "GET",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await res.json();
        setUsers(Array.isArray(data) ? data : []);
      } catch (err: any) {
        setError(err.message || "An error occurred while fetching users");
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return users;
    }
    return users.filter(
      (user) =>
        user.username.toLowerCase().includes(trimmed) ||
        user.full_name.toLowerCase().includes(trimmed),
    );
  }, [users, query]);

  return (
    <div className="dark min-h-screen bg-background">
      <Sidebar />
      <main className="ml-16 flex min-h-screen flex-col px-6 pt-10">
        <div className="mx-auto w-full max-w-xl flex-1">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Search</h1>
          </div>

          {/* Search bar */}
          <div className="relative mb-6">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
              <SearchIcon className="size-4" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search users by name or username"
              className="w-full rounded-lg border border-border bg-input py-2.5 pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-link focus:outline-none"
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          {/* Results list */}
          <div className="flex flex-col gap-1">
            {loading ? (
              <div className="flex h-64 items-center justify-center">
                <Loader2 className="size-6 animate-spin text-muted-foreground" />
              </div>
            ) : error ? (
              <div className="rounded-lg bg-destructive/10 p-4 text-center text-sm text-destructive">
                <p>{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-2 font-semibold text-link underline"
                >
                  Try again
                </button>
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground">
                <p className="text-base font-medium">No results found</p>
                <p className="text-sm text-muted-foreground">
                  {query
                    ? `No users match "${query}". Try searching for another name or username.`
                    : "No users found in the database."}
                </p>
              </div>
            ) : (
              <div>
                <div className="mb-2 flex items-center justify-between px-2 text-xs font-semibold text-muted-foreground">
                  <span>{query ? "Results" : "All Users"}</span>
                  <span>{filteredUsers.length} {filteredUsers.length === 1 ? "user" : "users"}</span>
                </div>
                <div className="divide-y divide-border/30 rounded-xl bg-surface-raised/40">
                  {filteredUsers.map((user) => (
                    <Link
                      href="/profile"
                      key={user.id}
                      className="flex items-center justify-between gap-4 p-3.5 transition-colors hover:bg-surface-raised"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                          <UserIcon className="size-5 text-muted-foreground" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold text-foreground">
                            {user.username}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {user.full_name}
                          </span>
                        </div>
                      </div>
                      <span className="rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-surface-raised">
                        View
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        <ProfileFooter />
      </main>
    </div>
  );
}
