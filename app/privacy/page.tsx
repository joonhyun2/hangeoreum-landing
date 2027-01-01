import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { CONTACT_EMAIL, OPERATOR_NAME } from "@/lib/operator";

export const metadata: Metadata = { title: "개인정보 처리방침 | 한걸음" };

const companies = [
  {
    name: "Supabase",
    country: "미국 회사 (데이터는 서울에 저장)",
    purpose: "신청 정보 저장",
    items: "이메일, 할인 신청 여부, 들어온 광고 정보, 신청 시각",
  },
  {
    name: "Vercel",
    country: "미국",
    purpose: "웹사이트 운영",
    items: "신청할 때 입력한 정보, IP 주소, 접속 기록",
  },
  {
    name: "Google (Google Analytics)",
    country: "미국",
    purpose: "방문과 신청 통계",
    items: "쿠키, 기기와 브라우저 정보, 방문 기록, 할인 신청 여부 (이메일 제외)",
  },
  {
    name: "Meta (메타 픽셀)",
    country: "미국",
    purpose: "광고 효과 측정",
    items:
      "쿠키, IP 주소, 기기와 브라우저 정보, 방문과 신청 완료 기록 (이메일과 할인 신청 여부 제외)",
  },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-bold">{title}</h2>
      <div className="mt-3 flex flex-col gap-3 leading-relaxed">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <header className="border-b border-line bg-background">
        <div className="mx-auto flex h-16 max-w-5xl items-center px-5">
          <Link href="/" className="text-xl font-extrabold">
            한걸음
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-10">
        <h1 className="text-2xl font-extrabold">개인정보 처리방침</h1>
        <p className="mt-3 leading-relaxed">
          한걸음은 앱 출시 전 사전 신청을 받기 위해 꼭 필요한 정보만 받아요.
        </p>

        <Section title="1. 받는 정보">
          <ul className="list-disc space-y-2 pl-5">
            <li>직접 입력하는 정보: 이메일, 구독권 할인 신청 여부</li>
            <li>
              신청할 때 함께 저장하는 정보: 안내한 할인 가격, 들어온 광고 정보, 신청 시각
            </li>
            <li>
              방문할 때 자동으로 생기는 정보: 쿠키, IP 주소, 기기와 브라우저 정보, 방문 기록
            </li>
          </ul>
          <p>이름, 전화번호, 카드 정보, 건강 정보는 받지 않아요.</p>
        </Section>

        <Section title="2. 쓰는 곳">
          <ul className="list-disc space-y-2 pl-5">
            <li>앱 출시 안내 이메일 보내기</li>
            <li>신청한 구독권 할인 적용하기</li>
            <li>방문과 신청 수, 광고 효과 확인하기</li>
          </ul>
        </Section>

        <Section title="3. 보관 기간과 삭제">
          <p>
            신청 정보는 출시 안내와 할인 적용이 끝나면 삭제해요. 늦어도 신청한 날부터
            6개월 안에 데이터베이스에서 지워요.
          </p>
        </Section>

        <Section title="4. 정보를 처리하는 회사">
          <p>
            아래 회사의 서비스를 사용해요. 사이트를 방문하거나 신청할 때 인터넷을 통해
            정보가 전달되고, 해외에서 처리될 수 있어요.
          </p>
          <ul className="flex flex-col gap-3">
            {companies.map((company) => (
              <li key={company.name} className="rounded-xl border border-line p-4">
                <h3 className="font-bold">{company.name}</h3>
                <dl className="mt-2 grid grid-cols-[3rem_1fr] gap-x-3 gap-y-1 text-sm">
                  <dt className="font-bold">국가</dt>
                  <dd>{company.country}</dd>
                  <dt className="font-bold">목적</dt>
                  <dd>{company.purpose}</dd>
                  <dt className="font-bold">정보</dt>
                  <dd>{company.items}</dd>
                </dl>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="5. 쿠키 거부하기">
          <p>
            브라우저 설정에서 쿠키를 막거나 지울 수 있어요. 쿠키를 막아도 사전 신청은 할
            수 있어요.
          </p>
        </Section>

        <Section title="6. 내 정보 확인, 수정, 삭제 요청">
          <p>
            신청할 때 쓴 이메일로 아래 주소에 요청해 주세요. 본인 확인 후 처리해 드려요.
            정보 제공을 원하지 않으면 신청하지 않아도 되지만, 그 경우 출시 안내와 할인을
            받을 수 없어요.
          </p>
        </Section>

        <Section title="7. 운영자와 문의">
          <p>
            운영자 및 개인정보 보호책임자: {OPERATOR_NAME}
            <br />
            이메일:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
              {CONTACT_EMAIL}
            </a>
          </p>
        </Section>

        <p className="mt-10 text-sm">시행일: 2027년 1월 1일</p>
      </main>
    </>
  );
}
