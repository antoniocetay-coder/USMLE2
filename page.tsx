:root {
  --canvas: #f3f0e8;
  --surface: #fbfaf6;
  --ink: #17211d;
  --muted: #6c756f;
  --forest: #183c32;
  --forest-2: #285347;
  --gold: #e8b86d;
  --line: #dcd9d0;
}

* { box-sizing: border-box; }
html, body { margin: 0; min-height: 100%; background: var(--canvas); color: var(--ink); }
body, button { font-family: "DM Sans", sans-serif; }
button { color: inherit; }
.app-shell { min-height: 100vh; display: grid; grid-template-columns: 232px 1fr; }
.sidebar { position: sticky; top: 0; height: 100vh; padding: 28px 20px 22px; background: #efede5; border-right: 1px solid var(--line); display: flex; flex-direction: column; }
.brand { display: flex; align-items: center; gap: 11px; margin: 0 8px 38px; }
.brand > span { display: grid; place-items: center; width: 31px; height: 31px; border-radius: 50%; background: var(--forest); color: white; font-family: "Newsreader", serif; font-size: 19px; }
.brand strong { font-weight: 600; letter-spacing: -.02em; }
.sidebar nav { display: grid; gap: 6px; }
.nav-item { appearance: none; border: 0; background: transparent; width: 100%; padding: 11px 12px; border-radius: 9px; display: flex; align-items: center; gap: 12px; color: #69716d; font-size: 14px; text-align: left; cursor: pointer; }
.nav-item:hover, .nav-item.active { background: #e2e4db; color: var(--forest); }
.nav-item.active { font-weight: 600; }
.settings { margin-top: auto; }
.workspace { min-width: 0; }
.topbar { height: 74px; padding: 0 42px; display: flex; align-items: center; justify-content: flex-end; border-bottom: 1px solid var(--line); }
.mobile-brand { display: none; font-weight: 600; }
.step-label { font-size: 11px; letter-spacing: .14em; border: 1px solid #c8cbc3; border-radius: 20px; padding: 7px 12px; }
.content { width: min(920px, calc(100% - 64px)); margin: 0 auto; padding: 62px 0 80px; }
.eyebrow, .card-kicker { color: #517266; font-size: 11px; font-weight: 600; letter-spacing: .14em; margin: 0 0 14px; }
h1 { font-family: "Newsreader", Georgia, serif; font-weight: 500; font-size: clamp(44px, 6vw, 70px); line-height: .98; letter-spacing: -.045em; margin: 0; }
.summary { color: var(--muted); margin: 18px 0 34px; }
.session-card { background: var(--forest); color: white; border-radius: 20px; padding: 30px; box-shadow: 0 18px 50px rgba(31, 49, 42, .12); }
.session-copy h2 { font-family: "Newsreader", Georgia, serif; font-size: 32px; font-weight: 500; margin: 0 0 7px; }
.session-copy > p:last-child { color: #b9c9c3; margin: 0; max-width: 540px; }
.session-card .card-kicker { color: #a9c5bb; }
.mode-switch { display: flex; gap: 7px; margin: 24px 0 26px; overflow-x: auto; }
.mode-switch button { flex: 0 0 auto; border: 1px solid #4b6c61; background: transparent; color: #bcd0c9; border-radius: 999px; padding: 8px 13px; cursor: pointer; font-size: 12px; }
.mode-switch button.selected { background: white; border-color: white; color: var(--forest); font-weight: 600; }
.progress-row { display: flex; justify-content: space-between; color: #c9d6d1; font-size: 12px; }
.progress-track { height: 5px; background: #47675d; border-radius: 10px; margin: 9px 0 24px; overflow: hidden; }
.progress-track div { width: 42%; height: 100%; background: var(--gold); border-radius: inherit; }
.start-button { width: 100%; border: 0; border-radius: 11px; padding: 13px 18px; background: var(--gold); color: #17211d; display: flex; align-items: center; justify-content: center; gap: 9px; font-weight: 600; cursor: pointer; }
.start-button:hover { background: #f0c784; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 18px 0; }
.stats > div { background: rgba(255,255,255,.62); border: 1px solid var(--line); border-radius: 13px; padding: 18px; display: grid; gap: 4px; }
.stats span, .stats small { color: var(--muted); font-size: 12px; }
.stats strong { font-family: "Newsreader", Georgia, serif; font-size: 29px; font-weight: 500; }
.weak-focus { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 24px 4px; border-top: 1px solid var(--line); }
.weak-focus h3 { font-family: "Newsreader", Georgia, serif; font-size: 25px; font-weight: 500; margin: 0 0 4px; }
.weak-focus p:last-child { margin: 0; color: var(--muted); font-size: 13px; }
.weak-focus button { background: transparent; border: 1px solid #aeb5ae; border-radius: 9px; padding: 10px 14px; cursor: pointer; white-space: nowrap; }
.mobile-nav { display: none; }

@media (max-width: 760px) {
  .app-shell { display: block; padding-bottom: 76px; }
  .sidebar { display: none; }
  .topbar { height: 60px; padding: 0 20px; justify-content: space-between; }
  .mobile-brand { display: block; }
  .content { width: auto; margin: 0; padding: 38px 18px 48px; }
  h1 { font-size: 45px; }
  .summary { font-size: 13px; margin-bottom: 26px; }
  .session-card { border-radius: 17px; padding: 23px 20px; }
  .session-copy h2 { font-size: 28px; }
  .stats { grid-template-columns: 1fr 1fr; }
  .stats > div:last-child { grid-column: 1 / -1; }
  .weak-focus { align-items: flex-start; flex-direction: column; }
  .mobile-nav { position: fixed; z-index: 10; left: 0; right: 0; bottom: 0; height: 70px; background: rgba(251,250,246,.96); backdrop-filter: blur(14px); border-top: 1px solid var(--line); display: grid; grid-template-columns: repeat(4, 1fr); }
  .mobile-nav button { border: 0; background: transparent; color: #7b827e; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-size: 10px; }
  .mobile-nav button.active { color: var(--forest); font-weight: 600; }
}
