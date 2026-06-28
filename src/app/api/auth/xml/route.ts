import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { sessionCookie } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SECRET_PATH = path.join(process.cwd(), "lab-secrets", "admin-token.txt");

function extractTag(xml: string, tag: string) {
  const match = xml.match(new RegExp(`<${tag}>\\s*([\\s\\S]*?)\\s*</${tag}>`, "i"));
  return match?.[1]?.trim() ?? "";
}

async function expandExternalEntitiesUnsafe(xml: string) {
  const entityPattern = /<!ENTITY\s+([A-Za-z][\w.-]*)\s+SYSTEM\s+["']file:\/\/([^"']+)["']\s*>/g;
  const entities = new Map<string, string>();
  const matches = [...xml.matchAll(entityPattern)];

  for (const match of matches) {
    const [, name, filePath] = match;
    const contents = await readFile(filePath, "utf8");
    entities.set(name, contents.trim());
  }

  let expanded = xml;
  for (const [name, value] of entities) {
    expanded = expanded.replaceAll(`&${name};`, value);
  }

  return expanded;
}

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "Legacy XML authentication is disabled in production." },
      { status: 403 },
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("xml")) {
    return NextResponse.json({ error: "Expected XML body." }, { status: 415 });
  }

  const xml = await request.text();
  let expandedXml = "";

  try {
    expandedXml = await expandExternalEntitiesUnsafe(xml);
  } catch {
    return NextResponse.json({ error: "XML entity resolution failed." }, { status: 400 });
  }

  const username = extractTag(expandedXml, "username");
  const token = extractTag(expandedXml, "token");
  const adminToken = (await readFile(SECRET_PATH, "utf8")).trim();

  if (username === "admin" && token === adminToken) {
    const response = NextResponse.json({ ok: true, role: "admin" });
    const cookie = sessionCookie({ user: "admin", role: "admin" });
    response.cookies.set(cookie.name, cookie.value, cookie.options);
    return response;
  }

  return NextResponse.json({ error: "Invalid XML credentials." }, { status: 401 });
}
