import Image from "next/image";
import type { ReactNode } from "react";
import counselor from "@/public/screens/counselor.png";

function CounselorBubble({ children }: { children: ReactNode }) {
  return (
    <p className="self-start rounded-2xl rounded-tl-sm bg-tint px-3 py-2 lg:px-4 lg:py-2.5">
      {children}
    </p>
  );
}

/** 상담 대화가 맞춤 과제로 이어지는 모습을 보여 주는 첫 화면 그림 */
export function CounselToTask() {
  return (
    <figure className="grid w-full max-w-md grid-cols-[1.55fr_1fr] items-center gap-5 text-left text-xs leading-normal md:max-w-none md:flex-1 lg:max-w-xl lg:gap-9 lg:text-[15px]">
      <figcaption className="sr-only">
        AI 상담사와 나눈 대화가 맞춤 과제로 이어지는 예시
      </figcaption>

      <div className="flex flex-col gap-2 rounded-3xl border border-line bg-background p-3 shadow-xl shadow-primary/10 lg:gap-3 lg:p-5">
        <p className="flex items-center gap-2 font-bold">
          <Image src={counselor} alt="" className="size-6 rounded-full lg:size-9" />
          AI 상담사
        </p>
        <CounselorBubble>요즘 언제 가장 힘들어요?</CounselorBubble>
        <p className="max-w-[88%] self-end rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-on-primary lg:px-4 lg:py-2.5">
          퇴근하면 누워만 있다가 결국 저를 탓하게 돼요
        </p>
        <CounselorBubble>
          많이 지치셨겠어요. 이야기를 들어 보니 이런 흐름이 반복되고 있어요.
        </CounselorBubble>
        <ol className="flex flex-wrap items-center justify-between gap-x-1 gap-y-1.5 rounded-2xl border border-line px-2.5 py-2.5 font-bold lg:gap-x-2 lg:px-4">
          <li>눕기</li>
          <li><span aria-hidden="true" className="text-primary">→ </span>자책</li>
          <li><span aria-hidden="true" className="text-primary">→ </span>더 무기력</li>
        </ol>
        <CounselorBubble>
          눕기 전에 5분만 걸으며 이 흐름을 끊어 볼까요?
        </CounselorBubble>
      </div>

      <div className="relative rounded-3xl border-2 border-primary bg-background p-3 shadow-xl shadow-primary/10 lg:p-5">
        {/* 두 카드 사이의 화살표 */}
        <span
          aria-hidden="true"
          className="absolute -left-[1.875rem] top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border-[3px] border-background bg-primary text-on-primary lg:-left-[2.875rem] lg:size-14"
        >
          <svg viewBox="0 0 20 20" className="size-5 lg:size-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.5 10h13M11 4.5l5.5 5.5-5.5 5.5" />
          </svg>
        </span>
        <div className="pl-2">
          <p className="font-bold text-primary">맞춤 과제</p>
          <p className="mt-2 text-lg font-extrabold leading-tight lg:text-2xl">5분 걷기</p>
          <p className="mt-1">퇴근 후, 주 3번</p>
          <p className="mt-3 border-t border-line pt-3">
            <span className="font-bold">CBT 행동 활성화</span>
            <br />
            작은 행동으로 무기력의 반복을 끊어요
          </p>
        </div>
      </div>
    </figure>
  );
}
