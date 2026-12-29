// Resend's shared test sender needs no domain, but it only delivers to the
// address the Resend account was created with. To send to anyone else, verify a
// domain in Resend and change this.
const FROM = "Portfolio <onboarding@resend.dev>";

export type Lead = {
  name?: string;
  email: string;
  company?: string;
  role?: string;
  message?: string;
};

/** Emails a visitor's contact details to `to`. Replying to that email writes to the visitor. */
export async function sendLead(
  lead: Lead,
  to: string,
  source: "chat" | "contact form",
): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.warn("[leads] RESEND_API_KEY is not set; a lead was not sent.");
    return { sent: false, reason: "email is not configured" };
  }

  const sender = lead.name?.trim() || lead.email;
  const text = [
    lead.name && `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    lead.company && `Company: ${lead.company}`,
    lead.role && `Role: ${lead.role}`,
    lead.message && `\n${lead.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to,
        reply_to: lead.email,
        subject: `Portfolio ${source}: ${sender.replace(/\s+/g, " ")} wants to get in touch`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (response.ok) return { sent: true };
    console.error("[leads] Resend rejected a lead:", response.status, await response.text());
  } catch (error) {
    console.error("[leads] Could not reach Resend:", error);
  }

  return { sent: false, reason: "the email could not be sent" };
}
