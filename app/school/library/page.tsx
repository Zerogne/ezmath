import type { Metadata } from "next";
import { PortalHeader } from "@/components/dashboard/portal-shell";
import { LibraryManager } from "@/components/library/library-manager";
import { SchoolShell } from "@/components/school/school-shell";
import { getSchoolAdminLibrary } from "@/lib/data/school-library";

export const metadata: Metadata = { title: "Сургуулийн бодлогын сан", robots: { index: false, follow: false } };

export default async function SchoolLibraryPage() {
  const data = await getSchoolAdminLibrary();
  return <SchoolShell name={data.accountName} schoolName={data.schoolName} active="/school/library"><PortalHeader title={`${data.schoolName}-ийн материал`} description="Сургуулийн бүх багшийн үүсгэсэн материалыг харах, засах, удирдах хэсэг."/><LibraryManager materials={data.materials} collections={data.collections} currentUserId={data.currentUserId} canManageAll={data.canManageAll} basePath="/school/library"/></SchoolShell>;
}
