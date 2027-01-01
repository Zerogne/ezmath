import type { Metadata } from "next";
import { CheckCircle2, XCircle } from "lucide-react";
import { gradeClassExamSubmission } from "@/app/class-exam-actions";
import { PortalHeader } from "@/components/dashboard/portal-shell";
import { btnSmDark, Chip, portalCard, portalInput, portalTextarea } from "@/components/dashboard/portal-ui";
import { MathText } from "@/components/math/math-text";
import { TeacherShell } from "@/components/teacher/teacher-shell";
import { formatScore } from "@/lib/class-exams/format";
import { getClassExamSubmissionReview } from "@/lib/data/class-exams";

export const metadata: Metadata = { title: "Шалгалт дүгнэх", robots: { index: false, follow: false } };

export default async function SubmissionReviewPage({ params }: { params: Promise<{ examId: string; submissionId: string }> }) {
  const { examId, submissionId } = await params;
  const data = await getClassExamSubmissionReview(examId, submissionId);
  return (
    <TeacherShell name={data.teacherName} schoolName={data.schoolName}>
      <PortalHeader back={{ href: `/teacher/exams/${examId}`, label: "Шалгалт руу буцах" }} title={data.submission.studentName} description={`${data.exam.title} · Автомат оноо ${formatScore(data.submission.autoScore)} / ${formatScore(data.submission.maxScore)}`}/>
      <form action={gradeClassExamSubmission} className="mt-7 space-y-4">
        <input type="hidden" name="examId" value={examId}/><input type="hidden" name="submissionId" value={submissionId}/>
        {data.reviewItems.map(({ question, answer }) => <article key={question.id} className={`${portalCard} p-5 sm:p-6`}><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-semibold text-primary">Асуулт {question.position} · {question.topic}</p><h2 className="mt-1 font-sans text-[17px] font-semibold tracking-normal">{question.title}</h2></div><Chip tone="grey">{formatScore(question.maxPoints)} оноо</Chip></div><div className="mt-4 overflow-x-auto rounded-2xl bg-[#F6F7FB] p-4 text-sm leading-7"><MathText>{question.questionLatex}</MathText></div>
          {question.answerType === "multiple_choice" && <div className="mt-4 grid gap-3 sm:grid-cols-2"><AnswerBox label="Сурагчийн хариу" value={answer?.selected_choice || "Хариулаагүй"}/><AnswerBox label="Зөв хариу" value={question.answerKey || "—"} correct/></div>}
          {question.answerType === "numeric" && <div className="mt-4 grid gap-3 sm:grid-cols-2"><AnswerBox label="Сурагчийн хариу" value={answer?.response_text || "Хариулаагүй"}/><AnswerBox label="Зөв хариу" value={question.answerKey || "—"} correct/></div>}
          {question.answerType === "free_response" && <div className="mt-4 grid gap-4 lg:grid-cols-2"><div><p className="text-[13px] font-medium text-[#5B6275]">Сурагчийн хариу</p><div className="mt-2 min-h-28 whitespace-pre-wrap rounded-[16px] border-2 border-[#EEF0F6] bg-white p-4 text-sm leading-6">{answer?.response_text || "Хариулаагүй"}</div><p className="mt-3 text-[13px] font-medium text-[#5B6275]">Жишиг хариу</p><div className="mt-2 rounded-xl bg-[#E9FBF2] p-4 text-sm leading-6"><MathText>{question.answerKey || "—"}</MathText></div></div><div className="grid content-start gap-4"><label className="grid gap-1.5 text-sm font-medium">Өгөх оноо<input type="number" name={`score:${answer?.id}`} min={0} max={question.maxPoints} step="0.25" required defaultValue={answer?.manual_score ?? 0} disabled={!answer} className={portalInput}/></label><label className="grid gap-1.5 text-sm font-medium">Асуултын тайлбар<textarea name={`feedback:${answer?.id}`} defaultValue={answer?.teacher_feedback ?? ""} disabled={!answer} rows={4} className={portalTextarea} placeholder="Сурагчид өгөх тайлбар"/></label></div></div>}
          {question.answerType !== "free_response" && <p className={`mt-3 inline-flex items-center gap-1.5 text-sm font-semibold ${answer?.is_correct ? "text-[#15803D]" : "text-red-700"}`}>{answer?.is_correct ? <CheckCircle2 size={15}/> : <XCircle size={15}/>}{answer?.is_correct ? `${formatScore(answer.auto_score)} оноо` : "0 оноо"}</p>}
        </article>)}
        <section className={`${portalCard} p-5 sm:p-6`}><label className="grid gap-1.5 text-sm font-medium">Ерөнхий тайлбар<textarea name="teacherFeedback" defaultValue={data.submission.teacherFeedback} rows={4} className={portalTextarea} placeholder="Сурагчийн нийт гүйцэтгэлийн тухай..."/></label><div className="mt-5 flex justify-end"><button className={btnSmDark}><CheckCircle2 size={16}/>Дүн хадгалах</button></div></section>
      </form>
    </TeacherShell>
  );
}

function AnswerBox({ label, value, correct = false }: { label: string; value: string; correct?: boolean }) { return <div className={`rounded-2xl border-2 p-4 ${correct ? "border-[#BBF7D0] bg-[#E9FBF2]" : "border-[#EEF0F6] bg-white"}`}><p className="text-[13px] font-medium text-[#5B6275]">{label}</p><div className="mt-2 text-sm"><MathText>{value}</MathText></div></div>; }
