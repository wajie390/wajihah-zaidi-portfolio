import type { Metadata, Viewport } from "next";
import { Archivo, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { ThemeColor } from "@/components/ThemeColor";
import { site, siteUrl } from "@/data/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = `${site.name} | Software, AI & Computer Vision Portfolio`;
const description =
  "Portfolio of Wajihah Zaidi, a Computer Science undergraduate at UiTM in Malaysia building practical software, mobile applications and AI-powered computer vision solutions.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description,
  keywords: [
    "Wajihah Zaidi",
    "Computer Science",
    "software developer",
    "mobile development",
    "Python",
    "computer vision",
    "AI",
    "UiTM",
    "Malaysia",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_MY",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#e8e7e2",
  viewportFit: "cover",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: siteUrl,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sungai Buloh",
    addressRegion: "Selangor",
    addressCountry: "MY",
  },
  alumniOf: "Universiti Teknologi MARA (UiTM)",
  sameAs: [site.linkedin.href, site.github.href],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <MotionProvider>
          <ThemeColor />
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
