import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Recover from "./pages/Recover";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Mood from "./pages/Mood";
import TaskPage from "./pages/TaskPage";
import Analytics from "./pages/Analytics";

import { getHealth } from "./services/api";

export default function App() {
  useEffect(() => {
    getHealth().then((data) => {
      console.log(data);
    });
  }, []);

  return (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/recover" element={<Recover />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/expenses" element={<Expenses />} />
      <Route path="/mood" element={<Mood />} />
      <Route path="/tasks" element={<TaskPage />} />
      <Route path="/analytics" element={<Analytics />} />
    </Routes>
  </BrowserRouter>
);
}