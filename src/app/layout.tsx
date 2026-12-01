import type { Metadata } from "next";
import localFont from "next/font/local";
import { OWNER_PROFILE } from "@/data/portfolio";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const playfairDisplay = localFont({
  src: "../fonts/playfair-display-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = localFont({
  src: "../fonts/dm-sans-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-dm-sans",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://shrutirath.design";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Shruti Rath — Freelance Graphic Designer Portfolio",
  description:
    "Portfolio of Shruti Rath, Freelance Graphic Designer specializing in Real Estate creatives, Interior Design Instagram carousels, Brand Identity, and Product Advertising.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Shruti Rath — Freelance Graphic Designer",
    description:
      "Designing Ideas Into Visual Stories. Real estate visual communication, interior carousels, brand identities, and product advertising by Shruti Rath.",
    siteName: "Shruti Rath Portfolio",
    images: [
      {
        url: OWNER_PROFILE.portrait.src,
        width: OWNER_PROFILE.portrait.width,
        height: OWNER_PROFILE.portrait.height,
        alt: "Shruti Rath — Freelance Graphic Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shruti Rath — Freelance Graphic Designer",
    description:
      "Designing Ideas Into Visual Stories. Selected graphic design works across Real Estate, Interior Design, Brand Identity, and Product Advertising.",
    images: [OWNER_PROFILE.portrait.src],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Shruti Rath",
        jobTitle: "Freelance Graphic Designer",
        description: OWNER_PROFILE.aboutCopy,
        email: `mailto:${OWNER_PROFILE.contact.email}`,
        telephone: "+91-97255-44612",
        sameAs: [OWNER_PROFILE.contact.instagramHref],
        knowsAbout: OWNER_PROFILE.expertiseTags,
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: "Shruti Rath — Freelance Graphic Design",
        provider: { "@id": `${SITE_URL}/#person` },
        areaServed: "India & Global Remote",
        serviceType: [
          "Real Estate Visual Communication",
          "Interior Design Instagram Carousels",
          "Brand Identity & Logo Design",
          "Product Advertising Design",
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Selected Works",
            item: `${SITE_URL}/#works`,
          },
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen bg-[#FFF9F5] text-[#29252A] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
