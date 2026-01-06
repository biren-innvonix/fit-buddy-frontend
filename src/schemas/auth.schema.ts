import { z } from "zod";

export const registerSchema = z.object({
  name: z
    .string()
    .nonempty("Username is required") // triggers if empty
    .max(50, "Max 50 characters allowed"), // max length

  email: z
    .string()
    .nonempty("Email is required.")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email"),

  password: z
    .string()
    .nonempty("Password is required") // triggers if empty
    .min(6, "Password must be at least 6 characters"), // min length

  terms: z.boolean().refine((val) => val === true, {
    message: "You must accept terms",
  }),
});

export const loginSchema = z.object({
  email: z.email("Invalid email format").nonempty("Email cannot be null"),
  password: z
    .string("Password must be a string")
    .min(6, "Password must be atleast 6 characters")
    .nonempty("Password is required"),
});

export const forgotPasswordSchema = z.object({
  email: z.email("Invalid email format").nonempty("Email cannot be null"),
});

