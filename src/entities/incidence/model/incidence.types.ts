export type IncidenceComment = {
  id: string;
  author: string;
  message: string;
  date: string;
};

export type Incidence = {
  id: string;
  title: string;
  description: string;
  status: "Pendiente" | "En progreso" | "Resuelto";
  responsible: string;
  comments: IncidenceComment[];
};