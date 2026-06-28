import { NextResponse } from "next/server";
import { sessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (body?.username !== "demo" || body?.password !== "demo") {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true, role: "user" });
  const cookie = sessionCookie({ user: "demo", role: "user" });
  response.cookies.set(cookie.name, cookie.value, cookie.options);
  return response;
}
