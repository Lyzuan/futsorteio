import { POSITIONS } from "./constants.js";
import { createId } from "./utils/random.js";

function normalizePlayerName(value) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim();
}

export function validatePlayer(player, existingPlayers, editId = null) {
  const errors = {};
  const name = normalizePlayerName(player?.name);
  const level = Number(player?.level);

  if (!name) {
    errors.name = "Nome obrigatorio";
  } else if (name.length < 2) {
    errors.name = "Minimo 2 caracteres";
  } else if (name.length > 30) {
    errors.name = "Maximo 30 caracteres";
  } else if (
    existingPlayers.some(
      (existingPlayer) =>
        existingPlayer.name.toLowerCase() === name.toLowerCase() &&
        existingPlayer.id !== editId,
    )
  ) {
    errors.name = "Jogador ja cadastrado";
  }

  if (!Number.isInteger(level) || level < 1 || level > 5) {
    errors.level = "Nivel entre 1 e 5";
  }

  if (!POSITIONS.includes(player?.position)) {
    errors.position = "Posicao invalida";
  }

  return errors;
}

export function createPlayer(input) {
  return {
    id: createId("player"),
    name: normalizePlayerName(input?.name),
    level: Number(input?.level),
    position: input?.position,
  };
}

export function updatePlayerEntity(player, input) {
  return {
    ...player,
    name: normalizePlayerName(input?.name),
    level: Number(input?.level),
    position: input?.position,
  };
}
