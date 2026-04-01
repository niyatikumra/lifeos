import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const SpendingChart = ({ expenses }) => {
  // Group by date
  const dataMap = {};

  expenses.forEach((exp) => {
    if (!dataMap[exp.date]) {
      dataMap[exp.date] = 0;
    }
    dataMap[exp.date] += exp.amount;
  });

  const chartData = Object.keys(dataMap).map((date) => ({
    date,
    amount: dataMap[date],
  }));

  return (
    <div
      style={{
        width: "100%",
        height: 300,
        background: "#fff",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "0 4px 20px rgba(230, 230, 250, 0.4)",
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="amount"
            stroke="#6A5ACD"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SpendingChart;