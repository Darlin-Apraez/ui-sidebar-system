import type { WorkOrder } from "./workOrder.types";

export const mockWorkOrder: WorkOrder = {
  id: "OT-204",
  title: "Mantenimiento máquina Smith",
  description: "Ajuste general + reemplazo de rodamiento.",
  status: "En progreso",
  responsible: "Juan Pérez",
  createdAt: "11/09/2025 - 09:10",
  updatedAt: "13/09/2025 - 15:20",
  startAt: "12/09/2025 - 10:00",
  endAt: "",
  changes: [
    {
      id: "ch1",
      field: "Estado",
      before: "Pendiente",
      after: "En progreso",
      date: "12/09/2025",
    },
    {
      id: "ch2",
      field: "Responsable",
      before: "Sin asignar",
      after: "Juan Pérez",
      date: "12/09/2025",
    },
  ],
  materials: [
    { id: "m1", code: "REP-013", description: "Rodamiento 6202", qty: 2, unit: "und", cost: 35500 },
    { id: "m2", code: "INS-002", description: "Grasa industrial", qty: 1, unit: "tubo", cost: 21000 },
  ],
};