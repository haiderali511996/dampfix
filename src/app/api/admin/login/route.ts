import { NextResponse } from "next/server";
import { adminConfigured, checkPassword, endSession, startSession } from "@/lib/auth";

export async function POST(req: Request) {
  if (!adminConfigured()) return NextResponse.json({ error: "Admin login is not set up on this server." }, { status: 503 });
  const { password } = await req.json().catch(() => ({ password: "" }));
  if (!checkPassword(String(password ?? ""))) {
    await new Promise((r) => setTimeout(r, 900)); // slow down guessing
    return NextResponse.json({ error: "Wrong password." }, { status: 401 });
  }
  await startSession();
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  await endSession();
  return NextResponse.json({ ok: true });
}
