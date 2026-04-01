import { useState } from "react";

export default function TaskModal({ onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [due, setDue] = useState("");

  const handleSubmit = () => {
    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    const taskData = {
      title,
      description: desc,
      priority,
      due_date: due,
    };

    console.log("SENDING:", taskData); // debug

    onSave(taskData);   // 🔥 sends to backend
    onClose();
  };

  return (
    <div className="overlay open">
      <div className="modal">

        {/* HEADER */}
        <div className="modal-head">
          <h2>New Task</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {/* BODY */}
        <div className="modal-body">

          {/* TITLE */}
          <div className="fgrp">
            <label className="flbl">Title *</label>
            <input
              className="finput"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* DESCRIPTION */}
          <div className="fgrp">
            <label className="flbl">Description</label>
            <textarea
              className="ftextarea"
              placeholder="Add details (optional)"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
          </div>

          {/* ROW */}
          <div className="frow">
            <div className="fgrp">
              <label className="flbl">Priority</label>
              <select
                className="fselect"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <div className="fgrp">
              <label className="flbl">Due Date</label>
              <input
                type="date"
                className="finput"
                value={due}
                onChange={(e) => setDue(e.target.value)}
              />
            </div>
          </div>

          {/* ACTIONS */}
          <div className="modal-actions">
            <button className="btn-cancel" onClick={onClose}>
              Cancel
            </button>

            <button className="btn-save" onClick={handleSubmit}>
              Create Task
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}