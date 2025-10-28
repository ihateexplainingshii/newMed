// src/features/doctor/components/PatientSatisfactionCard.tsx

import { Card, CardContent, CardHeader, CardTitle } from  "../../../components/ui/card";

interface PatientSatisfactionCardProps {
  rating: number;
  reviewCount: number;
}

export function PatientSatisfactionCard({
  rating,
  reviewCount,
}: PatientSatisfactionCardProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-xl">Patient Satisfaction</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-4xl font-bold text-gray-800">{rating}</span>
          <div className="flex text-yellow-400">
            {/* Simple star representation */}
            {Array.from({ length: 5 }).map((_, i) => (
              <svg
                key={i}
                className={`h-6 w-6 ${i < Math.floor(rating) ? "fill-current" : "stroke-current stroke-1 fill-transparent"}`}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
              >
                <path d="M10 15.27L16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z" />
              </svg>
            ))}
          </div>
        </div>
        <p className="text-sm text-gray-500">Based on {reviewCount} reviews</p>
      </CardContent>
    </Card>
  );
}