import { TEAM_NAMES } from "./constants.js";
import { shuffleArray } from "./utils/random.js";

function createEmptyTeams(numTeams) {
  return Array.from({ length: numTeams }, (_, index) => ({
    id: index,
    name: TEAM_NAMES[index] ?? `Time ${index + 1}`,
    players: [],
    totalLevel: 0,
  }));
}

function recalculateTeamLevel(team) {
  return {
    ...team,
    totalLevel: team.players.reduce((sum, player) => sum + player.level, 0),
  };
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

export function balanceTeams(players, numTeams) {
  if (!Array.isArray(players) || players.length === 0 || !Number.isInteger(numTeams) || numTeams < 2) {
    return [];
  }

  if (players.length % numTeams !== 0) {
    return [];
  }

  const teams = createEmptyTeams(numTeams);
  const sortedPlayers = shuffleArray(players).sort((left, right) => right.level - left.level);

  sortedPlayers.forEach((player, index) => {
    const roundIndex = Math.floor(index / numTeams);
    const slotIndex = index % numTeams;
    const teamIndex = roundIndex % 2 === 0 ? slotIndex : numTeams - 1 - slotIndex;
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

  return balancedTeams;
}

export function drawBalancedTeams(players, numPlayers, numTeams) {
  const selectedPlayers = shuffleArray(players).slice(0, numPlayers);
  return balanceTeams(selectedPlayers, numTeams);
}
