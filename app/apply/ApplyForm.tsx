"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { trackSignupComplete } from "@/lib/analytics";
import { OFFER_PRICE, REGULAR_PRICE } from "@/lib/offer";
import { recallUtm } from "@/lib/utm";
import { apply } from "./actions";

// 답이 한쪽으로 쏠리지 않게 두 선택지는 같은 모양으로 두고, 미리 골라 두지 않는다
const choices = [
  { value: "yes", label: "네, 신청할게요" },
  { value: "no", label: "아니요, 앱 예약만 할게요" },
];

const won = (price: number) => `월 ${price.toLocaleString("ko-KR")}원`;

export function ApplyForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();

  const ready = email.trim() !== "" && answer !== "";

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!ready || pending) return;

    setMessage("");
    startTransition(async () => {
      try {
        const result = await apply({ email, answer, utm: recallUtm() });
        if (!result.ok) {
          setMessage(result.message);
          return;
        }
        trackSignupComplete(answer);
        setDone(true);
      } catch {
        setMessage("연결이 불안정해요. 잠시 후 다시 시도해 주세요.");
      }
    });
  }

  // 화면을 옮겨도 입력값이 남으므로, 다시 들어왔을 때 처음 상태가 되게 비운다
  function handleClose() {
    setEmail("");
    setAnswer("");
    setDone(false);
    router.push("/");
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col gap-10">
        <div>
          <label htmlFor="email" className="text-lg font-bold">
            이메일
          </label>
          <p id="email-help" className="mt-1 text-sm">
            출시되면 이메일로 먼저 알려 드릴게요
          </p>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="example@email.com"
            aria-describedby="email-help"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-3 w-full rounded-xl border border-[#8494a8] bg-background px-4 py-3.5 text-base placeholder:text-[#66748a] focus:outline-2 focus:outline-primary"
          />
        </div>

        <fieldset>
          <legend className="text-lg font-bold">
            첫 달 50% 할인된 구독권을 신청할까요?
          </legend>
          <p className="mt-2">
            <s>{won(REGULAR_PRICE)}</s> <span aria-hidden="true">→</span>{" "}
            <strong className="text-xl">{won(OFFER_PRICE)}</strong>
          </p>
          <p className="mt-1 text-sm">
            구독권 할인은 앱 출시 후 결제 시 적용돼요. AI 토큰 비용, 서버 비용 등을
            산정해서 계산된 비용이에요.
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {choices.map((choice) => (
              <label
                key={choice.value}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#8494a8] bg-background px-4 py-4 font-medium has-checked:border-primary has-checked:bg-tint has-focus-visible:outline-2 has-focus-visible:outline-primary"
              >
                <input
                  type="radio"
                  name="answer"
                  value={choice.value}
                  required
                  checked={answer === choice.value}
                  onChange={() => setAnswer(choice.value)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className="grid size-6 shrink-0 place-items-center rounded-md border-2 border-[#8494a8] text-transparent peer-checked:border-primary peer-checked:bg-primary peer-checked:text-on-primary"
                >
                  <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 10.5l4 4 8-9" />
                  </svg>
                </span>
                {choice.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <p className="text-sm">
            이메일과 선택한 답은 출시 안내와 할인 적용을 위해 저장해요.{" "}
            <Link href="/privacy" className="underline">
              개인정보 처리방침
            </Link>
          </p>
          <p role="alert" className="mt-3 text-sm font-bold text-[#c62828] empty:hidden">
            {message}
          </p>
          <button
            type="submit"
            disabled={!ready || pending}
            className="mt-4 w-full rounded-xl bg-primary py-4 text-lg font-bold text-on-primary transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:bg-[#d3dbe6] disabled:text-[#4b586c] disabled:hover:opacity-100"
          >
            {pending ? "신청하는 중..." : "신청하기"}
          </button>
        </div>
      </form>
      {done && <DonePopup onClose={handleClose} />}
    </>
  );
}

function DonePopup({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => dialog.current?.showModal(), []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="done-title"
      onClose={onClose}
      className="m-auto w-[calc(100%-2.5rem)] max-w-sm rounded-3xl bg-background p-7 text-center text-foreground backdrop:bg-black/45"
    >
      <h2 id="done-title" className="text-xl font-extrabold">
        신청이 완료됐어요.
      </h2>
      <p className="mt-2">출시되면 이메일로 알려 드릴게요.</p>
      <button
        type="button"
        onClick={() => dialog.current?.close()}
        className="mt-6 w-full rounded-xl bg-primary py-3.5 font-bold text-on-primary"
      >
        확인
      </button>
    </dialog>
  );
}
