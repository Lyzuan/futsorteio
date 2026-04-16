import React, { useEffect, useMemo, useRef, useState } from "react";

import { GOALS_TO_WIN_MATCH, MAX_MATCH_DURATION_SECONDS, POSITION_ICONS, TEAM_COLORS } from "../../backend/constants.js";
import { closeSession, finishCurrentMatch, registerGoalWithAssist } from "../../backend/sessionService.js";
import { formatDuration } from "../../backend/statisticsService.js";
import { useAppContext } from "../context/AppContext.jsx";

export function SessionPage() {
  const { state, dispatch } = useAppContext();
  const session = state.session;
  const match = session?.currentMatch;

  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [goalFlow, setGoalFlow] = useState(null);
  const [showChampionModal, setShowChampionModal] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    setElapsed(0);
    setRunning(false);
  }, [match?.id]);

  useEffect(() => {
    if (running && elapsed < MAX_MATCH_DURATION_SECONDS) {
      intervalRef.current = setInterval(() => {
        setElapsed((current) => {
          if (current >= MAX_MATCH_DURATION_SECONDS) {
            setRunning(false);
            clearInterval(intervalRef.current);
            return MAX_MATCH_DURATION_SECONDS;
          }

          return current + 1;
        });
      }, 1000);
    }

    return () => clearInterval(intervalRef.current);
  }, [running, elapsed]);

  const allPlayers = useMemo(() => {
    if (!match) {
      return [];
    }

    return [
      ...match.teamA.players.map((player) => ({ ...player, teamName: match.teamA.name })),
      ...match.teamB.players.map((player) => ({ ...player, teamName: match.teamB.name })),
    ];
  }, [match]);

  if (!session || !match) {
    return null;
  }

  const waitingTeams = session.queue.slice(2);
  const playingTeamNames = new Set([match.teamA.name, match.teamB.name]);
  const firstTeamColor = TEAM_COLORS[match.teamA.name]?.bg || "#555";
  const secondTeamColor = TEAM_COLORS[match.teamB.name]?.bg || "#777";

  function handleRegisterGoal(teamName, scorerId, assistPlayerId) {
    const updatedMatch = registerGoalWithAssist(match, teamName, scorerId, assistPlayerId, elapsed);
    const teamScore = updatedMatch.scores[teamName] ?? 0;

    if (teamScore >= GOALS_TO_WIN_MATCH) {
      const result = finishCurrentMatch(
        {
          ...session,
          currentMatch: updatedMatch,
        },
        teamName,
        elapsed,
      );

      setGoalFlow(null);
      setRunning(false);

      if (result.finished) {
        dispatch({
          type: "END_SESSION",
          payload: {
            matches: result.historyMatches,
            summary: result.summary,
          },
        });
        return;
      }

      dispatch({ type: "UPDATE_SESSION", payload: result.nextSession });
      return;
    }

    dispatch({
      type: "UPDATE_SESSION",
      payload: {
        ...session,
        currentMatch: updatedMatch,
      },
    });
    setGoalFlow(null);
  }

  function handleEndSession(champion) {
    setRunning(false);
    dispatch({
      type: "END_SESSION",
      payload: {
        matches: session.matches,
        summary: closeSession(session, champion, "manual"),
      },
    });
  }

  return (
    <div>
      <div className="section-title" style={{ marginBottom: 8 }}>Sessao ao Vivo</div>

      <div className="scoreboard">
        {session.teams.map((team) => {
          const isPlaying = playingTeamNames.has(team.name);

          return (
            <div
              key={team.name}
              className={`sb-col ${isPlaying ? "playing" : ""}`}
              style={{
                borderColor: isPlaying ? TEAM_COLORS[team.name]?.bg : "var(--bdr)",
                borderTopWidth: 3,
                borderTopColor: TEAM_COLORS[team.name]?.bg,
              }}
            >
              {isPlaying && <div className="sb-dot" />}
              <div className="sb-name" style={{ color: TEAM_COLORS[team.name]?.bg }}>{team.name}</div>
              <div className="sb-wins" style={{ color: TEAM_COLORS[team.name]?.bg }}>{session.wins[team.name] || 0}</div>
              <div className="sb-lbl">vitorias</div>
            </div>
          );
        })}
      </div>

      <div className="card" style={{ padding: "12px 10px", marginBottom: 10 }}>
        <div
          style={{
            fontSize: 11,
            textAlign: "center",
            color: "var(--text2)",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: ".6px",
            marginBottom: 8,
          }}
        >
          Confronto atual · {session.matches.length + 1}a partida
        </div>
        <div className="vs-wrap">
          <div className="vs-side" style={{ background: firstTeamColor }}>
            <div className="vs-tname">{match.teamA.name}</div>
            <div className="vs-score">{match.scores[match.teamA.name] || 0}</div>
            <div className="vs-wlabel">{session.wins[match.teamA.name] || 0} 🏆 na sessao</div>
          </div>
          <div className="vs-sep">×</div>
          <div className="vs-side" style={{ background: secondTeamColor }}>
            <div className="vs-tname">{match.teamB.name}</div>
            <div className="vs-score">{match.scores[match.teamB.name] || 0}</div>
            <div className="vs-wlabel">{session.wins[match.teamB.name] || 0} 🏆 na sessao</div>
          </div>
        </div>

        <div className="timer" style={{ color: elapsed >= MAX_MATCH_DURATION_SECONDS ? "var(--red)" : "var(--accent)", margin: "12px 0 6px" }}>
          {formatDuration(elapsed)}
        </div>
        <div style={{ textAlign: "center", color: "var(--text2)", fontSize: 12, marginBottom: 6 }}>
          Partida encerra automaticamente com {GOALS_TO_WIN_MATCH} gols.
        </div>

        {elapsed >= MAX_MATCH_DURATION_SECONDS && (
          <div style={{ color: "var(--red)", textAlign: "center", fontWeight: 600, fontSize: 13, marginBottom: 6 }}>
            Tempo encerrado
          </div>
        )}

        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-primary" style={{ flex: 1 }} disabled={elapsed >= MAX_MATCH_DURATION_SECONDS} onClick={() => setRunning((current) => !current)}>
            {running ? "Pausar" : "Iniciar"}
          </button>
          <button className="btn btn-outline" style={{ width: "auto", padding: "12px 14px" }} onClick={() => { setRunning(false); setElapsed(0); }}>
            Reiniciar
          </button>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button className="btn btn-outline" style={{ fontSize: 13 }} onClick={() => setGoalFlow({})}>
          Registrar gol com assistencia
        </button>
        <button className="btn btn-outline" style={{ fontSize: 13 }} onClick={() => setShowChampionModal(true)}>
          Encerrar sessao
        </button>
      </div>

      {match.goals.length > 0 && (
        <div className="card" style={{ padding: "10px 12px", marginBottom: 10 }}>
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6, color: "var(--text2)", textTransform: "uppercase", letterSpacing: ".4px" }}>
            Gols da partida
          </div>
          {match.goals.map((goal, index) => {
            const player = allPlayers.find((candidate) => candidate.id === goal.playerId);
            const assistPlayer = allPlayers.find((candidate) => candidate.id === goal.assistPlayerId);

            return (
              <div key={`${goal.playerId}-${goal.time}-${index}`} style={{ display: "flex", gap: 8, fontSize: 13, padding: "4px 0", borderBottom: "1px solid var(--bdr)" }}>
                <span>⚽</span>
                <span style={{ flex: 1 }}>
                  {player?.name}
                  <span style={{ color: "var(--text2)" }}> · AST {assistPlayer?.name}</span>
                </span>
                <span style={{ color: TEAM_COLORS[goal.teamName]?.bg, fontWeight: 700 }}>{goal.teamName}</span>
                <span style={{ color: "var(--text2)" }}>{formatDuration(goal.time)}</span>
              </div>
            );
          })}
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
        {[match.teamA, match.teamB].map((team) => (
          <div key={team.name} className="team-card">
            <div className="t-hdr" style={{ background: TEAM_COLORS[team.name]?.bg, padding: "8px 10px" }}>
              <span className="t-name" style={{ fontSize: 15 }}>{team.name}</span>
              <span className="t-pill">{session.wins[team.name] || 0} 🏆</span>
            </div>
            <div className="t-body" style={{ padding: 6 }}>
              {team.players.map((player) => (
                <div key={player.id} style={{ fontSize: 12, padding: "2px 3px" }}>
                  {POSITION_ICONS[player.position]} {player.name}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {waitingTeams.length > 0 && (
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 12, color: "var(--text2)", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".5px", marginBottom: 8 }}>
            Aguardando · {waitingTeams.length} time{waitingTeams.length > 1 ? "s" : ""}
          </div>
          <div className="queue-strip">
            {waitingTeams.map((teamName, index) => {
              const team = session.teams.find((candidate) => candidate.name === teamName);

              return (
                <div key={teamName} className="q-card" style={{ borderColor: TEAM_COLORS[teamName]?.bg }}>
                  <div className="q-pos">{index + 1}o da fila</div>
                  <div className="q-name" style={{ color: TEAM_COLORS[teamName]?.bg }}>{teamName}</div>
                  <div className="q-wins">{session.wins[teamName] || 0} 🏆</div>
                  <div style={{ fontSize: 10, color: "var(--text2)" }}>{team?.players.length} jog.</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {goalFlow && (
        <div className="overlay" onClick={(event) => event.target === event.currentTarget && setGoalFlow(null)}>
          <div className="modal">
            <div className="modal-title">
              {!goalFlow.teamName ? "Escolher artilheiro" : !goalFlow.assistStep ? "Escolher artilheiro" : "Escolher assistencia"}
            </div>
            {!goalFlow.teamName && [match.teamA, match.teamB].map((team) => (
              <div key={team.name} style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: TEAM_COLORS[team.name]?.bg, marginBottom: 6 }}>{team.name}</div>
                {team.players.map((player) => (
                  <button
                    key={player.id}
                    className="btn btn-outline"
                    style={{ marginBottom: 4, justifyContent: "flex-start" }}
                    onClick={() => setGoalFlow({ teamName: team.name, scorerId: player.id, assistStep: true })}
                  >
                    {POSITION_ICONS[player.position]} {player.name} · gol
                  </button>
                ))}
              </div>
            ))}
            {goalFlow.teamName && goalFlow.assistStep && (
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: TEAM_COLORS[goalFlow.teamName]?.bg, marginBottom: 6 }}>
                  Assistencia obrigatoria para {goalFlow.teamName}
                </div>
                {(allPlayers.filter((player) => player.teamName === goalFlow.teamName && player.id !== goalFlow.scorerId)).map((player) => (
                  <button
                    key={player.id}
                    className="btn btn-outline"
                    style={{ marginBottom: 4, justifyContent: "flex-start" }}
                    onClick={() => handleRegisterGoal(goalFlow.teamName, goalFlow.scorerId, player.id)}
                  >
                    {POSITION_ICONS[player.position]} {player.name} · assistencia
                  </button>
                ))}
              </div>
            )}
            <button className="btn btn-outline" onClick={() => setGoalFlow(null)}>Cancelar</button>
          </div>
        </div>
      )}

      {showChampionModal && (
        <div className="overlay" onClick={(event) => event.target === event.currentTarget && setShowChampionModal(false)}>
          <div className="modal">
            <div className="modal-title">Encerrar sessao e definir campeao</div>
            {session.teams.map((team) => (
              <button
                key={team.name}
                className="btn"
                style={{ marginBottom: 6, background: TEAM_COLORS[team.name]?.bg, color: "#fff" }}
                onClick={() => handleEndSession(team.name)}
              >
                {team.name} campeao
              </button>
            ))}
            <button className="btn btn-outline" onClick={() => setShowChampionModal(false)}>Cancelar</button>
          </div>
        </div>
      )}
    </div>
  );
}
