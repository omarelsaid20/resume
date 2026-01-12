import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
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
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
