export function normalizeElapsedToMs(value) {
  if (value == null || Number.isNaN(Number(value))) {
    return null;
  }

  const numericValue = Number(value);

  if (numericValue <= 600) {
    return numericValue * 1000;
  }

  return numericValue;
}

export function formatDuration(value) {
  const elapsedMs = normalizeElapsedToMs(value);

  if (elapsedMs == null) {
    return "--:--:---";
  }

  const minutes = Math.floor(elapsedMs / 60000);
  const seconds = Math.floor((elapsedMs % 60000) / 1000);
  const milliseconds = elapsedMs % 1000;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}:${String(milliseconds).padStart(3, "0")}`;
}

export function buildRankingStats(players, matches, sortKey) {
  return players
    .map((player) => {
      const goals = matches.reduce(
        (sum, match) => sum + (match.goals?.filter((goal) => goal.playerId === player.id).length ?? 0),
        0,
      );
      const assists = matches.reduce(
        (sum, match) => sum + (match.assists?.filter((assist) => assist.playerId === player.id).length ?? 0),
        0,
      );
      const games = matches.filter((match) =>
        [match.teamA, match.teamB].some((team) => team?.players.some((teamPlayer) => teamPlayer.id === player.id)),
      ).length;
      const wins = matches.filter((match) => {
        const playerTeam = [match.teamA, match.teamB].find((team) =>
          team?.players.some((teamPlayer) => teamPlayer.id === player.id),
        );

        return playerTeam && match.winner === playerTeam.name;
      }).length;

      return {
        ...player,
        goals,
        assists,
        games,
        wins,
        score: goals * 3 + assists + wins * 2,
      };
    })
    .sort((left, right) => (right[sortKey] ?? 0) - (left[sortKey] ?? 0));
}

export function buildTopScorers(match) {
  const matchTeams = [match.teamA, match.teamB].filter(Boolean);

  return Object.entries(
    (match.goals ?? []).reduce((accumulator, goal) => {
      const player = matchTeams.flatMap((team) => team.players).find((candidate) => candidate.id === goal.playerId);
      const scorerName = player?.name ?? "Sem registro";

      accumulator[scorerName] = (accumulator[scorerName] ?? 0) + 1;

      return accumulator;
    }, {}),
  )
    .sort((left, right) => right[1] - left[1])
    .slice(0, 4);
}
