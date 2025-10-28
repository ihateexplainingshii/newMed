// In a real app, this would use Axios or Fetch to call your backend
// For this example, we'll simulate an API call
interface LoginPayload {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
  user: {
    email: string;
    role: "PATIENT" | "DOCTOR" | "RECEPTIONIST" | "HOSPITAL_ADMIN" | "ADMIN";
    // ... other user details
  };
}

export const loginUser = async (
  payload: LoginPayload
): Promise<LoginResponse> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Simulate success or failure
  if (payload.email === "test@example.com" && payload.password === "password") {
    return {
      token: "mock-jwt-token-123",
      user: { email: payload.email, role: "DOCTOR" }, // Mocking a doctor login
    };
  } else if (payload.email === "patient@example.com" && payload.password === "password") {
    return {
      token: "mock-jwt-token-456",
      user: { email: payload.email, role: "PATIENT" }, // Mocking a patient login
    };
  }
  
  throw new Error("Invalid credentials");
};

// ... (previous loginUser code)

interface RegisterPatientPayload {
  fullName: string;
  email: string;
  password: string;
}

interface RegisterPatientResponse {
  message: string; // e.g., "Verification email sent. Please check your inbox."
}

export const registerPatient = async (
  payload: RegisterPatientPayload
): Promise<RegisterPatientResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate API delay

  if (payload.email.includes("fail")) {
    throw new Error("Registration failed for this email.");
  }

  return {
    message: `Verification email sent to ${payload.email}. Please check your inbox to complete registration.`,
  };
};

// ... (previous loginUser and registerPatient code)

interface CompleteInvitationPayload {
  token: string; // The original invitation token
  fullName: string;
  phone: string;
  password: string;
  specialization?: string; // Conditional for DOCTOR
  licenseNumber?: string; // Conditional for DOCTOR
  consultationFee?: number; // Conditional for DOCTOR
  dateOfBirth?: string; // Conditional for PATIENT
  gender?: "MALE" | "FEMALE" | "OTHER"; // Conditional for PATIENT
}

interface CompleteInvitationResponse {
  message: string; // e.g., "Profile setup complete. Please log in."
}

export const completeInvitation = async (
  payload: CompleteInvitationPayload
): Promise<CompleteInvitationResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate API delay

  // Simulate success
  if (!payload.fullName || !payload.phone || !payload.password) {
    throw new Error("Missing required fields for profile completion.");
  }
  
  // Basic validation for conditional fields (backend would do this properly)
  if (payload.token.includes("DOCTOR") && (!payload.specialization || !payload.licenseNumber)) {
      throw new Error("Doctor specific fields are required.");
  }
  if (payload.token.includes("PATIENT_INVITE") && (!payload.dateOfBirth || !payload.gender)) {
      throw new Error("Patient specific fields are required.");
  }


  return {
    message: "Profile setup complete. You can now log in.",
  };
};