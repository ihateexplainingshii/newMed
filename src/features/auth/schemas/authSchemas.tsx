import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;


export const registerSchema = z.object({
  fullName: z.string().min(1, "Full Name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;

// Base schema for common fields
const baseCompleteInvitationSchema = z.object({
  fullName: z.string().min(1, "Full Name is required"),
  phone: z.string().min(10, "Phone number is required"), // Basic validation
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// Doctor specific fields
const doctorFieldsSchema = z.object({
  specialization: z.string().min(1, "Specialization is required"),
  licenseNumber: z.string().min(1, "License Number is required"),
  consultationFee: z.number().min(0, "Consultation Fee must be non-negative"),
});

// Patient specific fields
const patientFieldsSchema = z.object({
  dateOfBirth: z.string().min(1, "Date of Birth is required"), // Consider using z.date() and date picker
  gender: z.enum(["MALE", "FEMALE", "OTHER"], {
    errorMap: () => ({ message: "Gender is required" }),
  }),
});

// A union type or refined schema for the full form, depending on role
export const completeInvitationSchema = baseCompleteInvitationSchema
  .partial() // Make all optional initially
  .superRefine((data, ctx) => {
    // This refine will be handled dynamically in the component based on the role
    // For Zod, we can combine with .and() or use effects for full validation
    // For frontend dynamic validation, we'll construct the schema on the fly or validate manually.
    // However, for simplicity here, we define base and then handle dynamic parts in component.
    // A more robust Zod approach would use .and() or discriminated unions if the role was part of form.
  });

export type CompleteInvitationFormValues = z.infer<typeof baseCompleteInvitationSchema> &
  Partial<z.infer<typeof doctorFieldsSchema>> &
  Partial<z.infer<typeof patientFieldsSchema>>;

// Helper to get schema based on role (used in component)
export const getDynamicCompleteInvitationSchema = (role: string) => {
  let schema = baseCompleteInvitationSchema;
  if (role === "DOCTOR") {
    schema = schema.and(doctorFieldsSchema);
  } else if (role === "PATIENT") {
    schema = schema.and(patientFieldsSchema);
  }
  return schema;
};