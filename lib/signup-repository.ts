import "server-only";
import { createClient } from "@supabase/supabase-js";

export type Signup = {
  email: string;
  offer_answer: "yes" | "no";
  offer_price: number;
  utm_source: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
};

const UNIQUE_VIOLATION = "23505";

function connect() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error("SUPABASE_URL 또는 SUPABASE_SECRET_KEY가 없어요");
  }
  return createClient(url, key, { auth: { persistSession: false } });
}

/** 새 이메일이면 저장하고, 이미 신청한 이메일이면 답만 바꾼다 */
export async function saveSignup(signup: Signup) {
  const table = connect().from("signup");

  const { error } = await table.insert(signup);
  if (!error) return;
  if (error.code !== UNIQUE_VIOLATION) {
    throw new Error(`신청 저장 실패 (${error.code})`);
  }

  const { error: updateError } = await table
    .update({ offer_answer: signup.offer_answer })
    .eq("email", signup.email);
  if (updateError) throw new Error(`신청 수정 실패 (${updateError.code})`);
}
