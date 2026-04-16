import React, { useState } from "react";

import { POSITIONS, POSITION_ICONS } from "../../backend/constants.js";
import { createPlayer, updatePlayerEntity, validatePlayer } from "../../backend/playerService.js";
import { useAppContext } from "../context/AppContext.jsx";

export function PlayerFormModal({ player, onClose }) {
  const { state, dispatch } = useAppContext();
  const [form, setForm] = useState({
    name: player?.name ?? "",
    level: player?.level ?? 3,
    position: player?.position ?? "Meia",
  });
  const [errors, setErrors] = useState({});

  function handleSubmit() {
    const nextErrors = validatePlayer(form, state.players, player?.id);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    if (player) {
      dispatch({
        type: "UPDATE_PLAYER",
        payload: updatePlayerEntity(player, form),
      });
    } else {
      dispatch({
        type: "ADD_PLAYER",
        payload: createPlayer(form),
      });
    }

    onClose();
  }

  return (
    <div className="overlay" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-title">{player ? "Editar Jogador" : "Novo Jogador"}</div>

        <div className="form-group">
          <label className="form-label">Nome</label>
          <input
            className="form-input"
            value={form.name}
            maxLength={30}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            placeholder="Nome do jogador"
          />
          {errors.name && <div className="form-error">{errors.name}</div>}
        </div>

        <div className="form-group">
          <label className="form-label">Posicao</label>
          <div className="sel-group">
            {POSITIONS.map((position) => (
              <button
                key={position}
                type="button"
                className={`sel-btn ${form.position === position ? "on" : ""}`}
                onClick={() => setForm((current) => ({ ...current, position }))}
              >
                {POSITION_ICONS[position]} {position}
              </button>
            ))}
          </div>
          {errors.position && <div className="form-error">{errors.position}</div>}
        </div>

        <div className="form-group">
          <label className="form-label">Nivel</label>
          <div className="sel-group">
            {[1, 2, 3, 4, 5].map((level) => (
              <button
                key={level}
                type="button"
                className={`sel-btn ${form.level === level ? "on" : ""}`}
                onClick={() => setForm((current) => ({ ...current, level }))}
              >
                {level}★
              </button>
            ))}
          </div>
          {errors.level && <div className="form-error">{errors.level}</div>}
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-outline" onClick={onClose}>Cancelar</button>
          <button className="btn btn-primary" onClick={handleSubmit}>Salvar</button>
        </div>
      </div>
    </div>
  );
}
