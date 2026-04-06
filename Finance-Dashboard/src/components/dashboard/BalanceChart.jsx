import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

import { useStore } from "../../store/useStore";
import { formatCurrency } from "../../utils/helpers";

export default function BalanceChart() {
  const { transactions } = useStore();

  const monthlyData = {};

  transactions.forEach((t) => {
    const month = new Date(t.date).toLocaleString("default", {
      month: "short"
    });

    if (!monthlyData[month]) monthlyData[month] = 0;

    monthlyData[month] += t.type === "income" ? t.amount : -t.amount;
  });

  const chartData = Object.keys(monthlyData).map((month) => ({
    name: month,
    value: monthlyData[month]
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip formatter={(value) => formatCurrency(value)} />
        <Line
          type="monotone"
          dataKey="value"
          stroke="#4f46e5"
          strokeWidth={3}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}