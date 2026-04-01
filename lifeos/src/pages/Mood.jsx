import React, { useState, useEffect } from "react";
import Sidebar from "../components/layout/Sidebar";
import { getMoods, addMood, getWeeklyMood } from "../services/api";
import "./Mood.css";

const Mood = () => {

  const email = localStorage.getItem("userEmail");
  const initials = email ? email[0].toUpperCase() : "U";

  const [selectedMood, setSelectedMood] = useState("Happy");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const [moods, setMoods] = useState([]);
  const [weekly, setWeekly] = useState({});

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const existingMood = moods.find(m => m.date === date);

  const moodOptions = [
    { emoji: "😊", label: "Happy" },
    { emoji: "😌", label: "Calm" },
    { emoji: "😐", label: "Neutral" },
    { emoji: "😢", label: "Sad" },
    { emoji: "😡", label: "Stressed" },
    { emoji: "😴", label: "Tired" },
  ];

  /* ---------------- FETCH DATA ---------------- */

  const fetchMoods = async () => {
    try {
      const data = await getMoods();
      setMoods(data || []);
    } catch (err) {
      console.error("Error fetching moods:", err);
    }
  };

  const fetchWeekly = async () => {
    try {
      const data = await getWeeklyMood();
      setWeekly(data || {});
    } catch (err) {
      console.error("Weekly fetch error:", err);
    }
  };

  useEffect(() => {
    fetchMoods();
    fetchWeekly();
  }, []);

  /* ---------------- SAVE / UPDATE MOOD ---------------- */

  const handleSaveMood = async () => {

  if (!selectedMood || !date) {
    alert("Please select mood and date");
    return;
  }

  try {

    await addMood({
      mood: selectedMood.toLowerCase(),
      note,
      date
    });

    fetchMoods();
    fetchWeekly();

  } catch (err) {
    console.error("Error saving mood:", err);
  }
};

  /* ---------------- MONTH NAVIGATION ---------------- */

  const prevMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() - 1);
    setCurrentMonth(newMonth);
  };

  const nextMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() + 1);
    setCurrentMonth(newMonth);
  };

  /* ---------------- CALENDAR DAYS ---------------- */

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate();

  return (
    <>
      <Sidebar />

      <div className="dashboard-container">

        <header className="dashboard-header">
          <h2>Mood Tracker</h2>
          <div className="avatar">{initials}</div>
        </header>

        <div className="mood-wrapper">

          <div className="top-section">

            {/* INPUT CARD */}
            <section className="card mood-input">

              <h3>Log Your Mood</h3>

              <div className="input-group">
                <label>Select Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div className="mood-selector">
                {moodOptions.map((m) => (
                  <button
                    key={m.label}
                    className={`mood-btn ${
                      selectedMood === m.label ? "active" : ""
                    }`}
                    onClick={() => setSelectedMood(m.label)}
                  >
                    <span className="emoji">{m.emoji}</span>
                    <span className="label">{m.label}</span>
                  </button>
                ))}
              </div>

              <div className="input-group">
                <label>Notes</label>
                <textarea
                  placeholder="How are you feeling today?"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              <button className="save-btn" onClick={handleSaveMood}>
{existingMood ? "Update Entry" : "Save Entry"}
</button>

            </section>

            {/* WEEKLY SUMMARY */}
            <section className="card weekly-summary">

              <h3>Weekly Summary</h3>

              <div className="stat"><span>😊 Happy</span><span>{weekly.happy || 0}</span></div>
              <div className="stat"><span>😌 Calm</span><span>{weekly.calm || 0}</span></div>
              <div className="stat"><span>😐 Neutral</span><span>{weekly.neutral || 0}</span></div>
              <div className="stat"><span>😢 Sad</span><span>{weekly.sad || 0}</span></div>
              <div className="stat"><span>😡 Stressed</span><span>{weekly.stressed || 0}</span></div>
              <div className="stat"><span>😴 Tired</span><span>{weekly.tired || 0}</span></div>
              <div className="insight">
Track your moods daily to see weekly insights here.
</div>

            </section>

          </div>

          {/* CALENDAR */}
          <section className="card calendar-section">

            <div className="calendar-header">

              <button onClick={prevMonth}>◀</button>

              <h3>
                {currentMonth.toLocaleString("default", { month: "long" })}{" "}
                {currentMonth.getFullYear()}
              </h3>

              <button onClick={nextMonth}>▶</button>

            </div>

            <div className="calendar-grid">

              {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(day => (
                <div key={day} className="cal-head">{day}</div>
              ))}

              {Array.from({ length: daysInMonth }).map((_, i) => {

                const day = i + 1;

                const dateStr =
                  currentMonth.getFullYear() +
                  "-" +
                  String(currentMonth.getMonth() + 1).padStart(2,"0") +
                  "-" +
                  String(day).padStart(2,"0");

                const moodEntry = moods.find(m => m.date === dateStr);

                return (

                  <div key={i} className="cal-day">

                    <span className="day">{day}</span>

                    {moodEntry && (
                      <span className="cal-emoji">
                        {moodEntry.mood === "happy" && "😊"}
                        {moodEntry.mood === "calm" && "😌"}
                        {moodEntry.mood === "neutral" && "😐"}
                        {moodEntry.mood === "sad" && "😢"}
                        {moodEntry.mood === "stressed" && "😡"}
                        {moodEntry.mood === "tired" && "😴"}
                      </span>
                    )}

                  </div>

                );

              })}

            </div>

          </section>

          {/* MONTHLY DETAILED ENTRIES */}
          <section className="card table-section">

            <h3>Monthly Detailed Entries</h3>

            <table>

              <thead>
                <tr>
                  <th>Date</th>
                  <th>Mood</th>
                  <th>Note</th>
                </tr>
              </thead>

              <tbody>

                {moods.map((entry,i)=>(
                  <tr key={i}>
                    <td>{entry.date}</td>
                    <td>
                      {entry.mood==="happy" && "😊 Happy"}
                      {entry.mood==="calm" && "😌 Calm"}
                      {entry.mood==="neutral" && "😐 Neutral"}
                      {entry.mood==="sad" && "😢 Sad"}
                      {entry.mood==="stressed" && "😡 Stressed"}
                      {entry.mood==="tired" && "😴 Tired"}
                    </td>
                    <td>{entry.note || "-"}</td>
                  </tr>
                ))}

              </tbody>

            </table>

          </section>

        </div>
      </div>
    </>
  );
};

export default Mood;