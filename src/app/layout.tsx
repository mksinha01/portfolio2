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
  title: "Manoj Kumar Sinha — Generative AI Developer | AI Agents | Voice AI | Robotics",
  description:
    "Creative technical portfolio of Manoj Kumar Sinha (B.Tech Honors, CSVTU UTD Bhilai; President, Nextronix Robotics Club). Building Generative AI systems, autonomous agents, voice AI, computer vision, and robotics.",
  keywords: [
    "Manoj Kumar Sinha",
    "Generative AI Developer",
    "AI Agents",
    "Voice AI",
    "Robotics",
    "LangGraph",
    "RAG",
    "Computer Vision",
    "CSVTU",
    "Nextronix Robotics Club",
  ],
  authors: [{ name: "Manoj Kumar Sinha", url: "https://github.com/mksinha01" }],
  openGraph: {
    title: "Manoj Kumar Sinha — Generative AI Developer | AI Agents | Voice AI | Robotics",
    description:
      "I build intelligent AI systems that connect Large Language Models, autonomous agents, voice interfaces, and real-world hardware.",
    type: "website",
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
