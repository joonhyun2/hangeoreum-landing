import { CtaLink } from "@/components/CtaLink";
import { PhonePlaceholder } from "@/components/PhonePlaceholder";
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

export default function Home() {
  return (
    <>
      <TopBar />
      <main>
        <section className="bg-glow px-5 py-14 [--glow-h:65%] [--glow-strength:42%] [--glow-w:95%] [--glow-x:50%] [--glow-y:30%] md:py-20 md:[--glow-h:65%] md:[--glow-w:55%] md:[--glow-x:26%] md:[--glow-y:50%]">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 md:flex-row md:justify-between">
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
            <div className="md:px-12">
              <PhonePlaceholder label="앱 이미지 자리" />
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

        <section className="bg-tint px-5 py-16 md:py-24">
          <div className="mx-auto max-w-4xl">
            <h2 className={`text-center ${headingClass}`}>
              한걸음, 이런 분께 추천해요.
            </h2>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {recommendations.map((text) => (
                <li
                  key={text}
                  className="flex items-center gap-3 rounded-2xl bg-background p-5 font-semibold"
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
            className={`bg-glow px-5 py-16 [--glow-h:58%] [--glow-strength:30%] [--glow-w:95%] [--glow-x:50%] [--glow-y:27%] md:py-24 md:[--glow-h:62%] md:[--glow-w:52%] md:[--glow-y:50%] ${
              index % 2 === 0 ? "md:[--glow-x:32%]" : "md:[--glow-x:68%]"
            }`}
          >
            <div
              className={`mx-auto flex max-w-4xl flex-col items-center gap-10 md:justify-between ${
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
              <PhonePlaceholder label={`${feature.badge} 이미지 자리`} />
            </div>
          </section>
        ))}

        <section className="bg-tint px-5 py-16 md:py-24">
          <div className="mx-auto max-w-5xl">
            <h2 className={`text-center ${headingClass}`}>
              이미 검증된 CBT 인지치료 기법을 적용
            </h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {evidence.map((item) => (
                <li
                  key={item.figure}
                  className="rounded-2xl bg-background p-6 text-center"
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
            우울, 무기력 극복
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
