import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getSettings, saveSettings } from "@/lib/db";

const denied = () => NextResponse.json({ error: "Sign in first." }, { status: 401 });

export async function GET() {
  if (!(await isAdmin())) return denied();
  return NextResponse.json({ settings: await getSettings() });
}

export async function PUT(req: Request) {
  if (!(await isAdmin())) return denied();
  try {
    return NextResponse.json({ settings: await saveSettings(await req.json()) });
  } catch (err) {
    console.error("settings save failed", err);
    return NextResponse.json({ error: "Could not save the settings." }, { status: 500 });
  }
}
