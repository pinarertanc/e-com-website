import { Suspense } from "react";

import { MobileSidebarFilter } from "@/components/storefront/mobile-topbar-filter";
import { SidebarFilter } from "@/components/storefront/sidebar-filter";
import {
  ProductGrid,
  ProductGridSkeleton,
} from "@/components/storefront/product-grid";
import { parseStorefrontFilters } from "@/lib/products";
import {
  isAgeGroup,
  isProductCondition,
  type AgeGroup,
  type ProductCondition,
} from "@/types/product";

type ProductCatalogProps = {
  searchParams: Record<string, string | string[] | undefined>;
  showMobileFilter?: boolean;
};

export async function ProductCatalog({
  searchParams,
  showMobileFilter = false,
}: ProductCatalogProps) {
  const { categoryValue, sortValue } =
    await parseStorefrontFilters(searchParams);

  const rawAge =
    typeof searchParams.ageGroup === "string" ? searchParams.ageGroup : "";
  const ageGroupValue: AgeGroup | "all" = isAgeGroup(rawAge) ? rawAge : "all";

  const rawCondition =
    typeof searchParams.condition === "string" ? searchParams.condition : "";
  const conditionValue: ProductCondition | "all" = isProductCondition(
    rawCondition,
  )
    ? rawCondition
    : "all";

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-8">
      {showMobileFilter && (
        <Suspense fallback={null}>
          <MobileSidebarFilter
            category={categoryValue}
            ageGroup={ageGroupValue}
            condition={conditionValue}
            sort={sortValue}
          />
        </Suspense>
      )}

      <aside className="hidden lg:sticky lg:top-6 lg:block lg:w-64 lg:shrink-0">
        <Suspense
          fallback={
            <div className="flex flex-col gap-3">
              <div className="h-9 w-full animate-pulse rounded-lg bg-muted" />
              <div className="h-9 w-full animate-pulse rounded-lg bg-muted" />
            </div>
          }
        >
          <SidebarFilter
            category={categoryValue}
            ageGroup={ageGroupValue}
            condition={conditionValue}
            sort={sortValue}
          />
        </Suspense>
      </aside>

      <div className="min-w-0 flex-1">
        <Suspense
          key={`${categoryValue}-${ageGroupValue}-${conditionValue}-${sortValue}`}
          fallback={<ProductGridSkeleton />}
        >
          <ProductGrid category={categoryValue} sort={sortValue} />
        </Suspense>
      </div>
    </div>
  );
}