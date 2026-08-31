import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // ---------------------------------------------------------------------
  // Admin user
  // ---------------------------------------------------------------------
  const email = process.env.SEED_ADMIN_EMAIL;
  const password = process.env.SEED_ADMIN_PASSWORD;
  const name = process.env.SEED_ADMIN_NAME || "Admin";

  if (!email || !password) {
    throw new Error(
      "SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be set (in your environment) before seeding."
    );
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const admin = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      name,
      email,
      passwordHash,
      role: "ADMIN",
      mustChangePassword: true,
    },
  });
  console.log(`Admin user ready: ${admin.email}`);

  // ---------------------------------------------------------------------
  // Site settings (single row)
  // ---------------------------------------------------------------------
  const existingSettings = await prisma.siteSetting.findFirst();
  if (!existingSettings) {
    await prisma.siteSetting.create({
      data: {
        siteName: "OlyxMedia",
        contactEmail: process.env.LEAD_NOTIFICATION_EMAIL || null,
      },
    });
    console.log("Site settings row created.");
  }

  // ---------------------------------------------------------------------
  // Core services — the ones the README says are PUBLISHED with real copy.
  // Everything else in the full catalog should be added via /admin as
  // DRAFT and published once real copy exists — do not seed placeholder
  // copy for the rest here.
  // ---------------------------------------------------------------------
  const services: Array<{ name: string; slug: string; summary: string }> = [
    {
      name: "Social Media Marketing",
      slug: "social-media-marketing",
      summary: "Strategy, content, and management across major platforms.",
    },
    {
      name: "SEO",
      slug: "seo",
      summary: "Technical, on-page, and local SEO to grow organic visibility.",
    },
    {
      name: "Google Ads",
      slug: "google-ads",
      summary: "Search, display, and shopping campaigns managed for ROI.",
    },
    {
      name: "Branding",
      slug: "branding",
      summary: "Identity, positioning, and brand guidelines.",
    },
    {
      name: "Website Development",
      slug: "website-development",
      summary: "Fast, conversion-focused websites built on modern stacks.",
    },
    {
      name: "Lead Generation",
      slug: "lead-generation",
      summary: "Full-funnel campaigns focused on qualified pipeline.",
    },
  ];

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: { ...s, status: "PUBLISHED" },
    });
  }
  console.log(`Seeded ${services.length} published services.`);

  // ---------------------------------------------------------------------
  // Core industries
  // ---------------------------------------------------------------------
  const industries = [
    { name: "Healthcare", slug: "healthcare", summary: "Marketing for clinics, hospitals, and specialists." },
    { name: "Real Estate", slug: "real-estate", summary: "Lead generation and branding for developers and agents." },
    { name: "Restaurants", slug: "restaurants", summary: "Local marketing and online ordering growth for restaurants." },
  ];
  for (const i of industries) {
    await prisma.industry.upsert({
      where: { slug: i.slug },
      update: {},
      create: { ...i, status: "PUBLISHED" },
    });
  }
  console.log(`Seeded ${industries.length} published industries.`);

  // ---------------------------------------------------------------------
  // Core locations
  // ---------------------------------------------------------------------
  const locations = [
    { city: "Pune", slug: "pune" },
    { city: "Baner", slug: "baner" },
  ];
  for (const l of locations) {
    await prisma.location.upsert({
      where: { slug: l.slug },
      update: {},
      create: { ...l, status: "PUBLISHED" },
    });
  }
  console.log(`Seeded ${locations.length} published locations.`);

  console.log("\nSeed complete. No fake clients, testimonials, or case-study");
  console.log("metrics were created — add real, permission-cleared content via /admin.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
