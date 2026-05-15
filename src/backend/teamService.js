import { TEAM_NAMES } from "./constants.js";
import { shuffleArray } from "./utils/random.js";

const LEVEL_WEIGHT = 4;
const POSITION_WEIGHT = 3;

function createEmptyTeams(numTeams) {
  return Array.from({ length: numTeams }, (_, index) => ({
    id: index,
    name: TEAM_NAMES[index] ?? `Time ${index + 1}`,
    players: [],
    totalLevel: 0,
  }));
}

export function calculateTeamCapacities(numPlayers, numTeams) {
  if (!Number.isInteger(numPlayers) || !Number.isInteger(numTeams) || numPlayers <= 0 || numTeams <= 0) {
    return [];
  }

  const fullTeamSize = Math.ceil(numPlayers / numTeams);
  let remainingPlayers = numPlayers;

  return Array.from({ length: numTeams }, (_, index) => {
    const remainingTeams = numTeams - index;
    const capacity = remainingTeams === 1 ? remainingPlayers : Math.min(fullTeamSize, remainingPlayers);
    remainingPlayers -= capacity;
    return capacity;
  });
}

function recalculateTeamLevel(team) {
  return {
    ...team,
    totalLevel: team.players.reduce((sum, player) => sum + player.level, 0),
  };
}

function countPosition(team, position) {
  return team.players.filter((player) => player.position === position).length;
}

function calculateTeamScore(team, player, targetLevelPerTeam, targetPositionPerTeam) {
  const nextLevel = team.totalLevel + player.level;
  const nextPositionCount = countPosition(team, player.position) + 1;
  const positionTarget = targetPositionPerTeam[player.position] ?? 0;

  return (
    Math.abs(nextLevel - targetLevelPerTeam) * LEVEL_WEIGHT +
    Math.abs(nextPositionCount - positionTarget) * POSITION_WEIGHT
  );
}

function chooseBestTeamIndex(teams, player, teamCapacities, targetLevelPerTeam, targetPositionPerTeam) {
  let bestIndex = -1;
  let bestScore = Infinity;

  teams.forEach((team, index) => {
    if (team.players.length >= teamCapacities[index]) {
      return;
    }

    const score = calculateTeamScore(team, player, targetLevelPerTeam, targetPositionPerTeam);
    const bestTeam = bestIndex >= 0 ? teams[bestIndex] : null;

    if (
      score < bestScore ||
      (score === bestScore && bestTeam && team.totalLevel < bestTeam.totalLevel) ||
      (score === bestScore && bestTeam && team.players.length < bestTeam.players.length)
    ) {
      bestIndex = index;
      bestScore = score;
    }
  });

  return bestIndex;
}

function evaluateTeams(teams, targetLevelPerTeam, targetPositionPerTeam) {
  return teams.reduce((totalPenalty, team) => {
    const levelPenalty = Math.abs(team.totalLevel - targetLevelPerTeam) * LEVEL_WEIGHT;
    const positionPenalty = Object.entries(targetPositionPerTeam).reduce((sum, [position, target]) => {
      return sum + Math.abs(countPosition(team, position) - target) * POSITION_WEIGHT;
    }, 0);

    return totalPenalty + levelPenalty + positionPenalty;
  }, 0);
}

function swapPlayersBetweenTeams(teams, strongerIndex, weakerIndex) {
  const strongerTeam = teams[strongerIndex];
  const weakerTeam = teams[weakerIndex];
  let bestSwap = null;

  strongerTeam.players.forEach((strongerPlayer, strongerPlayerIndex) => {
    weakerTeam.players.forEach((weakerPlayer, weakerPlayerIndex) => {
      const strongerNext = strongerTeam.totalLevel - strongerPlayer.level + weakerPlayer.level;
      const weakerNext = weakerTeam.totalLevel - weakerPlayer.level + strongerPlayer.level;
      const diff = Math.abs(strongerNext - weakerNext);

      if (!bestSwap || diff < bestSwap.diff) {
        bestSwap = { diff, strongerPlayerIndex, weakerPlayerIndex };
      }
    });
  });

  if (!bestSwap) {
    return teams;
  }

  const nextTeams = [...teams];
  const nextStrongerPlayers = [...strongerTeam.players];
  const nextWeakerPlayers = [...weakerTeam.players];

  [nextStrongerPlayers[bestSwap.strongerPlayerIndex], nextWeakerPlayers[bestSwap.weakerPlayerIndex]] = [
    nextWeakerPlayers[bestSwap.weakerPlayerIndex],
    nextStrongerPlayers[bestSwap.strongerPlayerIndex],
  ];

  nextTeams[strongerIndex] = recalculateTeamLevel({ ...strongerTeam, players: nextStrongerPlayers });
  nextTeams[weakerIndex] = recalculateTeamLevel({ ...weakerTeam, players: nextWeakerPlayers });

  return nextTeams;
}

