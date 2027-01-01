-- Launch hardening: students can no longer write their own results, rules and indexes are ready for large
-- schools, and every login has a profile. Deletes no users and no rows.

-- 1. Results are written only by the server (service role). Students could update their own score, status and
--    is_correct directly through the API. They keep the three columns the exam page saves while in progress.
revoke insert, update, delete on public.test_attempts from authenticated;
grant update (session_snapshot, session_version, last_saved_at) on public.test_attempts to authenticated;
drop policy if exists "Users create own attempts" on public.test_attempts;
drop policy if exists "Users update own attempts" on public.test_attempts;
create policy "Users save progress on own open attempts" on public.test_attempts
  for update to authenticated
  using (user_id = (select auth.uid()) and status = 'in_progress')
  with check (user_id = (select auth.uid()) and status = 'in_progress');

revoke insert, update, delete on public.attempt_answers from authenticated;
drop policy if exists "Users manage answers on own attempts" on public.attempt_answers;
create policy "Users read answers on own attempts" on public.attempt_answers
  for select to authenticated
  using (exists (select 1 from public.test_attempts a where a.id = attempt_answers.attempt_id and a.user_id = (select auth.uid())));

-- 2. Least privilege. Row level security already blocked these; the grants were leftovers of the defaults.
revoke insert, update, delete, truncate, references, trigger on all tables in schema public from anon;
revoke truncate, references, trigger on all tables in schema public from authenticated;
revoke insert, update, delete on public.tests, public.payment_orders, public.payment_webhook_events,
  public.student_subscriptions, public.question_bank_progress from authenticated;
revoke insert, delete on public.profiles from authenticated;
revoke update, delete on public.student_support_questions from authenticated;
-- New tables start without write access for visitors and students; each migration grants what it needs.
alter default privileges for role postgres in schema public revoke insert, update, delete, truncate, references, trigger on tables from anon, authenticated;

revoke execute on function public.weekly_leaderboard(text, uuid), public.is_admin(),
  public.save_admin_material(uuid, public.exam_type, text, text, smallint, integer, public.test_type, public.content_status, text, jsonb)
  from public, anon;
grant execute on function public.weekly_leaderboard(text, uuid), public.is_admin(),
  public.save_admin_material(uuid, public.exam_type, text, text, smallint, integer, public.test_type, public.content_status, text, jsonb)
  to authenticated, service_role;
revoke execute on function public.handle_new_user(), public.set_updated_at() from public, anon, authenticated;
revoke execute on function private.activity_from_test_attempt(), private.activity_from_question_bank(),
  private.activity_from_class_exam(), private.activity_from_lesson() from public;
alter function public.set_updated_at() set search_path = '';

-- 3. is_admin() ran once per row; (select ...) makes Postgres run it once per query.
alter policy "Admins manage tests" on public.tests using ((select public.is_admin())) with check ((select public.is_admin()));
alter policy "Admins manage questions" on public.questions using ((select public.is_admin())) with check ((select public.is_admin()));
alter policy "Admins manage choices" on public.answer_choices using ((select public.is_admin())) with check ((select public.is_admin()));
alter policy "Admins read profiles" on public.profiles using ((select public.is_admin()));
alter policy "Admins read payment orders" on public.payment_orders using ((select public.is_admin()));
alter policy "Admins read subscriptions" on public.student_subscriptions using ((select public.is_admin()));
alter policy "Admins manage question bank progress" on public.question_bank_progress using ((select public.is_admin())) with check ((select public.is_admin()));
alter policy "Admins manage support questions" on public.student_support_questions using ((select public.is_admin())) with check ((select public.is_admin()));
alter policy "Admins read all course lessons" on public.course_lessons using ((select public.is_admin()));
alter policy "Admins create course lessons" on public.course_lessons with check ((select public.is_admin()) and created_by = (select auth.uid()));
alter policy "Admins update course lessons" on public.course_lessons using ((select public.is_admin())) with check ((select public.is_admin()));
alter policy "Admins delete course lessons" on public.course_lessons using ((select public.is_admin()));
alter policy "Admins create course modules" on public.course_modules with check ((select public.is_admin()) and created_by = (select auth.uid()));
alter policy "Admins update course modules" on public.course_modules using ((select public.is_admin())) with check ((select public.is_admin()));
alter policy "Admins delete course modules" on public.course_modules using ((select public.is_admin()));

-- 4. The school library had two generations of the same rules. The older set also let a teacher add problems to a
--    colleague's material, which the newer set forbids.
drop policy if exists "School members read library materials" on public.school_library_materials;
drop policy if exists "School members create library materials" on public.school_library_materials;
drop policy if exists "Material owners and school admins update library materials" on public.school_library_materials;
drop policy if exists "Material owners and school admins delete library materials" on public.school_library_materials;

-- 5. Indexes for foreign keys and for the "finished exams, newest first" lists.
create index if not exists attempt_answers_question_idx on public.attempt_answers (question_id);
create index if not exists attempt_answers_choice_idx on public.attempt_answers (selected_choice_id) where selected_choice_id is not null;
create index if not exists question_bank_progress_question_idx on public.question_bank_progress (question_id);
create index if not exists course_modules_created_by_idx on public.course_modules (created_by);
create index if not exists tests_created_by_idx on public.tests (created_by);
create index if not exists test_attempts_user_submitted_idx on public.test_attempts (user_id, completed_at desc) where status = 'submitted';
-- Exact duplicates of indexes that unique constraints already provide; they only slow down saving.
drop index if exists public.idx_attempt_answers_attempt;
drop index if exists public.class_exam_answers_submission_idx;
drop index if exists public.class_exam_questions_exam_idx;
drop index if exists public.idx_questions_test_number;

-- 6. Logins without a profile could not join a class and were missing from every list. They become ordinary
--    students, as the sign-up trigger does; the role in user metadata is user-editable, so it is never trusted.
insert into public.profiles (id, full_name, avatar_url, role)
select u.id, u.raw_user_meta_data ->> 'full_name', u.raw_user_meta_data ->> 'avatar_url', 'student'::public.profile_role
from auth.users u
where not exists (select 1 from public.profiles p where p.id = u.id)
on conflict (id) do nothing;
