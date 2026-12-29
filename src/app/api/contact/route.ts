import { z } from "zod";

import { sendLead } from "@/lib/leads";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { getResume } from "@/lib/resume-context";

export const runtime = "nodejs";

const HOUR = 60 * 60_000;

const bodySchema = z.object({
  position: z.enum(["fullstack", "frontend"]).default("fullstack"),
  name: z.string().trim().min(1, "Please enter your name.").max(120, "That name is too long."),
  email: z.email("Please enter a valid email address.").max(200, "That email address is too long."),
  message: z
    .string()
    .trim()
    .min(1, "Please enter a message.")
    .max(5_000, "That message is too long. Please keep it under 5,000 characters."),
  // Hidden from people, so only bots fill it in.
  trap: z.string().optional(),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }

  const { position, trap, ...lead } = parsed.data;

  // Look successful, so the bot has no reason to try again.
  if (trap) return Response.json({ sent: true });

  // Checked after validation, so fixing a typo does not use up an attempt.
  const limit = checkRateLimit(`contact:${getClientIp(req)}`, [{ windowMs: HOUR, max: 5 }]);
  if (!limit.ok) {
    return Response.json(
      { error: "Too many messages. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const result = await sendLead(lead, getResume(position).personalInfo.email, "contact form");
  if (!result.sent) {
    return Response.json({ error: "Your message could not be sent." }, { status: 502 });
  }

  return Response.json({ sent: true });
}
