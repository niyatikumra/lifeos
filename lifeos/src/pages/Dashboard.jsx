import React, { useEffect, useState } from "react";
import SummaryCard from "../components/dashboard/SummaryCard";
import ExpenseTable from "../components/expenses/ExpenseTable";
import Sidebar from "../components/layout/Sidebar";
import { getExpenses, getSummary, getMoods } from "../services/api";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import "./Dashboard.css";

const Dashboard = () => {

const email = localStorage.getItem("userEmail");
const initials = email ? email[0].toUpperCase() : "U";

const [expenses, setExpenses] = useState([]);
const [summary, setSummary] = useState(null);
const [moods, setMoods] = useState([]);
const [upcoming, setUpcoming] = useState([]);
const [overdue, setOverdue] = useState([]);

const COLORS = ["#6A5ACD", "#4B0082", "#A78BFA", "#C4B5FD"];

const totalSpent = expenses.reduce((sum, item) => {
return sum + Number(item.amount);
}, 0);

const totalExpenses = expenses.length;

const totalCategories = [...new Set(expenses.map(e => e.category))].length;

useEffect(() => {
  fetchData();
}, []);

const fetchData = async () => {
  try {
    const token = localStorage.getItem("token");  // ✅ move here

    const expData = await getExpenses();
    const summaryData = await getSummary();
    const moodData = await getMoods();

    setExpenses(expData);
    setSummary(summaryData);
    setMoods(moodData || []);

    // 🔥 FIX: move inside try
  const res = await fetch("http://127.0.0.1:5000/api/tasks/upcoming", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();

  console.log("UPCOMING:", data);  // 🔥 important
  setUpcoming(data);

  const overdueRes = await fetch("http://127.0.0.1:5000/api/tasks/overdue", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const overdueData = await overdueRes.json();

  console.log("OVERDUE:", overdueData);
  setOverdue(overdueData);
} catch (err) {
  console.error("Error fetching data:", err);
}
};

const categoryData = expenses.reduce((acc, item) => {


const existing = acc.find((c) => c.name === item.category);

if (existing) {
  existing.value += Number(item.amount);
} else {
  acc.push({
    name: item.category,
    value: Number(item.amount)
  });
}

return acc;


}, []);

return (
<> <Sidebar />

```
  <div className="dashboard-container">

    {/* HEADER */}
    <header className="dashboard-header">
      <h1>Overview</h1>

      <div className="user-profile">
        <div className="avatar">{initials}</div>
      </div>
    </header>


    {/* SUMMARY CARDS */}
    <section className="summary-grid">

      <SummaryCard
        title="Total Spent"
        value={`₹${totalSpent}`}
      />

      <SummaryCard
        title="Total Expenses"
        value={totalExpenses}
      />

      <SummaryCard
        title="Categories"
        value={totalCategories}
      />

    </section>


    {/* CHART + MOOD CALENDAR */}
    <div className="charts-row">

      {/* PIE CHART */}
      <div className="charts-placeholder">

        <div className="chart-header">
          <h3>Spending by Category</h3>
        </div>

        {categoryData.length === 0 ? (
          <p>No expense data yet</p>
        ) : (

          <ResponsiveContainer width="100%" height={300}>

            <PieChart>

              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                outerRadius={90}
                dataKey="value"
                label
              >

                {categoryData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        )}

      </div>


      {/* MOOD CALENDAR */}
      <div className="mini-mood-card">

        <h3>Mood Overview</h3>

        <Calendar
          showNavigation={false}
          tileContent={({ date }) => {

            const moodEntry = moods.find(
              m => new Date(m.date).toDateString() === date.toDateString()
            );

            if (!moodEntry) return null;

            const moodEmoji = {
              happy: "😊",
              calm: "😌",
              neutral: "😐",
              sad: "😢",
              stressed: "😡",
              tired: "😴"
            };

            return (
              <div style={{ fontSize: "16px", marginTop: "4px" }}>
                {moodEmoji[moodEntry.mood]}
              </div>
            );

          }}
        />

      </div>

    </div>
    {/* UPCOMING TASKS */}
<section className="table-section">

  {/* TASKS ROW */}
  <div className="task-row">

    {/* LEFT - Upcoming */}
    <div className="task-card">
      <h3>Upcoming Tasks</h3>

      {upcoming.length === 0 ? (
        <p>No upcoming tasks</p>
      ) : (
        upcoming.map(task => (
          <div key={task.id} className="task-item">
            <span>{task.title}</span>
            <span>{task.due_date}</span>
          </div>
        ))
      )}
    </div>

    {/* RIGHT - Overdue */}
    <div className="task-card overdue">
      <h3>Overdue Tasks 🚨</h3>

      {overdue.length === 0 ? (
        <p>No overdue tasks 🎉</p>
      ) : (
        overdue.map(task => (
          <div key={task.id} className="task-item">
            <span>{task.title}</span>
            <span>{task.due_date}</span>
          </div>
        ))
      )}
    </div>

  </div>

</section>


    {/* RECENT EXPENSES */}
    <section className="table-section">

      <div className="table-card">

        <h3>Recent Expenses</h3>

        <ExpenseTable
          expenses={expenses
            .sort((a,b)=>new Date(b.expense_date)-new Date(a.expense_date))
            .slice(0,5)}
          showActions={false}
        />

      </div>

    </section>


    {/* RECENT MOOD ENTRIES */}
    <section className="table-section">

      <div className="table-card">

        <h3>Recent Mood Entries</h3>

        <table className="expenses-table">

          <thead>
            <tr>
              <th>Date</th>
              <th>Mood</th>
              <th>Note</th>
            </tr>
          </thead>

          <tbody>

            {moods
              .sort((a,b)=>new Date(b.date)-new Date(a.date))
              .slice(0,5)
              .map((entry,i)=>(

              <tr key={i}>

                <td>{entry.date}</td>

                <td>
                  <span className="category-pill">
                    {entry.mood==="happy" && "😊 Happy"}
                    {entry.mood==="calm" && "😌 Calm"}
                    {entry.mood==="neutral" && "😐 Neutral"}
                    {entry.mood==="sad" && "😢 Sad"}
                    {entry.mood==="stressed" && "😡 Stressed"}
                    {entry.mood==="tired" && "😴 Tired"}
                  </span>
                </td>

                <td>{entry.note || "-"}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </section>

  </div>
</>


);
};

export default Dashboard;
