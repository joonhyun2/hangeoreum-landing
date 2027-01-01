"use client";

import { useEffect } from "react";
import { trackLandingView } from "@/lib/analytics";

/** 랜딩을 봤다고 측정 도구에 알린다 */
export function LandingView() {
  useEffect(trackLandingView, []);
  return null;
}
