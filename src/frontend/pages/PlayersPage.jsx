import React, { useState } from "react";

import { AVATAR_COLORS, POSITION_ICONS } from "../../backend/constants.js";
import { PlayerFormModal } from "../components/PlayerFormModal.jsx";
import { useAppContext } from "../context/AppContext.jsx";

function getAvatarColor(name) {
  const safeName = typeof name === "string" && name.length > 0 ? name : "?";
  return AVATAR_COLORS[safeName.charCodeAt(0) % AVATAR_COLORS.length];
}

export function PlayersPage() {
  const { state, dispatch } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState(null);
  const [search, setSearch] = useState("");
  const [positionFilter, setPositionFilter] = useState("Todos");

  const filteredPlayers = state.players.filter(
    (player) =>
      player.name.toLowerCase().includes(search.toLowerCase()) &&
      (positionFilter === "Todos" || player.position === positionFilter),
  );

  function openCreateModal() {
    setEditingPlayer(null);
    setShowForm(true);
  }

  function openEditModal(player) {
    setEditingPlayer(player);
    setShowForm(true);
  }

  function removePlayer(playerId) {
    if (confirm("Remover jogador?")) {
      dispatch({ type: "DELETE_PLAYER", payload: playerId });
    }
  }

  return (
    <div>
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-val">{state.players.length}</div>
          <div className="stat-label">Cadastrados</div>
        </div>
        <div className="stat-card">
          <div className="stat-val">
            {state.players.filter((player) => player.position === "Atacante").length}/
            {state.players.filter((player) => player.position === "Meia").length}/
            {state.players.filter((player) => player.position === "Zagueiro").length}
          </div>
          <div className="stat-label">Atk / Meia / Zag</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
        <input
          className="form-input"
          placeholder="Buscar..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          style={{ flex: 1 }}
        />
        <button className="btn btn-primary" style={{ width: "auto", padding: "10px 16px" }} onClick={openCreateModal}>
          + Novo
        </button>
      </div>

      <div className="tab-row">
        {["Todos", "Atacante", "Meia", "Zagueiro"].map((position) => (
          <button
            key={position}
            className={`tab ${positionFilter === position ? "on" : ""}`}
            onClick={() => setPositionFilter(position)}
          >
            {position === "Todos" ? "👥" : POSITION_ICONS[position]} {position}
          </button>
        ))}
      </div>

      {filteredPlayers.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">{state.players.length === 0 ? "⚽" : "🔍"}</div>
          <p>{state.players.length === 0 ? "Nenhum jogador cadastrado" : "Sem resultados"}</p>
        </div>
      ) : (
        filteredPlayers.map((player) => (
          <div key={player.id} className="p-row" style={{ cursor: "default" }}>
            <div className="avatar" style={{ background: getAvatarColor(player.name) }}>
              {(player.name?.[0] ?? "?").toUpperCase()}
            </div>
            <div className="p-info">
              <div className="p-name">{player.name ?? "Jogador"}</div>
              <div className="p-meta">
                <span>{POSITION_ICONS[player.position] ?? "•"} {player.position ?? "Posicao"}</span>
                <span className="stars">{"★".repeat(Number(player.level) || 0)}{"☆".repeat(Math.max(0, 5 - (Number(player.level) || 0)))}</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button className="btn-xs" onClick={() => openEditModal(player)}>Editar</button>
              <button className="btn-xs" style={{ color: "var(--red)" }} onClick={() => removePlayer(player.id)}>
                Excluir
              </button>
            </div>
          </div>
        ))
      )}

      {showForm && <PlayerFormModal player={editingPlayer} onClose={() => setShowForm(false)} />}
    </div>
  );
}
