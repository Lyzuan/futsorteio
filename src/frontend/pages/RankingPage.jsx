import React, { useState } from "react";

import { AVATAR_COLORS, POSITION_ICONS } from "../../backend/constants.js";
import { buildRankingStats } from "../../backend/statisticsService.js";
import { useAppContext } from "../context/AppContext.jsx";

function getAvatarColor(name) {
  const safeName = typeof name === "string" && name.length > 0 ? name : "?";
  return AVATAR_COLORS[safeName.charCodeAt(0) % AVATAR_COLORS.length];
}

function getRankColorClass(index) {
  if (index === 0) {
    return "gold";
  }

  if (index === 1) {
    return "silver";
  }

  if (index === 2) {
    return "bronze";
  }

  return "";
}

export function RankingPage() {
  const { state } = useAppContext();
  const [sortKey, setSortKey] = useState("goals");

  const stats = buildRankingStats(state.players, state.matches, sortKey);

  return (
    <div>
      <div className="section-title">Ranking</div>

      <div className="tab-row">
        {[
          ["goals", "Gols"],
          ["assists", "Assists"],
          ["wins", "Vitorias"],
          ["games", "Jogos"],
          ["score", "Score"],
        ].map(([key, label]) => (
          <button key={key} className={`tab ${sortKey === key ? "on" : ""}`} onClick={() => setSortKey(key)}>
            {label}
          </button>
        ))}
      </div>

      {stats.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">🏆</div>
          <p>Sem dados ainda</p>
        </div>
      ) : (
        stats.map((player, index) => (
          <div key={player.id} className="rank-row">
            <div className={`rank-num ${getRankColorClass(index)}`}>{index + 1}</div>
            <div className="avatar" style={{ background: getAvatarColor(player.name), width: 36, height: 36, fontSize: 14, flexShrink: 0 }}>
              {(player.name?.[0] ?? "?").toUpperCase()}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{player.name ?? "Jogador"}</div>
              <div style={{ fontSize: 12, color: "var(--text2)", display: "flex", gap: 8, marginTop: 2 }}>
                <span>{POSITION_ICONS[player.position] ?? "•"} {player.position ?? "Posicao"}</span>
                <span className="stars">{"★".repeat(Number(player.level) || 0)}</span>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "var(--fd)", fontSize: 26, fontWeight: 900, lineHeight: 1 }}>{player[sortKey]}</div>
              <div style={{ fontSize: 10, color: "var(--text2)", textTransform: "uppercase" }}>
                {sortKey === "goals" ? "gols" : sortKey === "assists" ? "assist" : sortKey === "wins" ? "vitorias" : sortKey === "games" ? "jogos" : "score"}
              </div>
            </div>
            <div style={{ marginLeft: 8, textAlign: "center", minWidth: 40 }}>
              <div style={{ fontSize: 11, color: "var(--text2)" }}>{player.goals}⚽</div>
              <div style={{ fontSize: 11, color: "var(--text2)" }}>{player.wins}🏆</div>
              <div style={{ fontSize: 11, color: "var(--text2)" }}>{player.games}🎮</div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
