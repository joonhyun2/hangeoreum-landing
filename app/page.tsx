import { CtaLink } from "@/components/CtaLink";
import { PhoneFrame } from "@/components/PhoneFrame";
import chatScreen from "@/public/screens/chat.png";
import tasksScreen from "@/public/screens/tasks.png";
import { StoreStatus } from "@/components/StoreStatus";
import { TopBar } from "@/components/TopBar";
import {
  evidence,
  faqs,
  features,
  recommendations,
  sources,
} from "./landing-content";

const headingClass = "text-balance text-2xl font-extrabold leading-snug md:text-4xl";

// 위아래가 흰색으로 이어져서 옆 섹션과 경계가 생기지 않는 하늘색 배경
const fadeTintClass =
  "bg-linear-to-b from-background via-tint via-45% to-background";

// 기능마다 빛의 중심을 조금씩 다르게 둔다. features와 순서가 같다.
const featureGlowClasses = [
  "[--glow-x:28%] [--glow-y:34%] md:[--glow-x:27%] md:[--glow-y:42%]",
  "[--glow-x:78%] [--glow-y:46%] md:[--glow-x:74%] md:[--glow-y:58%]",
  "[--glow-x:42%] [--glow-y:60%] md:[--glow-x:40%] md:[--glow-y:62%]",
  "[--glow-x:70%] [--glow-y:30%] md:[--glow-x:62%] md:[--glow-y:38%]",
];

export default function Home() {
  return (
    <>
      <TopBar />
      <main>
        <section className="bg-glow px-5 pb-14 pt-10 [--glow-h:65%] [--glow-strength:42%] [--glow-w:95%] [--glow-x:50%] [--glow-y:30%] md:py-20 md:[--glow-h:65%] md:[--glow-w:55%] md:[--glow-x:26%] md:[--glow-y:50%]">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-7 md:flex-row md:justify-center md:gap-10 lg:gap-20">
            <div className="flex flex-col items-center gap-6 text-center md:items-start md:text-left">
              <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">
                작은 행동을 통한
                <br />
                <span className="text-primary">우울, 무기력 극복</span>
              </h1>
              <p className="max-w-md text-balance leading-relaxed text-muted md:text-lg">
                AI 코치와 상담 후 맞춤형 태스크를 통해 우울함과 무기력에서
                벗어나세요
              </p>
              <CtaLink />
              <StoreStatus />
            </div>
            {/* 휴대폰에서는 이미지가 글보다 위에 온다 */}
            <div className="order-first flex items-start justify-center gap-2 md:order-none md:gap-3 lg:gap-5">
              <PhoneFrame
                src={chatScreen}
                alt="AI 상담사와 채팅하는 화면"
                className="w-[45vw] max-w-52 md:w-44 lg:w-68 lg:max-w-none"
                preload
              />
              <PhoneFrame
                src={tasksScreen}
                alt="오늘의 작은 과제를 체크하는 화면"
                className="w-[45vw] max-w-52 md:w-44 lg:w-68 lg:max-w-none"
                preload
              />
            </div>
          </div>
        </section>

        <section className="px-5 py-20 text-center md:py-28">
          <p className="mx-auto max-w-2xl text-balance text-lg font-semibold leading-loose md:text-xl md:leading-loose">
            심리 상담 후 나의 상태는 알겠는데 어떻게 바뀌어야 할지 고민인가요?
            <br />
            한걸음의 AI 심리 상담과 맞춤형 태스크를 통해 조금씩 개선된 자신을
            발견하세요!
          </p>
        </section>

        <section className={`${fadeTintClass} px-5 pb-28 pt-20 md:pb-40 md:pt-28`}>
          <div className="mx-auto max-w-4xl">
            <h2 className={`text-center ${headingClass}`}>
              한걸음, 이런 분께 추천해요.
            </h2>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {recommendations.map((text) => (
                <li
                  key={text}
                  className="flex items-center gap-3 rounded-2xl border border-line bg-background p-5 font-semibold"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-tint text-sm text-primary"
                  >
                    ✓
                  </span>
                  <span className="text-balance">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {features.map((feature, index) => (
          <section
            key={feature.badge}
            className={`bg-glow px-5 py-16 [--glow-h:58%] [--glow-strength:22%] [--glow-w:95%] md:py-24 md:[--glow-h:62%] md:[--glow-w:52%] ${featureGlowClasses[index]}`}
          >
            <div
              className={`mx-auto flex max-w-3xl flex-col items-center gap-7 md:justify-between ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className="flex max-w-md flex-col items-center gap-4 text-center md:items-start md:text-left">
                <span className="rounded-full border border-line bg-background px-3 py-1.5 text-sm font-semibold text-primary">
                  {feature.badge}
                </span>
                <h2 className={headingClass}>{feature.title}</h2>
                <p className="leading-relaxed text-muted">{feature.body}</p>
              </div>
              <PhoneFrame src={feature.image} alt={feature.imageAlt} />
            </div>
          </section>
        ))}

        <section className={`${fadeTintClass} px-5 py-24 md:py-32`}>
          <div className="mx-auto max-w-5xl">
            <h2 className={`text-center ${headingClass}`}>
              이미 검증된 CBT 인지치료 기법을 적용
            </h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {evidence.map((item) => (
                <li
                  key={item.figure}
                  className="rounded-2xl border border-line bg-background p-6 text-center"
                >
                  <p className="text-3xl font-extrabold text-primary">
                    {item.figure}
                  </p>
                  <h3 className="mt-3 text-balance font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.body}
                    <sup>{item.note})</sup>
                  </p>
                </li>
              ))}
            </ul>
            <ol className="mt-6 space-y-1 text-xs leading-relaxed text-muted">
              {sources.map((source, index) => (
                <li key={source}>
                  {index + 1}) {source}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="scroll-mt-16 px-5 py-16 md:py-24">
          <div className="mx-auto max-w-3xl">
            <h2 className={`text-center ${headingClass}`}>자주 묻는 질문</h2>
            <div className="mt-10 space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-2xl border border-line bg-soft"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden">
                    <span>Q. {faq.q}</span>
                    <span
                      aria-hidden="true"
                      className="text-xs text-muted transition-transform group-open:rotate-180"
                    >
                      ▼
                    </span>
                  </summary>
                  <p className="px-5 pb-5 leading-relaxed text-muted">
                    A. {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="flex flex-col items-center gap-6 bg-glow px-5 py-16 text-center [--glow-h:75%] [--glow-strength:42%] [--glow-w:95%] [--glow-x:50%] [--glow-y:50%] md:py-24 md:[--glow-w:60%]">
          <h2 className={headingClass}>
            작은 행동을 통한
            <br />
            <span className="text-primary">우울, 무기력 극복</span>
          </h2>
          <CtaLink />
          <StoreStatus />
        </section>
      </main>
      <footer className="px-5 py-8 text-center text-xs text-muted">
        화면 속 앱 이미지는 예시라 실제 앱과 다소 다를 수 있어요.
      </footer>
    </>
  );
}
