import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import PostForm from "../../PostForm";
import { updatePost } from "../../actions";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) notFound();

  const boundUpdate = updatePost.bind(null, id);

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-950">Edit post</h1>
      <div className="mt-6">
        <PostForm action={boundUpdate} defaultValues={post} submitLabel="Save changes" />
      </div>
    </div>
  );
}
