import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { PortalHeader } from "@/components/dashboard/portal-shell";
import { ArtTile, btnSmDark, Notice, portalCard, portalInput, portalMuted, SectionTitle, StatCard } from "@/components/dashboard/portal-ui";
import { TeacherShell } from "@/components/teacher/teacher-shell";
import { StudentProgressTable } from "@/components/teacher/student-progress-table";
import { TeacherVerificationState } from "@/components/teacher/teacher-verification-state";
import { EmptyState } from "@/components/ui/empty-state";
import { getTeacherOverview } from "@/lib/data/classrooms";
import { createClass } from "./actions";

export const metadata: Metadata = { title: "Багшийн хяналтын самбар", robots: { index: false, follow: false } };

const tiles = ["#E8EEFF", "#EFE6FF", "#E9FBF2", "#FFF0E6"];

export default async function TeacherPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const [data, query] = await Promise.all([getTeacherOverview(), searchParams]);
  if (data.verificationStatus !== "approved") return <TeacherShell name={data.teacherName} schoolName={data.schoolName}><TeacherVerificationState status={data.verificationStatus} schoolName={data.schoolName}/></TeacherShell>;
  const attempts = data.students.reduce((sum, student) => sum + student.attempts, 0);
  const tested = data.students.filter((student) => student.attempts > 0);
  const accuracy = tested.length ? Math.round(tested.reduce((sum, student) => sum + student.accuracy, 0) / tested.length) : null;
  return <TeacherShell name={data.teacherName} schoolName={data.schoolName}>
    <PortalHeader title={`Сайн уу, ${data.teacherName}`} description="Анги болон сурагчдынхаа сургалтын явцыг нэг дор хянаарай." action={<form action={createClass} className="flex w-full gap-2 sm:w-auto"><input name="name" required minLength={2} maxLength={80} aria-label="Шинэ ангийн нэр" placeholder="Шинэ ангийн нэр" className={`${portalInput} !h-10 min-w-0 sm:!w-56`}/><button className={`${btnSmDark} shrink-0`}><Plus size={16}/>Анги үүсгэх</button></form>}/>
    {query.error && <div className="mt-5"><Notice tone="error">Анги үүсгэж чадсангүй. Нэрээ шалгаад дахин оролдоно уу.</Notice></div>}
    <section className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      <StatCard art="gradcap" tile="#E8EEFF" label="Анги" value={String(data.classes.length)} note="Таны үүсгэсэн"/>
      <StatCard art="notebook" tile="#EFE6FF" label="Сурагч" value={String(data.students.length)} note="Бүх ангид"/>
      <StatCard art="scorecard" tile="#FFF0E6" label="Өгсөн сорил" value={attempts.toLocaleString("en-US")} note="Нийт дууссан"/>
      <StatCard art="target" tile="#E9FBF2" label="Дундаж нарийвчлал" value={accuracy === null ? "—" : `${accuracy}%`} note="Сорил өгсөн сурагчид"/>
    </section>
    <section className="mt-8">
      <SectionTitle title="Миний ангиуд" text="Кодыг сурагчдадаа өгч ангидаа нэгтгээрэй."/>
      {data.classes.length ? <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{data.classes.map((item, index) => {
        const count = data.students.filter((student) => student.classIds.includes(item.id)).length;
        return <Link key={item.id} href={`/teacher/classes/${item.id}`} className={`${portalCard} group p-5 transition hover:border-[#C9CDDA]`}>
          <div className="flex items-start justify-between gap-3"><ArtTile kind="gradcap" bg={tiles[index % tiles.length]} size={56} art={48}/><span className="rounded-lg bg-[#F6F7FB] px-2.5 py-1 font-mono text-sm font-bold tracking-[.18em] text-[#2B4BE8]">{item.code}</span></div>
          <h3 className="mt-4 font-sans text-[17px] font-semibold tracking-normal">{item.name}</h3>
          <p className={`mt-1 flex items-center justify-between text-sm ${portalMuted}`}>{count} сурагч<ArrowRight size={16} className="text-[#9AA0B4] transition group-hover:text-[#2B4BE8]"/></p>
        </Link>;
      })}</div> : <EmptyState className="mt-4" pose="wave" title="Одоогоор анги алга" text="Дээрх талбарт нэр өгөөд эхний ангиа үүсгээрэй."/>}
    </section>
    <section className="mt-8"><SectionTitle title="Бүх сурагчийн явц" text="Таны бүх ангийн нэгтгэсэн үзүүлэлт."/><div className="mt-4"><StudentProgressTable students={data.students}/></div></section>
  </TeacherShell>;
}
