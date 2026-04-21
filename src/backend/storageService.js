import { STORAGE_KEY } from "./constants.js";
import { normalizeElapsedToMs } from "./statisticsService.js";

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
    goals: coerceArray(match.goals).map((goal) => ({
      ...goal,
      time: normalizeElapsedToMs(goal?.time) ?? 0,
    })),
    assists: coerceArray(match.assists).map((assist) => ({
      ...assist,
      time: normalizeElapsedToMs(assist?.time) ?? 0,
    })),
    scores: match.scores && typeof match.scores === "object" ? match.scores : {},
    elapsed: normalizeElapsedToMs(match.elapsed) ?? 0,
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

function normalizeSession(session) {
  if (!session || typeof session !== "object") {
    return null;
  }

  const teams = coerceArray(session.teams);
  const queue = coerceArray(session.queue);
  const currentMatch = normalizeMatch(session.currentMatch, 0);

  if (teams.length < 2 || queue.length < 2 || !currentMatch) {
    return null;
  }

  return {
    ...session,
    teams,
    queue,
    wins: session.wins && typeof session.wins === "object" ? session.wins : {},
    matches: coerceArray(session.matches).map(normalizeMatch).filter(Boolean),
    currentMatch,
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

    const restoredSession = normalizeSession(parsedState?.session);
    const restoredPage =
      typeof parsedState?.page === "string"
        ? parsedState.page === "session" && !restoredSession
          ? initialState.page
          : parsedState.page
        : initialState.page;

    return {
      ...initialState,
      ...parsedState,
      players: coerceArray(parsedState?.players).map(normalizePlayer).filter(Boolean),
      matches: coerceArray(parsedState?.matches).map(normalizeMatch).filter(Boolean),
      sessions: coerceArray(parsedState?.sessions).map(normalizeSessionSummary).filter(Boolean),
      page: restoredPage,
      darkMode: Boolean(parsedState?.darkMode),
      session: restoredSession,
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
      }),
    );
  } catch {
    // Ignore quota and serialization errors to avoid breaking the UI.
  }
}
