"use client";

type PostFormValues = {
  title?: string;
  excerpt?: string | null;
  content?: string;
  status?: string;
  scheduledAt?: Date | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
};

export default function PostForm({
  action,
  defaultValues,
  submitLabel,
}: {
  action: (formData: FormData) => void;
  defaultValues?: PostFormValues;
  submitLabel: string;
}) {
  return (
    <form action={action} className="max-w-2xl space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700">Title</label>
        <input
          name="title"
          required
          defaultValue={defaultValues?.title}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Excerpt</label>
        <textarea
          name="excerpt"
          rows={2}
          defaultValue={defaultValues?.excerpt ?? undefined}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">
          Content (HTML — wire up Tiptap here for rich text editing)
        </label>
        <textarea
          name="content"
          required
          rows={10}
          defaultValue={defaultValues?.content}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Status</label>
          <select
            name="status"
            defaultValue={defaultValues?.status ?? "DRAFT"}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
          >
            <option value="DRAFT">Draft</option>
            <option value="SCHEDULED">Scheduled</option>
            <option value="PUBLISHED">Published</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Scheduled at</label>
          <input
            type="datetime-local"
            name="scheduledAt"
            defaultValue={
              defaultValues?.scheduledAt
                ? new Date(defaultValues.scheduledAt).toISOString().slice(0, 16)
                : undefined
            }
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
          />
        </div>
      </div>

      <fieldset className="rounded-md border border-slate-200 p-4">
        <legend className="px-1 text-sm font-medium text-slate-700">SEO</legend>
        <div className="space-y-3">
          <div>
            <label className="block text-sm text-slate-600">Meta title</label>
            <input
              name="metaTitle"
              defaultValue={defaultValues?.metaTitle ?? undefined}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-600">Meta description</label>
            <textarea
              name="metaDescription"
              rows={2}
              defaultValue={defaultValues?.metaDescription ?? undefined}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
            />
          </div>
        </div>
      </fieldset>

      <button
        type="submit"
        className="rounded-md bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
      >
        {submitLabel}
      </button>
    </form>
  );
}
