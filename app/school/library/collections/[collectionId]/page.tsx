import type { Metadata } from "next";
import { PortalHeader } from "@/components/dashboard/portal-shell";
import { CollectionEditor } from "@/components/library/collection-editor";
import { SchoolShell } from "@/components/school/school-shell";
import { getLibraryCollectionEditor } from "@/lib/data/school-library";

export const metadata: Metadata = { title: "Материал", robots: { index: false, follow: false } };

export default async function LibraryCollectionPage({ params }: { params: Promise<{ collectionId: string }> }) {
  const { collectionId } = await params;
  const data = await getLibraryCollectionEditor("school_admin", collectionId);
  const collection = data.collection!;
  return <SchoolShell name={data.accountName} schoolName={data.schoolName} active="/school/library">
    <PortalHeader back={{ href: "/school/library", label: "Бодлогын сан" }} title={collection.title} description={[collection.subject, collection.year, collection.variant && `${collection.variant} хувилбар`].filter(Boolean).join(" · ")}/>
    {/* key resets the editor's local state after a save refreshes the data */}
    <CollectionEditor key={collection.updatedAt} collection={collection} basePath={data.basePath} canEdit={data.canEdit}/>
  </SchoolShell>;
}
