import type { ReactNode, Ref } from "react";

/** Frame around an interactive figure at the top of a post. */
export default function Figure({
  ref,
  title,
  caption,
  onReplay,
  children,
}: {
  ref: Ref<HTMLElement>;
  title: string;
  caption: string;
  onReplay?: () => void;
  children: ReactNode;
}) {
  return (
    <figure
      ref={ref}
      className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-5 sm:p-8"
    >
      <div className="flex items-start justify-between gap-4 mb-6">
        <p className="font-semibold text-neutral-900 dark:text-white">{title}</p>
        <button
          type="button"
          onClick={onReplay}
          className={`shrink-0 text-sm underline underline-offset-4 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white ${onReplay ? "" : "invisible"}`}
        >
          Replay
        </button>
      </div>
      {children}
      <figcaption className="mt-6 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        {caption}
      </figcaption>
    </figure>
  );
}
