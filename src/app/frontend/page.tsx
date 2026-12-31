import type { Metadata } from "next";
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

// Nearly the same page as "/", so search engines are told to show that one.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Frontend() {
    return (
        <>
            <Backdrop />
            <Header />
            <main>
                <Hero position="frontend" />
                <Work />
                <About position="frontend" />
                <Experience position="frontend" />
                <Skills position="frontend" />
                <Blog />
                <Contact position="frontend" />
            </main>
            <ChatWidget position="frontend" />
        </>
    );
}