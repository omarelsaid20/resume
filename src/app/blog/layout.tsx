import ChatWidget from "@/components/chat/ChatWidget";
import Sidebar from "@/components/layout/Sidebar";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Sidebar />
      <main className="lg:ml-20 min-h-screen px-6 lg:px-16 pt-32 pb-24 lg:pt-24 bg-white dark:bg-neutral-950">
        {children}
      </main>
      <ChatWidget position="fullstack" />
    </>
  );
}