function optimizeTeamComposition(teams, targetLevelPerTeam, targetPositionPerTeam) {
  let bestTeams = teams;
  let bestScore = evaluateTeams(teams, targetLevelPerTeam, targetPositionPerTeam);

  for (let leftIndex = 0; leftIndex < teams.length; leftIndex += 1) {
    for (let rightIndex = leftIndex + 1; rightIndex < teams.length; rightIndex += 1) {
      const leftTeam = bestTeams[leftIndex];
      const rightTeam = bestTeams[rightIndex];

      for (let leftPlayerIndex = 0; leftPlayerIndex < leftTeam.players.length; leftPlayerIndex += 1) {
        for (let rightPlayerIndex = 0; rightPlayerIndex < rightTeam.players.length; rightPlayerIndex += 1) {
          const nextTeams = [...bestTeams];
          const nextLeftPlayers = [...leftTeam.players];
          const nextRightPlayers = [...rightTeam.players];

          [nextLeftPlayers[leftPlayerIndex], nextRightPlayers[rightPlayerIndex]] = [
            nextRightPlayers[rightPlayerIndex],
            nextLeftPlayers[leftPlayerIndex],
          ];

          nextTeams[leftIndex] = recalculateTeamLevel({ ...leftTeam, players: nextLeftPlayers });
          nextTeams[rightIndex] = recalculateTeamLevel({ ...rightTeam, players: nextRightPlayers });

          const nextScore = evaluateTeams(nextTeams, targetLevelPerTeam, targetPositionPerTeam);

          if (nextScore < bestScore) {
            bestTeams = nextTeams;
            bestScore = nextScore;
          }
        }
      }
    }
  }

  return bestTeams;
}

export function balanceTeams(players, numTeams) {
  if (!Array.isArray(players) || players.length === 0 || !Number.isInteger(numTeams) || numTeams < 2) {
    return [];
  }

  if (players.length < numTeams) {
    return [];
  }

  const teams = createEmptyTeams(numTeams);
  const sortedPlayers = shuffleArray(players).sort((left, right) => right.level - left.level);
  const teamCapacities = calculateTeamCapacities(players.length, numTeams);
  const targetLevelPerTeam = players.reduce((sum, player) => sum + player.level, 0) / numTeams;
  const totalPositions = sortedPlayers.reduce((accumulator, player) => {
    accumulator[player.position] = (accumulator[player.position] ?? 0) + 1;
    return accumulator;
  }, {});
  const targetPositionPerTeam = Object.fromEntries(
    Object.entries(totalPositions).map(([position, count]) => [position, count / numTeams]),
  );

  sortedPlayers.forEach((player) => {
    const teamIndex = chooseBestTeamIndex(teams, player, teamCapacities, targetLevelPerTeam, targetPositionPerTeam);
    if (teamIndex < 0) {
      return;
    }

    const nextTeam = teams[teamIndex];

    nextTeam.players.push(player);
    nextTeam.totalLevel += player.level;
  });

  let balancedTeams = teams.map(recalculateTeamLevel);

  for (let iteration = 0; iteration < 20; iteration += 1) {
    let strongerIndex = 0;
    let weakerIndex = 0;

    balancedTeams.forEach((team, index) => {
      if (team.totalLevel > balancedTeams[strongerIndex].totalLevel) {
        strongerIndex = index;
      }

      if (team.totalLevel < balancedTeams[weakerIndex].totalLevel) {
        weakerIndex = index;
      }
    });

    if (balancedTeams[strongerIndex].totalLevel - balancedTeams[weakerIndex].totalLevel <= 1) {
      break;
    }

    balancedTeams = swapPlayersBetweenTeams(balancedTeams, strongerIndex, weakerIndex);
  }

  return optimizeTeamComposition(balancedTeams, targetLevelPerTeam, targetPositionPerTeam);
}

export function drawBalancedTeams(players, numPlayers, numTeams) {
  const selectedPlayers = shuffleArray(players).slice(0, numPlayers);
  return balanceTeams(selectedPlayers, numTeams);
}
