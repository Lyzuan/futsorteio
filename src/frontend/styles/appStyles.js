export function getAppStyles(darkMode) {
  return `
    @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Roboto+Condensed:wght@500;700&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg: ${darkMode ? "#0f1720" : "#f6f8fb"};
      --surf: ${darkMode ? "#16212b" : "#ffffff"};
      --surf2: ${darkMode ? "#1d2b37" : "#eef2f6"};
      --bdr: ${darkMode ? "#29404f" : "#d7dee6"};
      --text: ${darkMode ? "#e6edf3" : "#1f2a37"};
      --text2: ${darkMode ? "#90a2b4" : "#66758a"};
      --accent: #2563eb; --green: #16a34a; --red: #dc2626; --amber: #d97706;
      --fd: 'Roboto Condensed', sans-serif; --fb: 'Manrope', sans-serif;
      --r: 10px; --rs: 7px;
      --shadow: ${darkMode ? "0 10px 24px rgba(0,0,0,.22)" : "0 8px 20px rgba(15,23,42,.06)"};
    }
    body { background: var(--bg); color: var(--text); font-family: var(--fb); min-height: 100vh; font-size: 14px; }
    .app { width: 100%; max-width: 760px; margin: 0 auto; display: flex; flex-direction: column; min-height: 100vh; }
    .topbar { background: color-mix(in srgb, var(--surf) 92%, transparent); backdrop-filter: blur(8px); border-bottom: 1px solid var(--bdr); padding: 11px 14px; display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; z-index: 100; }
    .logo { font-family: var(--fd); font-size: 19px; font-weight: 700; letter-spacing: .4px; }
    .logo span { color: var(--accent); }
    .icon-btn { background: var(--surf2); border: 1px solid var(--bdr); border-radius: 8px; padding: 6px 9px; cursor: pointer; font-size: 14px; color: var(--text2); transition: all .2s; }
    .icon-btn:hover { background: var(--accent); color: #fff; border-color: var(--accent); }
    .content { flex: 1; padding: 14px; padding-bottom: 78px; }
    .navbar { background: var(--surf); border-top: 1px solid var(--bdr); display: flex; position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); width: 100%; max-width: 760px; z-index: 100; }
    .nav-btn { flex: 1; padding: 10px 4px; border: none; background: transparent; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 2px; font-family: var(--fb); font-size: 10px; color: var(--text2); transition: color .2s; }
    .nav-btn.active { color: var(--accent); }
    .nav-icon { font-size: 18px; }
    .card { background: var(--surf); border: 1px solid var(--bdr); box-shadow: var(--shadow); border-radius: var(--r); padding: 12px 14px; margin-bottom: 10px; }
    .section-title { font-family: var(--fd); font-size: 17px; font-weight: 700; margin-bottom: 12px; letter-spacing: .2px; }
    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 7px; padding: 10px 14px; border-radius: var(--rs); font-family: var(--fb); font-size: 13px; font-weight: 600; cursor: pointer; border: none; transition: all .2s; width: 100%; }
    .btn:disabled { opacity: .4; cursor: not-allowed; }
    .btn-primary { background: var(--accent); color: #fff; }
    .btn-primary:hover:not(:disabled) { filter: brightness(1.1); }
    .btn-success { background: var(--green); color: #fff; }
    .btn-outline { background: transparent; color: var(--text); border: 1.5px solid var(--bdr); }
    .btn-outline:hover:not(:disabled) { border-color: var(--accent); color: var(--accent); }
    .btn-xs { padding: 4px 8px; font-size: 11px; width: auto; border-radius: 6px; border: 1.5px solid var(--bdr); background: var(--surf2); cursor: pointer; font-family: var(--fb); font-weight: 600; color: var(--text2); transition: all .15s; }
    .btn-xs:hover { border-color: var(--accent); color: var(--accent); }
    .form-group { margin-bottom: 12px; }
    .form-label { display: block; font-size: 11px; font-weight: 700; color: var(--text2); margin-bottom: 5px; text-transform: uppercase; letter-spacing: .5px; }
    .form-input { width: 100%; padding: 9px 11px; background: var(--surf2); border: 1.5px solid var(--bdr); border-radius: var(--rs); color: var(--text); font-family: var(--fb); font-size: 13px; outline: none; transition: border .2s; }
    .form-input:focus { border-color: var(--accent); }
    .form-error { color: var(--red); font-size: 11px; margin-top: 4px; }
    .sel-group { display: flex; gap: 7px; }
    .sel-btn { flex: 1; padding: 8px 6px; border: 1.5px solid var(--bdr); border-radius: var(--rs); background: var(--surf2); color: var(--text2); cursor: pointer; font-family: var(--fb); font-size: 12px; font-weight: 600; text-align: center; transition: all .2s; }
    .sel-btn.on { border-color: var(--accent); background: var(--accent); color: #fff; }
    .divider { height: 1px; background: var(--bdr); margin: 10px 0; }
    .chip { display: inline-flex; align-items: center; gap: 4px; padding: 2px 7px; border-radius: 20px; font-size: 10px; font-weight: 600; background: var(--surf2); color: var(--text2); }
    .empty { text-align: center; padding: 34px 18px; color: var(--text2); }
    .empty-icon { font-size: 34px; margin-bottom: 8px; }
    .stars { color: var(--amber); font-size: 11px; }
    .tab-row { display: flex; gap: 6px; margin-bottom: 12px; flex-wrap: wrap; }
    .tab { padding: 5px 11px; border-radius: 18px; font-size: 12px; font-weight: 600; cursor: pointer; border: 1.5px solid var(--bdr); background: var(--surf2); color: var(--text2); transition: all .2s; }
    .tab.on { background: var(--accent); color: #fff; border-color: var(--accent); }
    .stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }
    .stat-card { background: var(--surf2); border: 1px solid var(--bdr); border-radius: var(--rs); padding: 10px; text-align: center; }
    .stat-val { font-family: var(--fd); font-size: 22px; font-weight: 700; }
    .stat-label { font-size: 10px; color: var(--text2); margin-top: 2px; text-transform: uppercase; letter-spacing: .4px; }
    .alert { padding: 8px 11px; border-radius: var(--rs); font-size: 12px; font-weight: 500; margin-bottom: 10px; }
    .alert-info { background: ${darkMode ? "#162d47" : "#eef5ff"}; color: ${darkMode ? "#a8c9ff" : "#1d4f91"}; border: 1px solid ${darkMode ? "#254f80" : "#c7d9f2"}; }
    .alert-warn { background: ${darkMode ? "#3e2b13" : "#fff7e8"}; color: ${darkMode ? "#ffd38a" : "#8a5b12"}; border: 1px solid ${darkMode ? "#6f4a17" : "#efd4a5"}; }
    .p-row { display: flex; align-items: center; gap: 10px; padding: 10px; background: var(--surf); border: 1px solid var(--bdr); border-radius: var(--rs); margin-bottom: 6px; transition: all .15s; cursor: pointer; user-select: none; box-shadow: var(--shadow); }
    .p-row.present { border-color: var(--green); background: ${darkMode ? "#13251a" : "#f1fbf3"}; }
    .p-row.absent { opacity: .5; }
    .avatar { width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: var(--fd); font-size: 13px; font-weight: 700; flex-shrink: 0; color: #fff; }
    .p-info { flex: 1; min-width: 0; }
    .p-name { font-weight: 600; font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .p-meta { font-size: 11px; color: var(--text2); display: flex; gap: 7px; margin-top: 2px; }
    .team-card { border-radius: var(--r); overflow: hidden; margin-bottom: 8px; border: 1px solid var(--bdr); box-shadow: var(--shadow); }
    .t-hdr { padding: 9px 12px; display: flex; align-items: center; justify-content: space-between; }
    .t-name { font-family: var(--fd); font-size: 17px; font-weight: 700; color: #fff; letter-spacing: .6px; }
    .t-pill { background: rgba(255,255,255,.18); color: #fff; padding: 3px 8px; border-radius: 20px; font-size: 11px; font-weight: 700; }
    .t-win { background: rgba(255,255,255,.9); padding: 3px 8px; border-radius: 20px; font-size: 11px; font-weight: 800; }
    .t-body { padding: 8px; background: var(--surf); }
    .t-player { display: flex; align-items: center; gap: 6px; padding: 5px 7px; border-radius: 6px; margin-bottom: 3px; background: var(--surf2); font-size: 12px; }
    .scoreboard { display: flex; gap: 6px; margin-bottom: 10px; }
    .sb-col { flex: 1; border-radius: var(--rs); padding: 9px 6px; text-align: center; border: 1px solid var(--bdr); background: var(--surf2); position: relative; overflow: hidden; }
    .sb-col.playing { border-width: 2px; }
    .sb-name { font-family: var(--fd); font-size: 12px; font-weight: 700; }
    .sb-wins { font-family: var(--fd); font-size: 28px; font-weight: 700; line-height: 1.1; }
    .sb-lbl { font-size: 10px; color: var(--text2); text-transform: uppercase; letter-spacing: .4px; }
    .sb-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--green); position: absolute; top: 7px; right: 7px; }
    .vs-wrap { display: flex; align-items: center; gap: 8px; }
    .vs-side { flex: 1; border-radius: var(--rs); padding: 12px 8px; text-align: center; }
    .vs-tname { font-family: var(--fd); font-size: 15px; font-weight: 700; color: #fff; }
    .vs-score { font-family: var(--fd); font-size: 40px; font-weight: 700; color: #fff; line-height: 1; }
    .vs-wlabel { font-size: 11px; color: rgba(255,255,255,.7); margin-top: 3px; }
    .vs-sep { font-family: var(--fd); font-size: 22px; font-weight: 700; color: var(--text2); flex-shrink: 0; }
    .timer { font-family: var(--fd); font-size: 42px; font-weight: 700; text-align: center; letter-spacing: 1px; line-height: 1; }
    .queue-strip { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; }
    .q-card { flex-shrink: 0; min-width: 82px; border-radius: var(--rs); padding: 8px 9px; display: flex; flex-direction: column; align-items: center; gap: 3px; border: 1.5px solid var(--bdr); background: var(--surf2); }
    .q-pos { font-size: 10px; color: var(--text2); font-weight: 700; text-transform: uppercase; letter-spacing: .4px; }
    .q-name { font-family: var(--fd); font-size: 13px; font-weight: 700; }
    .q-wins { font-size: 10px; color: var(--text2); }
    .session-shell { display: flex; flex-direction: column; gap: 10px; }
    .session-block { background: var(--surf); border: 1px solid var(--bdr); border-radius: var(--r); box-shadow: var(--shadow); padding: 12px; }
    .session-subtitle { font-size: 11px; color: var(--text2); font-weight: 700; text-transform: uppercase; letter-spacing: .45px; margin-bottom: 8px; }
    .session-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .session-actions-compact { grid-template-columns: 1.1fr 1.1fr .9fr; }
    .match-control-actions { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; }
    .match-hero { background: var(--surf); border: 1px solid var(--bdr); border-radius: var(--r); box-shadow: var(--shadow); padding: 13px; }
    .match-hero-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
    .match-round { font-family: var(--fd); font-size: 18px; font-weight: 700; line-height: 1; }
    .match-timer { font-size: 34px; text-align: right; min-width: 112px; }
    .session-summary { display: grid; grid-template-columns: 1fr auto 1fr; gap: 8px; align-items: center; }
    .session-sep { color: var(--text2); font-family: var(--fd); font-size: 20px; font-weight: 700; }
    .session-side { border-radius: var(--rs); padding: 14px 8px; text-align: center; min-width: 0; }
    .session-side-name { font-family: var(--fd); font-size: 15px; font-weight: 700; color: #fff; }
    .session-side-score { font-family: var(--fd); font-size: 48px; font-weight: 700; line-height: .95; color: #fff; margin-top: 5px; }
    .session-side-meta { font-size: 10px; color: rgba(255,255,255,.8); }
    .match-lineups { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }
    .match-lineup { border-left: 4px solid var(--bdr); background: var(--surf2); border-radius: var(--rs); padding: 9px 10px; min-width: 0; }
    .match-lineup-title { font-family: var(--fd); font-size: 14px; font-weight: 700; margin-bottom: 7px; }
    .match-player-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(118px, 1fr)); gap: 5px; }
    .match-player { display: flex; align-items: center; gap: 6px; min-width: 0; font-size: 12px; font-weight: 600; color: var(--text); }
    .match-player span:last-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .session-timer-note { text-align: center; color: var(--text2); font-size: 11px; margin-top: 6px; }
    .event-feed { display: flex; flex-direction: column; gap: 6px; }
    .event-row { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: var(--rs); background: var(--surf2); font-size: 12px; }
    .event-main { flex: 1; display: flex; flex-direction: column; gap: 2px; }
    .event-title { font-weight: 600; color: var(--text); }
    .event-meta { font-size: 10px; color: var(--text2); }
    .ranking-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 9px; }
    .ranking-title { font-family: var(--fd); font-size: 18px; font-weight: 700; line-height: 1; }
    .ranking-count { flex-shrink: 0; border: 1px solid var(--bdr); border-radius: 999px; padding: 4px 8px; color: var(--text2); font-size: 11px; font-weight: 700; background: var(--surf2); }
    .session-ranking { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; }
    .session-rank-row { display: flex; align-items: center; gap: 9px; border: 1.5px solid var(--bdr); border-radius: var(--rs); background: var(--surf2); padding: 9px 10px; min-width: 0; }
    .session-rank-row.leader { background: color-mix(in srgb, var(--surf2) 76%, #f59e0b 24%); }
    .session-rank-main { flex: 1; min-width: 0; }
    .session-rank-name { font-family: var(--fd); font-size: 15px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .session-rank-meta { color: var(--text2); font-size: 10px; margin-top: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .session-rank-score { display: flex; flex-direction: column; align-items: flex-end; gap: 1px; color: var(--text2); font-size: 10px; text-transform: uppercase; letter-spacing: .3px; }
    .session-rank-score strong { font-family: var(--fd); font-size: 24px; line-height: .9; color: var(--text); }
    .live-teams { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .drawn-teams-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 12px; }
    .drawn-team-item .team-card { margin-bottom: 0; }
    .drawn-team-order { font-size: 11px; color: var(--text2); font-weight: 700; text-transform: uppercase; letter-spacing: .4px; margin-bottom: 5px; }
    .tie-draw-teams { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px; }
    .tie-draw-team { border: 1.5px solid var(--bdr); border-radius: var(--rs); background: var(--surf2); padding: 10px; text-align: center; font-family: var(--fd); font-size: 16px; font-weight: 700; cursor: pointer; transition: all .15s; }
    .tie-draw-team.selected { background: color-mix(in srgb, var(--surf2) 72%, var(--accent) 28%); box-shadow: inset 0 0 0 1px var(--accent); }
    .tie-draw-result { border: 1px solid var(--bdr); border-radius: var(--rs); background: var(--surf2); padding: 10px; margin-bottom: 10px; font-size: 13px; line-height: 1.7; }
    .modal-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .overlay { position: fixed; inset: 0; background: rgba(0,0,0,.6); display: flex; align-items: center; justify-content: center; z-index: 200; padding: 16px; }
    .modal { background: var(--surf); border-radius: var(--r); padding: 18px; width: 100%; max-width: 380px; max-height: 80vh; overflow-y: auto; box-shadow: var(--shadow); }
    .modal-title { font-family: var(--fd); font-size: 17px; font-weight: 700; margin-bottom: 12px; }
    .hist-card { border: 1px solid var(--bdr); border-radius: var(--rs); padding: 11px; margin-bottom: 8px; background: var(--surf); box-shadow: var(--shadow); }
    .hist-tag { padding: 3px 9px; border-radius: 20px; font-size: 11px; font-weight: 700; color: #fff; }
    .rank-row { display: flex; align-items: center; gap: 9px; padding: 10px 11px; background: var(--surf); border: 1px solid var(--bdr); border-radius: var(--rs); margin-bottom: 6px; box-shadow: var(--shadow); }
    .rank-num { font-family: var(--fd); font-size: 18px; font-weight: 700; width: 26px; color: var(--text2); }
    .rank-num.gold { color: #F59E0B; }
    .rank-num.silver { color: #94A3B8; }
    .rank-num.bronze { color: #CD7F32; }
    @media (max-width: 380px) {
      .session-actions { grid-template-columns: 1fr; }
      .match-control-actions { grid-template-columns: 1fr; }
      .live-teams { grid-template-columns: 1fr; }
      .match-lineups { grid-template-columns: 1fr; }
      .session-ranking { grid-template-columns: 1fr; }
      .modal-actions { grid-template-columns: 1fr; }
      .session-summary { grid-template-columns: 1fr; }
      .match-hero-top { align-items: stretch; flex-direction: column; }
      .match-timer { text-align: left; min-width: 0; }
      .session-sep { display: none; }
    }
  `;
}
