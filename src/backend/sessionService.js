import { createId } from "./utils/random.js";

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

function uniqueTeamNames(teamNames) {
  return [...new Set(teamNames.filter(Boolean))];
}

function alignQueueWithCurrentMatch(queue, match) {
  const currentTeamNames = [match?.teamA?.name, match?.teamB?.name].filter(Boolean);
  const waitingTeamNames = queue.filter((teamName) => !currentTeamNames.includes(teamName));
  return uniqueTeamNames([...currentTeamNames, ...waitingTeamNames]);
}

export function createSession(teams) {
  const queue = uniqueTeamNames(teams.map((team) => team.name));

  return {
    id: createId("session"),
    startedAt: new Date().toISOString(),
    teams,
    queue,
    wins: teams.reduce((accumulator, team) => ({ ...accumulator, [team.name]: 0 }), {}),
    currentMatch: createMatch(teams, queue[0], queue[1]),
    matches: [],
    pendingTieQueueDraw: null,
  };
}

export function registerGoalWithAssist(match, teamName, scorerId, assistPlayerId, elapsed) {
  const nextMatch = {
    ...match,
    goals: [...(match.goals ?? [])],
    assists: [...(match.assists ?? [])],
    scores: { ...(match.scores ?? {}) },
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

export function rotateQueue(queue, winner, drawQueueOrder = []) {
  const [currentFirst, currentSecond, ...waiting] = uniqueTeamNames(queue);

  if (winner === "Empate") {
    const outgoingTeams = [currentFirst, currentSecond];
    const orderedOutgoingTeams =
      drawQueueOrder.length === 2 && drawQueueOrder.every((teamName) => outgoingTeams.includes(teamName))
        ? drawQueueOrder
        : outgoingTeams;

    if (waiting.length >= 2) {
      return uniqueTeamNames([waiting[0], waiting[1], ...waiting.slice(2), ...orderedOutgoingTeams]);
    }

    return waiting.length === 1 ? uniqueTeamNames([waiting[0], ...orderedOutgoingTeams]) : uniqueTeamNames(queue);
  }

  const loser = winner === currentFirst ? currentSecond : currentFirst;
  return waiting.length > 0 ? uniqueTeamNames([winner, waiting[0], ...waiting.slice(1), loser]) : uniqueTeamNames([winner, loser]);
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

export function finishCurrentMatch(session, winner, elapsed, options = {}) {
  const finishedMatch = buildFinishedMatch(session.currentMatch, winner, elapsed);
  const activeQueue = alignQueueWithCurrentMatch(session.queue, session.currentMatch);
  const [currentFirst, currentSecond] = activeQueue;

  const wins = { ...session.wins };
  if (winner !== "Empate") {
    wins[winner] = (wins[winner] ?? 0) + 1;
  }

  const nextQueue = rotateQueue(activeQueue, winner, options.drawQueueOrder);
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
      pendingTieQueueDraw:
        winner === "Empate" && options.deferQueueDraw
          ? {
              id: createId("tie-queue-draw"),
              teams: [currentFirst, currentSecond],
            }
          : null,
    },
  };
}
