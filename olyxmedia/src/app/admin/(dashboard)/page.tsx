import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const [postCount, leadCount, serviceCount] = await Promise.all([
    prisma.post.count(),
    prisma.lead.count({ where: { status: "NEW" } }),
    prisma.service.count({ where: { status: "PUBLISHED" } }),
  ]);

  const cards = [
    { label: "Blog posts", value: postCount },
    { label: "New leads", value: leadCount },
    { label: "Published services", value: serviceCount },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-950">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="rounded-lg border border-slate-200 p-6">
            <p className="text-3xl font-bold text-slate-950">{c.value}</p>
            <p className="mt-1 text-sm text-slate-500">{c.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
