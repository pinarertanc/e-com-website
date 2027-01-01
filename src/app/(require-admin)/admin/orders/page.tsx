import { AdminOrdersTable } from "@/components/admin/admin-orders-table";
import { MutedText, PageTitle } from "@/components/typography";

export const metadata = {
  title: "Orders",
};

export default function AdminOrdersPage() {
  return (
    <main className="space-y-6 p-6">
      <div className="space-y-1">
        <PageTitle>Orders</PageTitle>
        <MutedText>
          View and manage customer orders, payment and shipping status.
        </MutedText>
      </div>

      <AdminOrdersTable />
    </main>
  );
}