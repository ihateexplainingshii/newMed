import { useMutation } from "@tanstack/react-query";
import { registerPatient } from "../../../api/authApi";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const useRegisterPatient = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: registerPatient,
    onSuccess: (data) => {
      toast.success(data.message);
      // Optionally redirect to a success message page or login
      navigate("/register-success", { state: { message: data.message } });
    },
    onError: (error: any) => {
      toast.error(error.message || "Registration failed. Please try again.");
    },
  });
};