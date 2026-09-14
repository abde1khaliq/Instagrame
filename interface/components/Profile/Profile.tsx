"use client";

import { ProfileFooter } from "./ProfileFooter";
import { ProfileHeader } from "./ProfileHeader";
import { ProfileTabs } from "./ProfileTabs";
import { Sidebar } from "../common/SideBar";
import { StoryHighlights } from "./StoryHighlights";

const ProfileComponent = () => {
  return (
    <div className="dark min-h-screen bg-background">
      <Sidebar />
      <main className="ml-16 flex min-h-screen flex-col px-6 pt-10">
        <div className="mx-auto w-full max-w-2xl flex-1">
          <ProfileHeader />
          <StoryHighlights />
          <ProfileTabs />
        </div>
        <ProfileFooter />
      </main>
    </div>
  );
};

export default ProfileComponent;
