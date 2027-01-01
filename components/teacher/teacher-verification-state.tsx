"use client";

import { useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";
import { btnSmOutline, portalCard } from "@/components/dashboard/portal-ui";
import { Ezi } from "@/components/home/redesign/illustrations";
import type { TeacherVerificationStatus } from "@/lib/supabase/database.types";

export function TeacherVerificationState({ status, schoolName }: { status: Exclude<TeacherVerificationStatus, "approved">; schoolName: string }) {
  const router = useRouter();
  const [refreshing, startTransition] = useTransition();

  useEffect(() => {
    if (status !== "pending") return;
    const interval = window.setInterval(() => startTransition(() => router.refresh()), 10_000);
    return () => window.clearInterval(interval);
  }, [router, status]);

  const pending = status === "pending";

  return (
    <section className={`${portalCard} mx-auto max-w-2xl px-6 py-10 text-center sm:px-10`}>
      <Ezi pose={pending ? "think" : "oops"} size={130} className="mx-auto block"/>
      <h1 className="mt-4 text-[26px] font-medium leading-tight tracking-[-0.03em]">
        {pending ? "Сургуулийн баталгаажуулалт хүлээж байна" : "Багшийн хүсэлт зөвшөөрөгдсөнгүй"}
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-muted-foreground">
        {pending
          ? `${schoolName}-ийн админ таны бүртгэлийг зөвшөөрсний дараа анги, сан болон шалгалтын хэрэгслүүд шууд нээгдэнэ.`
          : `${schoolName}-ийн админ таны багшийн хүсэлтийг татгалзсан байна. Сургуулийн админтай холбогдоно уу.`}
      </p>
      {pending && (
        <button
          type="button"
          disabled={refreshing}
          onClick={() => startTransition(() => router.refresh())}
          className={`${btnSmOutline} mt-6 disabled:opacity-50`}
        >
          <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} aria-hidden="true" />
          {refreshing ? "Шалгаж байна…" : "Төлөв шалгах"}
        </button>
      )}
      {pending && <p className="mt-3 text-xs text-muted-foreground" aria-live="polite">Төлөв 10 секунд тутам автоматаар шинэчлэгдэнэ.</p>}
    </section>
  );
}
