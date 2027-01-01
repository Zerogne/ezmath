import Link from "next/link";
import { AlertTriangle, Check, CheckCircle2, Trophy, X } from "lucide-react";
import { PortalHeader } from "@/components/dashboard/portal-shell";
import { ArtTile, btnSmDark, btnSmOutline, Chip, Notice, portalCard, portalMuted, portalRows, SectionTitle, StatCard } from "@/components/dashboard/portal-ui";
import { SchoolShell } from "@/components/school/school-shell";
import { TeacherCodeCard } from "@/components/school/teacher-code-card";
import { getSchoolDashboard } from "@/lib/data/school-dashboard";
import { LeaderboardTable } from "@/components/dashboard/leaderboard";
import { loadLeaderboard } from "@/lib/data/leaderboard";
import { reviewTeacher } from "./actions";

const teacherStatus = {
  pending: { label: "Хүлээгдэж буй", tone: "amber" },
  approved: { label: "Баталгаажсан", tone: "green" },
  rejected: { label: "Татгалзсан", tone: "grey" },
} as const;
const tiles = ["#E8EEFF", "#EFE6FF", "#E9FBF2", "#FFF0E6"];
const date = new Intl.DateTimeFormat("mn-MN", { dateStyle: "medium", timeZone: "Asia/Ulaanbaatar" });

