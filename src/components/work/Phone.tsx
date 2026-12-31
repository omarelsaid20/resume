import type { ReactNode } from "react";

export default function Phone({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`rounded-[2.4rem] border border-white/20 bg-[#05070c] p-2 shadow-2xl shadow-black/50 ${className}`}>
      <div className="overflow-hidden rounded-[1.95rem]">{children}</div>
    </div>
  );
}
