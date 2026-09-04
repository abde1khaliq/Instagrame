import HomeComponent from "@/components/HomePage";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Index() {
  const cookieStore = await cookies()
  const token = cookieStore.get('session_token')?.value;

  if (!token) {
    redirect('/login');
  }

  return <HomeComponent/>;
}