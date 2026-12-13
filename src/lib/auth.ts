import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "df_admin";
const MAX_AGE = 60 * 60 * 12; // 12 hours

const secret = () => process.env.ADMIN_SECRET || "";
const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("hex");

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export const adminConfigured = () => Boolean(process.env.ADMIN_PASSWORD && secret());

export function checkPassword(input: string) {
  const real = process.env.ADMIN_PASSWORD || "";
  // Compare digests so length differences leak nothing.
  return adminConfigured() && safeEqual(sign("pw:" + input), sign("pw:" + real));
}

export async function startSession() {
  const exp = String(Math.floor(Date.now() / 1000) + MAX_AGE);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  if (!adminConfigured()) return false;
  const [exp, sig] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  return Boolean(exp && sig) && safeEqual(sig, sign(exp)) && Number(exp) > Date.now() / 1000;
}
