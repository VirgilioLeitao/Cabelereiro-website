import { z } from "zod";

export const appointmentSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Indique o seu nome completo.")
    .max(90, "O nome é demasiado longo."),
  phone: z
    .string()
    .trim()
    .min(9, "Indique um contacto telefónico válido.")
    .max(24, "O telefone é demasiado longo.")
    .regex(/^[+\d\s()-]+$/, "Use apenas números, espaços e indicativo."),
  service: z.string().trim().min(1, "Escolha um serviço.").max(80),
  specialist: z.string().trim().max(80).optional(),
  preferredDate: z.string().trim().min(1, "Indique uma data ou dia preferido.").max(80),
  preferredTime: z.string().trim().min(1, "Indique uma hora preferida.").max(80),
  message: z.string().trim().max(800, "A mensagem deve ter no máximo 800 caracteres.").optional(),
  website: z.string().max(0, "Pedido inválido.")
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;

export function sanitizeText(value: string) {
  return value.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
}
