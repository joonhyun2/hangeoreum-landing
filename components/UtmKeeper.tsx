"use client";

import { useEffect } from "react";
import { rememberUtm } from "@/lib/utm";

/** 랜딩에 붙어 온 UTM이 신청 화면으로 옮겨 가도 사라지지 않게 한다 */
export function UtmKeeper() {
  useEffect(rememberUtm, []);
  return null;
}
