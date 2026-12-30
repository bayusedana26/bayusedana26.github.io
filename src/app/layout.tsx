import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { GoogleAnalytics } from "@/components/providers/GoogleAnalytics";
import { BackToTop } from "@/components/ui/BackToTop";
import { getProfile } from "@/lib/content";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const SITE_URL = "https://bayusedana26.github.io";
const GA_MEASUREMENT_ID = "G-RY1TPE0R6D";
const PAGE_TITLE = "Bayu Sedana | Software Engineer, Product & AI Specialist";
const PAGE_DESCRIPTION =
  "Bayu Sedana is a software engineer and AI specialist focused on building digital solutions, practical AI applications, and technology-driven products.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Bayu Sedana",
    "Develop with Bayu",
    "DwB",
    "Software Engineer",
    "Product Thinker",
    "AI Specialist",
    "Applied AI",
    "Machine Learning",
    "Data Analytics",
    "AI Training Indonesia",
    "Python",
    "SQL",
    "Node.js",
  ],
  authors: [{ name: "Bayu Sedana", url: "https://github.com/bayusedana26" }],
  creator: "Bayu Sedana",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Bayu Sedana · Develop with Bayu",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: "/images/og/bayu-sedana-og.jpg",
        width: 1200,
        height: 630,
        alt: "Bayu Sedana, Software Engineer, Product Thinker and AI Specialist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/images/og/bayu-sedana-og.jpg"],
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
  const profile = getProfile();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Bayu Sedana",
    alternateName: "Develop with Bayu",
    jobTitle: "Software Engineer, Product & AI Specialist",
    url: SITE_URL,
    sameAs: [
      "https://github.com/bayusedana26",
      "https://www.linkedin.com/in/bayusedana/",
      "https://medium.com/@bayusedana26",
      "https://public.tableau.com/app/profile/bayusedana/vizzes",
    ],
    knowsAbout: [
      "Software Engineering",
      "Product Thinking",
      "Applied Artificial Intelligence",
      "Generative AI",
      "Machine Learning",
      "Data Analytics",
      "Workflow Automation",
      "Technical Training",
    ],
  };

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-brand-paper text-brand-navy antialiased min-h-screen flex flex-col`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-brand-navy focus:text-white focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer
            name={profile.name}
            title={profile.title}
            contacts={profile.contacts}
          />
          <BackToTop />
        </MotionProvider>
        <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
      </body>
    </html>
  );
}
