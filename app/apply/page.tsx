import Link from "next/link";

// 3단위에서 신청 폼으로 바꾼다.
export default function ApplyPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-5 text-center">
      <h1 className="text-2xl font-extrabold">신청 페이지 준비 중이에요</h1>
      <Link href="/" className="text-muted underline">
        처음으로 돌아가기
      </Link>
    </main>
  );
}
