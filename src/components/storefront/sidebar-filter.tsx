"use client";

import { Check } from "lucide-react";

import { BodyText, SectionTitle } from "@/components/typography";
import {
  AGE_GROUP_FILTER_OPTIONS,
  CATEGORY_FILTER_OPTIONS,
  CONDITION_FILTER_OPTIONS,
  PRODUCT_SORT_OPTIONS,
} from "@/types/product";
import { cn } from "@/lib/utils";
import {
  useProductFilterParams,
  type ProductFilterValues,
} from "./product-filter-params";

export function SidebarFilter({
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
    <div className="space-y-6 rounded-xl border border-border bg-card p-4">
      {/* Category */}
      <div>
        <SectionTitle className="mb-3">Category</SectionTitle>
        <div className="flex flex-col gap-1">
          {CATEGORY_FILTER_OPTIONS.map(({ value, label }) => {
            const isActive = category === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => updateFilters({ category: value })}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input bg-background",
                  )}
                >
                  {isActive && <Check className="h-3 w-3 stroke-[3]" />}
                </span>
                <BodyText
                  className={cn(
                    "text-inherit",
                    isActive ? "font-medium" : "font-normal",
                  )}
                >
                  {label}
                </BodyText>
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-border" />

      {/* Age Group */}
      <div>
        <SectionTitle className="mb-3">Age Group</SectionTitle>
        <div className="flex flex-col gap-1">
          {AGE_GROUP_FILTER_OPTIONS.map(({ value, label }) => {
            const isActive = ageGroup === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => updateFilters({ ageGroup: value })}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input bg-background",
                  )}
                >
                  {isActive && <Check className="h-3 w-3 stroke-[3]" />}
                </span>
                <BodyText
                  className={cn(
                    "text-inherit",
                    isActive ? "font-medium" : "font-normal",
                  )}
                >
                  {label}
                </BodyText>
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-border" />

      {/* Condition */}
      <div>
        <SectionTitle className="mb-3">Condition</SectionTitle>
        <div className="flex flex-col gap-1">
          {CONDITION_FILTER_OPTIONS.map(({ value, label }) => {
            const isActive = condition === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => updateFilters({ condition: value })}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input bg-background",
                  )}
                >
                  {isActive && <Check className="h-3 w-3 stroke-[3]" />}
                </span>
                <BodyText
                  className={cn(
                    "text-inherit",
                    isActive ? "font-medium" : "font-normal",
                  )}
                >
                  {label}
                </BodyText>
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-border" />

      {/* Sort */}
      <div>
        <SectionTitle className="mb-3">Sort by</SectionTitle>
        <div className="flex flex-col gap-1">
          {PRODUCT_SORT_OPTIONS.map(({ value, label }) => {
            const isActive = sort === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => updateFilters({ sort: value })}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                    isActive
                      ? "border-primary bg-primary"
                      : "border-input bg-background",
                  )}
                >
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
                  )}
                </span>
                <BodyText
                  className={cn(
                    "text-inherit",
                    isActive ? "font-medium" : "font-normal",
                  )}
                >
                  {label}
                </BodyText>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}