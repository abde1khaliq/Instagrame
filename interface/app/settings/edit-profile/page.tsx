import SettingsComponent from "@/components/Settings/SettingsComponent";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function EditProfilePage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session_token")?.value;

  if (!token) {
    redirect("/login");
  }

  return <SettingsComponent />;
}
