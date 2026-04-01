import { useState, useEffect } from "react";
import Sidebar from "../components/layout/Sidebar";
import TaskCard from "../components/tasks/TaskCard";
import TaskModal from "../components/tasks/TaskModal";
import "./TaskPage.css";

export default function TaskPage() {
  const [tasks, setTasks] = useState([]);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("All");

  // ✅ FETCH TASKS
  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://127.0.0.1:5000/api/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (Array.isArray(data)) {
        setTasks(data);
      } else {
        console.error("Backend error:", data);
        setTasks([]);
      }
    } catch (err) {
      console.error("FETCH ERROR:", err);
      setTasks([]);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ✅ ADD TASK
  const handleAddTask = async (newTask) => {
    try {
      const token = localStorage.getItem("token");

      await fetch("http://127.0.0.1:5000/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newTask),
      });

      fetchTasks(); // ✅ refresh after add
    } catch (err) {
      console.error("ADD ERROR:", err);
    }
  };

  // ✅ DELETE TASK
  const handleDeleteTask = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await fetch(`http://127.0.0.1:5000/api/tasks/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("DELETE ERROR:", err);
    }
  };
  // ✅ MARK TASK COMPLETE
const markComplete = async (id) => {
  try {
    const token = localStorage.getItem("token");

    await fetch(`http://127.0.0.1:5000/api/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        status: "Completed",
      }),
    });

    fetchTasks(); // 🔥 refresh tasks
  } catch (err) {
    console.error("UPDATE ERROR:", err);
  }
};

  // ✅ FILTER
  const filteredTasks = tasks.filter((task) => {
    if (filter === "All") return true;
    if (filter === "Pending") return task.status === "Pending";
    if (filter === "Completed") return task.status === "Completed";
    if (filter === "High") return task.priority === "High";
    if (filter === "Medium") return task.priority === "Medium";
    if (filter === "Low") return task.priority === "Low";
    return true;
  });

  // ✅ STREAK
  const completedTasks = tasks.filter((t) => t.status === "Completed");

  const getStreak = () => {
    const dates = completedTasks.map(t => t.due_date).sort().reverse();

    let streak = 0;
    let today = new Date();

    for (let i = 0; i < dates.length; i++) {
      const d = new Date(dates[i]);
      const diff = Math.floor((today - d) / (1000 * 60 * 60 * 24));

      if (diff === streak) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  return (
    <div className="layout">
      <Sidebar />

      <main className="main">
        {/* TOP BAR */}
        <div className="top-bar">
          <div className="page-title">Tasks</div>
          <button className="btn-add" onClick={() => setOpen(true)}>
            ＋ New Task
          </button>
        </div>

        {/* STATS */}
        <div className="stats">
          <div className="stat">
            <div className="stat-lbl">Total Tasks</div>
            <div className="stat-num">{tasks.length}</div>
          </div>

          <div className="stat g">
            <div className="stat-lbl">Completed</div>
            <div className="stat-num">{completedTasks.length}</div>
          </div>

          <div className="stat a">
            <div className="stat-lbl">Pending</div>
            <div className="stat-num">
              {tasks.filter((t) => t.status === "Pending").length}
            </div>
          </div>

          <div className="stat r">
            <div className="stat-lbl">High Priority</div>
            <div className="stat-num">
              {tasks.filter((t) => t.priority === "High").length}
            </div>
          </div>

          <div className="stat">
            <div className="stat-lbl">🔥 Streak</div>
            <div className="stat-num">{getStreak()}</div>
          </div>
        </div>

        {/* FILTERS */}
        <div className="filters">
          {["All","Pending","Completed","High","Medium","Low"].map(f => (
            <button
              key={f}
              className={`fbtn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* TASK GRID */}
        <div className="task-grid">
          {tasks.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">📋</div>
              <h3>No tasks yet</h3>
              <p>Create your first task</p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={handleDeleteTask}
                onComplete={markComplete}
              />
            ))
          )}
        </div>
      </main>

      {/* MODAL */}
      {open && (
        <TaskModal
          onClose={() => setOpen(false)}
          onSave={handleAddTask}
        />
      )}
    </div>
  );
}