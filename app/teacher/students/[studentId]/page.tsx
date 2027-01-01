import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ShieldCheck } from "lucide-react";
import { PortalHeader } from "@/components/dashboard/portal-shell";
import { ArtTile, portalCard, portalMuted, portalRows, SectionTitle, StatCard } from "@/components/dashboard/portal-ui";
import { TeacherShell } from "@/components/teacher/teacher-shell";
import { EmptyState } from "@/components/ui/empty-state";
import { getTeacherOverview } from "@/lib/data/classrooms";

export const metadata: Metadata = { title: "Сурагчийн дэлгэрэнгүй явц", robots: { index: false, follow: false } };
const date = new Intl.DateTimeFormat("mn-MN", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ulaanbaatar" });
const alertPill = "inline-flex items-center gap-1.5 rounded-full bg-[#FFE4E6] px-3 py-1 text-xs font-semibold text-[#BE123C]";

export default async function TeacherStudentPage({ params, searchParams }: { params: Promise<{ studentId: string }>; searchParams: Promise<{ class?: string }> }) {
  const [{ studentId }, query] = await Promise.all([params, searchParams]);
  const data = await getTeacherOverview(query.class);
  const student = data.students.find((item) => item.id === studentId);
  const back = query.class ? `/teacher/classes/${query.class}` : "/teacher";
  if (!student) return <TeacherShell name={data.teacherName} schoolName={data.schoolName}><EmptyState heading="h1" pose="oops" title="Сурагч олдсонгүй" text="Энэ сурагч таны ангид бүртгэлгүй байна." action={<Link href={back} className="btn-outline">Буцах</Link>}/></TeacherShell>;
  return <TeacherShell name={data.teacherName} schoolName={data.schoolName}>
    <PortalHeader back={{ href: back, label: query.class ? "Анги руу буцах" : "Самбар руу буцах" }} title={student.name} description={student.latestActivity ? `Сүүлд идэвхтэй: ${date.format(new Date(student.latestActivity))}` : "Идэвх бүртгэгдээгүй байна."}/>
    <section className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      <StatCard art="target" tile="#EFE6FF" label="Нарийвчлал" value={student.attempts ? `${student.accuracy}%` : "—"} note="Бүх сорилын дундаж"/>
      <StatCard art="scorecard" tile="#E8EEFF" label="Өгсөн сорил" value={String(student.attempts)} note="Дуусгасан"/>
      <StatCard art="notebook" tile="#E9FBF2" label="Дууссан хичээл" value={String(student.completedLessons)} note={`${student.openedLessons} хичээл нээсэн`}/>
      <StatCard art="stopwatch" tile="#FFF0E6" label="Хяналтын зөрчил" value={String(student.integrityEvents)} note={student.integrityEvents ? `${student.flaggedAttempts} шалгалтад` : "Зөрчилгүй"}/>
    </section>
    {student.integrityAlerts.length > 0 && <section className={`${portalCard} mt-4 p-5 sm:p-6`}>
      <h2 className="flex items-center gap-2 font-sans text-lg font-semibold tracking-normal"><AlertTriangle size={18} className="text-[#BE123C]"/>Шалгалтын хяналтын анхааруулга</h2>
      <div className={`mt-3 ${portalRows}`}>{student.integrityAlerts.map((alert) => <article key={alert.attemptId} className="flex flex-wrap items-center justify-between gap-2 py-3.5"><div><p className="text-[15px] font-semibold">{alert.test?.title ?? "Шалгалт"}</p><p className={`mt-1 text-xs ${portalMuted}`}>Сүүлийн тэмдэглэгээ: {date.format(new Date(alert.events.at(-1)!.occurredAt))}</p></div><span className={alertPill}>{alert.events.length} үйлдэл · {alert.status === "in_progress" ? "Одоо өгч байна" : "Дууссан"}</span></article>)}</div>
    </section>}
    <section className={`${portalCard} mt-4 p-5 sm:p-6`}>
      <SectionTitle title="Шалгалтын түүх"/>
      {student.history.length ? <div className={`mt-3 ${portalRows}`}>{student.history.map((attempt) => <article key={attempt.id} className="flex flex-wrap items-center gap-4 py-3.5">
        <ArtTile kind="notebook" bg="#E8EEFF" size={48} art={40} className="hidden !rounded-2xl sm:grid"/>
        <div className="min-w-0 flex-1"><p className="text-[15px] font-semibold">{attempt.test?.title ?? "Шалгалт"}</p><p className={`mt-1 text-xs ${portalMuted}`}>{[attempt.test?.exam_type === "EYESH" ? "ЭЕШ" : attempt.test?.exam_type, attempt.test?.subject, attempt.completed_at && date.format(new Date(attempt.completed_at))].filter(Boolean).join(" · ")}</p>{attempt.integrityEvents.length ? <p className={`mt-2 ${alertPill}`}><AlertTriangle size={13}/>{attempt.integrityEvents.length} сэжигтэй үйлдэл</p> : <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#15803D]"><ShieldCheck size={13}/>Хяналтын зөрчилгүй</p>}</div>
        <div className="text-right"><p className="font-display text-xl font-medium tracking-[-0.02em]">{Number(attempt.score ?? 0)}<span className="text-sm text-[#9AA0B4]"> / 800</span></p><p className={`text-xs font-medium ${portalMuted}`}>{attempt.answers.correct}/{attempt.answers.total} зөв</p></div>
      </article>)}</div> : <p className={`mt-4 rounded-2xl bg-[#F6F7FB] px-5 py-8 text-center text-sm ${portalMuted}`}>Шалгалт өгсөн түүх алга.</p>}
    </section>
  </TeacherShell>;
}
