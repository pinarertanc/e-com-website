"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  PackagePlus,
  ShoppingBag,
  Users,
  FlaskConical,
} from "lucide-react";

import { BodyText, MutedText } from "@/components/typography";
import { cn } from "@/lib/utils";

const adminLinks = [
  { href: "/admin/products", label: "Products", icon: LayoutGrid },
  { href: "/admin/products/new", label: "Create product", icon: PackagePlus },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/test", label: "API test", icon: FlaskConical },
] as const;

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 shrink-0 border-r border-border bg-card md:block">
      <div className="flex h-full flex-col gap-1 p-4">
        <MutedText className="px-3 py-2 text-xs font-medium uppercase tracking-wide">
          Admin
        </MutedText>
        <nav className="flex flex-col gap-1">
          {adminLinks.map(({ href, label, icon: Icon }) => {
            const isActive =
              pathname === href ||
              (href === "/admin/products" &&
                pathname.startsWith("/admin/products/") &&
                !pathname.startsWith("/admin/products/new"));

            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2 transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="size-4" />
                <BodyText
                  className={cn(
                    "text-inherit",
                    isActive ? "font-medium" : "font-normal",
                  )}
                >
                  {label}
                </BodyText>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}