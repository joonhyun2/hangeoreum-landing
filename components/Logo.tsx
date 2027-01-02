import Image from "next/image";
import Link from "next/link";
import logo from "@/public/screens/logo.svg";

/** 누르면 첫 화면으로 가는 로고. 모든 화면의 상단 바에서 쓴다 */
export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-xl font-extrabold">
      <Image src={logo} alt="" className="size-8" />
      한걸음
    </Link>
  );
}
