// src/features/doctor/hooks/useDoctorDashboardData.ts

import { useQuery } from "@tanstack/react-query";
import { fetchDoctorDashboardData } from "../.../../../../api/doctorApi";

export const useDoctorDashboardData = () => {
  return useQuery({
    queryKey: ["doctorDashboardData"],
    queryFn: fetchDoctorDashboardData,
    staleTime: 5 * 60 * 1000,
  });
};