import Image from "next/image";
import { BodyText, MutedText } from "@/components/typography";
import { Product } from "@/types/product";

type ProductSummaryCardProps = {
  product: Product;
};

export function ProductSummaryCard({ product }: ProductSummaryCardProps) {
  const price = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: product.currency,
  }).format(product.priceCents / 100);

  const coverImage = product.imageUrls?.[0];

  return (
    <div className="flex gap-4 rounded-lg border bg-muted/30 p-4">
      <div className="relative size-24 shrink-0 overflow-hidden rounded-md border bg-muted">
        {coverImage ? (
          <Image
            src={coverImage}
            alt={product.name}
            fill
            sizes="96px"
            className="object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <MutedText className="text-xs">No image</MutedText>
          </div>
        )}
      </div>

      <dl className="grid flex-1 grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <dt>
          <MutedText className="text-sm">Name</MutedText>
        </dt>
        <dd>
          <BodyText>{product.name}</BodyText>
        </dd>

        <dt>
          <MutedText className="text-sm">Price</MutedText>
        </dt>
        <dd>
          <BodyText className="font-normal">{price}</BodyText>
        </dd>

        <dt>
          <MutedText className="text-sm">Stock</MutedText>
        </dt>
        <dd>
          <BodyText className="font-normal">{product.stock}</BodyText>
        </dd>

        <dt>
          <MutedText className="text-sm">Status</MutedText>
        </dt>
        <dd>
          <BodyText className="font-normal">
            {product.isActive ? "Active" : "Hidden"}
          </BodyText>
        </dd>

        <dt>
          <MutedText className="text-sm">ID</MutedText>
        </dt>
        <dd className="font-mono text-xs">{product.id}</dd>
      </dl>
    </div>
  );
}