import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  OrderStatusSelect,
  ShippingStatusSelect,
} from "@/components/admin/admin-orders-status-select";
import { BodyText, MutedText } from "@/components/typography";
import { db } from "@/prisma/db";
import { Currency, formatPrice, isCurrency } from "@/types/currency";
import type { OrderStatus, ShippingStatus } from "@/types/order";

export async function AdminOrdersTable() {
  const orders = await db.orm.orders
    .include("user")
    .include("orderItems")
    .all();

  if (orders.length === 0) {
    return (
      <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 px-6 py-12 text-center">
        <BodyText>No orders yet</BodyText>
        <MutedText className="mt-1 text-sm">
          Customer orders will appear here once a purchase is completed.
        </MutedText>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Items</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Address</TableHead>
            <TableHead>Payment Status</TableHead>
            <TableHead>Shipping Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => {
            const totalCents = order.orderItems.reduce(
              (sum, item) => sum + item.priceCents * item.quantity,
              0,
            );
            const rawCurrency = order.orderItems[0]?.currency ?? "";
            const currency = isCurrency(rawCurrency)
              ? rawCurrency
              : Currency.TRY;
            const customerName = [order.user?.firstName, order.user?.lastName]
              .filter(Boolean)
              .join(" ");

            return (
              <TableRow key={order._id}>
                <TableCell>
                  <div className="font-mono text-xs font-medium">
                    #{order._id.slice(-6)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(order.createdAt).toLocaleDateString("en-GB")}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="font-medium">
                    {customerName || "Customer"}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {order.user?.email ?? order.userId}
                  </div>
                </TableCell>
                <TableCell>
                  <ul className="space-y-1 text-xs">
                    {order.orderItems.map((item) => (
                      <li key={item._id}>
                        {item.quantity}x Item (#{item.productId.slice(-6)})
                      </li>
                    ))}
                  </ul>
                </TableCell>
                <TableCell className="font-medium">
                  {formatPrice(totalCents, currency)}
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  <div>{order.address.line1}</div>
                  <div>
                    {order.address.city}, {order.address.postalCode}
                  </div>
                  <div>{order.address.country}</div>
                </TableCell>
                <TableCell>
                  <OrderStatusSelect
                    orderId={order._id}
                    currentStatus={order.status as OrderStatus}
                  />
                </TableCell>
                <TableCell>
                  <ShippingStatusSelect
                    orderId={order._id}
                    currentStatus={order.shippingStatus as ShippingStatus}
                  />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}