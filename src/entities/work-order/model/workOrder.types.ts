export type WorkOrderChange = {
  id: string;
  field: string;
  before: string;
  after: string;
  date: string;
};

export type WorkOrderMaterial = {
  id: string;
  code: string;
  description: string;
  qty: number;
  unit: string;
  cost: number;
};

export type WorkOrder = {
  id: string;
  title: string;
  description: string;
  status: "Pendiente" | "En progreso" | "Finalizado";
  responsible: string;

  createdAt: string;
  updatedAt: string;

  startAt?: string;
  endAt?: string;

  changes: WorkOrderChange[];
  materials: WorkOrderMaterial[];
};