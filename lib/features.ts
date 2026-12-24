/**
 * Launch switch for SAT. While false, SAT is hidden from students everywhere: navigation, the
 * landing page, onboarding, dashboards, the /tests hub, the question bank, and starting or
 * submitting SAT attempts. Admins can still author SAT content in /admin.
 */
export const SAT_ENABLED = false;

/** True when students may see and take tests of this exam type. */
export function examVisible(examType: string) {
  return SAT_ENABLED || examType !== "SAT";
}
