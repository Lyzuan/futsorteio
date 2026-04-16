export function getAppStyles(darkMode) {
  return `
    @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=Barlow:wght@400;500;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg: ${darkMode ? "#0e0e14" : "#f0f0f6"};
      --surf: ${darkMode ? "#18181f" : "#ffffff"};
      --surf2: ${darkMode ? "#222230" : "#f4f4f9"};
      --bdr: ${darkMode ? "#2a2a3a" : "#e0e0ec"};
      --text: ${darkMode ? "#e8e8f2" : "#18182a"};
      --text2: ${darkMode ? "#7777aa" : "#66668a"};
      --accent: #3B82F6; --green: #10B981; --red: #EF4444; --amber: #F59E0B;
      --fd: 'Barlow Condensed', sans-serif; --fb: 'Barlow', sans-serif;
      --r: 12px; --rs: 8px;
    }
    body { background: var(--bg); color: var(--text); font-family: var(--fb); min-height: 100vh; }
    .app { max-width: 480px; margin: 0 auto; display: flex; flex-direction: column; min-height: 100vh; }
    .topbar { background: var(--surf); border-bottom: 1px solid var(--bdr); padding: 13px 16px; display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; z-index: 100; }
    .logo { font-family: var(--fd); font-size: 22px; font-weight: 900; letter-spacing: 1px; }
    .logo span { color: var(--accent); }
    .icon-btn { background: var(--surf2); border: 1px solid var(--bdr); border-radius: 8px; padding: 6px 10px; cursor: pointer; font-size: 16px; color: var(--text2); transition: all .2s; }
    .icon-btn:hover { background: var(--accent); color: #fff; border-color: var(--accent); }
    .content { flex: 1; padding: 16px; padding-bottom: 84px; }
    .navbar { background: var(--surf); border-top: 1px solid var(--bdr); display: flex; position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); width: 100%; max-width: 480px; z-index: 100; }
    .nav-btn { flex: 1; padding: 11px 4px; border: none; background: transparent; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 2px; font-family: var(--fb); font-size: 11px; color: var(--text2); transition: color .2s; }
    .nav-btn.active { color: var(--accent); }
    .nav-icon { font-size: 20px; }
    .card { background: var(--surf); border: 1px solid var(--bdr); border-radius: var(--r); padding: 14px 16px; margin-bottom: 12px; }
    .section-title { font-family: var(--fd); font-size: 20px; font-weight: 800; margin-bottom: 14px; letter-spacing: .3px; }
    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 12px 18px; border-radius: var(--rs); font-family: var(--fb); font-size: 15px; font-weight: 600; cursor: pointer; border: none; transition: all .2s; width: 100%; }
    .btn:disabled { opacity: .4; cursor: not-allowed; }
    .btn-primary { background: var(--accent); color: #fff; }
    .btn-primary:hover:not(:disabled) { filter: brightness(1.1); }
    .btn-success { background: var(--green); color: #fff; }
    .btn-outline { background: transparent; color: var(--text); border: 1.5px solid var(--bdr); }
    .btn-outline:hover:not(:disabled) { border-color: var(--accent); color: var(--accent); }
    .btn-xs { padding: 4px 9px; font-size: 12px; width: auto; border-radius: 6px; border: 1.5px solid var(--bdr); background: var(--surf2); cursor: pointer; font-family: var(--fb); font-weight: 600; color: var(--text2); transition: all .15s; }
    .btn-xs:hover { border-color: var(--accent); color: var(--accent); }
    .form-group { margin-bottom: 13px; }
    .form-label { display: block; font-size: 12px; font-weight: 600; color: var(--text2); margin-bottom: 5px; text-transform: uppercase; letter-spacing: .5px; }
    .form-input { width: 100%; padding: 10px 12px; background: var(--surf2); border: 1.5px solid var(--bdr); border-radius: var(--rs); color: var(--text); font-family: var(--fb); font-size: 15px; outline: none; transition: border .2s; }
    .form-input:focus { border-color: var(--accent); }
    .form-error { color: var(--red); font-size: 12px; margin-top: 4px; }
    .sel-group { display: flex; gap: 7px; }
    .sel-btn { flex: 1; padding: 9px 6px; border: 1.5px solid var(--bdr); border-radius: var(--rs); background: var(--surf2); color: var(--text2); cursor: pointer; font-family: var(--fb); font-size: 13px; font-weight: 600; text-align: center; transition: all .2s; }
    .sel-btn.on { border-color: var(--accent); background: var(--accent); color: #fff; }
    .divider { height: 1px; background: var(--bdr); margin: 12px 0; }
    .chip { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 20px; font-size: 11px; font-weight: 600; background: var(--surf2); color: var(--text2); }
    .empty { text-align: center; padding: 40px 20px; color: var(--text2); }
    .empty-icon { font-size: 42px; margin-bottom: 10px; }
    .stars { color: var(--amber); font-size: 12px; }
    .tab-row { display: flex; gap: 6px; margin-bottom: 14px; flex-wrap: wrap; }
    .tab { padding: 6px 13px; border-radius: 20px; font-size: 13px; font-weight: 600; cursor: pointer; border: 1.5px solid var(--bdr); background: var(--surf2); color: var(--text2); transition: all .2s; }
    .tab.on { background: var(--accent); color: #fff; border-color: var(--accent); }
    .stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; }
    .stat-card { background: var(--surf2); border-radius: var(--rs); padding: 12px; text-align: center; }
    .stat-val { font-family: var(--fd); font-size: 26px; font-weight: 900; }
    .stat-label { font-size: 11px; color: var(--text2); margin-top: 2px; text-transform: uppercase; letter-spacing: .4px; }
    .alert { padding: 9px 13px; border-radius: var(--rs); font-size: 13px; font-weight: 500; margin-bottom: 11px; }
    .alert-info { background: ${darkMode ? "#1e3a5f" : "#EFF6FF"}; color: ${darkMode ? "#93c5fd" : "#1D4ED8"}; border: 1px solid ${darkMode ? "#1d4ed8" : "#BFDBFE"}; }
    .alert-warn { background: ${darkMode ? "#451a03" : "#FFFBEB"}; color: ${darkMode ? "#fcd34d" : "#92400E"}; border: 1px solid ${darkMode ? "#92400e" : "#FDE68A"}; }
    .p-row { display: flex; align-items: center; gap: 10px; padding: 11px; background: var(--surf); border: 1px solid var(--bdr); border-radius: var(--rs); margin-bottom: 7px; transition: all .15s; cursor: pointer; user-select: none; }
    .p-row.present { border-color: var(--green); background: ${darkMode ? "#0a2318" : "#f0fdf8"}; }
    .p-row.absent { opacity: .5; }
    .avatar { width: 38px; height: 38px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: var(--fd); font-size: 15px; font-weight: 800; flex-shrink: 0; color: #fff; }
    .p-info { flex: 1; min-width: 0; }
    .p-name { font-weight: 600; font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .p-meta { font-size: 12px; color: var(--text2); display: flex; gap: 8px; margin-top: 2px; }
    .team-card { border-radius: var(--r); overflow: hidden; margin-bottom: 10px; border: 1px solid var(--bdr); }
    .t-hdr { padding: 10px 14px; display: flex; align-items: center; justify-content: space-between; }
    .t-name { font-family: var(--fd); font-size: 20px; font-weight: 900; color: #fff; letter-spacing: 1px; }
    .t-pill { background: rgba(255,255,255,.22); color: #fff; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 700; }
    .t-win { background: rgba(255,255,255,.9); padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 800; }
    .t-body { padding: 10px; background: var(--surf); }
    .t-player { display: flex; align-items: center; gap: 7px; padding: 5px 7px; border-radius: 6px; margin-bottom: 3px; background: var(--surf2); font-size: 13px; }
    .scoreboard { display: flex; gap: 6px; margin-bottom: 12px; }
    .sb-col { flex: 1; border-radius: var(--rs); padding: 10px 6px; text-align: center; border: 1px solid var(--bdr); background: var(--surf2); position: relative; overflow: hidden; }
    .sb-col.playing { border-width: 2px; }
    .sb-name { font-family: var(--fd); font-size: 14px; font-weight: 800; }
    .sb-wins { font-family: var(--fd); font-size: 34px; font-weight: 900; line-height: 1.1; }
    .sb-lbl { font-size: 10px; color: var(--text2); text-transform: uppercase; letter-spacing: .4px; }
    .sb-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--green); position: absolute; top: 7px; right: 7px; }
    .vs-wrap { display: flex; align-items: center; gap: 8px; }
    .vs-side { flex: 1; border-radius: var(--rs); padding: 14px 8px; text-align: center; }
    .vs-tname { font-family: var(--fd); font-size: 18px; font-weight: 900; color: #fff; }
    .vs-score { font-family: var(--fd); font-size: 50px; font-weight: 900; color: #fff; line-height: 1; }
    .vs-wlabel { font-size: 11px; color: rgba(255,255,255,.7); margin-top: 3px; }
    .vs-sep { font-family: var(--fd); font-size: 26px; font-weight: 800; color: var(--text2); flex-shrink: 0; }
    .timer { font-family: var(--fd); font-size: 54px; font-weight: 900; text-align: center; letter-spacing: 2px; line-height: 1; }
    .queue-strip { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; }
    .q-card { flex-shrink: 0; min-width: 88px; border-radius: var(--rs); padding: 8px 10px; display: flex; flex-direction: column; align-items: center; gap: 3px; border: 1.5px solid var(--bdr); background: var(--surf2); }
    .q-pos { font-size: 10px; color: var(--text2); font-weight: 700; text-transform: uppercase; letter-spacing: .4px; }
    .q-name { font-family: var(--fd); font-size: 15px; font-weight: 900; }
    .q-wins { font-size: 11px; color: var(--text2); }
    .overlay { position: fixed; inset: 0; background: rgba(0,0,0,.6); display: flex; align-items: center; justify-content: center; z-index: 200; padding: 16px; }
    .modal { background: var(--surf); border-radius: var(--r); padding: 20px; width: 100%; max-width: 400px; max-height: 80vh; overflow-y: auto; }
    .modal-title { font-family: var(--fd); font-size: 20px; font-weight: 800; margin-bottom: 14px; }
    .hist-card { border: 1px solid var(--bdr); border-radius: var(--rs); padding: 12px; margin-bottom: 9px; background: var(--surf); }
    .hist-tag { padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 700; color: #fff; }
    .rank-row { display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: var(--surf); border: 1px solid var(--bdr); border-radius: var(--rs); margin-bottom: 6px; }
    .rank-num { font-family: var(--fd); font-size: 20px; font-weight: 900; width: 28px; color: var(--text2); }
    .rank-num.gold { color: #F59E0B; }
    .rank-num.silver { color: #94A3B8; }
    .rank-num.bronze { color: #CD7F32; }
  `;
}
