import React from "react";
import { TEAM_COLORS } from "../../backend/constants.js";
import { buildTopScorers, formatDuration } from "../../backend/statisticsService.js";
import { useAppContext } from "../context/AppContext.jsx";

export function HistoryPage() {
  const { state } = useAppContext();

  if (state.matches.length === 0 && state.sessions.length === 0) {
    return (
      <div className="empty">
        <div className="empty-icon">📋</div>
        <p>Nenhuma partida registrada ainda</p>
      </div>
    );
  }

  return (
    <div>
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-val">{state.matches.length}</div>
          <div className="stat-label">Partidas</div>
        </div>
        <div className="stat-card">
          <div className="stat-val">{state.sessions.length}</div>
          <div className="stat-label">Sessoes</div>
        </div>
      </div>

      {state.sessions.length > 0 && (
        <div style={{ marginBottom: 14 }}>
          {state.sessions.slice().reverse().map((session) => (
            <div key={session.id} className="hist-card">
              <div style={{ fontSize: 11, color: "var(--text2)", textTransform: "uppercase", marginBottom: 6 }}>
                Sessao encerrada
              </div>
              <div style={{ fontSize: 14, marginBottom: 6 }}>
                🏆 Campeao: <strong style={{ color: TEAM_COLORS[session.champion]?.bg || "var(--text)" }}>{session.champion}</strong>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {Object.entries(session.wins || {}).map(([teamName, wins]) => (
                  <span key={teamName} className="chip">
                    {teamName}: {wins} vitoria{wins === 1 ? "" : "s"}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {[...state.matches].reverse().map((match) => {
        const matchDate = new Date(match.date);
        const teams = [match.teamA, match.teamB].filter(Boolean);

        return (
          <div key={match.id} className="hist-card">
            <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 5 }}>
              <span style={{ fontSize: 12, color: "var(--text2)" }}>
                {matchDate.toLocaleDateString("pt-BR")} {matchDate.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
              </span>
              {match.elapsed != null && <span className="chip">⏱ {formatDuration(match.elapsed)}</span>}
            </div>

            <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 6, flexWrap: "wrap" }}>
              {teams.map((team) => (
                <span key={team.name} className="hist-tag" style={{ background: TEAM_COLORS[team.name]?.bg }}>
                  {team.name} {match.scores?.[team.name] ?? 0}
                </span>
              ))}
            </div>

            {match.winner && (
              <div style={{ fontSize: 13, marginBottom: 4 }}>
                🏆 <strong style={{ color: TEAM_COLORS[match.winner]?.bg || "var(--text)" }}>{match.winner}</strong>
              </div>
            )}

            {match.goals?.length > 0 && (
              <div style={{ paddingTop: 6, borderTop: "1px solid var(--bdr)" }}>
                <div style={{ fontSize: 11, color: "var(--text2)", marginBottom: 3, textTransform: "uppercase", letterSpacing: ".4px" }}>
                  Artilheiros
                </div>
                {buildTopScorers(match).map(([name, goals]) => (
                  <span key={name} className="chip" style={{ marginRight: 4, marginBottom: 3 }}>
                    ⚽ {name} ({goals})
                  </span>
                ))}
                {(match.assists?.length ?? 0) > 0 && (
                  <div style={{ marginTop: 6 }}>
                    <div style={{ fontSize: 11, color: "var(--text2)", marginBottom: 3, textTransform: "uppercase", letterSpacing: ".4px" }}>
                      Assistencias
                    </div>
                    {match.assists.map((assist, index) => {
                      const assistPlayer = teams.flatMap((team) => team.players).find((player) => player.id === assist.playerId);
                      return (
                        <span key={`${assist.playerId}-${assist.time}-${index}`} className="chip" style={{ marginRight: 4, marginBottom: 3 }}>
                          🅰 {assistPlayer?.name ?? "Jogador"}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
