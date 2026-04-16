import React from "react";
import { NavigationBar } from "./components/NavigationBar.jsx";
import { TopBar } from "./components/TopBar.jsx";
import { AppContext } from "./context/AppContext.jsx";
import { usePersistentAppState } from "./hooks/usePersistentAppState.js";
import { DrawPage } from "./pages/DrawPage.jsx";
import { HistoryPage } from "./pages/HistoryPage.jsx";
import { PlayersPage } from "./pages/PlayersPage.jsx";
import { RankingPage } from "./pages/RankingPage.jsx";
import { SessionPage } from "./pages/SessionPage.jsx";
import { getAppStyles } from "./styles/appStyles.js";

function ActivePage({ page }) {
  if (page === "players") {
    return <PlayersPage />;
  }

  if (page === "draw") {
    return <DrawPage />;
  }

  if (page === "session") {
    return <SessionPage />;
  }

  if (page === "history") {
    return <HistoryPage />;
  }

  return <RankingPage />;
}

export default function App() {
  const { state, dispatch } = usePersistentAppState();

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      <style>{getAppStyles(state.darkMode)}</style>
      <div className="app">
        <TopBar />
        <main className="content">
          <ActivePage page={state.page} />
        </main>
        <NavigationBar />
      </div>
    </AppContext.Provider>
  );
}
