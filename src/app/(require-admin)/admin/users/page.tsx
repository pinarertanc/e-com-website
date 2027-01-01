import { AdminUsersTable } from "@/components/admin/admin-users-table";
import { MutedText, PageTitle } from "@/components/typography";

export const metadata = {
  title: "Users",
};

export default function AdminUsersPage() {
  return (
    <main className="space-y-6 p-6">
      <div className="space-y-1">
        <PageTitle>Users</PageTitle>
        <MutedText>View store customers and admin accounts.</MutedText>
      </div>

      <AdminUsersTable />
    </main>
  );
}