"use client";

import { Sidebar } from "../common/SideBar";
import { ProfileFooter } from "../Profile/ProfileFooter";
import { EditProfile } from "../Profile/EditProfile";
import { User, Shield, Bell, Lock } from "lucide-react";
import { useRouter } from "next/navigation";

const settingsNav = [
  { id: "edit-profile", label: "Edit profile", icon: User, active: true },
  { id: "notifications", label: "Notifications", icon: Bell, active: false },
  { id: "privacy", label: "Account privacy", icon: Lock, active: false },
  { id: "security", label: "Security", icon: Shield, active: false },
];

export default function SettingsComponent() {
  const router = useRouter();

  return (
    <div className="dark min-h-screen bg-background">
      <Sidebar />
      <main className="ml-16 flex min-h-screen flex-col px-6 pt-10">
        <div className="mx-auto flex w-full max-w-4xl flex-1 gap-8">
          {/* Settings sidebar */}
          <aside className="hidden w-64 shrink-0 md:block">
            <h2 className="mb-6 text-xl font-bold text-foreground">Settings</h2>
            <nav className="flex flex-col gap-1">
              {settingsNav.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    disabled={!item.active}
                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                      item.active
                        ? "bg-surface-raised font-semibold text-foreground"
                        : "text-muted-foreground hover:bg-surface-raised/50"
                    }`}
                  >
                    <Icon className="size-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Settings content */}
          <div className="flex-1">
            <EditProfile
              onBack={() => router.push("/profile")}
              onProfileUpdated={() => router.push("/profile")}
            />
          </div>
        </div>
        <ProfileFooter />
      </main>
    </div>
  );
}
