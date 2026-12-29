import type { UIMessage } from "ai";

/** Room for a long pasted job description, but not a whole document. */
const MAX_USER_CHARS = 12_000;
/** Includes tool results, which are sent back with every message. */
const MAX_HISTORY_CHARS = 60_000;

export type HistoryResult<T> = { ok: true; messages: T[] } | { ok: false; error: string };

/**
 * Picks the part of a conversation to send to the model.
 *
 * Old messages are dropped instead of rejecting the request, so a long chat
 * keeps working. The result always starts at a user message, because an answer
 * or tool result without the question before it is meaningless.
 */
export function selectHistory<T extends UIMessage>(messages: T[]): HistoryResult<T> {
  const invalid = { ok: false, error: "Invalid request body." } as const;

  // The history comes from the browser, so it cannot be trusted: a "system"
  // message in it would be an attempt to override the assistant's instructions.
  const wellFormed = messages.every(
    (message) =>
      (message?.role === "user" || message?.role === "assistant") && Array.isArray(message.parts),
  );
  if (!wellFormed) return invalid;

  const lastUser = messages.findLastIndex((message) => message.role === "user");
  if (lastUser === -1) return invalid;

  if (JSON.stringify(messages[lastUser].parts).length > MAX_USER_CHARS) {
    return { ok: false, error: "That message is too long. Please shorten it and send it again." };
  }

  // The current turn is always needed in full.
  let size = JSON.stringify(messages.slice(lastUser)).length;
  if (size > MAX_HISTORY_CHARS) return invalid;

  let start = lastUser;
  for (let index = lastUser - 1; index >= 0; index--) {
    size += JSON.stringify(messages[index]).length;
    if (size > MAX_HISTORY_CHARS) break;
    if (messages[index].role === "user") start = index;
  }

  return { ok: true, messages: messages.slice(start) };
}
