import React, { useEffect, useMemo, useState } from "react";

import { AVATAR_COLORS, POSITION_ICONS } from "../../backend/constants.js";
import { createSession } from "../../backend/sessionService.js";
import { calculateTeamCapacities, drawBalancedTeams } from "../../backend/teamService.js";
import { TeamCard } from "../components/TeamCard.jsx";
import { useAppContext } from "../context/AppContext.jsx";

function getAvatarColor(name) {
  const safeName = typeof name === "string" && name.length > 0 ? name : "?";
  return AVATAR_COLORS[safeName.charCodeAt(0) % AVATAR_COLORS.length];
}

export function DrawPage() {
  const { state, dispatch } = useAppContext();
  const [step, setStep] = useState("presence");
  const [presentIds, setPresentIds] = useState(() => new Set(state.players.map((player) => player.id)));
  const [numTeams, setNumTeams] = useState(2);
  const [numPlayers, setNumPlayers] = useState(0);
  const [drawnTeams, setDrawnTeams] = useState(null);

  const presentPlayers = useMemo(
    () => state.players.filter((player) => presentIds.has(player.id)),
    [state.players, presentIds],
  );

  function isValidPlayerCount(count) {
    return count >= numTeams;
  }

  const validCounts = useMemo(
    () =>
      Array.from({ length: Math.min(presentPlayers.length, 24) }, (_, index) => index + 1).filter(isValidPlayerCount),
    [presentPlayers.length, numTeams],
  );

  const teamCapacities = useMemo(
    () => calculateTeamCapacities(numPlayers, numTeams),
    [numPlayers, numTeams],
  );

  const hasIncompleteLastTeam = teamCapacities.length > 1 && teamCapacities[teamCapacities.length - 1] < teamCapacities[0];

  useEffect(() => {
    if (validCounts.length > 0 && !isValidPlayerCount(numPlayers)) {
      setNumPlayers(validCounts[validCounts.length - 1]);
    }
  }, [numPlayers, validCounts]);

  useEffect(() => {
    setPresentIds((current) => {
      const availableIds = new Set(state.players.map((player) => player.id));
      const next = new Set([...current].filter((playerId) => availableIds.has(playerId)));

      state.players.forEach((player) => {
        if (!current.has(player.id)) {
          next.add(player.id);
        }
      });

      return next;
    });
  }, [state.players]);

  function togglePresent(playerId) {
    setPresentIds((current) => {
      const next = new Set(current);

      if (next.has(playerId)) {
        next.delete(playerId);
      } else {
        next.add(playerId);
      }

      return next;
    });
  }

  function toggleAll() {
    setPresentIds(
      presentIds.size === state.players.length ? new Set() : new Set(state.players.map((player) => player.id)),
    );
  }

  function handleDraw() {
    setDrawnTeams(drawBalancedTeams(presentPlayers, numPlayers, numTeams));
    setStep("preview");
  }

  function handleStartSession() {
    dispatch({
      type: "START_SESSION",
      payload: createSession(drawnTeams),
    });
  }

  if (state.players.length < 4) {
    return (
      <div className="empty">
        <div className="empty-icon">⚽</div>
        <p>Cadastre pelo menos 4 jogadores</p>
        <button
          className="btn btn-primary"
          style={{ marginTop: 16, maxWidth: 220 }}
          onClick={() => dispatch({ type: "SET_PAGE", payload: "players" })}
        >
          Cadastrar jogadores
        </button>
      </div>
    );
  }

  if (step === "preview" && drawnTeams) {
    return (
      <div>
        <div className="section-title">Times Sorteados</div>
        {drawnTeams.map((team) => <TeamCard key={team.name} team={team} showPlayers />)}
        <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
          <button className="btn btn-outline" onClick={() => { setStep("config"); setDrawnTeams(null); }}>
            Refazer
          </button>
          <button className="btn btn-success" onClick={handleStartSession}>Iniciar Sessao</button>
        </div>
      </div>
    );
  }

  if (step === "config") {
    return (
      <div>
        <div className="section-title">Configurar Sorteio</div>
        <div className="card">
          <div className="form-group">
            <label className="form-label">Numero de times</label>
            <div className="sel-group">
              {[2, 3, 4].map((teamCount) => (
                <button
                  key={teamCount}
                  className={`sel-btn ${numTeams === teamCount ? "on" : ""}`}
                  onClick={() => setNumTeams(teamCount)}
                >
                  {teamCount} times
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Jogadores participantes ({presentPlayers.length} presentes)</label>
            {validCounts.length === 0 ? (
              <div className="alert alert-warn">Insuficiente para {numTeams} times.</div>
            ) : (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {validCounts.map((count) => (
                  <button
                    key={count}
                    className={`sel-btn ${numPlayers === count ? "on" : ""}`}
                    style={{ flex: "0 0 auto", padding: "8px 14px" }}
                    onClick={() => setNumPlayers(count)}
                  >
                    {count}
                  </button>
                ))}
              </div>
            )}
          </div>

          {numPlayers > 0 && (
            <div className="alert alert-info">
              {numPlayers} jogadores em {numTeams} times:{" "}
              {teamCapacities.map((capacity, index) => `Time ${index + 1} com ${capacity}`).join(", ")}
            </div>
          )}

          {hasIncompleteLastTeam && (
            <div className="alert alert-warn">
              O ultimo time fica menor e pode ser completado por jogadores durante o racha.
            </div>
          )}
        </div>

        <div className="alert alert-info" style={{ fontSize: 12 }}>
          Sorteio com embaralhamento seguro do navegador e balanceamento automatico por nivel.
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-outline" onClick={() => setStep("presence")}>Voltar</button>
          <button className="btn btn-primary" disabled={validCounts.length === 0 || numPlayers === 0} onClick={handleDraw}>
            Sortear
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="section-title">Quem esta presente?</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <span style={{ fontSize: 13, color: "var(--text2)" }}>
          {presentIds.size} de {state.players.length} selecionados
        </span>
        <button className="btn-xs" onClick={toggleAll}>
          {presentIds.size === state.players.length ? "Desmarcar todos" : "Marcar todos"}
        </button>
      </div>

      {state.players.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">👥</div>
          <p>Nenhum jogador cadastrado</p>
        </div>
      ) : (
        state.players.map((player) => (
          <div
            key={player.id}
            className={`p-row ${presentIds.has(player.id) ? "present" : "absent"}`}
            onClick={() => togglePresent(player.id)}
          >
            <div
              style={{
                width: 22,
                height: 22,
                border: `2px solid ${presentIds.has(player.id) ? "var(--green)" : "var(--bdr)"}`,
                borderRadius: 6,
                background: presentIds.has(player.id) ? "var(--green)" : "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                fontSize: 13,
                color: "#fff",
                transition: "all .15s",
              }}
            >
              {presentIds.has(player.id) && "✓"}
            </div>
            <div className="avatar" style={{ background: getAvatarColor(player.name), width: 32, height: 32, fontSize: 13 }}>
              {(player.name?.[0] ?? "?").toUpperCase()}
            </div>
            <div className="p-info">
              <div className="p-name" style={{ fontSize: 14 }}>{player.name ?? "Jogador"}</div>
              <div className="p-meta">
                {POSITION_ICONS[player.position] ?? "•"} {player.position ?? "Posicao"} · <span className="stars">{"★".repeat(Number(player.level) || 0)}</span>
              </div>
            </div>
          </div>
        ))
      )}

      <div style={{ height: 12 }} />
      <button className="btn btn-primary" disabled={presentIds.size < 4} onClick={() => setStep("config")}>
        Configurar Sorteio
      </button>
    </div>
  );
}
