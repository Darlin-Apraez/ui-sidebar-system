export type RoomItem = {
  id: string;
  name: string;
  category: string;
  status: "Activo" | "Inactivo";
  updatedAt: string;
};

export type Room = {
  id: string;
  name: string;
  plant: string;
  qr: string;
  status: "Activo" | "Inactivo";
  items: RoomItem[];
};