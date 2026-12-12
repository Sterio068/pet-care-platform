"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; id?: string }
  | { kind: "error"; message: string };

const fieldClass =
  "w-full rounded-[12px] border border-cream-300 bg-cream-50 px-4 py-2.5 text-base text-ink-900 placeholder:text-ink-300 focus:border-brand-500 focus:bg-[var(--surface-elevated)] focus:outline-none focus:ring-2 focus:ring-brand-200 transition-all";

export function ContactForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [page, setPage] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status.kind === "sending") return;
    if (message.trim().length < 10) {
      setStatus({ kind: "error", message: "留言請至少寫 10 個字。" });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact, page, message, website }),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok: true; id?: string }
        | { ok: false; error: string }
        | null;
      if (data?.ok) {
        setStatus({ kind: "sent", id: data.id });
        setName("");
        setContact("");
        setPage("");
        setMessage("");
        return;
      }
      setStatus({
        kind: "error",
        message: data && !data.ok ? data.error : "留言暫時送不出去，請稍後再試。",
      });
    } catch {
      setStatus({ kind: "error", message: "網路連線不穩，留言沒有送出，請稍後再試。" });
    }
  };

  if (status.kind === "sent") {
    return (
      <div role="status" className="rounded-[14px] bg-accent-50 p-5 text-ink-900">
        <p className="font-semibold mb-1">已收到你的留言，謝謝！</p>
        <p className="text-sm text-ink-500 leading-relaxed">
          {status.id ? `回報編號：${status.id}。` : ""}
          如果你有留聯絡方式，需要時我們會回覆你。
        </p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="mt-3 text-sm font-semibold text-brand-600 hover:underline"
        >
          再寫一則
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-ink-900 mb-1.5">
          留言內容（必填）
        </label>
        <textarea
          id="contact-message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={6}
          maxLength={1000}
          required
          placeholder="你看到的問題、想補充的來源，或合作內容"
          className={fieldClass}
        />
        <p className="mt-1.5 text-xs text-ink-500">{message.length} / 1000 字</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-ink-900 mb-1.5">
            稱呼（選填）
          </label>
          <input
            id="contact-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={40}
            autoComplete="name"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="contact-contact" className="block text-sm font-semibold text-ink-900 mb-1.5">
            聯絡方式（選填，想收到回覆再填）
          </label>
          <input
            id="contact-contact"
            value={contact}
            onChange={(event) => setContact(event.target.value)}
            maxLength={120}
            autoComplete="email"
            placeholder="Email 或其他聯絡方式"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-page" className="block text-sm font-semibold text-ink-900 mb-1.5">
          相關頁面網址（選填）
        </label>
        <input
          id="contact-page"
          value={page}
          onChange={(event) => setPage(event.target.value)}
          maxLength={300}
          inputMode="url"
          placeholder="https://maohai.org/..."
          className={fieldClass}
        />
      </div>

      <div aria-hidden="true" className="hidden">
        <label htmlFor="contact-website">網站</label>
        <input
          id="contact-website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      {status.kind === "error" && (
        <p role="alert" className="text-sm text-red-600">
          {status.message}
        </p>
      )}

      <Button type="submit" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "送出中…" : "送出留言"}
      </Button>
      <p className="text-xs text-ink-500 leading-relaxed">
        留言只有站長看得到，不會公開。請不要填寫地址、身分證號等不必要的個人資料。
      </p>
    </form>
  );
}
