import { getServerSession } from "next-auth";
import { authOptions } from "../../../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import SubmitForm from "@/components/SubmitForm";

export default async function SubmitPage() {
  const session = await getServerSession(authOptions);

  if (session?.user?.role !== "admin") {
    redirect("/");
  }

  // We pass the session down to the form component
  return <SubmitForm session={session} />;
}
