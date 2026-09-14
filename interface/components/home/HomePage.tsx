import { StoryRail } from "@/components/home/StoryRail";
import { FeedPost } from "@/components/home/FeedPost";
import { SuggestionsPanel } from "@/components/home/SuggestionsPanel";
import { Sidebar } from "../common/SideBar";

const HomePageComponent = () => {
  return (
    <div className="dark min-h-screen bg-background">
      <Sidebar />
      <main className="ml-16 flex min-h-screen justify-center gap-16 px-6">
        <div className="w-full max-w-lg">
          <StoryRail />
          <FeedPost />
        </div>
        <SuggestionsPanel />
      </main>
      {/* <MessagesPill /> */}
    </div>
  );
};

export default HomePageComponent;
