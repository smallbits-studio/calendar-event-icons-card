export const STYLES = `
  :host { display: block; }
  ha-card { display: block; box-sizing: border-box; height: 100%; padding: 16px; overflow: hidden; container-type: inline-size; color: var(--primary-text-color); }
  svg { --event-color: var(--c); flex: none; }
  .light svg { box-sizing: border-box; padding: 3px; border-radius: 9px; background: #2b3947; }
  button { font: inherit; color: inherit; background: rgba(127, 140, 160, .18); border: 0; cursor: pointer; }
  button:hover { background: rgba(127, 140, 160, .32); }
  button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }
  .top { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 22px; font-weight: 500; line-height: 1.25; }
  h2 small { font-size: inherit; font-weight: 300; color: var(--secondary-text-color); }
  .nav { display: flex; gap: 6px; }
  .nav button, .close { min-width: 40px; height: 40px; padding: 0 13px; border-radius: 20px; }
  .legend { display: flex; flex-wrap: wrap; gap: 6px 14px; margin-left: auto; font-size: 13px; color: var(--secondary-text-color); }
  .legend span { display: flex; align-items: center; gap: 6px; }
  .legend i { width: 10px; height: 10px; border-radius: 50%; background: var(--c); }
  .next { display: flex; align-items: center; gap: 12px; padding: 8px 14px; margin-bottom: 14px; border-radius: 14px; font-size: 14px; color: var(--secondary-text-color);
    background: linear-gradient(100deg, color-mix(in srgb, var(--c) 34%, transparent), color-mix(in srgb, var(--c) 6%, transparent)); }
  .next svg { width: 40px; height: 40px; }
  .next div { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .next b { font-size: 17px; font-weight: 500; color: var(--primary-text-color); }
  .days { display: grid; grid-template-columns: repeat(var(--columns), minmax(0, 1fr)); gap: 10px; }
  .day { box-sizing: border-box; min-width: 0; padding: 10px; border-radius: 16px; background: rgba(127, 140, 160, .08); }
  .day.weekend { background: rgba(127, 140, 160, .15); }
  .day.today { box-shadow: inset 0 0 0 1.5px var(--primary-color); background: color-mix(in srgb, var(--primary-color) 14%, transparent); }
  .date { display: flex; align-items: center; gap: 8px; font-size: 14px; line-height: 1.2; }
  .date b { font-size: 28px; line-height: 1; font-weight: 600; }
  .date span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  .date small { display: block; font-size: 12px; color: var(--secondary-text-color); }
  .event { position: relative; display: block; box-sizing: border-box; width: 100%; margin-top: 8px; padding: 8px 8px 8px 12px; border-radius: 12px; overflow: hidden; text-align: left;
    background: linear-gradient(110deg, color-mix(in srgb, var(--c) 30%, transparent), color-mix(in srgb, var(--c) 9%, transparent)); }
  .event:hover { background: color-mix(in srgb, var(--c) 36%, transparent); }
  .event::before { content: ''; position: absolute; inset: 0 auto 0 0; width: 4px; background: var(--c); }
  .event.past { opacity: .5; }
  .event.running { box-shadow: 0 0 0 1.5px var(--c); }
  .row { display: flex; align-items: center; gap: 7px; }
  .row svg { width: 32px; height: 32px; }
  .time { min-width: 0; font-size: 12px; line-height: 1.25; color: var(--secondary-text-color); }
  .name { margin-top: 4px; font-size: 14.5px; font-weight: 500; line-height: 1.25; overflow-wrap: anywhere; hyphens: auto; }
  .bar { height: 4px; margin-top: 6px; border-radius: 2px; background: rgba(127, 140, 160, .3); }
  .bar i { display: block; height: 100%; border-radius: 2px; background: var(--c); }
  .free { margin: 14px 0 6px; text-align: center; font-size: 13px; color: var(--secondary-text-color); }
  .error { margin: 12px 0 0; font-size: 13px; color: var(--error-color, #ef5350); }
  .error:empty { display: none; }
  .list { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .list .day { display: grid; grid-template-columns: 118px minmax(0, 1fr); gap: 12px; align-items: start; }
  .list .event:first-child { margin-top: 0; }
  .list .event { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 0 12px; }
  .list .name { margin: 0; font-size: 15.5px; }
  .list .row { min-width: 132px; }
  .list .bar { grid-column: 1 / -1; }
  dialog { box-sizing: border-box; width: min(440px, calc(100vw - 32px)); max-height: calc(100vh - 48px); padding: 20px; border: 0; border-radius: 18px;
    background: var(--card-background-color, #1c1c1c); color: var(--primary-text-color); box-shadow: 0 0 0 1.5px var(--c), 0 12px 40px rgba(0, 0, 0, .5); }
  dialog::backdrop { background: rgba(0, 0, 0, .55); }
  dialog .row { gap: 14px; }
  dialog .row svg { width: 60px; height: 60px; }
  dialog h3 { margin: 0; font-size: 20px; font-weight: 500; overflow-wrap: anywhere; }
  dialog p { margin: 12px 0 0; font-size: 15px; white-space: pre-line; overflow-wrap: anywhere; }
  .close { margin-top: 18px; }
  @container (max-width: 900px) { .columns { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); } }
  @container (max-width: 480px) {
    .columns { grid-template-columns: minmax(0, 1fr); }
    .legend { margin-left: 0; }
    .free { margin: 8px 0 2px; text-align: left; }
    .list .day { grid-template-columns: minmax(0, 1fr); gap: 8px; }
    .list .row { min-width: 104px; }
  }
`;
