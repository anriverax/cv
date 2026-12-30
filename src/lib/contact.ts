import { InferType, object, string } from "yup";

// Los mensajes son claves de traduccion: Contact.errors.*
export const contactSchema = object({
  fullName: string().trim().max(100, "tooLong").required("required"),
  email: string().trim().max(200, "tooLong").email("email").required("required"),
  project: string().trim().max(5000, "tooLong").required("required")
});

export type ContactForm = InferType<typeof contactSchema>;
