import type { Room } from "./room.types";

export const mockRoom: Room = {
  id: "r1",
  name: "Sala Fitness",
  plant: "Planta 1",
  qr: "S-001",
  status: "Activo",
  items: [
    {
      id: "i1",
      name: "Banca 01",
      category: "Mancuernas",
      status: "Activo",
      updatedAt: "12/09/2025",
    },
    {
      id: "i2",
      name: "Bici 02",
      category: "Cardio",
      status: "Inactivo",
      updatedAt: "10/09/2025",
    },
  ],
};