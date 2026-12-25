"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/shared/components";

const DEFAULT_DATA = [
  { month: "Jul", placements: 18, applications: 62 },
  { month: "Aug", placements: 24, applications: 85 },
  { month: "Sep", placements: 31, applications: 104 },
  { month: "Oct", placements: 28, applications: 91 },
  { month: "Nov", placements: 39, applications: 120 },
  { month: "Dec", placements: 44, applications: 138 },
];

export function PlacementTrendChart({
  title = "Monthly Placement Activity",
  data = DEFAULT_DATA,
}: {
  title?: string;
  data?: typeof DEFAULT_DATA;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7EBF2" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#667085" }} />
              <YAxis tick={{ fontSize: 12, fill: "#667085" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E7EBF2",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="applications" name="Applications" fill="#BFDBFE" radius={[4, 4, 0, 0]} />
              <Bar dataKey="placements" name="Placements" fill="#2563EB" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
