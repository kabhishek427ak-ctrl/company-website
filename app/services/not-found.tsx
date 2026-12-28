import NotFoundState from "@/components/ui/NotFoundState";
import { ROUTES } from "@/lib/constants";

export default function NotFound() {
  return (
    <NotFoundState
      title="Service Not Found"
      message="The service you requested does not exist."
      href={ROUTES.services}
      linkLabel="Back to Services"
    />
  );
}
