export default function TaskCard({ task,onDelete,onComplete }) {
  const done = task.status === "Completed";

  return (
    <div className={`tcard ${done ? "done" : ""}`}>
      <div className="card-head">
        <button className={`chk-btn ${done ? "checked" : ""}`}>
          {done ? "✓" : ""}
        </button>

        <span className={`priority ${task.priority}`}>
          {task.priority}
        </span>
      </div>

      <div>
        <div className={`card-title ${done ? "done" : ""}`}>
          {task.title}
        </div>

        <div className="card-desc">{task.description}</div>
      </div>

      <div className="card-foot">
  <span className="due">📅 {task.due_date}</span>

  {/* ✅ DELETE BUTTON */}
  <button
    onClick={() => onDelete(task.id)}
    style={{
      background: "#ff4d4f",
      color: "white",
      border: "none",
      padding: "4px 8px",
      borderRadius: "6px",
      cursor: "pointer",
      marginLeft: "10px"
    }}
  >
    Delete
  </button>
  <button onClick={() => onComplete(task.id)}
    style={{
      background:" #6A5ACD",
      color: "white",
      border: "none",
      padding: "4px 8px",
      borderRadius: "6px",
      cursor: "pointer",
      marginLeft: "10px"
    }}>
  ✅ Complete
</button>
</div>
    </div>
  );
}