import type { Metadata } from "next";
import { TopNavBar } from "@/components/storefront/TopNavBar";
import { MobileBottomNav } from "@/components/storefront/MobileBottomNavBar";

export const metadata: Metadata = {
  metadataBase: new URL("https://tinytyrantsmarket.com"),
  title: {
    default: "Tiny Tyrants Market | Cash In What They Outgrew, Reclaim Your House",
    template: "%s | Tiny Tyrants Market",
  },
  description:
    "Stop hoarding what they outgrew and turn it into cash! Shop secondhand baby and kids clothes, strollers, toys, and more securely at Tiny Tyrants Market.",
  authors: [{ name: "Tiny Tyrants Market" }],
  creator: "Tiny Tyrants Market",
  robots: {
    index: true,
    follow: true,
  },
};

export default async function StoreFrontLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <TopNavBar />
      {children}
      <MobileBottomNav />
    </>
  );
}
