"use client";

import { useState } from "react";
import { ProfileFooter } from "./ProfileFooter";
import { ProfileHeader } from "./ProfileHeader";
import { ProfileTabs } from "./ProfileTabs";
import { Sidebar } from "../common/SideBar";
import { StoryHighlights } from "./StoryHighlights";
import { EditProfile } from "./EditProfile";

const ProfileComponent = () => {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="dark min-h-screen bg-background">
      <Sidebar />
      <main className="ml-16 flex min-h-screen flex-col px-6 pt-10">
        <div className="mx-auto w-full max-w-2xl flex-1">
          {isEditing ? (
            <EditProfile
              onBack={() => setIsEditing(false)}
              onProfileUpdated={() => setIsEditing(false)}
            />
          ) : (
            <>
              <ProfileHeader onEditProfile={() => setIsEditing(true)} />
              <StoryHighlights />
              <ProfileTabs />
            </>
          )}
        </div>
        <ProfileFooter />
      </main>
    </div>
  );
};

export default ProfileComponent;
