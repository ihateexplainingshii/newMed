// src/features/doctor/components/PatientVisitsChart.tsx
import { Card, CardContent, CardHeader, CardTitle } from  "../../../components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface PatientVisitsData {
  day: string;
  visits: number;
}

interface PatientVisitsChartProps {
  data: PatientVisitsData[];
}

export function PatientVisitsChart({ data }: PatientVisitsChartProps) {
  return (
    <Card className="col-span-1 lg:col-span-2 shadow-sm">
      <CardHeader>
        <CardTitle className="text-xl">Patient Visits This Week</CardTitle>
        <p className="text-sm text-gray-500">Daily patient consultation trends</p>
      </CardHeader>
      <CardContent className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 0, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-gray-200" />
            <XAxis dataKey="day" axisLine={false} tickLine={false} className="text-xs text-gray-600" />
            <YAxis axisLine={false} tickLine={false} className="text-xs text-gray-600" />
            <Tooltip
              cursor={{ fill: "transparent" }}
              wrapperClassName="!bg-white !border !border-gray-200 !rounded-md !shadow-lg"
              labelClassName="!font-bold !text-gray-800"
              itemStyle={{ color: "#333" }}
            />
            <Bar dataKey="visits" fill="#3B82F6" className="fill-blue-500" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}