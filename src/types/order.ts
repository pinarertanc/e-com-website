export enum OrderStatus {
  PENDING = "PENDING",
  PAID = "PAID",
  EXPIRED = "EXPIRED",
  CANCELLED = "CANCELLED",
  REFUNDED = "REFUNDED",
}

export enum ShippingStatus {
  NOT_SHIPPED = "NOT_SHIPPED",
  SHIPPED = "SHIPPED",
  DELIVERED = "DELIVERED",
}

export const ORDER_STATUS_OPTIONS: {
  value: OrderStatus;
  label: string;
}[] = [
  { value: OrderStatus.PENDING, label: "Pending" },
  { value: OrderStatus.PAID, label: "Paid" },
  { value: OrderStatus.EXPIRED, label: "Expired" },
  { value: OrderStatus.CANCELLED, label: "Cancelled" },
  { value: OrderStatus.REFUNDED, label: "Refunded" },
];

export const SHIPPING_STATUS_OPTIONS: {
  value: ShippingStatus;
  label: string;
}[] = [
  { value: ShippingStatus.NOT_SHIPPED, label: "Not Shipped" },
  { value: ShippingStatus.SHIPPED, label: "Shipped" },
  { value: ShippingStatus.DELIVERED, label: "Delivered" },
];

export function isOrderStatus(value: string): value is OrderStatus {
  return Object.values(OrderStatus).includes(value as OrderStatus);
}

export function isShippingStatus(value: string): value is ShippingStatus {
  return Object.values(ShippingStatus).includes(value as ShippingStatus);
}

export function formatOrderStatusLabel(status: OrderStatus): string {
  const option = ORDER_STATUS_OPTIONS.find((item) => item.value === status);
  return option?.label ?? status;
}

export function formatShippingStatusLabel(status: ShippingStatus): string {
  const option = SHIPPING_STATUS_OPTIONS.find((item) => item.value === status);
  return option?.label ?? status;
}