import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { Chip, portalCard, portalMuted, portalRows } from "@/components/dashboard/portal-ui";
import { EmptyState } from "@/components/ui/empty-state";

export type TeacherStudent = { id: string; name: string; classIds: string[]; completedLessons: number; openedLessons: number; attempts: number; accuracy: number; latestActivity: string | null; integrityEvents: number; flaggedAttempts: number };
const date = new Intl.DateTimeFormat("mn-MN", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ulaanbaatar" });
const columns = ["Сурагч", "Хичээл", "Сорил", "Хяналт", "Нарийвчлал", "Сүүлийн идэвх"];

export function StudentProgressTable({ students, classroomId }: { students: TeacherStudent[]; classroomId?: string }) {
  if (!students.length) return <EmptyState pose="wave" title="Сурагч хараахан нэгдээгүй байна" text="Ангийн кодоо сурагчидтайгаа хуваалцаарай."/>;
  return <div className={`${portalCard} overflow-hidden`}><div className="relative overflow-x-auto"><table className="w-full min-w-[820px] text-left">
    <thead className={`border-b-2 border-[#EEF0F6] text-[13px] ${portalMuted}`}><tr>{columns.map((label) => <th key={label} className="px-5 py-3.5 font-medium">{label}</th>)}<th><span className="sr-only">Дэлгэрэнгүй</span></th></tr></thead>
    <tbody className={portalRows}>{students.map((student) => {
      const href = `/teacher/students/${student.id}${classroomId ? `?class=${classroomId}` : ""}`;
      return <tr key={student.id} className="text-sm transition hover:bg-[#F7F8FC]">
        <td className="px-5 py-3.5"><Link href={href} className="font-semibold hover:text-[#2B4BE8]">{student.name}</Link></td>
        <td className="px-5 py-3.5">{student.completedLessons}/{student.openedLessons} дууссан</td>
        <td className="px-5 py-3.5">{student.attempts}</td>
        <td className="px-5 py-3.5">{student.integrityEvents ? <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE4E6] px-3 py-1 text-xs font-semibold text-[#BE123C]"><AlertTriangle size={13}/>{student.integrityEvents} зөрчил</span> : <Chip tone="green">Цэвэр</Chip>}</td>
        <td className="px-5 py-3.5">{student.attempts ? <span className="flex items-center gap-2.5"><span className="h-2 w-20 rounded-full bg-[#EEF0F6]"><span className={`block h-full rounded-full ${student.accuracy < 50 ? "bg-[#F472B6]" : student.accuracy < 75 ? "bg-[#9DB0FF]" : "bg-[#2B4BE8]"}`} style={{ width: `${Math.max(student.accuracy, 3)}%` }}/></span><b className="font-semibold tabular-nums">{student.accuracy}%</b></span> : "—"}</td>
        <td className={`px-5 py-3.5 ${portalMuted}`}>{student.latestActivity ? date.format(new Date(student.latestActivity)) : "—"}</td>
        <td className="px-5 py-3.5"><Link href={href} aria-label={`${student.name} сурагчийн явц`} className="text-[#9AA0B4] hover:text-[#2B4BE8]"><ArrowRight size={16}/></Link></td>
      </tr>;
    })}</tbody>
  </table></div></div>;
}
