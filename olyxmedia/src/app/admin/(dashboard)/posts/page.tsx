import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deletePost } from "./actions";

export default async function AdminPostsPage() {
  const posts = await prisma.post.findMany({
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-950">Blog Posts</h1>
        <Link
          href="/admin/posts/new"
          className="rounded-md bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
        >
          New post
        </Link>
      </div>

      <table className="mt-6 w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left text-slate-500">
            <th className="py-2">Title</th>
            <th className="py-2">Status</th>
            <th className="py-2">Updated</th>
            <th className="py-2"></th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id} className="border-b border-slate-100">
              <td className="py-3">{post.title}</td>
              <td className="py-3">
                <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium">
                  {post.status}
                </span>
              </td>
              <td className="py-3 text-slate-500">
                {post.updatedAt.toLocaleDateString()}
              </td>
              <td className="py-3 text-right">
                <Link
                  href={`/admin/posts/${post.id}/edit`}
                  className="mr-4 text-blue-700 hover:underline"
                >
                  Edit
                </Link>
                <form
                  action={async () => {
                    "use server";
                    await deletePost(post.id);
                  }}
                  className="inline"
                >
                  <button type="submit" className="text-red-600 hover:underline">
                    Delete
                  </button>
                </form>
              </td>
            </tr>
          ))}
          {posts.length === 0 && (
            <tr>
              <td colSpan={4} className="py-6 text-center text-slate-500">
                No posts yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
