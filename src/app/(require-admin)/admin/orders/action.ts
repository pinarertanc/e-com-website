"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/prisma/db";
import { OrderStatus, ShippingStatus } from "@/types/order";
import { requireAdmin } from "@/lib/auth0-utils";

export async function updateOrderStatus(orderId: string, status: OrderStatus) {

  await requireAdmin();

  if (!Object.values(OrderStatus).includes(status)) {
    throw new Error("Invalid order status");
  }

  await db.orm.orders
  .where({ _id: orderId })
  .update({
    status,
    updatedAt: new Date(),
  });

  revalidatePath("/admin/orders");
  revalidatePath("/user/orders");
}

export async function updateShippingStatus(
  orderId: string,
  shippingStatus: ShippingStatus,
) {
  if (!Object.values(ShippingStatus).includes(shippingStatus)) {
    throw new Error("Invalid shipping status");
  }

  await db.orm.orders
  .where({ _id: orderId })
  .update({
    shippingStatus,
    updatedAt: new Date(),
  });

  revalidatePath("/admin/orders");
  revalidatePath("/user/orders");
}