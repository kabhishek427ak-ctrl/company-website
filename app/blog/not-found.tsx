import NotFoundState from "@/components/ui/NotFoundState";
import { ROUTES } from "@/lib/constants";

export default function NotFound() {
  return (
    <NotFoundState
      title="Blog Not Found"
      message="Sorry, the blog post you are looking for doesn't exist."
      href={ROUTES.blog}
      linkLabel="Back to Blogs"
      showCode
    />
  );
}
