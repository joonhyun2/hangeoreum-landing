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

function CheckBox({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`size-4 shrink-0 rounded-[5px] border-2 bg-background lg:size-5 ${className}`}
    />
  );
}

/** 상담 대화가 맞춤 과제로 이어지는 모습을 보여 주는 첫 화면 그림 */
export function CounselToTask() {
  return (
    <figure className="grid w-full max-w-md grid-cols-[1.42fr_1fr] items-center gap-5 text-left text-xs leading-normal md:max-w-none md:flex-1 lg:max-w-xl lg:gap-9 lg:text-[15px]">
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
          눕기 전에 5분만 산책하며 이 흐름을 끊어 볼까요?
        </CounselorBubble>
      </div>

      <div className="rounded-3xl border border-line bg-background p-2 pt-3 shadow-xl shadow-primary/10 lg:p-4">
        <p className="px-1 font-bold">나의 맞춤 과제</p>
        <ul className="mt-2 flex flex-col gap-2 font-bold lg:mt-3 lg:gap-3">
          {/* 방금 대화에서 나온 과제라 굵은 테두리로 강조한다 */}
          <li className="relative flex gap-1.5 rounded-xl border-[3px] border-primary bg-tint px-2 py-2.5 lg:gap-2.5 lg:rounded-2xl lg:px-3 lg:py-4">
            {/* 두 카드 사이의 화살표 */}
            <span
              aria-hidden="true"
              className="absolute -left-[2.5625rem] top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border-[3px] border-background bg-primary text-on-primary lg:-left-[4.125rem] lg:size-14"
            >
              <svg viewBox="0 0 20 20" className="size-5 lg:size-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3.5 10h13M11 4.5l5.5 5.5-5.5 5.5" />
              </svg>
            </span>
            <CheckBox className="mt-0.5 border-primary lg:mt-1" />
            <span>
              <span className="block text-base font-extrabold leading-tight lg:text-2xl">5분 산책</span>
              <span className="mt-1 block text-[11px] font-medium lg:text-sm">퇴근 후, <span className="whitespace-nowrap">주 3번</span></span>
            </span>
          </li>
          {["물 한 컵 마시기", "명상 5분 하기"].map((task) => (
            <li
              key={task}
              className="flex items-center gap-1.5 rounded-xl border border-line px-2 py-2.5 text-[11px] lg:gap-2.5 lg:rounded-2xl lg:px-3 lg:py-3.5 lg:text-[15px]"
            >
              <CheckBox className="border-[#8494a8]" />
              {task}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
