"use client";

import Link from "next/link";
import { trackCtaClick } from "@/lib/analytics";

export function CtaLink({ size = "lg" }: { size?: "sm" | "lg" }) {
  const sizeClass =
    size === "sm" ? "px-4 py-2.5 text-sm" : "w-full max-w-xs px-8 py-4 text-lg";

  return (
    <Link
      href="/apply"
      onClick={trackCtaClick}
      className={`inline-flex items-center justify-center rounded-xl bg-primary font-bold text-on-primary transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${sizeClass}`}
    >
      앱 사전 신청
    </Link>
  );
}
