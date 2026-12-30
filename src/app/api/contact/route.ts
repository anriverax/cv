import sgMail from "@sendgrid/mail";
import { contactSchema, ContactForm } from "@/lib/contact";

const reply = (status: number, ok: boolean) => new Response(JSON.stringify({ ok }), { status });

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

  // NEXT_PUBLIC_SENDGRID_API_KEY: nombre anterior, se acepta hasta que se renombre en el hosting.
  const apiKey = process.env.SENDGRID_API_KEY || process.env.NEXT_PUBLIC_SENDGRID_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "anriverax@gmail.com";

  if (!apiKey) {
    console.error("Contact: SENDGRID_API_KEY is not set");
    return reply(500, false);
  }

  try {
    sgMail.setApiKey(apiKey);
    await sgMail.send({
      to,
      // SendGrid solo acepta remitentes verificados; al visitante se le responde con replyTo.
      from: { email: process.env.CONTACT_FROM_EMAIL || to, name: "Portafolio web" },
      replyTo: { email: data.email, name: data.fullName },
      subject: `Nuevo proyecto de ${data.fullName.replace(/\s+/g, " ")}`,
      text: `Nombre: ${data.fullName}\nCorreo: ${data.email}\n\n${data.project}`
    });
    return reply(200, true);
  } catch (error) {
    const detail = (error as { response?: { body?: unknown } }).response?.body;
    console.error("Contact: SendGrid rejected the message", detail ?? error);
    return reply(502, false);
  }
}
