import type { User } from "./user.types";

export const mockUser: User = {
  id: "u1",
  name: "Pablo Víctor",
  role: "Fisioterapeuta.",
  email: "pablo.victor@empresa.com",
  phone: "+57 312 000 0000",
  birthDate: "21-07-2004",
  active: true,
  photoUrl: "https://i.pravatar.cc/150?img=12",
  tags: [
    { id: "t1", label: "Cinta" },
    { id: "t2", label: "Prueba" },
  ],
};