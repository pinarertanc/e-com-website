import Image from "next/image";

export function BrandLogo() {
  return (
    <Image
      src="/logo.png"
      alt="Tiny Tyrants Market Logo"
      width={260}
      height={90}
      priority
      unoptimized
      className="h-10 sm:h-12 md:h-14 w-auto object-contain group-hover:scale-105 transition-transform"
    />
  );
}