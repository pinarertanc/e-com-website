import { z } from "zod";

export const profileSchema = z.object({
  phone: z
    .string()
    .min(10, "Telefon numarası en az 10 karakter olmalıdır.")
    .max(15, "Geçersiz telefon numarası."),
  city: z.string().min(2, "Şehir adı en az 2 karakter olmalıdır."),
  postalCode: z.string().min(4, "Posta kodu en az 4 karakter olmalıdır."),
  country: z.string().min(2, "Ülke kodu en az 2 karakter olmalıdır."),
  line1: z.string().min(10, "Adres en az 10 karakter olmalıdır."),
});

export type actionResponse = {
  success: boolean;
  message: string | null;
  error: string | null;
  errors?: {
    phone?: string[];
    city?: string[];
    postalCode?: string[];
    country?: string[];
    line1?: string[];
  };
};