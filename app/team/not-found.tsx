import NotFoundState from "@/components/ui/NotFoundState";
import { ROUTES } from "@/lib/constants";

export default function NotFound() {
  return (
    <NotFoundState
      title="Team Member Not Found"
      message="We couldn't find this team member."
      href={ROUTES.team}
      linkLabel="Back to Team"
    />
  );
}
