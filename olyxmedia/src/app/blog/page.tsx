import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Blog",
  description: "Insights on SEO, paid media, branding, and growth from OlyxMedia.",
};

export default async function BlogIndexPage() {
  const posts = await prisma.post.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    select: { id: true, title: true, slug: true, excerpt: true, publishedAt: true },
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-3xl font-bold text-slate-950">Blog</h1>
      <div className="mt-8 space-y-8">
        {posts.map((post) => (
          <article key={post.id} className="border-b border-slate-200 pb-8">
            <Link href={`/blog/${post.slug}`} className="text-xl font-semibold text-slate-950 hover:text-blue-700">
              {post.title}
            </Link>
            {post.excerpt && <p className="mt-2 text-slate-600">{post.excerpt}</p>}
          </article>
        ))}
        {posts.length === 0 && (
          <p className="text-sm text-slate-500">No published posts yet.</p>
        )}
      </div>
    </div>
  );
}
