"use server";

import { appointmentSchema, sanitizeText } from "@/lib/validation";

export type AppointmentState = {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

const submissionWindow = new Map<string, number>();

export async function createAppointment(_prevState: AppointmentState, formData: FormData): Promise<AppointmentState> {
  const raw = {
    fullName: String(formData.get("fullName") || ""),
    phone: String(formData.get("phone") || ""),
    service: String(formData.get("service") || ""),
    specialist: String(formData.get("specialist") || ""),
    preferredDate: String(formData.get("preferredDate") || ""),
    preferredTime: String(formData.get("preferredTime") || ""),
    message: String(formData.get("message") || ""),
    website: String(formData.get("website") || "")
  };

  const parsed = appointmentSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      ok: false,
      message: "Há campos que precisam da sua atenção.",
      fieldErrors: parsed.error.flatten().fieldErrors
    };
  }

  const phoneKey = sanitizeText(parsed.data.phone);
  const now = Date.now();
  const lastSubmission = submissionWindow.get(phoneKey) || 0;

  if (now - lastSubmission < 20_000) {
    return {
      ok: false,
      message: "Aguarde alguns segundos antes de enviar outro pedido."
    };
  }

  submissionWindow.set(phoneKey, now);

  const appointment = {
    full_name: sanitizeText(parsed.data.fullName),
    phone: phoneKey,
    service: sanitizeText(parsed.data.service),
    specialist: sanitizeText(parsed.data.specialist || ""),
    preferred_date: sanitizeText(parsed.data.preferredDate),
    preferred_time: sanitizeText(parsed.data.preferredTime),
    message: sanitizeText(parsed.data.message || ""),
    status: "new"
  };

  // Template mode: keep this server action ready for Supabase insertion later.
  // Future integration point:
  // await supabaseAdmin.from("appointments").insert(appointment)
  void appointment;

  return {
    ok: true,
    message: "Pedido recebido. Este template está em modo portfólio; numa instalação real, a marcação será guardada no Supabase."
  };
}
