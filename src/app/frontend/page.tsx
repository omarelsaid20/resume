import Sidebar from "@/components/layout/Sidebar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import ChatWidget from "@/components/chat/ChatWidget";

export default function Frontend() {
    return (
        <>
            <Sidebar />
            <main className="lg:ml-20 pt-16 lg:pt-0">
                <Hero position="frontend" />
                <About position="frontend" />
                <Skills position="frontend" />
                <Experience position="frontend" />
                <Contact position="frontend" />
            </main>
            <ChatWidget position="frontend" />
        </>
    );
}