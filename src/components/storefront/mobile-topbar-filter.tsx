"use client";

import { BodyText } from "@/components/typography";
import {
  AGE_GROUP_FILTER_OPTIONS,
  CATEGORY_FILTER_OPTIONS,
  CONDITION_FILTER_OPTIONS,
} from "@/types/product";
import { cn } from "@/lib/utils";
import {
  useProductFilterParams,
  type ProductFilterValues,
} from "./product-filter-params";

export function MobileSidebarFilter({
  category,
  ageGroup,
  condition,
  sort,
}: ProductFilterValues) {
  const { updateFilters } = useProductFilterParams({
    category,
    ageGroup,
    condition,
    sort,
  });

  return (
    <div className="sticky top-0 z-20 -mx-4 border-y border-border bg-background/95 px-4 py-2.5 backdrop-blur sm:-mx-6 sm:px-6 lg:hidden">
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {CATEGORY_FILTER_OPTIONS.map(({ value, label }) => {
          const isActive = category === value;
          return (
            <button
              key={`cat-${value}`}
              type="button"
              onClick={() => updateFilters({ category: value })}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 transition-colors",
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              <BodyText className="text-xs text-inherit">{label}</BodyText>
            </button>
          );
        })}

        <span className="h-4 w-px shrink-0 bg-border" />

        {AGE_GROUP_FILTER_OPTIONS.filter((o) => o.value !== "all").map(
          ({ value, label }) => {
            const isActive = ageGroup === value;
            return (
              <button
                key={`age-${value}`}
                type="button"
                onClick={() =>
                  updateFilters({ ageGroup: isActive ? "all" : value })
                }
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1.5 transition-colors",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                <BodyText className="text-xs text-inherit">{label}</BodyText>
              </button>
            );
          },
        )}

        <span className="h-4 w-px shrink-0 bg-border" />

        {CONDITION_FILTER_OPTIONS.filter((o) => o.value !== "all").map(
          ({ value, label }) => {
            const isActive = condition === value;
            return (
              <button
                key={`cond-${value}`}
                type="button"
                onClick={() =>
                  updateFilters({ condition: isActive ? "all" : value })
                }
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1.5 transition-colors",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                <BodyText className="text-xs text-inherit">{label}</BodyText>
              </button>
            );
          },
        )}
      </div>
    </div>
  );
}