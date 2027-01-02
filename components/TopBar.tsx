import { CtaLink } from "./CtaLink";
import { Logo } from "./Logo";

export function TopBar() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-background">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
        <Logo />
        <CtaLink size="sm" />
      </div>
    </header>
  );
}
