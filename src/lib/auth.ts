import { cookies } from "next/headers";

export type Session = {
  user: string;
  role: "user" | "admin";
};

const COOKIE_NAME = "autz_session";

function encodeSession(session: Session) {
  return Buffer.from(JSON.stringify(session), "utf8").toString("base64url");
}

function decodeSession(value: string): Session | null {
  try {
    const parsed = JSON.parse(Buffer.from(value, "base64url").toString("utf8"));
    if (
      typeof parsed.user === "string" &&
      (parsed.role === "user" || parsed.role === "admin")
    ) {
      return parsed;
    }
  } catch {
    return null;
  }

  return null;
}

export async function getSession() {
  const cookieStore = await cookies();
  const rawSession = cookieStore.get(COOKIE_NAME)?.value;
  return rawSession ? decodeSession(rawSession) : null;
}

export function sessionCookie(session: Session) {
  return {
    name: COOKIE_NAME,
    value: encodeSession(session),
    options: {
      httpOnly: true,
      sameSite: "lax" as const,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60,
    },
  };
}

export function expiredSessionCookie() {
  return {
    name: COOKIE_NAME,
    value: "",
    options: {
      httpOnly: true,
      sameSite: "lax" as const,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 0,
    },
  };
}
