import type { CSSProperties } from "react";

const voice = [30, 55, 80, 45, 95, 60, 100, 70, 40, 85, 55, 90, 35, 65, 50, 75, 30];

/** A phone call with an AI agent: it listens, looks something up, and answers. */
export function CallDrawing() {
  return (
    <div className="flex h-full flex-col justify-center gap-8 px-6 sm:px-10">
      <div className="flex h-24 items-center justify-between">
        {voice.map((height, index) => (
          <span
            key={index}
            style={{ height: `${height}%`, animationDelay: `${(index % 6) * -0.21}s` }}
            className="w-1.5 rounded-full bg-accent animate-[voice_1.3s_ease-in-out_infinite]"
          />
        ))}
      </div>
      <ol className="grid grid-cols-3 gap-2 text-center text-sm font-semibold">
        {["Listens", "Looks it up", "Answers"].map((step, index) => (
          <li
            key={step}
            style={{ animationDelay: `${index * 1.6}s` }}
            className="rounded-full border border-line px-2 py-2 text-quiet animate-[step-on_4.8s_linear_infinite_backwards]"
          >
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Lines({ widths, className, delay }: { widths: number[]; className: string; delay: number }) {
  return widths.map((width, index) => (
    <span
      key={index}
      style={{ width: `${width}%`, animationDelay: `${index * delay}s` } as CSSProperties}
      className={`block h-2 rounded-full ${className}`}
    />
  ));
}

/** Session notes on the left are read, and a shorter report is written on the right. */
export function ReportDrawing() {
  return (
    <div className="grid h-full grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 sm:gap-6 sm:px-10">
      <div className="space-y-2.5">
        <p className="mb-4 text-sm font-semibold text-quiet">Session</p>
        <Lines
          widths={[92, 74, 98, 60, 86, 95, 70, 40]}
          delay={0.14}
          className="bg-line animate-[read-line_7s_linear_infinite]"
        />
      </div>
      <svg viewBox="0 0 40 12" className="w-8 text-quiet" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M0 6h38m-5-5l5 5-5 5" />
      </svg>
      <div className="space-y-3 rounded-xl border border-line bg-panel p-4 sm:p-5">
        <p className="mb-4 text-sm font-semibold">Report</p>
        <Lines
          widths={[88, 100, 64, 82]}
          delay={0.35}
          className="origin-left bg-ink animate-[write-line_7s_ease-out_infinite]"
        />
      </div>
    </div>
  );
}
