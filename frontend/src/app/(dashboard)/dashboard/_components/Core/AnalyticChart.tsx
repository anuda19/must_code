import { DashboardData } from "@/actions/dashboard/dashboard-overview-action";
import { formatFullDate } from "@/lib/common";
import React from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });

interface ChartProps {
  data: DashboardData;
}
const AnalyticChart = ({ data }: ChartProps) => {
  return (
    <div>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data.scoreTrend}
          margin={{
            top: 12,
            right: 12,
            left: -20,
            bottom: 0,
          }}
        >
          <CartesianGrid
            stroke="var(--border)"
            strokeOpacity={0.65}
            vertical={false}
            strokeDasharray="4 5"
          />

          <XAxis
            dataKey="date"
            tickFormatter={formatDate}
            tick={{
              fill: "var(--muted-foreground)",
              fontSize: 11,
            }}
            axisLine={false}
            tickLine={false}
            minTickGap={24}
            tickMargin={12}
          />

          <YAxis
            domain={[0, 100]}
            ticks={[0, 25, 50, 75, 100]}
            tick={{
              fill: "var(--muted-foreground)",
              fontSize: 11,
            }}
            axisLine={false}
            tickLine={false}
            tickMargin={10}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "var(--popover)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              color: "var(--popover-foreground)",
              boxShadow: "var(--shadow-dropdown)",
              padding: "10px 14px",
            }}
            labelStyle={{
              color: "var(--popover-foreground)",
              fontWeight: 600,
              marginBottom: 4,
            }}
            itemStyle={{
              color: "var(--brand)",
              fontSize: 12,
            }}
            labelFormatter={(label) => formatFullDate(String(label))}
            formatter={(value) => [`${value}/100`, "Average score"]}
          />

          <Line
            type="monotone"
            dataKey="score"
            stroke="var(--brand)"
            strokeWidth={2.8}
            dot={{
              r: 4,
              fill: "var(--brand)",
              stroke: "var(--card)",
              strokeWidth: 2,
            }}
            activeDot={{
              r: 7,
              fill: "var(--brand)",
              stroke: "var(--card)",
              strokeWidth: 3,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AnalyticChart;
