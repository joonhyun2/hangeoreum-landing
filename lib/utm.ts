/** 어떤 광고로 왔는지 알려 주는 주소 뒤의 값들 */
export const UTM_KEYS = ["utm_source", "utm_campaign", "utm_content"] as const;

export type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>;

const STORAGE_KEY = "utm";

/** 지금 주소에 UTM이 있으면 이 탭에 기억해 둔다 */
export function rememberUtm() {
  const params = new URLSearchParams(window.location.search);
  const utm: Utm = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) utm[key] = value;
  }
  if (Object.keys(utm).length === 0) return;

  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(utm));
  } catch {
    // 저장을 막아 둔 브라우저에서는 UTM 없이 신청을 받는다
  }
}

export function recallUtm(): Utm {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}");
  } catch {
    return {};
  }
}
