// src/features/doctor/components/EarningsCard.tsx
import { Card , CardContent, CardHeader, CardTitle} from "../../../components/ui/card";

interface EarningsCardProps {
  amount: number;
  change: string;
}

export function EarningsCard({ amount, change }: EarningsCardProps) {
  return (
    <Card className="shadow-sm w-[100%] h-[100%]">
      <CardHeader>
        <CardTitle className="text-xl">This Month's Earnings</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-2">
          <span className="text-4xl  font-bold text-gray-800">
            {/* ${amount.toLocaleString()} */}
          </span>
          <span className="text-green-600 font-medium">{change}</span>
        </div>
      </CardContent>
    </Card>
  );
}