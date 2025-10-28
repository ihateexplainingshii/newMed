// src/features/doctor/components/PendingTasksCard.tsx

import { Card, CardContent, CardHeader, CardTitle } from  "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
interface PendingTasksCardProps {
  prescriptions: number;
  reports: number;
  messages: number;
}

export function PendingTasksCard({
  prescriptions,
  reports,
  messages,
}: PendingTasksCardProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-xl">Pending Tasks</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center justify-between text-gray-700">
          <span>Prescriptions to sign</span>
          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
            {prescriptions}
          </Badge>
        </div>
        <div className="flex items-center justify-between text-gray-700">
          <span>Reports to review</span>
          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
            {reports}
          </Badge>
        </div>
        <div className="flex items-center justify-between text-gray-700">
          <span>Messages</span>
          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
            {messages}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}