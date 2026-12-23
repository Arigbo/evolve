import { catalog, getLessons } from "@/lib/catalog";

// Built once. "My learning" loads it when opened, so pages don't carry every lesson title.
export const dynamic = "force-static";

export const GET = () =>
  Response.json(
    catalog.map(({ id, title, href }) => ({
      title,
      href,
      lessons: getLessons(id).map((l) => ({ href: l.href, title: l.title })),
    }))
  );
