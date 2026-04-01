import React from "react";
import { NavLink } from "react-router-dom";

import "./Sidebar.css";

const Sidebar = () => {
  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: "🏠" },
    { name: "Expenses", path: "/expenses", icon: "💸" },
    { name: "Mood", path: "/mood", icon: "😊" },
    { name: "Tasks", path: "/tasks", icon: "✓" },
    { name: "Analytics", path: "/analytics", icon: "📊" },
    
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">LifeOS</div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            <span className="icon">{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;