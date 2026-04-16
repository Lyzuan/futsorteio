import React from "react";
import { POSITION_ICONS, TEAM_COLORS } from "../../backend/constants.js";

export function TeamCard({ team, showPlayers = false, sessionWins = null }) {
  if (!team) {
    return null;
  }

  const wins = sessionWins?.[team.name];

  return (
    <div className="team-card">
      <div className="t-hdr" style={{ background: TEAM_COLORS[team.name]?.bg || "#555" }}>
        <span className="t-name">{team.name.toUpperCase()}</span>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {wins !== undefined && (
            <span className="t-win" style={{ color: TEAM_COLORS[team.name]?.text || "#333" }}>
              {wins} 🏆
            </span>
          )}
          <span className="t-pill">⭐ {team.totalLevel}</span>
        </div>
      </div>

      {showPlayers && (
        <div className="t-body">
          {(team.players ?? []).map((player) => (
            <div key={player.id ?? `${team.name}-player`} className="t-player">
              <span>{POSITION_ICONS[player?.position] ?? "•"}</span>
              <span style={{ flex: 1, fontWeight: 500 }}>{player?.name ?? "Jogador"}</span>
              <span className="stars" style={{ fontSize: 11 }}>
                {"★".repeat(Number(player?.level) || 0)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
