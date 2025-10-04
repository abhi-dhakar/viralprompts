// Server component
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import SubmitForm from "@/components/SubmitForm";

export default async function SubmitPage() {
  const session = await getServerSession(authOptions);

  // Only admins can access
  if (session?.user?.role !== "admin") {
    redirect("/"); // redirect non-admin users
  }

  // Render the client-side form
  return <SubmitForm />;
}
