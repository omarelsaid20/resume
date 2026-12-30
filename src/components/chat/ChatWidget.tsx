"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, lastAssistantMessageIsCompleteWithToolCalls } from "ai";

import type { ChatMessage } from "@/app/api/chat/route";
import { getResume } from "@/lib/resume-context";
import ChatMarkdown from "./ChatMarkdown";
import { ChatIcon, CloseIcon, SendIcon, SparkleIcon } from "./icons";

type Position = "fullstack" | "frontend";

const suggestions = [
  "What's his experience with AI agents?",
  "Which backend technologies does he use?",
  "What is he working on right now?",
  "How can I get in touch?",
];

/** The server sends errors as a JSON body, which useChat surfaces as the raw message string. */
function friendlyError(error: Error): string {
  try {
    const parsed = JSON.parse(error.message) as { error?: string };
    if (parsed.error) return parsed.error;
  } catch {
    // not JSON — fall through
  }
  const message = error.message || "Something went wrong";
  return message.endsWith(".") ? message : `${message}.`;
}

export default function ChatWidget({ position = "fullstack" }: { position?: Position }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [showResumeLink, setShowResumeLink] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status, error, regenerate, addToolOutput } = useChat<ChatMessage>({
    transport: new DefaultChatTransport({ api: "/api/chat", body: { position } }),
    sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithToolCalls,
    onToolCall({ toolCall }) {
      // Client-side tools. Never await addToolOutput here — it deadlocks the stream.
      if (toolCall.toolName === "navigateToSection") {
        const { sectionId } = toolCall.input as { sectionId: string };
        const section = document.getElementById(sectionId);
        section?.scrollIntoView({ behavior: "smooth" });
        addToolOutput({
          tool: "navigateToSection",
          toolCallId: toolCall.toolCallId,
          output: section
            ? `Scrolled the page to the ${sectionId} section.`
            : `The ${sectionId} section is on the home page, and the visitor is on a blog page. Give them this Markdown link: [${sectionId}](/#${sectionId})`,
        });
      }

      if (toolCall.toolName === "downloadResume") {
        setShowResumeLink(true);
        addToolOutput({
          tool: "downloadResume",
          toolCallId: toolCall.toolCallId,
          output: "A download button for the PDF resume is now shown in the chat.",
        });
      }
    },
  });

  const busy = status === "submitted" || status === "streaming";
  const { email } = getResume(position).personalInfo;

  // The model can end a turn without an error and without an answer. Say so
  // instead of leaving the visitor looking at nothing.
  const lastMessage = messages.at(-1);
  const emptyAnswer =
    status === "ready" &&
    lastMessage?.role === "assistant" &&
    !lastMessage.parts.some(
      (part) => (part.type === "text" && part.text.trim()) || part.type.startsWith("tool-"),
    );
  const problem = error
    ? friendlyError(error)
    : emptyAnswer
      ? "No answer came back."
      : null;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  function submit(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    sendMessage({ text: trimmed });
    setInput("");
  }

  return (
    <>
      {/* Floating bubble */}
      <motion.button
        type="button"
        onClick={() => setOpen((value) => !value)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={open ? "Close the assistant" : "Ask about Omar"}
        aria-expanded={open}
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 shadow-lg hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors duration-200"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "close" : "chat"}
            initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
            transition={{ duration: 0.2 }}
          >
            {open ? <CloseIcon className="w-6 h-6" /> : <ChatIcon className="w-6 h-6" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 flex flex-col w-[calc(100vw-3rem)] sm:w-96 h-[32rem] max-h-[calc(100vh-8rem)] rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
              <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-neutral-100 dark:bg-neutral-800">
                <SparkleIcon className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                  Ask about Omar
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Answers come from his resume and blog
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close the assistant"
                className="ml-auto p-1.5 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors duration-200"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.length === 0 && (
                <div className="space-y-3">
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    Hi — I can answer questions about Omar&apos;s experience, skills, and
                    availability. Try one of these:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((suggestion) => (
                      <motion.button
                        key={suggestion}
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => submit(suggestion)}
                        className="px-3 py-1.5 text-xs rounded-full border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors duration-200"
                      >
                        {suggestion}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((message) => {
                const text = message.parts
                  .filter((part) => part.type === "text")
                  .map((part) => part.text)
                  .join("\n\n");

                const runningTool = message.parts.some(
                  (part) =>
                    part.type.startsWith("tool-") &&
                    "state" in part &&
                    part.state !== "output-available" &&
                    part.state !== "output-error",
                );

                if (!text && !runningTool) return null;

                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={message.role === "user" ? "flex justify-end" : "flex justify-start"}
                  >
                    <div
                      dir="auto"
                      className={
                        message.role === "user"
                          ? "max-w-[85%] px-3.5 py-2.5 rounded-2xl rounded-br-sm bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-sm leading-relaxed whitespace-pre-wrap"
                          : "max-w-[85%] px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-sm leading-relaxed wrap-break-word"
                      }
                    >
                      {message.role === "user" ? text : <ChatMarkdown text={text} />}
                      {runningTool && (
                        <span className="block text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                          Checking the resume…
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {showResumeLink && (
                <motion.a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 text-sm font-medium rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors duration-200"
                >
                  Download resume (PDF)
                </motion.a>
              )}

              {status === "submitted" && (
                <div className="flex justify-start">
                  <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-neutral-100 dark:bg-neutral-800 text-sm text-neutral-500 dark:text-neutral-400">
                    Thinking…
                  </div>
                </div>
              )}

              {problem && (
                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                  {problem} You can also email Omar at{" "}
                  <a
                    href={`mailto:${email}`}
                    className="underline hover:text-neutral-900 dark:hover:text-white"
                  >
                    {email}
                  </a>
                  .{" "}
                  <button
                    type="button"
                    onClick={() => regenerate()}
                    className="underline hover:text-neutral-900 dark:hover:text-white"
                  >
                    Try again
                  </button>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-neutral-200 dark:border-neutral-800 p-3">
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  submit(input);
                }}
                className="flex items-end gap-2"
              >
                <textarea
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      submit(input);
                    }
                  }}
                  rows={1}
                  placeholder="Ask about his experience…"
                  className="flex-1 resize-none max-h-28 px-3 py-2 text-sm rounded-lg bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 border border-neutral-200 dark:border-neutral-700 focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-500 transition-colors duration-200"
                />
                <motion.button
                  type="submit"
                  disabled={busy || input.trim().length === 0}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Send message"
                  className="shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  <SendIcon className="w-5 h-5" />
                </motion.button>
              </form>
              <p className="mt-2 text-[11px] leading-snug text-neutral-400 dark:text-neutral-500">
                AI answers can be imperfect. Contact details you share here are emailed to Omar so
                he can reply.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
