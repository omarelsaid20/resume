import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const heading = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-heading" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

// Runs before the page is drawn, so people who chose light mode never see a dark flash.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch{}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Omar Elsaid | Full Stack Developer",
  description:
    "Full Stack Developer specializing in MERN stack development with expertise in React.js, Next.js, Node.js, and cloud infrastructure. Building scalable, high-performance web applications.",
  keywords: [
    "Full Stack Developer",
    "MERN Stack",
    "React.js",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Web Development",
  ],
  authors: [{ name: "Omar Elsaid" }],
  openGraph: {
    title: "Omar Elsaid | Full Stack Developer",
    description:
      "Full Stack Developer specializing in MERN stack development with expertise in React.js, Next.js, Node.js, and cloud infrastructure.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${heading.variable} ${body.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
