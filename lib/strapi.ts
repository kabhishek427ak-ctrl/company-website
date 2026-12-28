// Backward-compatible public exports for existing callers and tests.
export {
  getBlogBySlug,
  getBlogs,
  getFeaturedBlogs,
} from "@/lib/services/blogs";
export { getStrapiMediaUrl } from "@/lib/services/media";
export { getServiceBySlug, getServices } from "@/lib/services/services";
export {
  getTeamMemberById,
  getTeamMemberBySlug,
  getTeamMembers,
} from "@/lib/services/team";
