import type { Incidence } from "./incidence.types";

export const mockIncidence: Incidence = {
  id: "INC-310",
  title: "Error en máquina Smith",
  description: "La máquina presenta ruido y desalineación.",
  status: "En progreso",
  responsible: "Juan Pérez",
  comments: [
    {
      id: "c1",
      author: "Admin",
      message: "Se asignó técnico para revisión.",
      date: "12/09/2025",
    },
    {
      id: "c2",
      author: "Técnico",
      message: "Pendiente repuesto.",
      date: "13/09/2025",
    },
  ],
};