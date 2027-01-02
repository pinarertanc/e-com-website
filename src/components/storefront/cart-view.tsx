"use client";

import { CartViewProps } from "@/types/cart";
import { useState, useTransition } from "react";
import { PageTitle, MutedText } from "../typography";
import { Button } from "../ui/button";
import Link from "next/link";
import { CheckoutSummary } from "./checkout-summary";
import { CheckoutProductsTable } from "./checkout-product-table";
import { removeFromCartAction } from "@/app/(storefront)/cart/action";

export function CartView({ initialItems }: CartViewProps) {
  const [items, setItems] = useState(initialItems);
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    initialItems.map((item) => item.id),
  );
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  if (items.length === 0) {
    return (
      <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 px-6 py-12 text-center">
        <PageTitle>Your Cart is Empty</PageTitle>
        <MutedText className="mt-2">
          You don&apos;t have any items in your cart yet.
        </MutedText>
        <Button asChild className="mt-4">
          <Link href="/home">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  const handleToggleSelect = (cartItemId: string) => {
    setSelectedIds((prev) =>
      prev.includes(cartItemId)
        ? prev.filter((id) => id !== cartItemId)
        : [...prev, cartItemId],
    );
  };

  const handleToggleAll = () => {
    if (selectedIds.length === items.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(items.map((item) => item.id));
    }
  };

  const handleRemoveItem = (cartItemId: string) => {
    setRemovingId(cartItemId);
    startTransition(async () => {
      const result = await removeFromCartAction(cartItemId);
      if (result.success) {
        setItems((prev) => prev.filter((item) => item.id !== cartItemId));
        setSelectedIds((prev) => prev.filter((id) => id !== cartItemId));
      }
      setRemovingId(null);
    });
  };

  const selectedItems = items.filter((item) => selectedIds.includes(item.id));

  return (
    <div className="flex flex-col items-start gap-8 lg:flex-row">
      <CheckoutProductsTable
        items={items}
        selectedIds={selectedIds}
        removingId={removingId}
        onToggleSelect={handleToggleSelect}
        onToggleAll={handleToggleAll}
        onRemoveItem={handleRemoveItem}
      />
      <CheckoutSummary selectedItems={selectedItems} />
    </div>
  );
}