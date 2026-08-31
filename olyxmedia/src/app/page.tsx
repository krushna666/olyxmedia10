import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const revalidate = 60;

export default async function HomePage() {
  const services = await prisma.service.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { name: "asc" },
    take: 6,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <section className="mb-16">
        <h1 className="text-4xl font-bold tracking-tight text-slate-950">
          Digital marketing that compounds.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          OlyxMedia is a social media and digital marketing agency based in
          Baner, Pune, helping businesses grow through SEO, paid media,
          branding, and lead generation.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-md bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
        >
          Talk to us
        </Link>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-slate-950">Services</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className="rounded-lg border border-slate-200 p-6 hover:border-blue-600"
            >
              <h3 className="font-semibold text-slate-950">{service.name}</h3>
              {service.summary && (
                <p className="mt-2 text-sm text-slate-600">{service.summary}</p>
              )}
            </Link>
          ))}
          {services.length === 0 && (
            <p className="text-sm text-slate-500">
              No published services yet — add some from /admin/services.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
