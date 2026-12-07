import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest } from "next/server";

function signature(value: string) {
  return createHmac("sha256", process.env.STUDIO_SESSION_SECRET || "").update(value).digest("hex");
}

export function isAuthorized(request: NextRequest) {
  if (!process.env.STUDIO_SESSION_SECRET) return false;
  const expected = "studio:" + signature("studio");
  const actual = request.cookies.get("studio_session")?.value || "";
  const a = Buffer.from(actual), b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
