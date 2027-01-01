"use client";

import { Check, Copy, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { ArtTile, btnSmDark, btnSmOutline, portalCard, portalMuted } from "@/components/dashboard/portal-ui";

export function TeacherCodeCard({ code }: { code: string | null }) {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    if (!code) return;
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section className={`${portalCard} mt-4 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6`}>
      <div className="flex items-center gap-4">
        <ArtTile kind="bulb" bg="#FFF6CC" size={56} art={48}/>
        <div>
          <h2 className="font-sans text-lg font-semibold tracking-normal">Багш баталгаажуулах код</h2>
          <p className={`mt-1 text-sm ${portalMuted}`}>
            Танай сургуулийн багш бүртгүүлэхдээ энэ кодыг ашиглана.
          </p>
        </div>
      </div>

      {code ? (
        <div className="flex flex-wrap items-center gap-2">
          <code className="min-w-40 rounded-xl bg-[#F6F7FB] px-4 py-2.5 text-center text-sm font-bold tracking-[.12em] text-[#2B4BE8]">
            {visible ? code : "••••-••••-••••"}
          </code>
          <button
            type="button"
            onClick={() => setVisible((current) => !current)}
            className={`${btnSmOutline} !w-10 !px-0`}
            aria-label={visible ? "Кодыг нуух" : "Кодыг харах"}
          >
            {visible ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
          <button
            type="button"
            onClick={copyCode}
            className={btnSmDark}
          >
            {copied ? <Check size={16}/> : <Copy size={16}/>}<span aria-live="polite">{copied ? "Хуулагдсан" : "Хуулах"}</span>
          </button>
        </div>
      ) : (
        <p className="rounded-xl bg-[#FEF3C7] px-4 py-2.5 text-sm font-medium text-[#B45309]">
          Код хараахан тохируулагдаагүй байна.
        </p>
      )}
    </section>
  );
}
