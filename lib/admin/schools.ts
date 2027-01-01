import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { fetchAll } from "@/lib/supabase/fetch-all";

export async function listAdminSchools() {
  const admin = createAdminClient();
  const [schoolResult, accountResult, peopleResult, classroomResult] = await Promise.all([
    fetchAll<{ id: string; name: string; slug: string; is_active: boolean; created_at: string }>((from, to) => admin.from("schools").select("id, name, slug, is_active, created_at").order("name").order("id").range(from, to)),
    fetchAll<{ id: string; full_name: string | null; school_id: string | null; created_at: string }>((from, to) => admin.from("profiles").select("id, full_name, school_id, created_at").eq("role", "school_admin").order("id").range(from, to)),
    fetchAll<{ role: string; school_id: string | null }>((from, to) => admin.from("profiles").select("role, school_id").in("role", ["teacher", "student"]).not("school_id", "is", null).order("id").range(from, to)),
    fetchAll<{ school_id: string }>((from, to) => admin.from("classrooms").select("school_id").order("id").range(from, to)),
  ]);
  if (schoolResult.error || accountResult.error || peopleResult.error || classroomResult.error) throw new Error("Сургуулиудыг ачаалж чадсангүй.");
  const schools = schoolResult.rows, accounts = accountResult.rows;
  const emails = new Map(await Promise.all(accounts.map(async ({ id }) => [id, (await admin.auth.admin.getUserById(id)).data.user?.email ?? "—"] as const)));
  const accountMap = new Map<string, typeof accounts>();
  const teacherCounts = new Map<string, number>();
  const studentCounts = new Map<string, number>();
  const classCounts = new Map<string, number>();
  for (const account of accounts) if (account.school_id) accountMap.set(account.school_id, [...(accountMap.get(account.school_id) ?? []), account]);
  for (const person of peopleResult.rows) {
    const counts = person.role === "teacher" ? teacherCounts : studentCounts;
    if (person.school_id) counts.set(person.school_id, (counts.get(person.school_id) ?? 0) + 1);
  }
  for (const classroom of classroomResult.rows) classCounts.set(classroom.school_id, (classCounts.get(classroom.school_id) ?? 0) + 1);
  return schools.map((school) => ({ ...school,
    accounts: (accountMap.get(school.id) ?? []).map((item) => ({ id: item.id, name: item.full_name || "Сургуулийн админ", email: emails.get(item.id) || "—", createdAt: item.created_at })),
    teacherCount: teacherCounts.get(school.id) ?? 0,
    studentCount: studentCounts.get(school.id) ?? 0,
    classCount: classCounts.get(school.id) ?? 0,
  }));
}
