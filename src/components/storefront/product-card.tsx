import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Currency, formatPrice } from "@/types/currency";
import { formatCategoryLabel, type ProductCategory } from "@/types/product";
import { AddToCartButton } from "./add-to-cart-button";

type ProductCardProps = {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  currency: string;
  category: ProductCategory;
  imageUrl?: string;
  stripePriceId: string;
  quantity: string;
};

export function ProductCard({
  name,
  description,
  priceCents,
  currency,
  category,
  imageUrl,
  id,
  quantity,
}: ProductCardProps) {
  const priceLabel = formatPrice(priceCents, currency as Currency);

  return (
    <Card className="flex flex-col gap-0 overflow-hidden p-0">
      <div className="relative aspect-square w-full overflow-hidden sm:aspect-4/5">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-muted text-xs text-muted-foreground sm:text-sm">
            No image
          </div>
        )}
      </div>
      <CardHeader className="flex-1 gap-1 p-3 sm:gap-1.5 sm:p-4">
        <div className="flex items-start justify-between gap-1.5 sm:gap-2">
          <CardTitle className="line-clamp-1 text-xs font-semibold sm:text-sm">
            {name}
          </CardTitle>
          <Badge
            variant="secondary"
            className="hidden shrink-0 text-[10px] sm:inline-flex"
          >
            {formatCategoryLabel(category)}
          </Badge>
        </div>
        <CardDescription className="line-clamp-2 text-[11px] sm:text-xs">
          {description}
        </CardDescription>
      </CardHeader>
      <CardFooter className="flex flex-col items-start gap-1 border-t border-border p-2 pt-2.5 sm:flex-row sm:items-center sm:justify-between sm:p-4 sm:pt-3">
        <p className="text-sm font-semibold text-foreground sm:text-base">
          {priceLabel}
        </p>
        <AddToCartButton productId={id} disabled={quantity === "0"} />
      </CardFooter>
    </Card>
  );
}