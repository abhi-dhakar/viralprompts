import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PenSquare } from "lucide-react";
import { getPaginatedPrompts } from "@/lib/actions/admin.actions";
import PromptsTable from "@/components/admin/PromptsTable";

export default async function ManagePromptsPage({ searchParams }) {
  const page = Number(searchParams.page) || 1;
  const { prompts, totalPages } = await getPaginatedPrompts({ page });

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Manage Prompts</h1>
          <p className="mt-1 text-muted-foreground">
            A list of all prompts on the platform.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/submit">
            <PenSquare className="mr-2 h-4 w-4" /> Add New Prompt
          </Link>
        </Button>
      </div>

      {/* The table and pagination will be handled by a client component */}
      <PromptsTable
        initialPrompts={prompts}
        totalPages={totalPages}
        currentPage={page}
      />
    </div>
  );
}
