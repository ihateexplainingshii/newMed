// src/pages/DoctorDashboardPage.tsx

import { useDoctorDashboardData } from "./useDoctorDashboardData";
import { DoctorOverviewCards } from "../components/DoctorOverviewCards";
import { PatientVisitsChart } from "../components/PatientVisitsChart";
import { TodaysSchedule } from "../components/TodaysSchedule";
import { PatientSatisfactionCard } from "../components/PatientSatisfactionCard";
import { EarningsCard } from "../components/EarningsCard";
import { PendingTasksCard } from "../components/PendingTasksCard";
import { useAuthStore } from "../../../store/authStore";

export default function DoctorDashboardPage() {
  const { data, isLoading, isError, error } = useDoctorDashboardData();
  const { user } = useAuthStore();
  const doctorName = user?.email.split('@')[0] || "Doctor"; // Basic way to get name

  if (isLoading) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-6">Welcome back, {doctorName}!</h2>
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6 text-red-600">
        <h2 className="text-2xl font-bold mb-6">Error loading dashboard</h2>
        <p>{error?.message || "An unknown error occurred."}</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-6">Welcome back, {doctorName}!</h2>
        <p>No dashboard data available.</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-2">Welcome back, Dr. {doctorName.charAt(0).toUpperCase() + doctorName.slice(1)}!</h2>
      <p className="text-gray-600 mb-6">Here's what's happening with your practice today.</p>

      {/* Overview Cards */}
      <DoctorOverviewCards data={data.overview} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Patient Visits Chart */}
        <PatientVisitsChart data={data.patientVisits} />

        {/* Today's Schedule */}
        <TodaysSchedule appointments={data.todaysSchedule} />

        {/* Bottom row: Patient Satisfaction, Earnings, Pending Tasks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:col-span-2">
          <PatientSatisfactionCard rating={data.patientSatisfaction.rating} reviewCount={data.patientSatisfaction.reviewCount} />
          <EarningsCard amount={data.earnings.amount} change={data.earnings.change} />
          <PendingTasksCard prescriptions={data.pendingTasks.prescriptions} reports={data.pendingTasks.reports} messages={data.pendingTasks.messages} />
        </div>
      </div>
    </div>
  );
}