export default async function SchoolPage({ searchParams }: { searchParams: Promise<{ error?: string; teacherUpdated?: string }> }) {
  const [data, query] = await Promise.all([getSchoolDashboard(), searchParams]);
  const leaderboard = await loadLeaderboard("school");

  return <SchoolShell name={data.accountName} schoolName={data.schoolName}>
    <PortalHeader title={data.schoolName} description="Багш, анги, сурагчдын сургалтын үйл ажиллагааны нэгдсэн хяналт."/>
    {(data.mustChangePassword || query.error || query.teacherUpdated) && <div className="mt-5 space-y-3">
      {data.mustChangePassword && <div role="alert" className="flex flex-col gap-3 rounded-2xl bg-[#FEF3C7] p-4 text-sm text-[#92400E] sm:flex-row sm:items-center"><AlertTriangle size={18} className="shrink-0"/><p className="flex-1">Та түр нууц үгээр нэвтэрсэн байна. Өөрийн нууц үгээ тохируулна уу.</p><Link href="/school/settings#password" className={`${btnSmDark} shrink-0`}>Нууц үг солих</Link></div>}
      {query.error && <Notice tone="error">Багшийн хүсэлтийг шинэчилж чадсангүй. Дахин оролдоно уу.</Notice>}
      {query.teacherUpdated && <Notice tone="success"><CheckCircle2 size={16}/>Багшийн эрхийн төлөв амжилттай шинэчлэгдлээ.</Notice>}
    </div>}

    <section className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      <StatCard art="laptop" tile="#E8EEFF" label="Багш" value={String(data.teacherCount)} note={data.pendingTeacherCount ? `${data.pendingTeacherCount} хүлээгдэж буй` : "Баталгаажсан"}/>
      <StatCard art="gradcap" tile="#EFE6FF" label="Сурагч" value={data.studentCount.toLocaleString("en-US")} note={`${data.classCount} ангид`}/>
      <StatCard art="scorecard" tile="#FFF0E6" label="Өгсөн сорил" value={data.completedAttempts.toLocaleString("en-US")} note="Нийт дууссан"/>
      <StatCard art="notebook" tile="#E9FBF2" label="Дууссан хичээл" value={data.completedLessons.toLocaleString("en-US")} note="Бүх сурагчийн нийлбэр"/>
    </section>

    <TeacherCodeCard code={data.teacherCode}/>

    {data.pendingTeachers.length > 0 && <section className={`${portalCard} mt-4 p-5 sm:p-6`}>
      <SectionTitle title="Баталгаажуулалт хүлээж буй багш" text="Танай сургуулийн кодоор бүртгүүлсэн хүсэлтүүд." action={<Chip tone="amber">{data.pendingTeacherCount}</Chip>}/>
      <div className={`mt-3 ${portalRows}`}>{data.pendingTeachers.map((teacher) => <div key={teacher.id} className="flex flex-wrap items-center gap-3 py-3.5">
        <div className="min-w-0 flex-1 basis-48"><p className="text-[15px] font-semibold">{teacher.name}</p><p className={`mt-1 text-xs ${portalMuted}`}>Хүсэлт: {date.format(new Date(teacher.createdAt))}</p></div>
        <div className="flex gap-2"><ReviewButton teacherId={teacher.id} status="approved"/><ReviewButton teacherId={teacher.id} status="rejected"/></div>
      </div>)}</div>
    </section>}

    {leaderboard.length > 0 && <section className={`${portalCard} mt-4 p-5 sm:p-6`}><h2 className="inline-flex items-center gap-2 font-sans text-lg font-semibold tracking-normal"><Trophy size={18} className="text-[#F5B700]"/>Энэ 7 хоногийн шилдэг сурагчид</h2><p className={`mt-1 text-sm ${portalMuted}`}>Даваа гарагаас хойш зөв бодсон бодлогын тоогоор.</p><div className="mt-3"><LeaderboardTable rows={leaderboard} limit={10}/></div></section>}

    <div className="mt-4 grid gap-4 xl:grid-cols-2">
      <section className={`${portalCard} h-fit p-5 sm:p-6`}>
        <SectionTitle title="Ангиуд" text={`${data.classCount} анги`}/>
        {data.classes.length ? <div className={`mt-3 ${portalRows}`}>{data.classes.map((item, index) => <div key={item.id} className="flex items-center gap-4 py-3.5">
          <ArtTile kind="gradcap" bg={tiles[index % tiles.length]} size={48} art={40} className="!rounded-2xl"/>
          <div className="min-w-0 flex-1"><p className="truncate text-[15px] font-semibold">{item.name}</p><p className={`mt-1 truncate text-xs ${portalMuted}`}>{item.teacherName} · <span className="font-mono font-semibold tracking-wider text-[#2B4BE8]">{item.code}</span></p></div>
          <Chip tone="blue">{item.studentCount} сурагч</Chip>
        </div>)}</div> : <Empty text="Анги үүсээгүй байна. Баталгаажсан багш ангиа үүсгэнэ."/>}
      </section>
      <section className={`${portalCard} h-fit p-5 sm:p-6`}>
        <SectionTitle title="Багш нар" text={`${data.teachers.length} бүртгэлтэй`}/>
        {data.teachers.length ? <div className={`mt-3 ${portalRows}`}>{data.teachers.map((teacher) => <div key={teacher.id} className="flex items-center gap-4 py-3.5">
          <div className="min-w-0 flex-1"><p className="truncate text-[15px] font-semibold">{teacher.name}</p><p className={`mt-1 text-xs ${portalMuted}`}>{teacher.classes} анги · {teacher.students} сурагч</p></div>
          <Chip tone={teacherStatus[teacher.status].tone}>{teacherStatus[teacher.status].label}</Chip>
        </div>)}</div> : <Empty text="Багш бүртгүүлээгүй байна. Дээрх кодыг багш нартаа өгөөрэй."/>}
      </section>
    </div>
  </SchoolShell>;
}

function ReviewButton({ teacherId, status }: { teacherId: string; status: "approved" | "rejected" }) {
  return <form action={reviewTeacher}><input type="hidden" name="teacherId" value={teacherId}/><input type="hidden" name="status" value={status}/>{status === "approved"
    ? <button className={btnSmDark}><Check size={16} aria-hidden="true"/>Зөвшөөрөх</button>
    : <button className={`${btnSmOutline} !border-[#FECACA] !text-red-700 hover:bg-red-50`}><X size={16} aria-hidden="true"/>Татгалзах</button>}</form>;
}

function Empty({ text }: { text: string }) { return <p className={`mt-4 rounded-2xl bg-[#F6F7FB] px-5 py-8 text-center text-sm ${portalMuted}`}>{text}</p>; }
