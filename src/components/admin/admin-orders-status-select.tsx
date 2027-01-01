"use client";

import { useTransition } from "react";
import {
  updateOrderStatus,
  updateShippingStatus,
} from "@/app/(require-admin)/admin/orders/action";
import {
  ORDER_STATUS_OPTIONS,
  SHIPPING_STATUS_OPTIONS,
  type OrderStatus,
  type ShippingStatus,
} from "@/types/order";

export function OrderStatusSelect({
  orderId,
  currentStatus,
}: {
  orderId: string;
  currentStatus: OrderStatus;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <select
      aria-label="Order status"
      value={currentStatus}
      disabled={isPending}
      onChange={(e) => {
        const nextStatus = e.target.value as OrderStatus;
        startTransition(async () => {
          await updateOrderStatus(orderId, nextStatus);
        });
      }}
      className="h-8 rounded-md border border-input bg-background px-2 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
    >
      {ORDER_STATUS_OPTIONS.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export function ShippingStatusSelect({
  orderId,
  currentStatus,
}: {
  orderId: string;
  currentStatus: ShippingStatus;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <select
      aria-label="Shipping status"
      value={currentStatus}
      disabled={isPending}
      onChange={(e) => {
        const nextStatus = e.target.value as ShippingStatus;
        startTransition(async () => {
          await updateShippingStatus(orderId, nextStatus);
        });
      }}
      className="h-8 rounded-md border border-input bg-background px-2 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
    >
      {SHIPPING_STATUS_OPTIONS.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}