import Markdown, { type Components } from "react-markdown";

const components: Components = {
  h2: ({ children }) => (
    <h2 className="mt-12 mb-4 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">{children}</h2>
  ),
  p: ({ children }) => <p className="mt-4">{children}</p>,
  ul: ({ children }) => (
    <ul className="mt-4 ps-5 list-disc space-y-2 marker:text-neutral-400">{children}</ul>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-neutral-900 dark:text-white">{children}</strong>
  ),
};

export default function PostBody({ text }: { text: string }) {
  return (
    <div className="text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
      <Markdown components={components}>{text}</Markdown>
    </div>
  );
}
