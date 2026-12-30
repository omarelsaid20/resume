import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Sidebar from "@/components/layout/Sidebar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Blog from "@/components/sections/Blog";
import Contact from "@/components/sections/Contact";
import ChatWidget from "@/components/chat/ChatWidget";
import { personalInfo } from "@/data/resume";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const { name, title, github, linkedin } = personalInfo;

  return (
    <>
      <JsonLd
        data={{ "@type": "Person", name, jobTitle: title, url: SITE_URL, sameAs: [github, linkedin] }}
      />
      <Sidebar />
      <main className="lg:ml-20 pt-16 lg:pt-0">
        <Hero position="fullstack" />
        <About position="fullstack" />
        <Skills position="fullstack" />
        <Experience position="fullstack" />
        <Blog />
        <Contact position="fullstack" />
      </main>
      <ChatWidget position="fullstack" />
    </>
  );
}
