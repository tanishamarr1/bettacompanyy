import { z } from "zod";
const clean = (s: string) => s.replace(/[<>]/g, "").trim();
const txt = (min: number, max: number) => z.string().transform(clean).pipe(z.string().min(min, "Muy corto").max(max, "Muy largo"));
export const contactSchema = z.object({
  name: txt(2, 100), email: z.string().trim().email("Correo no válido").max(160),
  phone: z.string().trim().max(30).regex(/^[+\d\s()-]*$/, "Teléfono no válido").optional().or(z.literal("")),
  subject: txt(3, 120), message: txt(10, 2000), website: z.string().max(0), // honeypot
});
export const commercialSchema = contactSchema.extend({
  business: txt(2, 120), city: txt(2, 80), queryType: z.enum(["Compra al por mayor", "Distribución", "Otra consulta"]),
  licensed: z.literal(true, { errorMap: () => ({ message: "Debes confirmar que representas un establecimiento autorizado" }) }),
});
export type ContactData = z.infer<typeof contactSchema>;
export type CommercialData = z.infer<typeof commercialSchema>;
