// src/api/doctorApi.ts

interface DashboardOverview {
  todayAppointments: number;
  totalPatients: number;
  consultations: number;
  avgWaitTime: string;
}

interface PatientVisitsData {
  day: string;
  visits: number;
}

interface Appointment {
  id: string;
  patientName: string;
  time: string;
  type: string;
  status: "confirmed" | "pending" | "cancelled";
}

interface PatientSatisfaction {
  rating: number;
  reviewCount: number;
}

interface Earnings {
  amount: number;
  change: string; // e.g., "+18% from last month"
}

interface PendingTasks {
  prescriptions: number;
  reports: number;
  messages: number;
}

// Mock API function for fetching doctor dashboard data
export const fetchDoctorDashboardData = async (): Promise<{
  overview: DashboardOverview;
  patientVisits: PatientVisitsData[];
  todaysSchedule: Appointment[];
  patientSatisfaction: PatientSatisfaction;
  earnings: Earnings;
  pendingTasks: PendingTasks;
}> => {
  await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate API delay

  return {
    overview: {
      todayAppointments: 12,
      totalPatients: 1247,
      consultations: 8,
      avgWaitTime: "4 min",
    },
    patientVisits: [
      { day: "Mon", visits: 18 },
      { day: "Tue", visits: 24 },
      { day: "Wed", visits: 15 },
      { day: "Thu", visits: 22 },
      { day: "Fri", visits: 10 },
      { day: "Sat", visits: 5 },
      { day: "Sun", visits: 8 },
    ],
    todaysSchedule: [
      { id: "app001", patientName: "John Smith", time: "09:00 AM", type: "Follow-up", status: "confirmed" },
      { id: "app002", patientName: "Emily Davis", time: "09:30 AM", type: "Consultation", status: "confirmed" },
      { id: "app003", patientName: "Michael Brown", time: "10:00 AM", type: "Check-up", status: "pending" },
      { id: "app004", patientName: "Sarah Wilson", time: "11:00 AM", type: "Consultation", status: "confirmed" },
      { id: "app005", patientName: "David Lee", time: "02:00 PM", type: "Follow-up", status: "pending" },
    ],
    patientSatisfaction: {
      rating: 4.8,
      reviewCount: 342,
    },
    earnings: {
      amount: 12450,
      change: "+18% from last month",
    },
    pendingTasks: {
      prescriptions: 3,
      reports: 7,
      messages: 12,
    },
  };
};