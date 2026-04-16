import React from "react";
import { useAppContext } from "../context/AppContext.jsx";

const navigationItems = [
  { key: "players", icon: "👥", label: "Jogadores" },
  { key: "draw", icon: "🎲", label: "Sortear" },
  { key: "history", icon: "📋", label: "Historico" },
  { key: "ranking", icon: "🏆", label: "Ranking" },
];

export function NavigationBar() {
  const { state, dispatch } = useAppContext();

  if (state.page === "session") {
    return null;
  }

  return (
    <nav className="navbar">
      {navigationItems.map((item) => (
        <button
          key={item.key}
          className={`nav-btn ${state.page === item.key ? "active" : ""}`}
          onClick={() => dispatch({ type: "SET_PAGE", payload: item.key })}
        >
          <span className="nav-icon">{item.icon}</span>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
