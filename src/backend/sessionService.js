import { createId, shuffleArray } from "./utils/random.js";

export function createMatch(teams, firstTeamName, secondTeamName) {
  const teamA = teams.find((team) => team.name === firstTeamName) ?? null;
  const teamB = teams.find((team) => team.name === secondTeamName) ?? null;

  return {
    id: createId("match"),
    date: new Date().toISOString(),
    teamA,
    teamB,
    scores: {
      [firstTeamName]: 0,
      [secondTeamName]: 0,
    },
    goals: [],
    assists: [],
    winner: null,
    elapsed: 0,
  };
}

export function createSession(teams) {
  const queue = shuffleArray(teams.map((team) => team.name));

  return {
    id: createId("session"),
    startedAt: new Date().toISOString(),
    teams,
    queue,
    wins: teams.reduce((accumulator, team) => ({ ...accumulator, [team.name]: 0 }), {}),
    currentMatch: createMatch(teams, queue[0], queue[1]),
    matches: [],
  };
}

export function registerGoalWithAssist(match, teamName, scorerId, assistPlayerId, elapsed) {
  const nextMatch = {
    ...match,
    goals: [...match.goals],
    assists: [...match.assists],
    scores: { ...match.scores },
  };

  nextMatch.scores[teamName] = (nextMatch.scores[teamName] ?? 0) + 1;
  nextMatch.goals.push({
    playerId: scorerId,
    teamName,
    time: elapsed,
    assistPlayerId: assistPlayerId ?? null,
  });

  if (assistPlayerId) {
    nextMatch.assists.push({
      playerId: assistPlayerId,
      teamName,
      time: elapsed,
      goalPlayerId: scorerId,
    });
  }

  return nextMatch;
}

export function buildFinishedMatch(match, winner, elapsed) {
  return {
    ...match,
    winner,
    elapsed,
    status: "finished",
  };
}

export function rotateQueue(queue, winner) {
  const [currentFirst, currentSecond, ...waiting] = queue;

  if (winner === "Empate") {
    const shuffledWaiting = shuffleArray(waiting);
    return [...shuffledWaiting, currentFirst, currentSecond];
  }

  const loser = winner === currentFirst ? currentSecond : currentFirst;
  return waiting.length > 0 ? [winner, waiting[0], ...waiting.slice(1), loser] : [winner, loser];
}

export function closeSession(session, champion, reason = "manual") {
  return {
    id: createId("session-summary"),
    sessionId: session.id,
    startedAt: session.startedAt,
    endedAt: new Date().toISOString(),
    champion,
    reason,
    wins: { ...session.wins },
    teams: session.teams.map((team) => ({
      name: team.name,
      totalLevel: team.totalLevel,
      players: team.players,
    })),
    totalMatches: session.matches.length,
  };
}

export function finishCurrentMatch(session, winner, elapsed) {
  const finishedMatch = buildFinishedMatch(session.currentMatch, winner, elapsed);

  const wins = { ...session.wins };
  if (winner !== "Empate") {
    wins[winner] = (wins[winner] ?? 0) + 1;
  }

  const nextQueue = rotateQueue(session.queue, winner);
  const matches = [...session.matches, finishedMatch];

  if (nextQueue.length < 2) {
    return {
      finished: true,
      historyMatches: matches,
      summary: closeSession({ ...session, wins, matches }, winner, "queue-finished"),
    };
  }

  return {
    finished: false,
    nextSession: {
      ...session,
      queue: nextQueue,
      wins,
      matches,
      currentMatch: createMatch(session.teams, nextQueue[0], nextQueue[1]),
    },
  };
}
