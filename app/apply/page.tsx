import type { Metadata } from "next";
import Link from "next/link";
import { ApplyForm } from "./ApplyForm";

export const metadata: Metadata = { title: "사전 신청 | 한걸음" };

export default function ApplyPage() {
  return (
    <>
      <header className="border-b border-line bg-background">
        <div className="mx-auto flex h-16 max-w-5xl items-center px-5">
          <Link href="/" className="text-xl font-extrabold">
            한걸음
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-lg flex-1 px-5 py-10">
        <h1 className="mb-8 text-2xl font-extrabold">앱 사전 신청</h1>
        <ApplyForm />
      </main>
    </>
  );
}
