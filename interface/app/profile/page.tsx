import ProfileComponent from "@/components/Profile/Profile";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Profile() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session_token")?.value;

  if (!token) {
    redirect('/login');
  }

  return <ProfileComponent />;
}
