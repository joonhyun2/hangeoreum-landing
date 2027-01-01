"use server";

import { OFFER_PRICE } from "@/lib/offer";
import { saveSignup } from "@/lib/signup-repository";
import { UTM_KEYS, type Utm } from "@/lib/utm";

export type ApplyInput = { email: string; answer: string; utm: Utm };
export type ApplyResult = { ok: true } | { ok: false; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** 브라우저에서 온 값은 믿지 않고 여기서 다시 검사한 뒤 저장한다 */
export async function apply(input: ApplyInput): Promise<ApplyResult> {
  const email = String(input?.email ?? "").trim().toLowerCase();
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return { ok: false, message: "이메일 주소를 다시 확인해 주세요." };
  }

  const answer = input.answer;
  if (answer !== "yes" && answer !== "no") {
    return { ok: false, message: "구독권 할인 신청 여부를 골라 주세요." };
  }

  const [utm_source, utm_campaign, utm_content] = UTM_KEYS.map((key) => {
    const value = input.utm?.[key];
    return typeof value === "string" && value ? value.slice(0, 200) : null;
  });

  try {
    await saveSignup({
      email,
      offer_answer: answer,
      offer_price: OFFER_PRICE,
      utm_source,
      utm_campaign,
      utm_content,
    });
    return { ok: true };
  } catch (error) {
    // 로그에 이메일이 남지 않게 오류 메시지만 적는다
    console.error(error instanceof Error ? error.message : "신청 저장 실패");
    return {
      ok: false,
      message: "저장하지 못했어요. 잠시 후 다시 시도해 주세요.",
    };
  }
}
