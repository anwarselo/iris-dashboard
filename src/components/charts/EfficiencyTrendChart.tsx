import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

interface EfficiencyTrendChartProps {
  data: Array<{ year: number; efficiency: number }>;
}

export function EfficiencyTrendChart({ data }: EfficiencyTrendChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis
          dataKey="year"
          stroke="#94a3b8"
          fontSize={12}
          tickLine={false}
        />
        <YAxis
          stroke="#94a3b8"
          fontSize={12}
          tickLine={false}
          domain={[70, 100]}
          ticks={[70, 75, 80, 85, 90, 95, 100]}
          tickFormatter={(value) => `${value}%`}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#1e293b",
            border: "1px solid #334155",
            borderRadius: "8px",
          }}
          labelStyle={{ color: "#f8fafc" }}
          itemStyle={{ color: "#6366f1" }}
          formatter={(value) => [`${value}%`, "Efficiency"]}
        />
        <ReferenceLine
          y={95}
          stroke="#22c55e"
          strokeDasharray="5 5"
          label={{
            value: "Target (95%)",
            position: "right",
            fill: "#22c55e",
            fontSize: 12,
          }}
        />
        <Line
          type="monotone"
          dataKey="efficiency"
          stroke="#6366f1"
          strokeWidth={2}
          dot={{ fill: "#6366f1", strokeWidth: 2, r: 4 }}
          activeDot={{ r: 6, fill: "#818cf8" }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
