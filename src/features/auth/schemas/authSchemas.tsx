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
  dateOfBirth: z.string().min(1, "Date of Birth is required"),
  gender: z.enum(["MALE", "FEMALE", "OTHER"], { message: "Gender is required" }),
});

export const completeInvitationSchema = baseCompleteInvitationSchema;

export type CompleteInvitationFormValues = z.infer<typeof baseCompleteInvitationSchema> &
  Partial<z.infer<typeof doctorFieldsSchema>> &
  Partial<z.infer<typeof patientFieldsSchema>>;

export const getDynamicCompleteInvitationSchema = (role: string) => {
  if (role === "DOCTOR") {
    return baseCompleteInvitationSchema.merge(doctorFieldsSchema);
  } else if (role === "PATIENT") {
    return baseCompleteInvitationSchema.merge(patientFieldsSchema);
  }
  return baseCompleteInvitationSchema;
};