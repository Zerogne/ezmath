import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarClock, CheckCircle2, Clock3, ListChecks, Plus, Trophy } from "lucide-react";
import { PortalHeader } from "@/components/dashboard/portal-shell";
import { ArtTile, btnSmDark, Chip, classExamStatus, Notice, portalCard, portalMuted, portalRows, SectionTitle } from "@/components/dashboard/portal-ui";
import { TeacherShell } from "@/components/teacher/teacher-shell";
import { StudentProgressTable } from "@/components/teacher/student-progress-table";
import { TeacherVerificationState } from "@/components/teacher/teacher-verification-state";
import { getTeacherOverview } from "@/lib/data/classrooms";
import { getTeacherClassExams } from "@/lib/data/class-exams";
import { EmptyState } from "@/components/ui/empty-state";
import { LeaderboardTable } from "@/components/dashboard/leaderboard";
import { loadLeaderboard } from "@/lib/data/leaderboard";

export const metadata: Metadata = { title: "Ангийн явц", robots: { index: false, follow: false } };

export default async function TeacherClassPage({ params, searchParams }: { params: Promise<{ classId: string }>; searchParams: Promise<{ created?: string }> }) {
  const [{ classId }, query] = await Promise.all([params, searchParams]);
  const data = await getTeacherOverview(classId);
  if (data.verificationStatus !== "approved") return <TeacherShell name={data.teacherName} schoolName={data.schoolName}><TeacherVerificationState status={data.verificationStatus} schoolName={data.schoolName}/></TeacherShell>;
  if (!data.selected) return <TeacherShell name={data.teacherName} schoolName={data.schoolName}><EmptyState heading="h1" pose="oops" title="Анги олдсонгүй" action={<Link href="/teacher" className="btn-outline">Самбар руу буцах</Link>}/></TeacherShell>;
  const [exams, leaderboard] = await Promise.all([getTeacherClassExams(classId), loadLeaderboard("class", classId)]);
  const students = data.students.filter((student) => student.classIds.includes(classId));
  return <TeacherShell name={data.teacherName} schoolName={data.schoolName}>
    <PortalHeader back={{ href: "/teacher", label: "Бүх анги" }} title={data.selected.name} description={`${students.length} сурагч`} action={<div className={`${portalCard} px-5 py-3`}><p className={`text-xs font-medium ${portalMuted}`}>Ангийн код</p><p className="mt-0.5 select-all font-mono text-lg font-bold tracking-[.2em] text-[#2B4BE8]">{data.selected.code}</p></div>}/>
    {query.created && <div className="mt-5"><Notice tone="success"><CheckCircle2 size={16}/>Анги үүслээ. Кодыг сурагчдадаа өгөөрэй.</Notice></div>}
    <section className={`${portalCard} mt-6 p-5 sm:p-6`}>
      <SectionTitle title="Ангийн шалгалтууд" text="Сангаас сонгоод эхлүүлэх эсвэл товлох." action={<Link href={`/teacher/classes/${classId}/exams/new`} className={btnSmDark}><Plus size={16}/>Шалгалт үүсгэх</Link>}/>
      {exams.length ? <div className={`mt-4 ${portalRows}`}>{exams.map((exam) => <Link key={exam.id} href={`/teacher/exams/${exam.id}`} className="group flex items-center gap-4 py-3.5">
        <ArtTile kind="scorecard" bg="#EFE6FF" size={48} art={40} className="!rounded-2xl"/>
        <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-sans text-[15px] font-semibold tracking-normal transition group-hover:text-[#2B4BE8]">{exam.title}</h3><Chip tone={classExamStatus[exam.status].tone}>{classExamStatus[exam.status].label}</Chip></div><p className={`mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium ${portalMuted}`}><span className="inline-flex items-center gap-1"><ListChecks size={14}/>{exam.questionCount} асуулт</span><span className="inline-flex items-center gap-1"><Clock3 size={14}/>{exam.durationMinutes} минут</span>{exam.startsAt && <span className="inline-flex items-center gap-1"><CalendarClock size={14}/>{formatDate(exam.startsAt)}</span>}</p></div>
        <ArrowRight size={16} className="shrink-0 text-[#9AA0B4] group-hover:text-[#2B4BE8]"/>
      </Link>)}</div> : <p className={`mt-4 rounded-2xl bg-[#F6F7FB] px-5 py-8 text-center text-sm ${portalMuted}`}>Шалгалт үүсгээгүй байна.</p>}
    </section>
    {leaderboard.length > 0 && <section className={`${portalCard} mt-4 p-5 sm:p-6`}><h2 className="inline-flex items-center gap-2 font-sans text-lg font-semibold tracking-normal"><Trophy size={18} className="text-[#F5B700]"/>Энэ 7 хоногийн шилдэг</h2><p className={`mt-1 text-sm ${portalMuted}`}>Даваа гарагаас хойш зөв бодсон бодлогоор. Сурагчид ангийнхаа жагсаалтыг өөрсдөө харна.</p><div className="mt-3"><LeaderboardTable rows={leaderboard} limit={10}/></div></section>}
    <section className="mt-8"><SectionTitle title="Сурагчдын явц" text="Нэр дээр дарж дэлгэрэнгүйг харна."/><div className="mt-4"><StudentProgressTable students={students} classroomId={classId}/></div></section>
  </TeacherShell>;
}

function formatDate(value: string) { return new Intl.DateTimeFormat("mn-MN", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ulaanbaatar" }).format(new Date(value)); }
