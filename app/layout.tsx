import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { site } from "@/data/site";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Computer Science Portfolio`,
    template: `%s | ${site.name}`,
  },
  description:
    "Portfolio of Wajihah Zaidi, a Computer Science undergraduate at UiTM with experience in software development, mobile applications, Python and AI-powered computer vision.",
  keywords: [
    "Wajihah Zaidi",
    "Computer Science",
    "software developer",
    "mobile development",
    "Python",
    "computer vision",
    "AI",
    "UiTM",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    title: `${site.name} | Computer Science Portfolio`,
    description:
      "Early-career developer portfolio featuring software, mobile and AI/ML project work.",
    type: "website",
    locale: "en_MY",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${instrument.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg text-ink">
        <MotionProvider>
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
