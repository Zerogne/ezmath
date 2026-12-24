import { permanentRedirect, redirect } from "next/navigation";
import { SAT_ENABLED } from "@/lib/features";

/** The question bank now lives on the SAT page together with the mocks and section tests. */
export default function QuestionBankPage() {
  if (!SAT_ENABLED) redirect("/tests?exam=EYESH");
  permanentRedirect("/tests?exam=SAT#bank");
}
