import Link from "next/link";
import { CtaLink } from "./CtaLink";

export function TopBar() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-background">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
        <Link href="/" className="text-xl font-extrabold">
          한걸음
        </Link>
        <CtaLink size="sm" />
      </div>
    </header>
  );
}
