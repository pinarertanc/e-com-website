
import {
  OrderStatus,
  ShippingStatus,
  ORDER_STATUS_OPTIONS,
  SHIPPING_STATUS_OPTIONS,
  isOrderStatus,
  isShippingStatus,
  formatOrderStatusLabel,
  formatShippingStatusLabel,
} from "./order";

describe("order types & helpers", () => {
  describe("ORDER_STATUS_OPTIONS", () => {
    it("should include all OrderStatus enum values", () => {
      const optionValues = ORDER_STATUS_OPTIONS.map((item) => item.value);
      expect(optionValues).toEqual(Object.values(OrderStatus));
    });
  });

  describe("SHIPPING_STATUS_OPTIONS", () => {
    it("should include all ShippingStatus enum values", () => {
      const optionValues = SHIPPING_STATUS_OPTIONS.map((item) => item.value);
      expect(optionValues).toEqual(Object.values(ShippingStatus));
    });
  });

  describe("isOrderStatus", () => {
    it("returns true for valid OrderStatus values", () => {
      expect(isOrderStatus("PENDING")).toBe(true);
      expect(isOrderStatus("PAID")).toBe(true);
      expect(isOrderStatus("EXPIRED")).toBe(true);
      expect(isOrderStatus("CANCELLED")).toBe(true);
      expect(isOrderStatus("REFUNDED")).toBe(true);
    });

    it("returns false for invalid or lowercase values", () => {
      expect(isOrderStatus("INVALID")).toBe(false);
      expect(isOrderStatus("paid")).toBe(false);
      expect(isOrderStatus("")).toBe(false);
      expect(isOrderStatus("SHIPPED")).toBe(false);
    });
  });

  describe("isShippingStatus", () => {
    it("returns true for valid ShippingStatus values", () => {
      expect(isShippingStatus("NOT_SHIPPED")).toBe(true);
      expect(isShippingStatus("SHIPPED")).toBe(true);
      expect(isShippingStatus("DELIVERED")).toBe(true);
    });

    it("returns false for invalid or lowercase values", () => {
      expect(isShippingStatus("INVALID")).toBe(false);
      expect(isShippingStatus("shipped")).toBe(false);
      expect(isShippingStatus("")).toBe(false);
      expect(isShippingStatus("PAID")).toBe(false);
    });
  });

  describe("formatOrderStatusLabel", () => {
    it("returns the Turkish label for known order statuses", () => {
      expect(formatOrderStatusLabel(OrderStatus.PENDING)).toBe("Beklemede");
      expect(formatOrderStatusLabel(OrderStatus.PAID)).toBe("Ödendi");
      expect(formatOrderStatusLabel(OrderStatus.EXPIRED)).toBe("Süresi Doldu");
      expect(formatOrderStatusLabel(OrderStatus.CANCELLED)).toBe("İptal Edildi");
      expect(formatOrderStatusLabel(OrderStatus.REFUNDED)).toBe("İade Edildi");
    });

    it("falls back to the raw value if status is unknown", () => {
      expect(formatOrderStatusLabel("UNKNOWN_STATUS" as OrderStatus)).toBe(
        "UNKNOWN_STATUS",
      );
    });
  });

  describe("formatShippingStatusLabel", () => {
    it("returns the Turkish label for known shipping statuses", () => {
      expect(formatShippingStatusLabel(ShippingStatus.NOT_SHIPPED)).toBe(
        "Kargolanmadı",
      );
      expect(formatShippingStatusLabel(ShippingStatus.SHIPPED)).toBe("Kargoda");
      expect(formatShippingStatusLabel(ShippingStatus.DELIVERED)).toBe(
        "Teslim Edildi",
      );
    });

    it("falls back to the raw value if shipping status is unknown", () => {
      expect(
        formatShippingStatusLabel("UNKNOWN_SHIPPING" as ShippingStatus),
      ).toBe("UNKNOWN_SHIPPING");
    });
  });
});