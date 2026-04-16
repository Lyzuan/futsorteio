import { STORAGE_KEY } from "./constants.js";

function coerceArray(value) {
  return Array.isArray(value) ? value : [];
}

function normalizePlayer(player, index) {
  if (!player || typeof player !== "object") {
    return null;
  }

  const name = typeof player.name === "string" ? player.name.trim() : "";
  const level = Number(player.level);
  const position = typeof player.position === "string" ? player.position : "Meia";

  if (!name || !Number.isInteger(level) || level < 1 || level > 5) {
    return null;
  }

  return {
    id: typeof player.id === "string" ? player.id : `stored-player-${index}`,
    name,
    level,
    position,
  };
}

function normalizeMatch(match, index) {
  if (!match || typeof match !== "object") {
    return null;
  }

  return {
    ...match,
    id: typeof match.id === "string" ? match.id : `stored-match-${index}`,
    goals: coerceArray(match.goals),
    assists: coerceArray(match.assists),
    scores: match.scores && typeof match.scores === "object" ? match.scores : {},
  };
}

function normalizeSessionSummary(summary, index) {
  if (!summary || typeof summary !== "object") {
    return null;
  }

  return {
    ...summary,
    id: typeof summary.id === "string" ? summary.id : `stored-session-${index}`,
    wins: summary.wins && typeof summary.wins === "object" ? summary.wins : {},
    teams: coerceArray(summary.teams),
    totalMatches: Number(summary.totalMatches) || 0,
    champion: typeof summary.champion === "string" ? summary.champion : null,
  };
}

export function loadPersistedState(initialState) {
  if (typeof localStorage === "undefined") {
    return initialState;
  }

  try {
    const rawState = localStorage.getItem(STORAGE_KEY);
    if (!rawState) {
      return initialState;
    }

    const parsedState = JSON.parse(rawState);

    const restoredPage =
      typeof parsedState?.page === "string" && parsedState.page !== "session"
        ? parsedState.page
        : initialState.page;

    return {
      ...initialState,
      ...parsedState,
      players: coerceArray(parsedState?.players).map(normalizePlayer).filter(Boolean),
      matches: coerceArray(parsedState?.matches).map(normalizeMatch).filter(Boolean),
      sessions: coerceArray(parsedState?.sessions).map(normalizeSessionSummary).filter(Boolean),
      page: restoredPage,
      darkMode: Boolean(parsedState?.darkMode),
      session: null,
    };
  } catch {
    return initialState;
  }
}

export function persistState(state) {
  if (typeof localStorage === "undefined") {
    return;
  }

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...state,
        session: null,
      }),
    );
  } catch {
    // Ignore quota and serialization errors to avoid breaking the UI.
  }
}
