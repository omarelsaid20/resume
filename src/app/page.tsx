import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Backdrop from "@/components/layout/Backdrop";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";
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
      <Backdrop />
      <Header />
      <main>
        <Hero position="fullstack" />
        <Work />
        <About position="fullstack" />
        <Experience position="fullstack" />
        <Skills position="fullstack" />
        <Blog />
        <Contact position="fullstack" />
      </main>
      <ChatWidget position="fullstack" />
    </>
  );
}
