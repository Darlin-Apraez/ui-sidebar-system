import { z } from "zod";

// const timeSchema = z.object({
//   day: z.string(),
//   start: z.string().min(1),
//   end: z.string().min(1),
// });

export const planSchema = z.object({
  name: z.string().min(2, "El nombre es obligatorio"),
  description: z.string().optional(),

  // Precio base
  price: z.number().min(0, "Precio inválido"),
  currency: z.enum(["COP", "USD", "EUR"]).default("COP"),

  // Condiciones
  cycle: z.enum(["Fijo", "Flexible"]).default("Fijo"),
  periodicity: z.enum(["Mensual", "Trimestral", "Semestral", "Anual"]).default("Mensual"),
  maxSessions: z.number().int().min(0).default(0),

  // Descuentos
  promoEnabled: z.boolean().default(false),
  promoDurationMonths: z.number().int().min(0).default(0),
  promoDiscountPercent: z.number().min(0).max(100).default(0),

  // Accesos
  accessAllowed: z.string().default("Todos los centros"),
  accessFacilities: z.string().default("Gimnasio, Piscina, Sauna"),

  active: z.boolean(),
  days: z.array(z.string()),

  schedule: z.array(
    z.object({
      day: z.string(),
      start: z.string(),
      end: z.string(),
    })
  ),
});

export type PlanFormValues = z.infer<typeof planSchema>;