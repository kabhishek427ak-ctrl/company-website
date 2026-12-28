import NotFoundState from "@/components/ui/NotFoundState";
import { ROUTES } from "@/lib/constants";

export default function NotFound() {
  return (
    <NotFoundState
      showCode
      title="Page Not Found"
      message="The page you are looking for does not exist."
      href={ROUTES.home}
      linkLabel="Back to Home"
    />
  );
}
