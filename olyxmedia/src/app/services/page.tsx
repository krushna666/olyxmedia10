import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Services",
  description: "Digital marketing services offered by OlyxMedia.",
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { name: "asc" },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold text-slate-950">Services</h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Link
            key={service.id}
            href={`/services/${service.slug}`}
            className="rounded-lg border border-slate-200 p-6 hover:border-blue-600"
          >
            <h2 className="font-semibold text-slate-950">{service.name}</h2>
            {service.summary && (
              <p className="mt-2 text-sm text-slate-600">{service.summary}</p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
