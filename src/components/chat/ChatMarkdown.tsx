import Markdown, { type Components } from "react-markdown";

const components: Components = {
  p: ({ children }) => <p className="not-first:mt-2">{children}</p>,
  ul: ({ children }) => <ul className="not-first:mt-2 ps-4 list-disc space-y-1">{children}</ul>,
  ol: ({ children }) => <ol className="not-first:mt-2 ps-4 list-decimal space-y-1">{children}</ol>,
  strong: ({ children }) => (
    <strong className="font-semibold text-neutral-900 dark:text-white">{children}</strong>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-2 hover:text-neutral-900 dark:hover:text-white"
    >
      {children}
    </a>
  ),
};

/** Renders an assistant answer. Images are dropped so an answer can never load a remote file. */
export default function ChatMarkdown({ text }: { text: string }) {
  return (
    <Markdown components={components} disallowedElements={["img"]}>
      {text}
    </Markdown>
  );
}
