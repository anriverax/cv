import { contactSchema, ContactForm } from "@/lib/contact";

const reply = (status: number, ok: boolean) => Response.json({ ok }, { status });

export async function POST(req: Request) {
  let data: ContactForm;

  try {
    const body = (await req.json()) as Record<string, unknown>;
    // Campo trampa: las personas no lo ven, los bots lo rellenan.
    if (body.website) return reply(200, true);
    data = await contactSchema.validate(body);
  } catch {
    return reply(400, false);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact: RESEND_API_KEY is not set");
    return reply(500, false);
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        // onboarding@resend.dev solo entrega al correo de tu propia cuenta de Resend.
        from: process.env.CONTACT_FROM_EMAIL || "Portafolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || "anriverax@gmail.com"],
        reply_to: data.email,
        subject: `Nuevo proyecto de ${data.fullName.replace(/\s+/g, " ")}`,
        text: `Nombre: ${data.fullName}\nCorreo: ${data.email}\n\n${data.project}`
      }),
      signal: AbortSignal.timeout(10_000)
    });
    if (!response.ok) throw new Error(`Resend ${response.status}: ${await response.text()}`);
    return reply(200, true);
  } catch (error) {
    console.error("Contact: the message was not sent", error);
    return reply(502, false);
  }
}
