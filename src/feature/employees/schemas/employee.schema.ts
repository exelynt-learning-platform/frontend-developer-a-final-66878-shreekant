import { z } from "zod";

export const employeeSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name must be at most 80 characters."),
  email: z
    .string()
    .min(1, "Email is required.")
    .email("Please enter a valid email address.")
    .max(120, "Email must be at most 120 characters."),
  mobile: z
    .string()
    .min(1, "Mobile number is required.")
    .regex(
      /^[0-9+\-() ]+$/,
      "Mobile must contain only digits and valid symbols.",
    )
    .min(7, "Mobile must be at least 7 digits.")
    .max(15, "Mobile must be at most 15 digits."),
  country: z.string().min(1, "Country is required."),
  state: z
    .string()
    .min(2, "State must be at least 2 characters.")
    .max(80, "State must be at most 80 characters."),
  district: z
    .string()
    .min(2, "District must be at least 2 characters.")
    .max(80, "District must be at most 80 characters."),
});

export type EmployeeFormValues = z.infer<typeof employeeSchema>;
