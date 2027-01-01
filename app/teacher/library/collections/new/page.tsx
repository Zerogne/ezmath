import type { Metadata } from "next";
import { PortalHeader } from "@/components/dashboard/portal-shell";
import { CollectionEditor } from "@/components/library/collection-editor";
import { TeacherShell } from "@/components/teacher/teacher-shell";
import { getLibraryCollectionEditor } from "@/lib/data/school-library";

export const metadata: Metadata = { title: "Шинэ материал", robots: { index: false, follow: false } };

export default async function NewLibraryCollectionPage() {
  const data = await getLibraryCollectionEditor("teacher", null);
  return <TeacherShell name={data.accountName} schoolName={data.schoolName} active="/teacher/library">
    <PortalHeader back={{ href: "/teacher/library", label: "Бодлогын сан" }} title="Шинэ материал" description="Бүтэн материалын бодлогуудыг дарааллаар нь оруулна. Шалгалт үүсгэхдээ бүгдийг эсвэл заримыг нь сонгоно."/>
    <CollectionEditor collection={null} basePath={data.basePath} canEdit/>
  </TeacherShell>;
}
