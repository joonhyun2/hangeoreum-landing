// 둘 다 공개돼도 되는 값이다. 비어 있으면 그 도구에는 아무것도 보내지 않는다.
const GA_ID: string = "G-T178RGKRDG";
const PIXEL_ID: string = "1881565713055274";

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: unknown;
  loaded: boolean;
  version: string;
  disablePushState: boolean;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let started = false;
let landingSent = false;

// 개발 중에 만든 방문이 실제 숫자에 섞이지 않게 한다
function enabled() {
  return (
    process.env.NODE_ENV === "production" &&
    window.location.hostname !== "localhost"
  );
}

function loadScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

// gtag.js는 배열이 아니라 arguments 객체만 명령으로 읽는다
const gtag: (...args: unknown[]) => void = function () {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer?.push(arguments);
};

function start() {
  if (started) return;
  started = true;

  if (GA_ID) {
    window.dataLayer = window.dataLayer ?? [];
    gtag("js", new Date());
    gtag("config", GA_ID);
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
  }

  if (PIXEL_ID) {
    const fbq = ((...args: unknown[]) => {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    }) as Fbq;
    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    // 화면을 옮길 때마다 PageView를 저절로 보내지 않게 한다
    fbq.disablePushState = true;
    window.fbq = window._fbq = fbq;
    // 버튼 글자나 입력 칸 정보를 저절로 모아 보내지 않게 한다
    fbq("set", "autoConfig", false, PIXEL_ID);
    fbq("init", PIXEL_ID);
    loadScript("https://connect.facebook.net/en_US/fbevents.js");
  }
}

function send(event: string, params?: Record<string, string>, metaEvent?: string) {
  // 측정이 실패해도 신청은 계속돼야 한다
  try {
    if (!enabled()) return;
    start();
    if (GA_ID) gtag("event", event, params ?? {});
    if (PIXEL_ID && metaEvent) window.fbq?.("track", metaEvent);
  } catch {}
}

/** 신청을 마치고 첫 화면으로 돌아와도 방문은 한 번만 센다 */
export function trackLandingView() {
  if (landingSent) return;
  landingSent = true;
  send("landing_view", undefined, "PageView");
}

export function trackCtaClick() {
  send("cta_click");
}

/** 저장에 성공한 뒤에만 부른다. 답은 GA4에만 보내고 메타에는 보내지 않는다 */
export function trackSignupComplete(answer: string) {
  send("signup_complete", { answer }, "Lead");
}
