// src/features/doctor/components/DoctorOverviewCards.tsx

import { Card } from "../../../components/ui/card"; // Assuming a Shadcn Card component

interface OverviewCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: React.ReactNode;
  iconBgColor: string; // Tailwind class for background color
}

const OverviewCard: React.FC<OverviewCardProps> = ({
  title,
  value,
  change,
  icon,
  iconBgColor,
}) => (
  <Card className="p-4 flex items-center space-x-4 shadow-sm">
    <div className={`p-3 rounded-full ${iconBgColor} text-white`}>{icon}</div>
    <div>
      <h3 className="text-sm text-gray-500">{title}</h3>
      <p className="text-xl font-bold text-gray-900">{value}</p>
      {change && (
        <span className="text-xs text-green-600 font-medium">{change}</span>
      )}
    </div>
  </Card>
);

interface DoctorOverviewCardsProps {
  data: {
    todayAppointments: number;
    totalPatients: number;
    consultations: number;
    avgWaitTime: string;
  };
}

export function DoctorOverviewCards({ data }: DoctorOverviewCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <OverviewCard
        title="Today's Appointments"
        value={data.todayAppointments}
        change="+8%"
        iconBgColor="bg-blue-500"
        icon={
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
          </svg>
        }
      />
      <OverviewCard
        title="Total Patients"
        value={data.totalPatients}
        change="+12%"
        iconBgColor="bg-green-500"
        icon={
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm-6-9a4 4 11-8 0 4 4 0 018 0z"></path>
          </svg>
        }
      />
      <OverviewCard
        title="Consultations"
        value={data.consultations}
        change="+5%"
        iconBgColor="bg-purple-500"
        icon={
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
          </svg>
        }
      />
      <OverviewCard
        title="Avg. Wait Time"
        value={data.avgWaitTime}
        change="+55%"
        iconBgColor="bg-orange-500"
        icon={
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        }
      />
    </div>
  );
}