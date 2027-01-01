import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { PortalHeader } from "@/components/dashboard/portal-shell";
import { portalCard } from "@/components/dashboard/portal-ui";
import { ChangePasswordForm } from "@/components/school/change-password-form";
import { SchoolShell } from "@/components/school/school-shell";
import { requireSchoolAdmin } from "@/lib/data/school-dashboard";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata: Metadata = { title: "Тохиргоо", robots: { index: false, follow: false } };

export default async function SchoolSettingsPage() {
  const { user, profile, schoolId } = await requireSchoolAdmin("/school/settings");
  const { data: school } = await createAdminClient().from("schools").select("name").eq("id", schoolId).maybeSingle();
  const temporary = user.user_metadata?.password_temporary === true;

  return <SchoolShell name={profile.full_name || "Сургуулийн админ"} schoolName={school?.name || "Сургууль"} active="/school/settings">
    <PortalHeader title="Тохиргоо" description="Нэвтрэх мэдээлэл болон нууц үгээ удирдана."/>
    <div className="mt-6 grid max-w-2xl gap-4">
      <section className={`${portalCard} p-5 sm:p-6`}>
        <h2 className="font-sans text-lg font-semibold tracking-normal">Нэвтрэх мэдээлэл</h2>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div><dt className="text-[#5B6275]">Нэр</dt><dd className="mt-0.5 font-medium">{profile.full_name || "—"}</dd></div>
          <div><dt className="text-[#5B6275]">Имэйл</dt><dd className="mt-0.5 break-all font-medium">{user.email}</dd></div>
        </dl>
      </section>
      <section id="password" className={`${portalCard} scroll-mt-24 p-5 sm:p-6`}>
        <h2 className="font-sans text-lg font-semibold tracking-normal">Нууц үг солих</h2>
        <p className="mt-1 text-sm text-[#5B6275]">Сольсны дараа шинэ нууц үгээрээ нэвтэрнэ. Энэ төхөөрөмж дээрх нэвтрэлт хэвээр үлдэнэ.</p>
        {temporary && <p className="mt-4 flex gap-2 rounded-2xl bg-[#FEF3C7] p-4 text-sm text-[#92400E]"><AlertTriangle size={17} className="mt-0.5 shrink-0"/>Та системээс өгсөн түр нууц үгээр нэвтэрсэн байна. Аюулгүй байдлын үүднээс өөрийн нууц үгээ тохируулна уу.</p>}
        <div className="mt-5"><ChangePasswordForm/></div>
      </section>
    </div>
  </SchoolShell>;
}
