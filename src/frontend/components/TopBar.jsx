import React from "react";
import { useAppContext } from "../context/AppContext.jsx";

export function TopBar() {
  const { state, dispatch } = useAppContext();

  return (
    <header className="topbar">
      <div className="logo">⚽ <span>FUTSORTEIO</span></div>
      <button className="icon-btn" onClick={() => dispatch({ type: "TOGGLE_DARK" })}>
        {state.darkMode ? "☀️" : "🌙"}
      </button>
    </header>
  );
}
