import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import Navigation from "@/components/navigation/navigation"
import UserProfile from "@/components/profile/user-profile"

export default async function ProfilePage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: userData } = await supabase.from("users").select("*").eq("id", user.id).single()

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <UserProfile user={user} userData={userData} />
    </main>
  )
}
