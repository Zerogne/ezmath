import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ChevronDown, Clock3, ListChecks, LockKeyhole, Play } from "lucide-react";
import { activateClassExam, closeClassExam } from "@/app/class-exam-actions";
import { PortalHeader } from "@/components/dashboard/portal-shell";
import { btnSmDark, btnSmOutline, Chip, classExamStatus, Notice, portalCard, portalMuted, portalRows, SectionTitle } from "@/components/dashboard/portal-ui";
import { MathText } from "@/components/math/math-text";
import { TeacherShell } from "@/components/teacher/teacher-shell";
import { EmptyState } from "@/components/ui/empty-state";
import { formatScore } from "@/lib/class-exams/format";
import { getTeacherClassExam } from "@/lib/data/class-exams";

export const metadata: Metadata = { title: "Ангийн шалгалт", robots: { index: false, follow: false } };
const submissionLabels = { in_progress: "Өгч байна", submitted: "Шалгах шаардлагатай", graded: "Дүн гарсан" } as const;

export default async function TeacherExamPage({ params, searchParams }: { params: Promise<{ examId: string }>; searchParams: Promise<{ graded?: string; error?: string }> }) {
  const [{ examId }, query] = await Promise.all([params, searchParams]);
  const data = await getTeacherClassExam(examId);
  const { exam } = data;
  const pending = data.submissions.filter((submission) => submission.needsManualGrading).length;
  return <TeacherShell name={data.teacherName} schoolName={data.schoolName}>
    <PortalHeader back={{ href: `/teacher/classes/${exam.classroomId}`, label: exam.classroomName }} title={exam.title} action={<div className="flex gap-2">
      {exam.status === "draft" && <form action={activateClassExam}><input type="hidden" name="examId" value={exam.id}/><button className={btnSmDark}><Play size={15}/>Одоо эхлүүлэх</button></form>}
      {exam.status !== "closed" && exam.status !== "draft" && <form action={closeClassExam}><input type="hidden" name="examId" value={exam.id}/><button className={`${btnSmOutline} !border-[#FECACA] !text-red-700 hover:bg-red-50`}><LockKeyhole size={15}/>Хаах</button></form>}
    </div>}/>
    <div className="mt-3 flex flex-wrap gap-2"><Chip tone={classExamStatus[exam.status].tone}>{classExamStatus[exam.status].label}</Chip><Chip icon={<Clock3 size={13}/>}>{exam.durationMinutes} минут</Chip><Chip icon={<ListChecks size={13}/>}>{exam.questions.length} асуулт</Chip></div>
    {(query.graded || query.error) && <div className="mt-5">{query.graded ? <Notice tone="success"><CheckCircle2 size={16}/>Сурагчийн дүн хадгалагдлаа.</Notice> : <Notice tone="error">Дахин оролдоно уу.</Notice>}</div>}
    <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section className={`${portalCard} h-fit p-5 sm:p-6`}>
        <SectionTitle title="Сурагчдын илгээлт" text={`${data.submissions.length} оролдлого · ${pending} гараар шалгах`}/>
        {data.submissions.length ? <div className={`mt-3 ${portalRows}`}>{data.submissions.map((submission) => <div key={submission.id} className="flex flex-wrap items-center gap-3 py-3.5">
          <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><p className="text-[15px] font-semibold">{submission.studentName}</p><Chip tone={submission.needsManualGrading ? "amber" : submission.status === "graded" ? "green" : "grey"}>{submissionLabels[submission.status]}</Chip></div><p className={`mt-1 text-xs ${portalMuted}`}>{submission.status === "in_progress" ? `Эхэлсэн: ${formatDate(submission.startedAt)}` : `${formatScore(submission.totalScore)} / ${formatScore(submission.maxScore)} оноо`}</p></div>
          {submission.status !== "in_progress" && <Link href={`/teacher/exams/${exam.id}/submissions/${submission.id}`} className={submission.needsManualGrading ? btnSmDark : btnSmOutline}>{submission.needsManualGrading ? "Шалгах" : "Дүн харах"}</Link>}
        </div>)}</div> : <EmptyState className="mt-4 border-none" title="Илгээлт алга" text="Шалгалт өгсний дараа энд харагдана."/>}
      </section>
      <aside className={`${portalCard} h-fit p-5 sm:p-6`}>
        <h2 className="font-sans text-lg font-semibold tracking-normal">Мэдээлэл</h2>
        <dl className="mt-4 space-y-3 text-sm"><Info label="Эхлэх" value={exam.startsAt ? formatDate(exam.startsAt) : "Тохируулаагүй"}/><Info label="Хаагдах" value={exam.closesAt ? formatDate(exam.closesAt) : "Багш хаах хүртэл"}/><Info label="Нийт оноо" value={formatScore(exam.questions.reduce((sum, question) => sum + question.maxPoints, 0))}/></dl>
        {exam.instructions && <p className={`mt-4 whitespace-pre-wrap border-t-2 border-[#F4F5FA] pt-4 text-sm leading-6 ${portalMuted}`}>{exam.instructions}</p>}
      </aside>
    </div>
    <section className={`${portalCard} mt-4 p-5 sm:p-6`}>
      <SectionTitle title="Асуултууд ба хариу" text="Зөвхөн багшид харагдана."/>
      <div className={`mt-3 ${portalRows}`}>{exam.questions.map((question) => <details key={question.id} className="group py-3.5">
        <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl [&::-webkit-details-marker]:hidden"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F1F3F8] text-sm font-semibold">{question.position}</span><span className="min-w-0 flex-1"><span className="block text-[15px] font-semibold">{question.title}</span><span className={`mt-0.5 block text-xs ${portalMuted}`}>{question.topic} · {formatScore(question.maxPoints)} оноо</span></span><ChevronDown size={17} className="shrink-0 text-[#9AA0B4] transition group-open:rotate-180"/></summary>
        <div className="mt-4 rounded-2xl bg-[#F6F7FB] p-4 sm:ml-12"><div className="overflow-x-auto text-sm leading-7"><MathText>{question.questionLatex}</MathText></div>
          {question.answerType === "multiple_choice" ? <div className="mt-3 grid gap-2 sm:grid-cols-2">{question.choices.map((choice) => <div key={choice.label} className={`rounded-xl border-2 px-3 py-2 text-sm ${choice.label === question.answerKey ? "border-[#BBF7D0] bg-[#E9FBF2]" : "border-[#EEF0F6] bg-white"}`}><b className="mr-2">{choice.label}.</b><MathText>{choice.text}</MathText></div>)}</div>
            : <p className="mt-3 text-sm"><b>{question.answerType === "numeric" ? "Зөв хариу:" : "Жишиг хариу:"}</b> <MathText>{question.answerKey ?? "—"}</MathText></p>}
        </div>
      </details>)}</div>
    </section>
  </TeacherShell>;
}

function Info({ label, value }: { label: string; value: string }) { return <div className="flex items-baseline justify-between gap-4"><dt className={portalMuted}>{label}</dt><dd className="text-right font-semibold">{value}</dd></div>; }
function formatDate(value: string) { return new Intl.DateTimeFormat("mn-MN", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ulaanbaatar" }).format(new Date(value)); }
