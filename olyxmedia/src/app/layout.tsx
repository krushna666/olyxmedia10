import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://olyxmedia.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "OlyxMedia — Social Media & Digital Marketing Agency, Baner, Pune",
    template: "%s | OlyxMedia",
  },
  description:
    "OlyxMedia is a social media and digital marketing agency in Baner, Pune, helping businesses grow with SEO, Google Ads, branding, and lead generation.",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "OlyxMedia",
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Baner, Pune",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
