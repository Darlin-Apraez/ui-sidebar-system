export type UserTag = {
  id: string;
  label: string;
};

export type User = {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  birthDate?: string;
  active: boolean;
  tags: UserTag[];
  photoUrl?: string; 
};