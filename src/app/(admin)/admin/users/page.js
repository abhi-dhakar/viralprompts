import { getPaginatedUsers } from "@/lib/actions/admin.actions";
import UsersTable from "@/components/admin/UsersTable";

export default async function ManageUsersPage({ searchParams }) {
  const page = Number(searchParams.page) || 1;
  const { users, totalPages } = await getPaginatedUsers({ page });

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold">Manage Users</h1>
        <p className="mt-1 text-muted-foreground">
          View and manage all registered users on the platform.
        </p>
      </div>

      <UsersTable
        initialUsers={users}
        totalPages={totalPages}
        currentPage={page}
      />
    </div>
  );
}
