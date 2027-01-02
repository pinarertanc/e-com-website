import { z } from "zod";

export const profileSchema = z.object({
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 characters.")
    .max(15, "Invalid phone number."),
  city: z.string().min(2, "City name must be at least 2 characters."),
  postalCode: z.string().min(4, "Postal code must be at least 4 characters."),
  country: z.string().min(2, "Country code must be at least 2 characters."),
  line1: z.string().min(10, "Address must be at least 10 characters."),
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