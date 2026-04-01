import React, { useEffect, useState } from "react";
import { getExpenses, getSummary, getMoods } from "../services/api";
import "./Analytics.css";
import Sidebar from "../components/layout/Sidebar";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { PieChart, Pie, Cell} from "recharts";
import {
  LineChart,
  Line,
} from "recharts";

const Analytics = () => {
  const [summary, setSummary] = useState({});
  const [tasks, setTasks] = useState([]);
  const [moods, setMoods] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const productivityData = [
  { week: "W1", tasks: 2 },
  { week: "W2", tasks: 4 },
  { week: "W3", tasks: 3 },
  { week: "W4", tasks: 6 },
];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const expData = await getExpenses();
      const summaryData = await getSummary();
      const moodData = await getMoods();

      setSummary(summaryData);
      setMoods(moodData || []);

      const token = localStorage.getItem("token");

      const res = await fetch("http://127.0.0.1:5000/api/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const taskData = await res.json();
      setTasks(taskData);

    setExpenses(expData);
    } catch (err) {
      console.error(err);
    }
  };

  // 🔥 CALCULATIONS
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (t) => t.status?.toLowerCase() === "completed"
  ).length;

  const completionRate = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  const moodScore =
    moods.length > 0
      ? (
          (moods.filter((m) => m.mood === "Happy").length /
            moods.length) *
          10
        ).toFixed(1)
      : 0;
    const monthlyData = expenses.reduce((acc, item) => {
  const month = item.expense_date.slice(0, 7); // YYYY-MM

  const existing = acc.find((m) => m.month === month);

  if (existing) {
    existing.amount += Number(item.amount);
  } else {
    acc.push({ month, amount: Number(item.amount) });
  }

  return acc;
}, []);
monthlyData.sort((a, b) => new Date(a.month) - new Date(b.month));

const taskData = [
  {
    name: "Completed",
    value: tasks.filter(
      (t) => t.status?.toLowerCase() === "completed"
    ).length,
  },
  {
    name: "Pending",
    value: tasks.filter(
      (t) => t.status?.toLowerCase() !== "completed"
    ).length,
  },
];



  return (
  <div className="dashboard-container">

    {/* SIDEBAR */}
    <Sidebar />

    {/* MAIN CONTENT */}
    <div className="dashboard-content">

      <h2 style={{ marginBottom: "20px" }}>Analytics</h2>

      <div className="stat-row">

        <div className="stat-card success">
          <div className="stat-header">
            <div className="stat-label">Total Tasks</div>
            <div className="stat-icon">📋</div>
          </div>
          <div className="stat-value">{totalTasks}</div>
          <div className="stat-footer">{completedTasks} completed</div>
        </div>

        <div className="stat-card success">
          <div className="stat-header">
            <div className="stat-label">Completion Rate</div>
            <div className="stat-icon">✅</div>
          </div>
          <div className="stat-value">{completionRate}%</div>
          <div className="stat-footer">Based on your tasks</div>
        </div>

        <div className="stat-card warning">
          <div className="stat-header">
            <div className="stat-label">Total Expenses</div>
            <div className="stat-icon">💰</div>
          </div>
          <div className="stat-value">₹{summary.total_spent || 0}</div>
          <div className="stat-footer">
            {summary.total_expenses || 0} transactions
          </div>
        </div>

        <div className="stat-card danger">
          <div className="stat-header">
            <div className="stat-label">Mood Score</div>
            <div className="stat-icon">😊</div>
          </div>
          <div className="stat-value">{moodScore} / 10</div>
          <div className="stat-footer">Based on recent moods</div>
        </div>

      </div>
      <div className="chart-card">
  <h3>Monthly Spending</h3>

  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={monthlyData}>
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="amount" fill="#6A5ACD" />
    </BarChart>
  </ResponsiveContainer>
</div>
<div className="chart-card">
  <h3>Task Completion</h3>

  <ResponsiveContainer width="100%" height={300}>
    <PieChart>
      <Pie
        data={taskData}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        outerRadius={100}
        label
      >
        <Cell fill="#6A5ACD" />
        <Cell fill="#FF8C00" />
      </Pie>
      <Tooltip />
    </PieChart>
  </ResponsiveContainer>
</div>
<div className="chart-card">
  <h3>Productivity Graph</h3>

  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={productivityData}>
      <XAxis dataKey="week" />
      <YAxis />
      <Tooltip />
      <Line
        type="monotone"
        dataKey="tasks"
        stroke="#6A5ACD"
        strokeWidth={3}
      />
    </LineChart>
  </ResponsiveContainer>
</div>
    </div>
  </div>
);
};

export default Analytics;