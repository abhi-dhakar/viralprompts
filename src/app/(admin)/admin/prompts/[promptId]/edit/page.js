import { getPromptById } from "@/lib/actions/admin.actions";
import PromptForm from "@/components/admin/PromptForm";
import { notFound } from "next/navigation";

export default async function EditPromptPage({ params }) {
  const { promptId } = params;
  const prompt = await getPromptById(promptId);

  if (!prompt) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold">Edit Prompt</h1>
        <p className="mt-1 text-muted-foreground">
          Make changes to an existing prompt.
        </p>
      </div>

      {/* Pass the fetched prompt data as initialData to the form */}
      <PromptForm initialData={prompt} />
    </div>
  );
}
