import React, { useEffect, useMemo, useRef, useState } from "react";

import { GOALS_TO_WIN_MATCH, MAX_MATCH_DURATION_MS, POSITION_ICONS, TEAM_COLORS } from "../../backend/constants.js";
import { closeSession, createMatch, finishCurrentMatch, registerGoalWithAssist } from "../../backend/sessionService.js";
import { formatDuration } from "../../backend/statisticsService.js";
import { TeamCard } from "../components/TeamCard.jsx";
import { useAppContext } from "../context/AppContext.jsx";

export function SessionPage() {
  const { state, dispatch } = useAppContext();
  const session = state.session;
  const match = session?.currentMatch;

  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [goalFlow, setGoalFlow] = useState(null);
  const [tieQueueDraw, setTieQueueDraw] = useState(null);
  const [showTeamsModal, setShowTeamsModal] = useState(false);
  const [showChampionModal, setShowChampionModal] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    setElapsed(match?.elapsed ?? 0);
    setRunning(false);
  }, [match?.id, match?.elapsed]);

  useEffect(() => {
    setTieQueueDraw(null);
  }, [session?.pendingTieQueueDraw?.id]);

  useEffect(() => {
    if (running && elapsed < MAX_MATCH_DURATION_MS) {
      intervalRef.current = setInterval(() => {
        setElapsed((current) => {
          if (current >= MAX_MATCH_DURATION_MS) {
            setRunning(false);
            clearInterval(intervalRef.current);
            return MAX_MATCH_DURATION_MS;
          }

          return current + 50;
        });
      }, 50);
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

  const sessionRanking = useMemo(() => {
    if (!session) {
      return [];
    }

    return [...session.teams]
      .map((team) => ({
        ...team,
        wins: session.wins?.[team.name] ?? 0,
      }))
      .sort((left, right) => right.wins - left.wins || left.name.localeCompare(right.name));
  }, [session]);

  if (!session || !match) {
    return null;
  }

  const firstTeamColor = TEAM_COLORS[match.teamA.name]?.bg || "#555";
  const secondTeamColor = TEAM_COLORS[match.teamB.name]?.bg || "#777";
  const orderedTeams = session.queue
    .map((teamName) => session.teams.find((team) => team.name === teamName))
    .filter(Boolean);
  const pendingTieQueueDraw = session.pendingTieQueueDraw ?? null;
  const pendingTieOrder = tieQueueDraw?.order ?? null;
  const isPendingTieQueueDraw = Boolean(pendingTieQueueDraw);

  function handleRegisterGoal(teamName, scorerId, assistPlayerId = null) {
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

  function handleFinishMatch(winner, options = {}) {
    const result = finishCurrentMatch(
      {
        ...session,
        currentMatch: {
          ...match,
          elapsed,
        },
      },
      winner,
      elapsed,
      options,
    );

    setRunning(false);
    setTieQueueDraw(null);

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
  }

  function handleSetTieQueueLeader(teamName) {
    if (!pendingTieQueueDraw) {
      return;
    }

    const otherTeamName = pendingTieQueueDraw.teams.find((candidate) => candidate !== teamName);

    setTieQueueDraw({
      order: [teamName, otherTeamName].filter(Boolean),
    });
  }

  function handleConfirmTieQueueOrder() {
    if (!pendingTieQueueDraw || !pendingTieOrder) {
      return;
    }

    const nextQueue = [...new Set([...session.queue.filter((teamName) => !pendingTieOrder.includes(teamName)), ...pendingTieOrder])];

    dispatch({
      type: "UPDATE_SESSION",
      payload: {
        ...session,
        queue: nextQueue,
        currentMatch:
          match.teamA.name === nextQueue[0] && match.teamB.name === nextQueue[1]
            ? match
            : createMatch(session.teams, nextQueue[0], nextQueue[1]),
        pendingTieQueueDraw: null,
      },
    });
    setTieQueueDraw(null);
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
    <div className="session-shell">
      <div className="match-hero">
        <div className="match-hero-top">
          <div>
            <div className="session-subtitle">Confronto atual</div>
            <div className="match-round">{session.matches.length + 1}a partida</div>
          </div>
          <div className="timer match-timer" style={{ color: elapsed >= MAX_MATCH_DURATION_MS ? "var(--red)" : "var(--accent)" }}>
            {formatDuration(elapsed)}
          </div>
        </div>

        <div className="session-summary">
          <div className="session-side" style={{ background: firstTeamColor }}>
            <div className="session-side-name">{match.teamA.name}</div>
            <div className="session-side-score">{match.scores[match.teamA.name] || 0}</div>
          </div>
          <div className="session-sep">x</div>
          <div className="session-side" style={{ background: secondTeamColor }}>
            <div className="session-side-name">{match.teamB.name}</div>
            <div className="session-side-score">{match.scores[match.teamB.name] || 0}</div>
          </div>
        </div>

        <div className="match-lineups">
          {[match.teamA, match.teamB].map((team) => (
            <div key={team.name} className="match-lineup" style={{ borderColor: TEAM_COLORS[team.name]?.bg }}>
              <div className="match-lineup-title" style={{ color: TEAM_COLORS[team.name]?.bg }}>{team.name}</div>
              <div className="match-player-list">
                {team.players.map((player) => (
                  <div key={player.id} className="match-player">
                    <span>{POSITION_ICONS[player.position]}</span>
                    <span>{player.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="session-timer-note">Partida encerra automaticamente com {GOALS_TO_WIN_MATCH} gols.</div>

        {elapsed >= MAX_MATCH_DURATION_MS && (
          <div style={{ color: "var(--red)", textAlign: "center", fontWeight: 600, fontSize: 12, marginTop: 6 }}>
            Tempo encerrado
          </div>
        )}

        <div className="match-control-actions" style={{ marginTop: 10 }}>
          <button className="btn btn-primary" disabled={elapsed >= MAX_MATCH_DURATION_MS || isPendingTieQueueDraw} onClick={() => setRunning((current) => !current)}>
            {running ? "Pausar" : "Iniciar"}
          </button>
          <button className="btn btn-outline" onClick={() => { setRunning(false); setElapsed(0); }}>
            Reiniciar
          </button>
          <button className="btn btn-outline" onClick={() => handleFinishMatch("Empate", { deferQueueDraw: true })}>
            Empate
          </button>
        </div>
      </div>

      <div className="session-actions session-actions-compact">
        <button className="btn btn-outline" onClick={() => setGoalFlow({})}>
          Registrar gol
        </button>
        <button className="btn btn-outline" onClick={() => setShowTeamsModal(true)}>
          Ver times sorteados
        </button>
        <button className="btn btn-outline" onClick={() => setShowChampionModal(true)}>
          Encerrar sessao
        </button>
      </div>

      <div className="session-block">
        <div className="ranking-header">
          <div>
            <div className="session-subtitle">Ranking da sessao</div>
            <div className="ranking-title">Quem esta vencendo o racha</div>
          </div>
          <div className="ranking-count">{session.matches.length} partida{session.matches.length === 1 ? "" : "s"}</div>
        </div>
        <div className="session-ranking">
          {sessionRanking.map((team, index) => {
            const isLeader = index === 0 && team.wins > 0;
            const isPlaying = team.name === match.teamA.name || team.name === match.teamB.name;

            return (
              <div
                key={team.name}
                className={`session-rank-row ${isLeader ? "leader" : ""}`}
                style={{ borderColor: isLeader ? TEAM_COLORS[team.name]?.bg : "var(--bdr)" }}
              >
                <div className={`rank-num ${index === 0 ? "gold" : index === 1 ? "silver" : index === 2 ? "bronze" : ""}`}>
                  {index + 1}o
                </div>
                <div className="session-rank-main">
                  <div className="session-rank-name" style={{ color: TEAM_COLORS[team.name]?.bg || "var(--text)" }}>
                    {team.name}
                  </div>
                  <div className="session-rank-meta">
                    {isPlaying ? "Em campo agora" : "Na fila"} · {team.players.length} jogadores
                  </div>
                </div>
                <div className="session-rank-score">
                  <strong>{team.wins}</strong>
                  <span>vitoria{team.wins === 1 ? "" : "s"}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {match.goals.length > 0 && (
        <div className="session-block">
          <div className="session-subtitle">Eventos da partida</div>
          <div className="event-feed">
            {match.goals.map((goal, index) => {
              const player = allPlayers.find((candidate) => candidate.id === goal.playerId);
              const assistPlayer = allPlayers.find((candidate) => candidate.id === goal.assistPlayerId);

              return (
                <div key={`${goal.playerId}-${goal.time}-${index}`} className="event-row">
                  <span>Gol</span>
                  <div className="event-main">
                    <span className="event-title">{player?.name ?? "Sem registro"}</span>
                    <span className="event-meta">
                      {assistPlayer ? `AST ${assistPlayer.name} · ` : "Sem assistencia · "}
                      {goal.teamName}
                    </span>
                  </div>
                  <span style={{ color: "var(--text2)" }}>{formatDuration(goal.time)}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {goalFlow && (
        <div className="overlay" onClick={(event) => event.target === event.currentTarget && setGoalFlow(null)}>
          <div className="modal">
            <div className="modal-title">Registrar gol</div>
            {!goalFlow.teamName && [match.teamA, match.teamB].map((team) => (
              <div key={team.name} style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: TEAM_COLORS[team.name]?.bg, marginBottom: 6 }}>{team.name}</div>
                <button
                  className="btn btn-primary"
                  style={{ marginBottom: 6, justifyContent: "flex-start", background: TEAM_COLORS[team.name]?.bg }}
                  onClick={() => handleRegisterGoal(team.name, null, null)}
                >
                  Gol para {team.name} sem registro
                </button>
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
                  Assistencia opcional para {goalFlow.teamName}
                </div>
                <button
                  className="btn btn-outline"
                  style={{ marginBottom: 8, justifyContent: "flex-start" }}
                  onClick={() => handleRegisterGoal(goalFlow.teamName, goalFlow.scorerId, null)}
                >
                  Seguir sem assistencia
                </button>
                {allPlayers
                  .filter((player) => player.teamName === goalFlow.teamName && player.id !== goalFlow.scorerId)
                  .map((player) => (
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

      {pendingTieQueueDraw && (
        <div className="overlay">
          <div className="modal">
            <div className="modal-title">Empate: ordem da fila</div>
            <div className="session-subtitle">Definir proximo da fila</div>
            <div className="tie-draw-teams">
              {pendingTieQueueDraw.teams.map((teamName) => (
                <button
                  key={teamName}
                  className={`tie-draw-team ${pendingTieOrder?.[0] === teamName ? "selected" : ""}`}
                  style={{ borderColor: TEAM_COLORS[teamName]?.bg }}
                  onClick={() => handleSetTieQueueLeader(teamName)}
                >
                  <span style={{ color: TEAM_COLORS[teamName]?.bg }}>{teamName}</span>
                </button>
              ))}
            </div>

            {pendingTieOrder ? (
              <div className="tie-draw-result">
                <div className="session-subtitle">Ordem dos times que saem</div>
                <div>
                  1o da fila: <strong style={{ color: TEAM_COLORS[pendingTieOrder[0]]?.bg }}>{pendingTieOrder[0]}</strong>
                </div>
                <div>
                  2o da fila: <strong style={{ color: TEAM_COLORS[pendingTieOrder[1]]?.bg }}>{pendingTieOrder[1]}</strong>
                </div>
              </div>
            ) : (
              <div className="alert alert-info" style={{ fontSize: 12 }}>
                Os jogadores fazem o par ou impar. Selecione aqui quem ficou como proximo da fila.
              </div>
            )}

            <div className="modal-actions">
              <button
                className="btn btn-success"
                disabled={!pendingTieOrder}
                onClick={handleConfirmTieQueueOrder}
              >
                Confirmar fila
              </button>
            </div>
          </div>
        </div>
      )}

      {showTeamsModal && (
        <div className="overlay" onClick={(event) => event.target === event.currentTarget && setShowTeamsModal(false)}>
          <div className="modal">
            <div className="modal-title">Times sorteados</div>
            <div className="session-subtitle">Ordem da sessao</div>
            <div className="drawn-teams-list">
              {orderedTeams.map((team, index) => (
                <div key={team.name} className="drawn-team-item">
                  <div className="drawn-team-order">{index < 2 ? "Em campo" : `${index - 1}o da fila`}</div>
                  <TeamCard team={team} showPlayers />
                </div>
              ))}
            </div>
            <button className="btn btn-outline" onClick={() => setShowTeamsModal(false)}>Fechar</button>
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
