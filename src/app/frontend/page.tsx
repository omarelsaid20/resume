import type { Metadata } from "next";
import Sidebar from "@/components/layout/Sidebar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Blog from "@/components/sections/Blog";
import Contact from "@/components/sections/Contact";
import ChatWidget from "@/components/chat/ChatWidget";

// Nearly the same page as "/", so search engines are told to show that one.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Frontend() {
    return (
        <>
            <Sidebar />
            <main className="lg:ml-20 pt-16 lg:pt-0">
                <Hero position="frontend" />
                <About position="frontend" />
                <Skills position="frontend" />
                <Experience position="frontend" />
                <Blog />
                <Contact position="frontend" />
            </main>
            <ChatWidget position="frontend" />
        </>
    );
}