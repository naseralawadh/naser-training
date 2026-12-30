import { Card } from "@/components/ui/Card";
import { dict } from "@/lib/dict";
import type { Employee, Lang } from "@/lib/types";
import { LeaveRequest } from "./LeaveRequest";

/** Short leaves that employees asked for and nobody has answered yet, oldest date first. */
export function LeaveRequests({ lang, email, employees }: { lang: Lang; email: string; employees: Employee[] }) {
  const t = dict[lang].probation.shortLeave;
  const requests = employees
    .filter((employee) => employee.email !== email.toLowerCase()) // Nobody answers their own request.
    .flatMap((employee) => employee.shortLeaves.filter((leave) => leave.status === "pending").map((leave) => ({ employee, leave })))
    .sort((a, b) => a.leave.date.localeCompare(b.leave.date));
  if (!requests.length) return null;
  return (
    <Card className="mb-8">
      <h2 className="mb-2 text-xl font-bold">{t.requestsTitle} ({requests.length})</h2>
      <ul>
        {requests.map(({ employee, leave }) => <LeaveRequest key={leave.id} lang={lang} employee={employee} leave={leave} />)}
      </ul>
    </Card>
  );
}
