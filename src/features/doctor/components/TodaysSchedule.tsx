// src/features/doctor/components/TodaysSchedule.tsx

import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge"; // Assuming a Shadcn Badge component

interface Appointment {
  id: string;
  patientName: string;
  time: string;
  type: string;
  status: "confirmed" | "pending" | "cancelled";
}

interface TodaysScheduleProps {
  appointments: Appointment[];
}

const getStatusColor = (status: Appointment["status"]) => {
  switch (status) {
    case "confirmed":
      return "bg-green-100 text-green-700";
    case "pending":
      return "bg-yellow-100 text-yellow-700";
    case "cancelled":
      return "bg-red-100 text-red-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

export function TodaysSchedule({ appointments }: TodaysScheduleProps) {
  return (
    <Card className="col-span-1 lg:col-span-2 shadow-sm">
      <CardHeader>
        <CardTitle className="text-xl">Today's Schedule</CardTitle>
        <p className="text-sm text-gray-500">Upcoming appointments</p>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-gray-200 max-h-80 overflow-y-auto">
          {appointments.length > 0 ? (
            appointments.map((appointment) => (
              <div
                key={appointment.id}
                className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-full bg-blue-100 text-blue-600">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">
                      {appointment.patientName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {appointment.time} • {appointment.type}
                    </p>
                  </div>
                </div>
                <Badge className={getStatusColor(appointment.status)}>
                  {appointment.status}
                </Badge>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 p-4">No appointments scheduled for today.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}