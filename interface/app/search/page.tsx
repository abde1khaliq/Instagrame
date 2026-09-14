import SearchComponent from "@/components/Search/SearchComponent";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function SearchPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session_token")?.value;

  if (!token) {
    redirect("/login");
  }

  return <SearchComponent />;
}
