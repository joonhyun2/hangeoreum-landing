import type { Metadata } from "next";
import { UtmKeeper } from "@/components/UtmKeeper";
import "./globals.css";

export const metadata: Metadata = {
  title: "한걸음",
  description: "작은 행동을 통한 우울, 무기력 극복",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <UtmKeeper />
        {children}
      </body>
    </html>
  );
}
