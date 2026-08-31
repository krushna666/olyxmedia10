import PostForm from "../PostForm";
import { createPost } from "../actions";

export default function NewPostPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-950">New post</h1>
      <div className="mt-6">
        <PostForm action={createPost} submitLabel="Create post" />
      </div>
    </div>
  );
}
