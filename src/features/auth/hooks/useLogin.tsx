import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../../../api/authApi";
import { useAuthStore } from "../../../store/authStore";
import toast from "react-hot-toast"; // Assuming React Hot Toast is set up
import { useNavigate } from "react-router-dom";

export const useLogin = () => {
  const loginToStore = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      loginToStore(data.token, data.user);
      toast.success("Login successful!");

      // Redirect based on role
      switch (data.user.role) {
        case "DOCTOR":
          navigate("/doctor/dashboard");
          break;
        case "PATIENT":
          navigate("/patient/dashboard");
          break;
        case "RECEPTIONIST":
          navigate("/receptionist/dashboard");
          break;
        case "HOSPITAL_ADMIN":
          navigate("/hospital-admin/dashboard");
          break;
        case "ADMIN":
          navigate("/system-admin/dashboard");
          break;
        default:
          navigate("/"); // Default redirect
          break;
      }
    },
    onError: (error: any) => {
      toast.error(error.message || "Login failed. Please try again.");
    },
  });
};