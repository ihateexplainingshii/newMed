import { useMutation } from "@tanstack/react-query";
import { completeInvitation } from "../../../api/authApi";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const useCompleteInvitation = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: completeInvitation,
    onSuccess: (data) => {
      toast.success(data.message);
      navigate("/login"); // Redirect to login after successful completion
    },
    onError: (error: any) => {
      toast.error(error.message || "Profile setup failed. Please try again.");
    },
  });
};