"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";
import { BodyText, MutedText } from "@/components/typography";

export interface Category {
  id: string;
  name: string;
  slug: string;
}

const CATEGORIES: Category[] = [
  { id: "1", name: "Strollers & Car Seats", slug: "strollers-and-carriers" },
  { id: "2", name: "Clothing & Rompers", slug: "clothing-and-shoes" },
  { id: "3", name: "Shoes & Booties", slug: "shoes-and-booties" },
  { id: "4", name: "Nursery & Bedding", slug: "nursery-and-furniture" },
  { id: "5", name: "Toys & Educational Sets", slug: "toys-and-books" },
  { id: "6", name: "Feeding & Care", slug: "feeding-and-care" },
];

export function SearchBar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (searchTerm: string) => {
    if (searchTerm.trim() !== "") {
      setOpen(false);
      router.push(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch(query);
  };

  const handleSelectCategory = (slug: string) => {
    setOpen(false);
    router.push(`/category/${slug}`);
  };

  const handleCancel = () => {
    setQuery("");
    setOpen(false);
    inputRef.current?.blur();
  };

  const filteredCategories = CATEGORIES.filter((category) =>
    category.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div
      ref={searchContainerRef}
      className="w-full relative flex items-center gap-2"
    >
      <div className="relative flex items-center flex-1">
        <Search className="absolute left-3.5 w-4 h-4 text-primary pointer-events-none z-10" />
        <input
          ref={inputRef}
          type="text"
          placeholder="What are you looking for? (e.g., Stroller, Romper...)"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!open) setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          className="w-full pl-10 pr-9 py-2 text-sm rounded-full bg-secondary/60 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all placeholder:text-muted-foreground/70"
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="absolute right-3 p-1 rounded-full text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}

        {open && (
          <div className="absolute top-full left-0 right-0 mt-2 z-50 p-2 rounded-2xl border border-border shadow-xl bg-popover text-popover-foreground animate-in fade-in-0 zoom-in-95 duration-100">
            <div className="max-h-[260px] overflow-y-auto flex flex-col gap-1">
              <MutedText className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 block">
                {query.trim() === ""
                  ? "Popular Categories"
                  : "Matching Categories"}
              </MutedText>

              {filteredCategories.length === 0 ? (
                <div className="py-4 text-center">
                  <MutedText className="text-xs">
                    No matching category found. Press{" "}
                    <span className="font-semibold text-primary">Enter</span> to
                    search all products.
                  </MutedText>
                </div>
              ) : (
                filteredCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleSelectCategory(category.slug)}
                    type="button"
                    className="w-full text-left rounded-xl py-2 px-3 hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
                  >
                    <BodyText className="text-xs text-inherit">
                      {category.name}
                    </BodyText>
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {(open || query) && (
        <Button
          onClick={handleCancel}
          type="button"
          variant="ghost"
          className="shrink-0 h-9 px-3 text-xs rounded-full bg-secondary/60 dark:bg-secondary/80 border border-border dark:border-primary/25 text-foreground transition-all focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.4)] focus:shadow-md focus:shadow-primary/20"
        >
          Cancel
        </Button>
      )}
    </div>
  );
}