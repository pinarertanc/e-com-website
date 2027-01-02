import Link from "next/link";
import { BrandLogo } from "@/components/storefront/brandlogo";
import { BodyText, MutedText } from "@/components/typography";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { getAdmin, getSessionUser } from "@/lib/auth0-utils";

export async function AdminNavbar() {
  const user = await getSessionUser();
  const admin = await getAdmin();

  const displayName = user?.name ?? user?.email ?? "User";
  const initials = displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/admin/products"
          className="text-sm font-semibold tracking-tight text-foreground"
        >
          <BrandLogo />
        </Link>

        <nav className="flex items-center gap-2">
          {user ? (
            <>
              {admin ? (
                <Button asChild variant="ghost" size="sm">
                  <Link href="/admin/products">Admin</Link>
                </Button>
              ) : null}

              <Separator
                orientation="vertical"
                className="hidden h-6 sm:block"
              />

              <DropdownMenu>
                <DropdownMenuTrigger
                  className={buttonVariants({
                    variant: "ghost",
                    size: "sm",
                    className: "gap-2 px-2",
                  })}
                >
                  <Avatar size="sm">
                    {user.picture ? (
                      <AvatarImage src={user.picture} alt={displayName} />
                    ) : null}
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                  <span className="hidden max-w-40 truncate sm:inline">
                    {displayName}
                  </span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="font-normal">
                      <BodyText className="truncate">{displayName}</BodyText>
                      {user.email ? (
                        <MutedText className="truncate text-xs">
                          {user.email}
                        </MutedText>
                      ) : null}
                    </DropdownMenuLabel>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile">Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <a href="/auth/logout">Log out</a>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <Button asChild size="sm">
              <a href="/auth/login">Log in</a>
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}