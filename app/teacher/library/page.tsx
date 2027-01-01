import type { Metadata } from "next";
import { PortalHeader } from "@/components/dashboard/portal-shell";
import { LibraryManager } from "@/components/library/library-manager";
import { TeacherShell } from "@/components/teacher/teacher-shell";
import { getTeacherLibrary } from "@/lib/data/school-library";

export const metadata: Metadata = { title: "Сургуулийн бодлогын сан", robots: { index: false, follow: false } };

export default async function TeacherLibraryPage() {
  const data = await getTeacherLibrary();
  return <TeacherShell name={data.accountName} schoolName={data.schoolName} active="/teacher/library"><PortalHeader title="Сургуулийн материал" description="ЭЕШ шиг бүтэн материал эсвэл ганц бодлого нэмж, сургуулийнхаа багш нартай хуваалцаарай. Шалгалт үүсгэхдээ эндээс сонгоно."/><LibraryManager materials={data.materials} collections={data.collections} currentUserId={data.currentUserId} canManageAll={data.canManageAll} basePath="/teacher/library"/></TeacherShell>;
}
