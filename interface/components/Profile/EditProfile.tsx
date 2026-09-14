"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Check, AlertCircle, Loader2 } from "lucide-react";

interface EditProfileProps {
  onBack?: () => void;
  onProfileUpdated?: () => void;
}

export function EditProfile({ onBack, onProfileUpdated }: EditProfileProps) {
  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [bio, setBio] = useState("");
  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setErrorMessage("");
      try {
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "";
        const [userRes, profileRes] = await Promise.all([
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

        if (userRes.ok) {
          const userData = await userRes.json();
          setUsername(userData.username || "");
          setFullName(userData.full_name || "");
          setEmail(userData.email || "");
        }

        if (profileRes.ok) {
          const profileData = await profileRes.json();
          setBio(profileData.bio || "");
        }
      } catch (err) {
        setErrorMessage("Failed to load profile data. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSuccessMessage("");
    setErrorMessage("");

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "";

    try {
      // 1. Update user details (username, full_name)
      const userRes = await fetch(`${backendUrl}/api/users/me`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username.trim(),
          full_name: fullName.trim(),
        }),
      });

      if (!userRes.ok) {
        const errorData = await userRes.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to update user details");
      }

      // 2. Update profile details (bio)
      const profileRes = await fetch(`${backendUrl}/api/profiles/me`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bio: bio.trim(),
        }),
      });

      if (!profileRes.ok) {
        const errorData = await profileRes.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to update profile details");
      }

      setSuccessMessage("Profile saved successfully.");
      if (onProfileUpdated) {
        onProfileUpdated();
      }
    } catch (err: any) {
      setErrorMessage(err.message || "An error occurred while saving profile.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="size-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl py-6">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              aria-label="Back to profile"
              className="rounded-full p-1 text-foreground transition-colors hover:bg-accent"
            >
              <ArrowLeft className="size-5" />
            </button>
          )}
          <h1 className="text-2xl font-bold text-foreground">Edit profile</h1>
        </div>
      </div>

      {/* Notifications */}
      {successMessage && (
        <div className="mb-6 flex items-center gap-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 text-sm text-emerald-400">
          <Check className="size-4 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="mb-6 flex items-center gap-2 rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive">
          <AlertCircle className="size-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Profile summary card */}
      <div className="mb-8 flex items-center justify-between rounded-xl bg-surface-raised p-4">
        <div className="flex items-center gap-4">
          <div className="flex size-14 items-center justify-center rounded-full bg-muted">
            <svg
              viewBox="0 0 24 24"
              className="size-6 text-background"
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
          </div>
          <div>
            <p className="font-semibold text-foreground">{username || "username"}</p>
            <p className="text-sm text-muted-foreground">{fullName || "Your name"}</p>
          </div>
        </div>
        <button
          type="button"
          className="rounded-lg bg-link/10 px-4 py-2 text-sm font-semibold text-link transition-colors hover:bg-link/20"
        >
          Change photo
        </button>
      </div>

      {/* Edit Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Full Name */}
        <div className="flex flex-col gap-2">
          <label htmlFor="fullName" className="text-sm font-semibold text-foreground">
            Name
          </label>
          <input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Name"
            className="w-full rounded-lg border border-border bg-input px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-link focus:outline-none"
          />
          <span className="text-xs text-muted-foreground">
            Help people discover your account by using the name you're known by.
          </span>
        </div>

        {/* Username */}
        <div className="flex flex-col gap-2">
          <label htmlFor="username" className="text-sm font-semibold text-foreground">
            Username
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            required
            className="w-full rounded-lg border border-border bg-input px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-link focus:outline-none"
          />
          <span className="text-xs text-muted-foreground">
            In most cases, you'll be able to change your username.
          </span>
        </div>

        {/* Bio */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label htmlFor="bio" className="text-sm font-semibold text-foreground">
              Bio
            </label>
            <span className="text-xs text-muted-foreground">
              {bio.length} / 150
            </span>
          </div>
          <textarea
            id="bio"
            rows={3}
            maxLength={150}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Bio"
            className="w-full resize-none rounded-lg border border-border bg-input px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-link focus:outline-none"
          />
        </div>

        {/* Email (read-only info) */}
        {email && (
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-semibold text-foreground">
              Email
            </label>
            <input
              id="email"
              type="text"
              value={email}
              disabled
              className="w-full rounded-lg border border-border bg-input/50 px-4 py-2.5 text-muted-foreground cursor-not-allowed"
            />
          </div>
        )}

        {/* Actions */}
        <div className="mt-4 flex items-center justify-end gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              disabled={saving}
              className="rounded-lg bg-surface-raised px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent disabled:opacity-50"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-lg bg-home-primary px-8 py-2.5 text-sm font-semibold text-home-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {saving && <Loader2 className="size-4 animate-spin" />}
            <span>{saving ? "Saving..." : "Submit"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
