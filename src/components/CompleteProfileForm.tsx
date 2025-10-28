import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

import {
  getDynamicCompleteInvitationSchema,
} from "../features/auth/schemas/authSchemas";
import { useCompleteInvitation } from "../features/auth/hooks/useCompleteInvitation";
import { z } from "zod";
import { decodeJwt } from "../lib/jwt"; // Utility to decode JWT client-side
import { useSearchParams, useNavigate } from "react-router-dom"; // For token from URL

// Dummy Select component for gender, specialization etc.
const Select = ({ children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) => (
  <select
    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
    {...props}
  >
    {children}
  </select>
);

export function CompleteProfileForm() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();

  const [emailFromToken, setEmailFromToken] = useState<string | null>(null);
  const [roleFromToken, setRoleFromToken] = useState<string | null>(null);

  useEffect(() => {
    if (token) {
      const decoded = decodeJwt(token);
      if (decoded) {
        setEmailFromToken(decoded.email);
        setRoleFromToken(decoded.role);
      } else {
        // Handle invalid token scenario, maybe redirect to an error page or login
        navigate("/login");
        toast.error("Invalid or expired invitation link.");
      }
    } else {
      // No token in URL, redirect
      navigate("/login");
      toast.error("Invitation token missing.");
    }
  }, [token, navigate]);

  // Dynamically set up form with zodResolver based on role
  const formSchema = roleFromToken
    ? getDynamicCompleteInvitationSchema(roleFromToken)
    : z.object({}); // Empty schema if role isn't determined yet

  type FormValues = z.infer<typeof formSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: emailFromToken || "",
      // Pre-fill email if available from token
    },
  });

  // Update default email value when emailFromToken changes
  useEffect(() => {
    if (emailFromToken) {
      register("email", { value: emailFromToken }); // Manually register and set value
    }
  }, [emailFromToken, register]);


  const { mutate: completeProfile, isLoading } = useCompleteInvitation();

  const onSubmit = (data: FormValues) => {
    if (!token) {
      toast.error("Invitation token is missing.");
      return;
    }
    completeProfile({ ...data, token } as CompleteInvitationPayload);
  };

  if (!emailFromToken || !roleFromToken) {
    return (
      <div className="text-center p-8">Loading invitation details...</div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Display role and pre-filled email */}
      <div className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-2 rounded-md flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
        Your role is: <span className="font-semibold">{roleFromToken}</span>
      </div>

      <div>
        <label htmlFor="email" className="sr-only">
          Email Address
        </label>
        <Input
          id="email"
          type="email"
          placeholder="Email Address"
          value={emailFromToken || ""} // Ensure email is displayed
          disabled // Email is pre-filled and not editable
          className="bg-gray-100 cursor-not-allowed"
        />
      </div>

      <div>
        <label htmlFor="fullName" className="sr-only">
          Full Name
        </label>
        <Input
          id="fullName"
          type="text"
          placeholder="Full Name"
          {...register("fullName")}
          className={errors.fullName ? "border-red-500" : ""}
        />
        {errors.fullName && (
          <p className="text-sm text-red-500 mt-1">{errors.fullName.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="sr-only">
          Phone Number
        </label>
        <Input
          id="phone"
          type="tel" // Use tel for phone numbers
          placeholder="Phone Number"
          {...register("phone")}
          className={errors.phone ? "border-red-500" : ""}
        />
        {errors.phone && (
          <p className="text-sm text-red-500 mt-1">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="sr-only">
          Password
        </label>
        <Input
          id="password"
          type="password"
          placeholder="Password"
          {...register("password")}
          className={errors.password ? "border-red-500" : ""}
        />
        {errors.password && (
          <p className="text-sm text-red-500 mt-1">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Conditional fields based on role */}
      {roleFromToken === "DOCTOR" && (
        <>
          <div>
            <label htmlFor="specialization" className="sr-only">
              Specialization
            </label>
            <Input
              id="specialization"
              type="text"
              placeholder="Specialization (e.g., Cardiology)"
              {...register("specialization")}
              className={errors.specialization ? "border-red-500" : ""}
            />
            {errors.specialization && (
              <p className="text-sm text-red-500 mt-1">
                {errors.specialization.message}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="licenseNumber" className="sr-only">
              Medical License Number
            </label>
            <Input
              id="licenseNumber"
              type="text"
              placeholder="Medical License Number (RWF)"
              {...register("licenseNumber")}
              className={errors.licenseNumber ? "border-red-500" : ""}
            />
            {errors.licenseNumber && (
              <p className="text-sm text-red-500 mt-1">
                {errors.licenseNumber.message}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="consultationFee" className="sr-only">
              Consultation Fee
            </label>
            <Input
              id="consultationFee"
              type="number"
              placeholder="Consultation Fee (RWF)"
              step="0.01" // Allow decimal for currency
              {...register("consultationFee", { valueAsNumber: true })}
              className={errors.consultationFee ? "border-red-500" : ""}
            />
            {errors.consultationFee && (
              <p className="text-sm text-red-500 mt-1">
                {errors.consultationFee.message}
              </p>
            )}
          </div>
        </>
      )}

      {roleFromToken === "PATIENT" && (
        <>
          <div>
            <label htmlFor="dateOfBirth" className="sr-only">
              Date of Birth
            </label>
            <Input
              id="dateOfBirth"
              type="date" // HTML5 date input
              placeholder="Date of Birth"
              {...register("dateOfBirth")}
              className={errors.dateOfBirth ? "border-red-500" : ""}
            />
            {errors.dateOfBirth && (
              <p className="text-sm text-red-500 mt-1">
                {errors.dateOfBirth.message}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="gender" className="sr-only">
              Gender
            </label>
            <Select
              id="gender"
              {...register("gender")}
              className={errors.gender ? "border-red-500" : ""}
            >
              <option value="">Select Gender</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </Select>
            {errors.gender && (
              <p className="text-sm text-red-500 mt-1">
                {errors.gender.message}
              </p>
            )}
          </div>
        </>
      )}

      <Button
        type="submit"
        className="w-full bg-teal-500 hover:bg-teal-600"
        disabled={isLoading}
      >
        {isLoading ? "Completing Profile..." : "Complete & Sign In"}
      </Button>
    </form>
  );
}