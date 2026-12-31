import ChatWidget from "@/components/chat/ChatWidget";
import Backdrop from "@/components/layout/Backdrop";
import Header from "@/components/layout/Header";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Backdrop />
      <Header />
      <main className="wrap min-h-screen pt-32 pb-24 lg:pt-40">
        {children}
      </main>
      <ChatWidget position="fullstack" />
    </>
  );
}
