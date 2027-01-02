"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type {
  AgeGroup,
  ProductCategory,
  ProductCondition,
  ProductSort,
} from "@/types/product";

export type ProductFilterValues = {
  category: ProductCategory | "all";
  ageGroup: AgeGroup | "all";
  condition: ProductCondition | "all";
  sort: ProductSort;
};

export function useProductFilterParams(current: ProductFilterValues) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function updateFilters(next: Partial<ProductFilterValues>) {
    const params = new URLSearchParams(searchParams.toString());

    const merged: ProductFilterValues = {
      category: next.category ?? current.category,
      ageGroup: next.ageGroup ?? current.ageGroup,
      condition: next.condition ?? current.condition,
      sort: next.sort ?? current.sort,
    };

    if (merged.category === "all") params.delete("category");
    else params.set("category", merged.category);

    if (merged.ageGroup === "all") params.delete("ageGroup");
    else params.set("ageGroup", merged.ageGroup);

    if (merged.condition === "all") params.delete("condition");
    else params.set("condition", merged.condition);

    params.set("sort", merged.sort);
    router.push(`${pathname}?${params.toString()}`);
  }

  return { updateFilters };
}