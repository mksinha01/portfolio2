import type { Metadata } from "next";
import { Caveat, Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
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
  title: "Manoj Kumar Sinha — Gen AI & Agentic AI Developer | Voice Agents | LLM Automation",
  description:
    "B.Tech (Hons.) CSE (Data Science), CSVTU Bhilai (CGPA: 8.1/10) · IIT Ropar Summership 2026 · NIT Raipur Research Intern. Building RAG-based AI agents, real-time voice agents, and computer vision products.",
  keywords: [
    "Manoj Kumar Sinha",
    "Gen AI & Agentic AI Developer",
    "Voice Agents",
    "LLM Automation",
    "LangChain",
    "LlamaIndex",
    "RAG",
    "LiveKit",
    "Pipecat",
    "Computer Vision",
    "ArcFace",
    "YOLOv8",
    "CSVTU Bhilai",
    "IIT Ropar",
    "NIT Raipur",
    "Nextronix Robotics Club",
  ],
  authors: [{ name: "Manoj Kumar Sinha", url: "https://github.com/mksinha01" }],
  openGraph: {
    title: "Manoj Kumar Sinha — Gen AI & Agentic AI Developer | Voice Agents | LLM Automation",
    description:
      "B.Tech (Hons.) CSE (Data Science), CSVTU Bhilai (CGPA: 8.1/10) · IIT Ropar Summership 2026 · NIT Raipur Research Intern.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manoj Kumar Sinha — Gen AI & Agentic AI Developer | Voice Agents | LLM Automation",
    description:
      "B.Tech (Hons.) CSE (Data Science), CSVTU Bhilai (CGPA: 8.1/10) · IIT Ropar Summership 2026 · NIT Raipur Research Intern.",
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
        <Analytics />
      </body>
    </html>
  );
}
