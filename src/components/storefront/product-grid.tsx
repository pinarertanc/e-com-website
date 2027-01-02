import { ProductCard } from "@/components/storefront/product-card";
import { Skeleton } from "@/components/ui/skeleton";
import { getStorefrontProducts } from "@/lib/products";
import type { ProductCategory, ProductSort } from "@/types/product";

type ProductGridProps = {
  category: ProductCategory | "all";
  sort: ProductSort;
};

export async function ProductGrid({ category, sort }: ProductGridProps) {
  const products = await getStorefrontProducts({
    category: category === "all" ? "all" : category,
    sort,
  });

  if (products.length === 0) {
    return (
      <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 px-6 py-12 text-center">
        <p className="text-sm font-medium text-foreground">
          No products available yet
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {category === "all"
            ? "Check back soon — new items will appear here."
            : "No products in this category. Try another filter."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          name={product.name}
          description={product.description}
          priceCents={product.priceCents}
          currency={product.currency}
          category={product.category as ProductCategory}
          imageUrl={product.imageUrls[0]}
          stripePriceId={product.stripePriceId}
          quantity={"1"}
        />
      ))}
    </div>
  );
}

export function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-xl border border-border bg-card"
        >
          <Skeleton className="aspect-square w-full rounded-none sm:aspect-4/5" />
          <div className="space-y-2 p-3 sm:space-y-3 sm:p-4">
            <Skeleton className="h-4 w-3/4 sm:h-5" />
            <Skeleton className="h-3 w-full sm:h-4" />
            <Skeleton className="h-3 w-2/3 sm:h-4" />
            <Skeleton className="h-5 w-16 sm:h-6 sm:w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}