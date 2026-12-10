import type { Metadata } from "next";
import { Caveat, Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://manojsinha.cv"),
  title: "Manoj Kumar Sinha — Generative AI Developer | AI Agents, RAG & Vision",
  description:
    "B.Tech CSE (Data Science), CSVTU Bhilai · IIT Ropar Summership 2026 · Open to 6-month internships. Building LLM applications, AI agents, RAG pipelines, real-time voice interfaces, and edge computer vision.",
  keywords: [
    "Manoj Kumar Sinha",
    "Generative AI Developer",
    "AI Agents",
    "RAG",
    "LLMs",
    "Computer Vision",
    "LiveKit",
    "TensorFlow Lite",
    "ArcFace",
    "FAISS",
    "CSVTU Bhilai",
    "IIT Ropar",
    "Nextronix Robotics Club",
  ],
  authors: [{ name: "Manoj Kumar Sinha", url: "https://github.com/mksinha01" }],
  openGraph: {
    title: "Manoj Kumar Sinha — Generative AI Developer | AI Agents, RAG & Vision",
    description:
      "B.Tech CSE (Data Science), CSVTU Bhilai · IIT Ropar Summership 2026 · Open to 6-month internships.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manoj Kumar Sinha — Generative AI Developer | AI Agents, RAG & Vision",
    description:
      "B.Tech CSE (Data Science), CSVTU Bhilai · IIT Ropar Summership 2026 · Open to 6-month internships.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-[#F6C846] selection:text-[#141414]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
