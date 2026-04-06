import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Tooltip,
  Cell,
  Legend
} from "recharts";

import { useStore } from "../../store/useStore";
import { formatCurrency } from "../../utils/helpers";

const COLORS = ["#4f46e5", "#22c55e", "#f59e0b", "#ef4444", "#06b6d4"];

export default function CategoryChart() {
  const { transactions } = useStore();

  //Group expenses by category
  const categoryMap = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const chartData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key]
  }));

  //Empty state
  if (!chartData.length) {
    return <p>No expense data</p>;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>

        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          outerRadius={100}
          innerRadius={50}
          paddingAngle={3}
          label
        >
          {chartData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>

        {/* Tooltip */}
        <Tooltip
          formatter={(value) => formatCurrency(value)}
        />

        {/* Legend */}
        <Legend />

      </PieChart>
    </ResponsiveContainer>
  );
}