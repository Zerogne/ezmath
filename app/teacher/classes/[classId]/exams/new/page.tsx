import type { Metadata } from "next";
import { PortalHeader } from "@/components/dashboard/portal-shell";
import { ClassExamBuilder } from "@/components/teacher/class-exam-builder";
import { TeacherShell } from "@/components/teacher/teacher-shell";
import { getClassExamBuilder } from "@/lib/data/class-exams";

export const metadata: Metadata = { title: "Шалгалт үүсгэх", robots: { index: false, follow: false } };

export default async function NewClassExamPage({ params }: { params: Promise<{ classId: string }> }) {
  const { classId } = await params;
  const data = await getClassExamBuilder(classId);
  return (
    <TeacherShell name={data.teacherName} schoolName={data.schoolName}>
      <PortalHeader back={{ href: `/teacher/classes/${classId}`, label: "Анги руу буцах" }} title="Шалгалт үүсгэх" description={`${data.classroom.name} · Сангаас материал, бодлого сонгох эсвэл шинэ асуулт бичнэ үү.`}/>
      <ClassExamBuilder classroom={data.classroom} materials={data.materials} collections={data.collections}/>
    </TeacherShell>
  );
}
