import { docs, getDoc, retiredDocSlugs } from "@/content/docs";

export function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug");
  if (!slug) {
    return Response.json({
      docs: docs.map((doc) => ({ slug: doc.slug, title: doc.title, description: doc.description, tag: doc.tag })),
    });
  }
  const doc = getDoc(slug);
  if (!doc) return Response.json({ error: "not_found" }, { status: 404 });
  // The page redirects a retired slug; this endpoint has no such mechanism, so it resolves the
  // slug and says so. A caller that fetched /api/doc?slug=mcp-and-ai before the merge keeps
  // getting JSON instead of a 404 it has no way to follow.
  const redirectedFrom = Object.hasOwn(retiredDocSlugs, slug) ? slug : null;
  return Response.json(redirectedFrom ? { ...doc, redirectedFrom } : doc);
}
