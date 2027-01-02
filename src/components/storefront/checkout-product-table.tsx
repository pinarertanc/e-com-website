"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Currency, formatPrice } from "@/types/currency";
import type { CartItemsWithProduct } from "@/types/cart";

export interface CheckoutProductsTableProps {
  items: CartItemsWithProduct[];
  selectedIds: string[];
  removingId?: string | null;
  onToggleSelect: (cartItemId: string) => void;
  onToggleAll: () => void;
  onRemoveItem: (cartItemId: string) => void;
}

export function CheckoutProductsTable({
  items,
  selectedIds,
  removingId,
  onToggleSelect,
  onToggleAll,
  onRemoveItem,
}: CheckoutProductsTableProps) {
  const isAllSelected = items.length > 0 && selectedIds.length === items.length;

  return (
    <div className="w-full flex-1 overflow-hidden rounded-xl border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Input
                type="checkbox"
                className="size-4 cursor-pointer accent-ring"
                checked={isAllSelected}
                onChange={onToggleAll}
                aria-label="Select all"
              />
            </TableHead>
            <TableHead className="w-16">Image</TableHead>
            <TableHead>Product</TableHead>
            <TableHead className="text-center">Quantity</TableHead>
            <TableHead className="text-right">Total Price</TableHead>
            <TableHead className="w-12">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map(({ id, product, quantity }) => {
            const isChecked = selectedIds.includes(id);
            const isRemoving = removingId === id;
            const rowTotalCents = product.priceCents * quantity;

            return (
              <TableRow
                key={id}
                className={`transition-opacity ${
                  !isChecked || isRemoving ? "opacity-50" : ""
                }`}
              >
                <TableCell>
                  <Input
                    type="checkbox"
                    className="size-4 cursor-pointer accent-ring"
                    checked={isChecked}
                    disabled={isRemoving}
                    onChange={() => onToggleSelect(id)}
                    aria-label={`Select ${product.name}`}
                  />
                </TableCell>
                <TableCell>
                  <div className="relative size-12 overflow-hidden rounded-md bg-muted">
                    {product.imageUrls?.[0] ? (
                      <Image
                        src={product.imageUrls[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    ) : null}
                  </div>
                </TableCell>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell className="text-center">{quantity}</TableCell>
                <TableCell className="text-right font-medium">
                  {formatPrice(rowTotalCents, product.currency as Currency)}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    disabled={isRemoving}
                    onClick={() => onRemoveItem(id)}
                    aria-label={`Remove ${product.name} from cart`}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}