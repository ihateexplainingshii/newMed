import { useMutation } from "@tanstack/react-query";
import { registerPatient } from "../../../api/authApi";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const useRegister = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: registerPatient,
    onSuccess: (data) => {
      toast.success(data.message);
      navigate("/register-success"); // Redirect to a success page
    },
    onError: (error: any) => {
      toast.error(error.message || "Registration failed. Please try again.");
    },
  });
};