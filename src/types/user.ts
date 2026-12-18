export interface User {
  id?: string;
  sub?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  picture?: string;
  phone?: string;
  city?: string;
  line1?: string;
  postalCode?: string;
  country?: string;
}

export interface ProfileFormProps {
  user: User | null;
}
