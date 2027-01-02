import type { Metadata } from "next";
import { Geist, Geist_Mono, Figtree, Public_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/themeProvider";

const publicSansHeading = Public_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
});

const figtree = Figtree({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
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

export default async function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        figtree.variable,
        publicSansHeading.variable,
      )}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
