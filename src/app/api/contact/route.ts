import { NextResponse, type NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// 留言由伺服器端轉送到技檢站的回報 API，存在站長的私人 GitHub repo，
// 由 GitHub 寄通知給站長。本站不需要任何密鑰，前端也不會出現站長信箱。
const FORWARD_URL = "https://jijian.org/api/feedback";
const FORWARD_SOURCE = "maohai-contact";
const FORWARD_TIMEOUT_MS = 10_000;

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 1000;
const MAX_NAME_LENGTH = 40;
const MAX_CONTACT_LENGTH = 120;
const MAX_PAGE_LENGTH = 300;
const buckets = new Map<string, number[]>();

type ContactResult =
  | { ok: true; id?: string }
  | { ok: false; error: string };

function reply(body: ContactResult, status = 200) {
  const response = NextResponse.json(body, { status });
  response.headers.set("Cache-Control", "no-store, max-age=0");
  return response;
}

function clientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || "anonymous";
}

function isRateLimited(key: string, now = Date.now()): boolean {
  const fresh = (buckets.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (fresh.length >= MAX_PER_WINDOW) {
    buckets.set(key, fresh);
    return true;
  }
  buckets.set(key, [...fresh, now]);
  return false;
}

function clean(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/gu, "")
    .replace(/\r\n?/gu, "\n")
    .trim()
    .slice(0, maxLength);
}

function pageFrom(value: string): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value, "https://maohai.org");
    if (url.hostname !== "maohai.org" && url.hostname !== "www.maohai.org") return undefined;
    return `https://maohai.org${url.pathname}`;
  } catch {
    return undefined;
  }
}

export async function POST(request: NextRequest) {
  let payload: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") throw new Error("not an object");
    payload = parsed as Record<string, unknown>;
  } catch {
    return reply({ ok: false, error: "表單內容讀取失敗，請重新整理頁面再試一次。" }, 400);
  }

  // 隱藏欄位有填代表是機器人，假裝成功但不轉送。
  if (clean(payload.website, 200)) {
    return reply({ ok: true });
  }

  const message = clean(payload.message, MAX_MESSAGE_LENGTH);
  const name = clean(payload.name, MAX_NAME_LENGTH).replace(/\n+/gu, " ");
  const contact = clean(payload.contact, MAX_CONTACT_LENGTH).replace(/\n+/gu, " ");
  const page = pageFrom(clean(payload.page, MAX_PAGE_LENGTH));

  if (message.length < MIN_MESSAGE_LENGTH) {
    return reply({ ok: false, error: `留言請至少寫 ${MIN_MESSAGE_LENGTH} 個字。` }, 400);
  }

  if (isRateLimited(clientKey(request))) {
    return reply({ ok: false, error: "送出次數太多了，請過一小時再試。" }, 429);
  }

  const issue = [name ? `稱呼：${name}` : null, page ? `相關頁面：${page}` : null, name || page ? "" : null, message]
    .filter((line): line is string => line !== null)
    .join("\n");

  try {
    const response = await fetch(FORWARD_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "User-Agent": "maohai-contact-form/1.0" },
      body: JSON.stringify({
        source: FORWARD_SOURCE,
        pageUrl: page ?? "https://maohai.org/contact",
        issue,
        contact: contact || undefined,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(FORWARD_TIMEOUT_MS),
    });

    if (response.status === 429) {
      return reply({ ok: false, error: "目前留言太多，請過一小時再試。" }, 429);
    }

    const data = (await response.json().catch(() => null)) as {
      success?: boolean;
      data?: { durable?: boolean; submission?: { id?: string } } | null;
    } | null;

    // 只有真的存進工單才算成功；回傳給瀏覽器的只有回報編號。
    if (response.ok && data?.success && data.data?.durable) {
      return reply({ ok: true, id: data.data.submission?.id });
    }
  } catch {
    // 連線逾時或失敗，往下回友善錯誤。
  }

  return reply(
    { ok: false, error: "留言暫時送不出去，請稍後再試。你寫的內容還在表單裡。" },
    503,
  );
}
