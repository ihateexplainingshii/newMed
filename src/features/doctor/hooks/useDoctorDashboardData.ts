// src/features/doctor/hooks/useDoctorDashboardData.ts

import { useQuery } from "@tanstack/react-query";
import { fetchDoctorDashboardData } from "../.../../../../api/doctorApi";
import toast from "react-hot-toast";

export const useDoctorDashboardData = () => {
  return useQuery({
    queryKey: ["doctorDashboardData"],
    queryFn: fetchDoctorDashboardData,
    onError: (error: any) => {
      toast.error(error.message || "Failed to load dashboard data.");
    },
    staleTime: 5 * 60 * 1000, // Data considered fresh for 5 minutes
  });
};