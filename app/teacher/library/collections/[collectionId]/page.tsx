import type { Metadata } from "next";
import { PortalHeader } from "@/components/dashboard/portal-shell";
import { CollectionEditor } from "@/components/library/collection-editor";
import { TeacherShell } from "@/components/teacher/teacher-shell";
import { getLibraryCollectionEditor } from "@/lib/data/school-library";

export const metadata: Metadata = { title: "Материал", robots: { index: false, follow: false } };

export default async function LibraryCollectionPage({ params }: { params: Promise<{ collectionId: string }> }) {
  const { collectionId } = await params;
  const data = await getLibraryCollectionEditor("teacher", collectionId);
  const collection = data.collection!;
  return <TeacherShell name={data.accountName} schoolName={data.schoolName} active="/teacher/library">
    <PortalHeader back={{ href: "/teacher/library", label: "Бодлогын сан" }} title={collection.title} description={[collection.subject, collection.year, collection.variant && `${collection.variant} хувилбар`].filter(Boolean).join(" · ")}/>
    {/* key resets the editor's local state after a save refreshes the data */}
    <CollectionEditor key={collection.updatedAt} collection={collection} basePath={data.basePath} canEdit={data.canEdit}/>
  </TeacherShell>;
}
