import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Image from "next/image";
import {
  getPromptsByCurrentUser,
  getSavedPromptsForCurrentUser,
} from "@/lib/actions/prompt.actions";
import ProfileTabs from "@/components/ProfileTabs";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  // If the user is not logged in, redirect them to the homepage.
  // This protects the route.
  if (!session?.user) {
    redirect("/");
  }

  // Fetch both sets of data in parallel for better performance
  const [submittedPrompts, savedPrompts] = await Promise.all([
    getPromptsByCurrentUser(),
    getSavedPromptsForCurrentUser(),
  ]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* User Information Header */}
      <div className="flex flex-col items-center space-y-4 mb-12">
        <div className="relative h-24 w-24">
          <Image
            src={session.user.image || "/default-avatar.png"}
            alt={session.user.name || "User Avatar"}
            fill
            className="rounded-full"
          />
        </div>
        <div className="text-center">
          <h1 className="text-3xl font-bold">{session.user.name}</h1>
          <p className="text-muted-foreground">{session.user.email}</p>
        </div>
      </div>

      {/* Tabbed Content Area */}
      <ProfileTabs
        submittedPrompts={submittedPrompts}
        savedPrompts={savedPrompts}
      />
    </div>
  );
}
