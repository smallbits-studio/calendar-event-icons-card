/* calendar-event-icons-card 1.0.0, MIT license, https://github.com/smallbits-studio/calendar-event-icons-card */
(() => {
const icons = (globalThis => {
/* calendar-event-icons 0.1.0, MIT license */
(() => {
const modules = {};
modules['src/icons/basics.js'] = (() => {
/* Drawings in a 48x48 box. Classes such as "tilt" or "glow" are the movements from ../styles.js; --event-color is the calendar colour. */
const main = {
  cake: `<path d="M8 27 h32 v14 h-32 Z" fill="#f8bbd0"/><path d="M8 27 q4 7 8 0 q4 7 8 0 q4 7 8 0 q4 7 8 0 v-4 h-32 Z" fill="#fff"/>
    <path d="M16 23 V14 M24 23 V12 M32 23 V14" stroke="#4fc3f7" stroke-width="3"/><g class="flame"><circle cx="16" cy="10.5" r="2.5"/><circle cx="24" cy="8" r="2.5"/><circle cx="32" cy="10.5" r="2.5"/></g><path d="M5 42 H43" stroke="#b0bec5" stroke-width="3"/>`,
  bin: `<g class="lid"><path d="M10 14 H38 M20 14 V9 H28 V14" stroke="#80cbc4" stroke-width="3.5"/></g><path d="M13 18 H35 L33 42 H15 Z" fill="#26a69a"/><path d="M20 23 V37 M28 23 V37" stroke="#b2dfdb" stroke-width="2.5"/>`,
  health: `<path d="M24 41 C8 30 5 21 9 14 C13 8 21 9 24 16 C27 9 35 8 39 14 C43 21 40 30 24 41 Z" fill="#ef5350"/><path class="pulse" pathLength="100" d="M7 25 H17 L21 17 L27 33 L31 25 H41" stroke="#fff" stroke-width="2.8"/>`,
  scissors: `<g class="snip"><path d="M14 8 L30 33" stroke="#cfd8dc" stroke-width="4"/><circle cx="33" cy="37" r="5" stroke="#ff8a65" stroke-width="3.5"/></g><g class="snip b"><path d="M34 8 L18 33" stroke="#eceff1" stroke-width="4"/><circle cx="15" cy="37" r="5" stroke="#ff8a65" stroke-width="3.5"/></g><circle cx="24" cy="23.5" r="2" fill="#546e7a"/>`,
  exam: `<path d="M9 6 H33 V42 H9 Z" fill="#eceff1"/><path d="M14 14 H28 M14 21 H28 M14 28 H22" stroke="#90a4ae" stroke-width="2.5"/><g class="write"><path d="M23 35 L37 17 L42 21 L28 39 L22 41 Z" fill="#ffca28"/><path d="M37 17 L42 21 L44 18 L39 14 Z" fill="#ef5350"/></g>`,
  theater: `<path d="M5 12 q9 5 19 0 v13 q-1 12 -10 14 q-9 -4 -9 -14 Z" fill="#ffca28"/><path d="M10 20 h3 M17 20 h3 M10 28 q5 5 9 0" stroke="#5d4037" stroke-width="2.5"/><g class="tilt"><path d="M25 17 q9 5 18 0 v12 q-1 11 -9 13 q-9 -4 -9 -13 Z" fill="#7e57c2"/><path d="M29 25 h3 M36 25 h3 M30 35 q4 -5 8 0" stroke="#fff" stroke-width="2.5"/></g>`,
  music: `<g class="tilt"><path d="M18 35 V11 L38 7 V31" stroke="#ba68c8" stroke-width="4"/><ellipse cx="13.5" cy="36" rx="6" ry="4.5" fill="#ce93d8"/><ellipse cx="33.5" cy="32" rx="6" ry="4.5" fill="#ce93d8"/></g>`,
  ball: `<path d="M5 43 H43" stroke="#66bb6a" stroke-width="3"/><circle cx="12" cy="17" r="4.8" fill="#ffcc9c"/><path d="M12 25 V31" stroke="#42a5f5" stroke-width="7"/><path d="M11 34 L7 42 M13 34 L18 42" stroke="#1e88e5" stroke-width="4"/><path d="M13 25 L22 17" stroke="#ffcc9c" stroke-width="3.6"/><g class="bounce small"><circle cx="34" cy="14" r="10" fill="#ef5350"/><path d="M25 11 Q34 17 43 11 M25.5 18 Q34 23 42.5 18" stroke="#fff" stroke-width="2.4"/></g><path class="glow" d="M24 27 L29 25 M27 32 L33 28" stroke="#ffd54f" stroke-width="2.6"/>`,
  tree: `<path d="M21 38 h6 v6 h-6 Z" fill="#8d6e63"/><path d="M24 7 L34 20 H29 L38 31 H33 L41 39 H7 L15 31 H10 L19 20 H14 Z" fill="#43a047"/><g class="glow"><circle cx="24" cy="7" r="3.4" fill="#ffd54f"/><circle cx="21" cy="20" r="2.2" fill="#ef5350"/><circle cx="28" cy="27" r="2.2" fill="#4fc3f7"/><circle cx="17" cy="34" r="2.2" fill="#ffd54f"/><circle cx="31" cy="35" r="2.2" fill="#ef5350"/></g>`,
  palm: `<circle class="glow" cx="35" cy="13" r="6" fill="#ffd54f"/><path d="M21 40 q-1 -14 4 -21" stroke="#8d6e63" stroke-width="4"/><g class="tilt"><path d="M25 19 q-13 -7 -18 4 q9 -4 18 -4 q12 -6 17 6 q-8 -6 -17 -6 q-7 3 -7 13 q2 -9 7 -13" fill="#66bb6a"/></g><path d="M7 42 q17 -8 34 0 Z" fill="#ffe0a3"/>`,
  plate: `<circle cx="24" cy="25" r="13" fill="#eceff1"/><circle cx="24" cy="25" r="8" fill="#ffb74d"/><path d="M6 10 V20 M6 24 V40 M10 10 V18 q0 3 -4 4 q-4 -1 -4 -4 V10" stroke="#b0bec5" stroke-width="2.4"/><path d="M43 40 V10 q-4 5 -3 16 h3" fill="#b0bec5" stroke="#b0bec5" stroke-width="2.4"/>`,
  house: `<path d="M10 23 V41 H38 V23 L24 11 Z" fill="#455a64"/><path d="M5 25 L24 8 L43 25" stroke="var(--event-color, #4fc3f7)" stroke-width="4"/><path class="beat" d="M24 37 C15 31 15 23 20 23 Q23 23 24 26 Q25 23 28 23 C33 23 33 31 24 37 Z" fill="#ff8a80"/>`,
  physio: `<path d="M3 34 H45" stroke="#cfd8dc" stroke-width="4"/><path d="M8 36 V45 M40 36 V45" stroke="#90a4ae" stroke-width="3"/><path d="M15 28 H32" stroke="#ffcc9c" stroke-width="7.5"/><path d="M32 28 H43" stroke="#42a5f5" stroke-width="7.5"/><circle cx="7" cy="27" r="4.6" fill="#ffcc9c"/><circle cx="25" cy="6" r="4.6" fill="#ffcc9c"/><path d="M25 13 V19" stroke="#26a69a" stroke-width="9"/><g class="nudge down"><path d="M22 14 L17 22 M28 14 L27 22" stroke="#ffcc9c" stroke-width="3.6"/></g>`,
  doctor: `<path d="M12 7 V17 a8 8 0 0 0 16 0 V7" stroke="#90caf9" stroke-width="3.6"/><path d="M12 7 h3 M28 7 h-3" stroke="#eceff1" stroke-width="3.6"/><path d="M20 25 V32 a8 8 0 0 0 16 0 V28" stroke="#90caf9" stroke-width="3.6"/><g class="beat"><circle cx="36" cy="23" r="6" fill="#eceff1"/><circle cx="36" cy="23" r="2.8" fill="#ef5350"/></g>`,
  tooth: `<path d="M24 12 C18 7 9 9 9 19 C9 27 13 29 14 37 C15 44 20 43 21 36 C22 30 26 30 27 36 C28 43 33 44 34 37 C35 29 39 27 39 19 C39 9 30 7 24 12 Z" fill="#f5f9fc"/><path d="M15 16 q2 -3 6 -2" stroke="#b3e5fc" stroke-width="2.4"/><path class="glow" d="M38 5 l1.6 4 l4 1.6 l-4 1.6 l-1.6 4 l-1.6 -4 l-4 -1.6 l4 -1.6 Z" fill="#4fc3f7"/>`,
  pill: `<g class="tilt"><g transform="rotate(-40 24 24)"><rect x="7" y="15" width="34" height="18" rx="9" fill="#eceff1"/><path d="M24 15 H16 a9 9 0 0 0 0 18 H24 Z" fill="#ef5350"/><path d="M14 20 H34" stroke="#fff" stroke-width="2.6" opacity=".6"/></g></g>`,
  paw: `<g class="beat" fill="#d7a06d"><ellipse cx="24" cy="32" rx="10" ry="8.5"/><ellipse cx="10" cy="23" rx="4" ry="5.5"/><ellipse cx="19" cy="14" rx="4" ry="5.5"/><ellipse cx="29" cy="14" rx="4" ry="5.5"/><ellipse cx="38" cy="23" rx="4" ry="5.5"/></g>`,
  trampoline: `<g class="bounce"><circle cx="24" cy="9" r="4.2" fill="#ffcc9c"/><path d="M24 14 V23" stroke="#ff7043" stroke-width="6"/><path d="M24 16 L14 9 M24 16 L34 9" stroke="#ffcc9c" stroke-width="3"/><path d="M23 24 L16 28 M25 24 L32 28" stroke="#42a5f5" stroke-width="3.8"/></g><ellipse cx="24" cy="38" rx="19" ry="4.5" fill="#263238" stroke="#4fc3f7" stroke-width="3"/><path d="M8 40 V46 M40 40 V46 M24 43 V47" stroke="#90a4ae" stroke-width="3"/>`,
  baseball: `<path d="M8 41 L29 17" stroke="#c98a4b" stroke-width="7"/><path d="M6 43 L13 35" stroke="#5d4037" stroke-width="4.5"/><g class="tilt"><circle cx="34" cy="15" r="9.5" fill="#fafafa"/><path d="M28 9 q5 6 0 12 M40 9 q-5 6 0 12" stroke="#ef5350" stroke-width="2"/></g>`,
  skate: `<path d="M12 7 H24 V20 L37 25 q4 2 3 8 H12 Z" fill="#e1f5fe"/><path d="M24 11 h-5 M24 16 h-5 M28 21 l-3 3" stroke="#4fc3f7" stroke-width="2.4"/><path d="M17 33 V39 M34 33 V39 M9 39 H40 q3 0 3 -3" stroke="#90a4ae" stroke-width="3"/><path class="glow" d="M4 45 H44" stroke="#4fc3f7" stroke-width="2.6"/>`,
  ski: `<path d="M2 32 L46 45" stroke="#e1f5fe" stroke-width="3.4"/><g class="nudge"><path d="M8 29.5 L41 39.5 Q44 40 44 37" stroke="#ef5350" stroke-width="3"/><path d="M24 33 L31 27 L23 21" stroke="#1e88e5" stroke-width="5"/><path d="M23 21 L30 12" stroke="#ffca28" stroke-width="7.5"/><path d="M30 14 L38 21" stroke="#ffcc9c" stroke-width="3.2"/><path d="M39 17 L34 38" stroke="#b0bec5" stroke-width="2"/><circle cx="33" cy="6.5" r="4.6" fill="#ffcc9c"/><path d="M28.5 6 Q29 1 34 1.5 Q38 2 37.6 6 Z" fill="#ef5350"/></g><g class="glow" fill="#fff"><circle cx="8" cy="10" r="2"/><circle cx="16" cy="19" r="1.7"/><circle cx="45" cy="28" r="1.5"/><circle cx="18" cy="4" r="1.5"/></g>`,
  winter: `<path d="M3 43 q21 -6 42 0 v3 H3 Z" fill="#e1f5fe"/><circle cx="24" cy="34" r="10" fill="#fff"/><circle cx="24" cy="19" r="7" fill="#fff"/><path d="M16 13 H32 M19 12 V5 H29 V12 Z" fill="#37474f" stroke="#37474f" stroke-width="2.6"/><circle cx="21.5" cy="18" r="1.2" fill="#263238"/><circle cx="27" cy="18" r="1.2" fill="#263238"/><path d="M24 21 l7 1.5 l-7 1 Z" fill="#ff8a50"/><path d="M18 26 q6 3 12 0 M28 27 l2 7" stroke="#ef5350" stroke-width="3.2"/><g class="glow" fill="#b3e5fc"><circle cx="8" cy="12" r="2"/><circle cx="40" cy="9" r="2"/><circle cx="41" cy="25" r="2"/><circle cx="7" cy="28" r="2"/></g>`,
  egg: `<g class="tilt"><path d="M24 6 C33 6 39 20 39 29 C39 38 32 43 24 43 C16 43 9 38 9 29 C9 20 15 6 24 6 Z" fill="#ffd54f"/><path d="M12 20 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4" stroke="#ec407a" stroke-width="3"/><path d="M10 32 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0" stroke="#26c6da" stroke-width="3"/></g>`,
  leaf: `<g class="tilt"><path d="M24 5 L28 14 L36 10 L34 20 L43 22 L35 29 L37 35 L26 33 H22 L11 35 L13 29 L5 22 L14 20 L12 10 L20 14 Z" fill="#ff8f3c"/><path d="M24 44 V17 M24 29 L16 22 M24 29 L32 22" stroke="#bf5b16" stroke-width="2.4"/></g>`,
  flower: `<path d="M24 26 V44 M24 38 q-9 1 -11 -7 q9 -1 11 7 M24 41 q9 0 10 -7 q-8 0 -10 7" fill="#66bb6a" stroke="#43a047" stroke-width="2.4"/><g class="tilt" fill="#f48fb1"><circle cx="24" cy="9" r="5.5"/><circle cx="32" cy="15" r="5.5"/><circle cx="29" cy="24" r="5.5"/><circle cx="19" cy="24" r="5.5"/><circle cx="16" cy="15" r="5.5"/><circle cx="24" cy="17" r="5" fill="#ffd54f"/></g>`,
  sun: `<g class="glow"><path d="M24 4 V9 M24 39 V44 M4 24 H9 M39 24 H44 M10 10 L13.5 13.5 M34.5 34.5 L38 38 M10 38 L13.5 34.5 M34.5 13.5 L38 10" stroke="#ffb300" stroke-width="3.4"/></g><circle cx="24" cy="24" r="11" fill="#ffd54f"/><circle cx="20" cy="22" r="1.6" fill="#5d4037"/><circle cx="28" cy="22" r="1.6" fill="#5d4037"/><path d="M19 27 q5 5 10 0" stroke="#5d4037" stroke-width="2.2"/>`,
  firework: `<g class="nudge"><g transform="rotate(35 24 24)"><path d="M29 22 V46" stroke="#a1785a" stroke-width="2.4"/><path d="M17 14 H31 V33 H17 Z" fill="#e53935"/><path d="M17 23 L31 16 V22 L17 29 Z" fill="#fafafa"/><path d="M14 15 L24 1 L34 15 Z" fill="#42a5f5"/></g></g><path class="flame" d="M18 34 L13 34.5 L15 37.5 L9 39 L12 41 L5 45 L15 44 L16 41.5 L19 42.5 L19.5 38 L22 37 Z"/><g class="glow"><path d="M9 5.5 L10.6 9.8 L15.2 10 L11.6 12.8 L12.8 17.3 L9 14.7 L5.2 17.3 L6.4 12.8 L2.8 10 L7.4 9.8 Z" fill="#ffd54f"/><path d="M40 27 L41.5 31 L45.7 31.1 L42.4 33.8 L43.5 37.9 L40 35.5 L36.5 37.9 L37.6 33.8 L34.3 31.1 L38.5 31 Z" fill="#ff4081"/></g><path class="glow" d="M20 5 h.1 M5 25 h.1 M44 21 h.1 M31 43 h.1" stroke="#4fc3f7" stroke-width="3.4"/>`,
  crown: `<path d="M8 38 L5 15 L16 25 L24 9 L32 25 L43 15 L40 38 Z" fill="#ffca28"/><path d="M8 38 H40 V42 H8 Z" fill="#ffa000"/><g class="glow"><circle cx="24" cy="31" r="3" fill="#ef5350"/><circle cx="14.5" cy="32" r="2.3" fill="#42a5f5"/><circle cx="33.5" cy="32" r="2.3" fill="#66bb6a"/></g>`,
  flag: `<path d="M10 5 V44" stroke="#b0bec5" stroke-width="3.4"/><g class="tilt"><path d="M12 8 q8 -4 15 0 t15 0 V30 q-8 4 -15 0 t-15 0 Z" fill="#ef5350"/><path d="M12 15.5 q8 -4 15 0 t15 0 V22.5 q-8 4 -15 0 t-15 0 Z" fill="#fff"/></g>`,
  church: `<path d="M24 3 V13 M20.5 7 H27.5" stroke="#ffd54f" stroke-width="2.8"/><path d="M16 24 L24 12 L32 24 V43 H16 Z" fill="#eceff1"/><path d="M16 24 L24 12 L32 24 Z" fill="#8d6e63"/><path d="M5 31 L16 27 V43 H5 Z M43 31 L32 27 V43 H43 Z" fill="#cfd8dc"/><path d="M20.5 43 V36 a3.5 3.5 0 0 1 7 0 V43 Z" fill="#6d4c41"/><circle class="glow" cx="24" cy="26.5" r="2.8" fill="#ffca28"/>`,
  candle: `<path d="M17 21 H31 V40 H17 Z" fill="#f5eee0"/><path d="M17 21 q3 8 6 0 q3 5 8 0 Z" fill="#fff"/><path d="M24 21 V16" stroke="#5d4037" stroke-width="2"/><path class="flame" d="M24 4 q7 7 0 13 q-7 -6 0 -13 Z"/><path d="M10 42 H38" stroke="#90a4ae" stroke-width="4"/>`,
  ring: `<circle cx="18" cy="30" r="11" stroke="#ffca28" stroke-width="4"/><circle cx="31" cy="30" r="11" stroke="#ffe082" stroke-width="4"/><path class="glow" d="M31 6 L37 11 L31 18 L25 11 Z" fill="#81d4fa"/>`,
  party: `<path d="M6 43 L16 19 L30 33 Z" fill="#ab47bc"/><path d="M11 31 L18 38 M14 24 L25 35" stroke="#ffd54f" stroke-width="2.8"/><g class="glow"><circle cx="27" cy="9" r="2.2" fill="#4fc3f7"/><circle cx="41" cy="22" r="2.2" fill="#ffd54f"/><circle cx="37" cy="36" r="2" fill="#ff6b9d"/><circle cx="15" cy="9" r="2" fill="#66bb6a"/></g><path class="tilt" d="M23 21 q-1 -7 5 -8 M28 26 q1 -9 12 -13 M31 29 q5 -4 9 0" stroke="#ff8a65" stroke-width="2.8"/>`,
  swim: `<circle cx="34" cy="16" r="5" fill="#ffcc9c"/><path d="M8 25 L19 13 L30 25" stroke="#ffcc9c" stroke-width="4.5"/><g class="wave" stroke-width="3.6"><path d="M0 31 q4 -4 8 0 t8 0 t8 0 t8 0 t8 0 t8 0" stroke="#4fc3f7"/><path d="M0 39 q4 -4 8 0 t8 0 t8 0 t8 0 t8 0 t8 0" stroke="#0288d1"/></g>`,
  bike: `<circle cx="12" cy="32" r="8" stroke="#b0bec5" stroke-width="3"/><circle cx="36" cy="32" r="8" stroke="#b0bec5" stroke-width="3"/><path d="M12 32 L19 19 H32 L23 32 Z M36 32 L31 14 H36 M16 16 H22 M19 19 L23 32" stroke="#ff7043" stroke-width="3"/>`,
  run: `<g class="tilt"><path d="M6 21 q5 3 9 -5 l5 -2 l10 12 q9 2 12 6 q2 4 0 6 H6 Z" fill="#26c6da"/><path d="M20 21 l4 -3 M24 25 l4 -3" stroke="#fff" stroke-width="2.6"/><path d="M5 39 H43" stroke="#eceff1" stroke-width="4"/></g><path class="glow" d="M3 10 H12 M5 5 H16" stroke="#ffd54f" stroke-width="2.6"/>`,
  trip: `<path d="M15 14 q0 -8 9 -8 q9 0 9 8" stroke="#8d6e63" stroke-width="3.4"/><path d="M10 20 q0 -8 8 -8 H30 q8 0 8 8 V41 H10 Z" fill="#ff8a50"/><path d="M15 28 H33 V41 H15 Z" fill="#e65f2b"/><path d="M15 32 H33 M20 19 H28" stroke="#ffd54f" stroke-width="2.8"/><path d="M8 26 V38 M40 26 V38" stroke="#6d4c41" stroke-width="4"/>`,
  moon: `<path d="M31 7 A18 18 0 1 0 42 32 A15 15 0 0 1 31 7 Z" fill="#ffe082"/><g class="glow"><path d="M34 13 h7 l-7 8 h7" stroke="#b39ddb" stroke-width="2.8"/><circle cx="8" cy="9" r="1.8" fill="#fff"/><circle cx="44" cy="6" r="1.6" fill="#fff"/></g>`,
  cook: `<path d="M9 22 H39 V36 q0 7 -7 7 H16 q-7 0 -7 -7 Z" fill="#78909c"/><path d="M4 27 H9 M39 27 H44" stroke="#b0bec5" stroke-width="4"/><g class="lid"><path d="M8 20 H40" stroke="#cfd8dc" stroke-width="4"/><path d="M22 16 H26" stroke="#ff8a65" stroke-width="4"/></g><path class="glow" d="M16 12 q-3 -3 0 -7 M32 12 q3 -3 0 -7" stroke="#eceff1" stroke-width="2.6"/>`,
  coffee: `<path d="M9 20 H34 V31 q0 10 -10 10 H19 q-10 0 -10 -10 Z" fill="#eceff1"/><path d="M34 23 q8 0 7 7 q-1 5 -8 5" stroke="#eceff1" stroke-width="3.4"/><ellipse cx="21.5" cy="21" rx="11" ry="2.6" fill="#6d4c41"/><path d="M6 45 H38" stroke="#90a4ae" stroke-width="3"/><path class="glow" d="M16 14 q-3 -4 0 -8 M26 14 q3 -4 0 -8" stroke="#cfd8dc" stroke-width="2.8"/>`,
  beer: `<path d="M33 21 h5 q4 0 4 5 v6 q0 5 -4 5 h-5" stroke="#eceff1" stroke-width="3.6"/><path d="M10 16 H33 V43 H10 Z" fill="#ffb300"/><path d="M16 24 V37 M22 24 V37 M28 24 V37" stroke="#ffe082" stroke-width="2.6"/><path class="beat" d="M9 19 a5 5 0 0 1 3 -9 a6 6 0 0 1 10 -2 a6 6 0 0 1 10 3 a4.5 4.5 0 0 1 2 8 Z" fill="#fff"/>`,
  film: `<path d="M6 21 H42 V42 H6 Z" fill="#455a64"/><path d="M20 26 L31 31.5 L20 37 Z" fill="#ffd54f"/><g class="lid"><path d="M5 12 L41 9 L42 18 H6 Z" fill="#eceff1"/><path d="M13 11.5 L17 18 M23 10.5 L27 18 M33 10 L37 18" stroke="#263238" stroke-width="3.6"/></g>`,
  phone: `<g class="tilt"><path d="M14 6 L20 15 L16 20 Q20 28 28 32 L33 28 L42 34 Q41 43 33 43 Q8 38 5 15 Q5 7 14 6 Z" fill="#66bb6a"/></g><path class="glow" d="M28 14 q6 1 7 7 M29 6 q13 2 14 14" stroke="#a5d6a7" stroke-width="3"/>`,
  talk: `<path d="M5 8 H29 q3 0 3 3 V23 q0 3 -3 3 H15 L8 32 V26 H5 q-2 0 -2 -3 V11 q0 -3 2 -3 Z" fill="#4fc3f7"/><g class="beat"><path d="M20 21 H43 q2 0 2 3 V35 q0 3 -2 3 H40 V44 L33 38 H20 q-3 0 -3 -3 V24 q0 -3 3 -3 Z" fill="#ffb74d"/><path d="M24 29.5 h.1 M31 29.5 h.1 M38 29.5 h.1" stroke="#fff" stroke-width="4"/></g>`,
  car: `<path d="M5 34 V26 L11 24 L16 14 H32 L38 24 L43 26 V34 Z" fill="#ef5350"/><path d="M15 23 L18.5 17 H23 V23 Z M26 17 H30.5 L34 23 H26 Z" fill="#b3e5fc"/><circle cx="14" cy="35" r="5" fill="#263238" stroke="#b0bec5" stroke-width="2.6"/><circle cx="34" cy="35" r="5" fill="#263238" stroke="#b0bec5" stroke-width="2.6"/><path class="glow" d="M42 29 H45" stroke="#ffd54f" stroke-width="3.6"/>`,
  money: `<ellipse cx="17" cy="38" rx="12" ry="4.5" fill="#ffa000"/><ellipse cx="17" cy="33" rx="12" ry="4.5" fill="#ffca28"/><ellipse cx="17" cy="28" rx="12" ry="4.5" fill="#ffe082"/><g class="bounce"><circle cx="33" cy="16" r="9.5" fill="#ffca28" stroke="#ffa000" stroke-width="2.2"/><path d="M37 12.5 a5 5 0 1 0 0 7 M27.5 14.5 H34 M27.5 17.5 H34" stroke="#8d5a00" stroke-width="2"/></g>`,
  shopping: `<path d="M9 17 H39 L42 43 H6 Z" fill="#ec407a"/><path d="M16 22 V13 q0 -8 8 -8 q8 0 8 8 V22" stroke="#f8bbd0" stroke-width="3.2"/><path class="beat" d="M24 38 C16 33 16 26 20.5 26 Q23 26 24 29 Q25 26 27.5 26 C32 26 32 33 24 38 Z" fill="#fff"/>`,
  book: `<path d="M24 13 Q15 7 4 10 V38 Q15 35 24 41 Q33 35 44 38 V10 Q33 7 24 13 Z" fill="#eceff1"/><path d="M24 13 V41" stroke="#90a4ae" stroke-width="2.6"/><path d="M9 17 q5 -1 10 1.5 M9 24 q5 -1 10 1.5 M9 31 q5 -1 10 1.5 M39 24 q-5 -1 -10 1.5 M39 31 q-5 -1 -10 1.5" stroke="#7986cb" stroke-width="2.4"/><path class="glow" d="M31 9 V20 L34 17.5 L37 20 V8.5 Z" fill="#ef5350"/>`,
  gear: `<g class="turn"><circle cx="24" cy="24" r="17" stroke="#90a4ae" stroke-width="7" stroke-dasharray="7 6.35" stroke-linecap="butt"/><circle cx="24" cy="24" r="13" fill="#90a4ae"/><circle cx="24" cy="24" r="5.5" fill="#37474f"/></g>`,
  calendar: `<path d="M8 11 H40 V41 H8 Z" fill="#37474f"/><path d="M8 11 H40 V19 H8 Z" fill="var(--event-color, #4fc3f7)"/><path d="M16 7 V14 M32 7 V14" stroke="#cfd8dc" stroke-width="3"/><path class="beat" d="M24 22 L26.5 27.5 L32 28 L28 32 L29 38 L24 35 L19 38 L20 32 L16 28 L21.5 27.5 Z" fill="#ffd54f"/>`,
};

return { default: main };
})();
modules['src/icons/sport.js'] = (() => {
/* Drawings in a 48x48 box. Classes such as "tilt" or "glow" are the movements from ../styles.js. */
const main = {
  soccer: `<path d="M5 43 H43" stroke="#66bb6a" stroke-width="4"/><g class="bounce"><circle cx="24" cy="26" r="11.5" fill="#fafafa"/><path d="M24 20.5 L29.5 24.5 L27.4 31 H20.6 L18.5 24.5 Z" fill="#263238"/><path d="M24 20.5 V15 M29.5 24.5 L35 22.5 M27.4 31 L31 35.5 M20.6 31 L17 35.5 M18.5 24.5 L13 22.5" stroke="#263238" stroke-width="2"/></g>`,
  basketball: `<path d="M12 5 H36 V20 H12 Z" fill="#eceff1"/><path d="M19 11 H29 V19 H19 Z" stroke="#ef5350" stroke-width="2.2"/><path d="M15 22 H33" stroke="#ff7043" stroke-width="3.4"/><path d="M17 24 L20 33 H28 L31 24 M22 24 L25 33 M26 24 L23 33" stroke="#cfd8dc" stroke-width="1.6"/><g class="bounce"><circle cx="37" cy="35" r="7" fill="#ff8a3c"/><path d="M30 35 H44 M37 28 V42" stroke="#5d2a1a" stroke-width="1.5"/></g>`,
  tennis: `<g class="tilt"><ellipse cx="19" cy="17" rx="11" ry="13" transform="rotate(-30 19 17)" fill="#37474f" stroke="#ef5350" stroke-width="3.2"/><path d="M11 13 L25 23 M15 8 L28 17 M12 22 L22 7 M18 27 L28 12" stroke="#cfd8dc" stroke-width="1.3"/><path d="M26.5 28 L36 43" stroke="#ffcc80" stroke-width="4.6"/></g><g class="bounce"><circle cx="38" cy="22" r="5.5" fill="#d4e157"/><path d="M34 19 q4 3 3 8" stroke="#fff" stroke-width="1.5"/></g>`,
  dumbbell: `<g class="tilt"><path d="M12 24 H36" stroke="#cfd8dc" stroke-width="4.4"/><path d="M13 13 V35 M35 13 V35" stroke="#42a5f5" stroke-width="6"/><path d="M6.5 18 V30 M41.5 18 V30" stroke="#1e88e5" stroke-width="5"/></g>`,
  golf: `<path d="M4 41 q20 -9 40 0 v3 H4 Z" fill="#66bb6a"/><path d="M27 37 V6" stroke="#eceff1" stroke-width="2.8"/><path class="wag" d="M28 6 L43 11.5 L28 17 Z" fill="#ef5350"/><ellipse cx="27" cy="38" rx="5" ry="1.6" fill="#1b5e20"/><circle cx="13" cy="36" r="3.6" fill="#fff"/>`,
  karate: `<path d="M12 8 L20 5 L24 12 L28 5 L36 8 L44 21 L37 25 L35 21 V43 H13 V21 L11 25 L4 21 Z" fill="#f5f7fa"/><path d="M20 5 L29 25 M28 5 L19 25" stroke="#b0bec5" stroke-width="2"/><path d="M13 29 H35" stroke="#263238" stroke-width="4.6" stroke-linecap="butt"/><path class="wag" d="M24 30 L19 40 M24 30 L29 40" stroke="#263238" stroke-width="3.6"/>`,
  ballet: `<g class="tilt"><path d="M24 14 Q10 12 15 3 M24 14 Q38 12 33 3" stroke="#ffcc9c" stroke-width="3"/><circle cx="24" cy="8" r="4.4" fill="#ffcc9c"/><circle cx="24" cy="3" r="2.4" fill="#6d4c41"/><path d="M20.5 13 H27.5 L26.5 23 H21.5 Z" fill="#ec407a"/><path d="M23 27 L23 44 M26 28 L34 35 L25 38" stroke="#ffcc9c" stroke-width="3.2"/><path d="M23 41 V45" stroke="#ec407a" stroke-width="3.6"/><path d="M21 21 H27 Q40 23 43 29 Q24 34 5 29 Q8 23 21 21 Z" fill="#f48fb1"/></g>`,
  horseshoe: `<g class="tilt"><path d="M13 41 V37 Q7 29 8 20 Q10 6 24 6 Q38 6 40 20 Q41 29 35 37 V41" stroke="#a1887f" stroke-width="8"/><path d="M12.5 32 h.1 M10 22 h.1 M15 12.5 h.1 M24 8 h.1 M33 12.5 h.1 M38 22 h.1 M35.5 32 h.1" stroke="#3e2723" stroke-width="2.8"/></g>`,
  climbing: `<path d="M3 45 L9 8 L21 3 H39 L45 16 L42 45 Z" fill="#78909c"/><path d="M9 8 L20 17 L17 45 M39 3 L33 20 L42 45 M20 17 L33 20" stroke="#607d8b" stroke-width="1.8"/><g fill="#ffca28"><circle cx="12" cy="20" r="3"/><circle cx="37" cy="29" r="3"/></g><circle cx="13" cy="37" r="3.2" fill="#66bb6a"/><circle cx="34" cy="10" r="3" fill="#ef5350"/><g class="bounce small"><circle cx="24" cy="16" r="4.4" fill="#ef5350"/><path d="M24 23 V31" stroke="#fff176" stroke-width="7"/><path d="M22 23 L13 20 M26 22 L33 12" stroke="#ffcc9c" stroke-width="3.2"/><path d="M23 33 L14 36 M26 33 L30 41" stroke="#263238" stroke-width="3.8"/></g>`,
  football: `<g class="tilt"><path d="M6 37 Q4 14 24 9 Q36 6 42 9 Q44 16 40 26 Q33 43 11 42 Q6 42 6 37 Z" fill="#8d4a2b"/><path d="M8 27 Q17 32 20 41 M27 8 Q30 17 41 22" stroke="#fff" stroke-width="3"/><path d="M17 31 L31 18 M19 25 L23.5 29.5 M23 21.5 L27.5 26 M27 17.5 L31.5 22" stroke="#fff" stroke-width="2.2"/></g>`,
  hockey: `<path d="M3 44 H45" stroke="#81d4fa" stroke-width="3.4"/><g class="tilt"><path d="M35 5 L22 37 Q20 40 16 40 H7" stroke="#ffb74d" stroke-width="4.6"/><path d="M14 40 H7" stroke="#263238" stroke-width="5"/></g><g class="drift"><ellipse cx="35" cy="38.5" rx="7" ry="3" fill="#263238"/><path d="M28 36 a7 3 0 0 1 14 0 v2.5 h-14 Z" fill="#455a64"/></g>`,
  bowling: `<path d="M30 5 q5 0 4.5 6 q-.5 4 1 8 q4 7 3 14 q-1 7 -3 10 h-11 q-2 -3 -3 -10 q-1 -7 3 -14 q1.5 -4 1 -8 q-.5 -6 4.5 -6 Z" fill="#fafafa"/><path d="M25.5 14 H34.5 M25 18 H35" stroke="#ef5350" stroke-width="2.2"/><g class="drift"><circle cx="14" cy="33" r="10.5" fill="#5c6bc0"/><circle cx="12" cy="28" r="1.5" fill="#1a237e"/><circle cx="17" cy="28" r="1.5" fill="#1a237e"/><circle cx="15" cy="32" r="1.5" fill="#1a237e"/></g>`,
  fishing: `<path d="M5 43 L29 5" stroke="#a1887f" stroke-width="3.4"/><circle cx="12" cy="37" r="3.6" fill="#455a64"/><g class="bounce small"><path d="M29 5 Q37 14 36 24" stroke="#cfd8dc" stroke-width="1.5"/><path d="M29 30 Q36 23 42 30 L46 26 V35 L42 32 Q36 38 29 30 Z" fill="#ff8a65"/><circle cx="33" cy="29.5" r="1.2" fill="#263238"/></g><g class="wave"><path d="M12 43 q4 -4 8 0 t8 0 t8 0 t8 0" stroke="#4fc3f7" stroke-width="3.2"/></g>`,
  sled: `<path d="M2 45 L46 38" stroke="#e1f5fe" stroke-width="4"/><g class="drift"><path d="M8 24 L40 19" stroke="#ffb74d" stroke-width="5"/><path d="M13 25 V36 M32 21 V33" stroke="#a1887f" stroke-width="3.2"/><path d="M6 38 L36 33 Q45 31 43 22 Q42 18 38 19" stroke="#ef5350" stroke-width="3.4"/></g><g class="glow" fill="#e1f5fe"><circle cx="10" cy="10" r="2"/><circle cx="25" cy="6" r="2"/><circle cx="39" cy="9" r="2"/></g>`,
  trophy: `<path d="M13 11 H6 q0 12 10 13 M35 11 H42 q0 12 -10 13" stroke="#ffb300" stroke-width="3.2"/><path d="M12 6 H36 V17 q0 13 -12 13 q-12 0 -12 -13 Z" fill="#ffca28"/><path d="M24 30 V37" stroke="#ffa000" stroke-width="5"/><path d="M14 38 H34 V44 H14 Z" fill="#6d4c41"/><path class="beat" d="M24 10 L26 14.5 L31 15 L27.3 18.2 L28.5 23 L24 20.4 L19.5 23 L20.7 18.2 L17 15 L22 14.5 Z" fill="#fff8e1"/>`,
  target: `<circle cx="22" cy="26" r="18" fill="#ef5350"/><circle cx="22" cy="26" r="13" fill="#fafafa"/><circle cx="22" cy="26" r="8" fill="#ef5350"/><circle cx="22" cy="26" r="3" fill="#fafafa"/><g class="nudge"><path d="M22 26 L38 10" stroke="#37474f" stroke-width="2.8"/><path d="M36 12 V5 L43 2 V6.5 L47 6 L43.5 12.5 Z" fill="#42a5f5"/></g>`,
  skateboard: `<path d="M3 45 H45" stroke="#78909c" stroke-width="3"/><g class="tilt"><path d="M5 23 Q9 30 15 30 H33 Q39 30 43 23" stroke="#ab47bc" stroke-width="5"/><path d="M14 32 V35 M34 32 V35" stroke="#b0bec5" stroke-width="4"/><circle cx="14" cy="38" r="4.2" fill="#ffca28"/><circle cx="34" cy="38" r="4.2" fill="#ffca28"/></g><path class="glow" d="M15 14 H33 M20 8 H28" stroke="#4fc3f7" stroke-width="2.6"/>`,
};

return { default: main };
})();
modules['src/icons/travel.js'] = (() => {
const main = {
  plane: `<g class="glow" fill="#cfd8dc"><circle cx="9" cy="37" r="4"/><circle cx="15" cy="35" r="5"/><circle cx="21" cy="38" r="4"/></g><g class="tilt"><g transform="rotate(-28 24 22)"><path d="M5 21 Q3 21 3 16 L1 9 H6 L12 17 H35 Q45 17 46 21.5 Q45 26 35 26 H10 Q6 26 5 21 Z" fill="#eceff1"/><path d="M19 22 H30 L19 37 H14 Z" fill="#42a5f5"/><path d="M22 17 L16 8 H20 L30 17 Z" fill="#90caf9"/><path d="M37 20 H41" stroke="#0277bd" stroke-width="2.6"/></g></g>`,
  train: `<path d="M10 45 L15 38 M38 45 L33 38 M13 42 H35" stroke="#90a4ae" stroke-width="2.8"/><g class="bounce small"><path d="M10 14 Q10 5 24 5 Q38 5 38 14 V33 Q38 38 33 38 H15 Q10 38 10 33 Z" fill="#ef5350"/><path d="M14 13 H22.5 V22 H14 Z M25.5 13 H34 V22 H25.5 Z" fill="#b3e5fc"/><path d="M20 8.5 H28" stroke="#fff" stroke-width="2.2"/><path d="M10 27 H38" stroke="#fff" stroke-width="2.4"/><circle cx="16" cy="32.5" r="2.3" fill="#ffd54f"/><circle cx="32" cy="32.5" r="2.3" fill="#ffd54f"/></g>`,
  bus: `<path d="M2 44 H46" stroke="#78909c" stroke-width="2.6"/><g class="drift"><path d="M5 12 q0 -4 4 -4 H37 q5 0 6 5 L44 26 V37 H5 Z" fill="#ffca28"/><path d="M9 13 H17 V22 H9 Z M20 13 H28 V22 H20 Z M31 13 H38.5 L40.5 22 H31 Z" fill="#b3e5fc"/><path d="M5 28 H44" stroke="#f57f17" stroke-width="2.4"/><circle cx="14" cy="38" r="4.6" fill="#263238" stroke="#cfd8dc" stroke-width="2.2"/><circle cx="35" cy="38" r="4.6" fill="#263238" stroke="#cfd8dc" stroke-width="2.2"/></g>`,
  ship: `<g class="tilt"><path d="M4 28 H44 L38 39 H11 Z" fill="#1e88e5"/><path d="M10 19 H36 L39 28 H10 Z" fill="#fafafa"/><path d="M15 12 H31 V19 H15 Z" fill="#eceff1"/><path d="M21 5 H27 V12 H21 Z" fill="#ef5350"/><path d="M15 23.5 h.1 M21 23.5 h.1 M27 23.5 h.1 M33 23.5 h.1" stroke="#0277bd" stroke-width="3.2"/></g><g class="wave"><path d="M0 41 q4 -4 8 0 t8 0 t8 0 t8 0 t8 0 t8 0" stroke="#4fc3f7" stroke-width="3.6"/></g>`,
  tent: `<path d="M37 5 A7 7 0 1 0 43 15 A6 6 0 0 1 37 5 Z" fill="#ffe082"/><path d="M3 41 L22 11 L41 41 Z" fill="#ff8a50"/><path d="M22 11 L31 41 H13 Z" fill="#e65f2b"/><path d="M22 20 L28 41 H16 Z" fill="#3e2723"/><path d="M22 11 V7" stroke="#a1887f" stroke-width="2.6"/><path d="M2 42 H46" stroke="#66bb6a" stroke-width="3.4"/><circle class="glow" cx="22" cy="36" r="3" fill="#ffd54f"/>`,
  mountain: `<circle class="glow" cx="38" cy="10" r="5" fill="#ffd54f"/><path d="M2 41 L18 10 L28 28 L33 20 L46 41 Z" fill="#78909c"/><path d="M18 10 L11.5 22.5 L16 20.5 L19 24 L24 21 Z" fill="#fff"/><path d="M2 41 H46 V45 H2 Z" fill="#66bb6a"/><path class="dash" d="M9 42 Q20 38 17 33 Q15 29 21 27" stroke="#ffca28" stroke-width="2.2" stroke-dasharray="2.5 4"/><path d="M33 41 V32 L40 35 L33 37.5" fill="#ef5350" stroke="#ef5350" stroke-width="1.8"/>`,
  beach: `<path d="M2 41 q22 -7 44 0 v4 H2 Z" fill="#ffe0a3"/><g class="tilt"><path d="M25 12 L30 40" stroke="#a1887f" stroke-width="3"/><path d="M5 22 Q8 6 24 6 Q40 5 44 17 Q38 13 33 18 Q26 13 20 20 Q12 16 5 22 Z" fill="#ef5350"/><path d="M20 20 Q19 11 24 6 Q32 9 33 18 Q26 13 20 20 Z" fill="#fff"/></g><path d="M7 38 L17 40 L22 33" stroke="#4fc3f7" stroke-width="3.4"/>`,
  bed: `<path d="M4 9 V42 M44 27 V42" stroke="#8d6e63" stroke-width="4"/><path d="M4 28 H44 V36 H4 Z" fill="#5c6bc0"/><path d="M19 21 H38 q6 0 6 7 H19 Z" fill="#7986cb"/><rect x="7" y="20" width="12" height="8" rx="3.5" fill="#fafafa"/><path class="glow" d="M24 6 h6 l-6 7 h6 M35 3 h4 l-4 5 h4" stroke="#b39ddb" stroke-width="2.4"/>`,
  passport: `<g class="tilt"><rect x="10" y="4" width="28" height="40" rx="4" fill="#8e2436"/><circle cx="24" cy="20" r="8" stroke="#ffd54f" stroke-width="2.2"/><path d="M16 20 H32 M24 12 q-6 8 0 16 M24 12 q6 8 0 16" stroke="#ffd54f" stroke-width="1.6"/><path d="M17 35 H31 M20 39.5 H28" stroke="#ffd54f" stroke-width="2.4"/></g>`,
  motorbike: `<path d="M2 44 H46" stroke="#78909c" stroke-width="2.4"/><g class="bounce small"><circle cx="11" cy="34" r="7" fill="#263238" stroke="#b0bec5" stroke-width="3"/><circle cx="37" cy="34" r="7" fill="#263238" stroke="#b0bec5" stroke-width="3"/><path d="M11 34 L18 24 H30 L37 34 L31 14 H26" stroke="#cfd8dc" stroke-width="3"/><path d="M17 24 Q22 14 31 20 L29 32 H19 Z" fill="#ef5350"/><path d="M6 21 H18" stroke="#37474f" stroke-width="4.6"/><path class="glow" d="M34 17 H39" stroke="#ffd54f" stroke-width="3.6"/></g>`,
  charger: `<rect x="6" y="6" width="22" height="37" rx="4" fill="#26a69a"/><rect x="10" y="10" width="14" height="9" rx="1.5" fill="#e0f2f1"/><path class="glow" d="M18.5 21.5 L12 31 H16.5 L15 39 L22 29 H17.5 Z" fill="#ffd54f"/><path d="M28 27 H32 q3 0 3 4 V35 q0 4 3.5 4 q3.5 0 3.5 -4 V19 L37 13" stroke="#cfd8dc" stroke-width="2.8"/><path d="M38 17 H45 V24 H38 Z" fill="#78909c"/><path d="M3 44 H31" stroke="#90a4ae" stroke-width="3"/>`,
  tire: `<g class="turn"><circle cx="24" cy="24" r="17" stroke="#78909c" stroke-width="8"/><circle cx="24" cy="24" r="20.5" stroke="#37474f" stroke-width="3" stroke-dasharray="3 5.05" stroke-linecap="butt"/><circle cx="24" cy="24" r="11.5" fill="#eceff1"/><path d="M24 24 V15 M24 24 L32.5 21 M24 24 L29.5 31.5 M24 24 L18.5 31.5 M24 24 L15.5 21" stroke="#546e7a" stroke-width="3"/><circle cx="24" cy="24" r="3" fill="#ef5350"/></g>`,
  globe: `<path d="M34 8 A18 18 0 0 1 21 40" stroke="#a1887f" stroke-width="3"/><circle cx="21" cy="21" r="14.5" fill="#42a5f5"/><g class="nudge" fill="#66bb6a"><path d="M11 14 q5 -6 10 -4 q3 3 -1 6 q-5 0 -4 5 q-4 1 -5 -7 Z M22 20 q8 -4 10 1 q0 7 -6 9 q-1 -5 -4 -10 Z M14 27 q4 -1 4 4 q-3 1 -4 -4 Z"/></g><path d="M21 40 V43 M12 44.5 H31" stroke="#a1887f" stroke-width="3.4"/>`,
  suitcase: `<path d="M17 13 V6 H31 V13" stroke="#90a4ae" stroke-width="3"/><rect x="8" y="13" width="32" height="27" rx="4.5" fill="#26a69a"/><path d="M16 14 V39 M32 14 V39" stroke="#80cbc4" stroke-width="2.8"/><path d="M14 43 h.1 M34 43 h.1" stroke="#37474f" stroke-width="5"/><g class="wag"><path d="M24 14 L22 21" stroke="#fff" stroke-width="1.6"/><path d="M18 21 L26 23 L24.5 32 L16.5 30 Z" fill="#ffca28"/></g>`,
};

return { default: main };
})();
modules['src/icons/home.js'] = (() => {
const main = {
  cleaning: `<path d="M11 24 H37 L34 44 H14 Z" fill="#42a5f5"/><path d="M9 24 H39" stroke="#90caf9" stroke-width="3.6"/><path d="M12 23 Q24 3 36 23" stroke="#b0bec5" stroke-width="2.6"/><g class="glow" fill="#e1f5fe"><circle cx="17" cy="19" r="4"/><circle cx="25" cy="17.5" r="5"/><circle cx="32" cy="20" r="3.4"/><circle cx="8" cy="11" r="2.4"/><circle cx="40" cy="8" r="3"/></g>`,
  laundry: `<rect x="7" y="4" width="34" height="40" rx="4" fill="#eceff1"/><path d="M7 14 H41" stroke="#b0bec5" stroke-width="2"/><path d="M12 9 H20" stroke="#90a4ae" stroke-width="2.6"/><circle cx="34" cy="9" r="2.2" fill="#66bb6a"/><circle cx="24" cy="28.5" r="11.5" fill="#1565c0" stroke="#90a4ae" stroke-width="3"/><g class="turn low"><path d="M16 29 q4 -5 8 0 t8 0 q-1 8 -8 8 q-7 0 -8 -8 Z" fill="#4fc3f7"/><path d="M20 24 L26 21 L28 26" stroke="#ff8a80" stroke-width="3.4"/></g>`,
  tools: `<g class="tilt"><path d="M9 41 L28 20" stroke="#b0bec5" stroke-width="6.5"/><path d="M27 21 Q22 11 31 6 L36 5 L31 11 L35 16 L42 12 Q43 24 32 24 Z" fill="#b0bec5"/><path d="M8 7 L22 23" stroke="#cfd8dc" stroke-width="3.4"/><path d="M27 28 L39 41" stroke="#ff7043" stroke-width="7.5"/></g>`,
  paint: `<g class="nudge"><rect x="7" y="5" width="30" height="13" rx="3.5" fill="#ab47bc"/><path d="M37 11 H43 V23 H24 V29" stroke="#b0bec5" stroke-width="3"/><path d="M24 31 V42" stroke="#ffb74d" stroke-width="6.5"/></g><path class="glow" d="M10 19 V29 M16 19 V25" stroke="#ab47bc" stroke-width="3.8"/>`,
  plug: `<path d="M17 5 V15 M31 5 V15" stroke="#cfd8dc" stroke-width="4"/><path d="M11 15 H37 V21 Q37 33 24 33 Q11 33 11 21 Z" fill="#546e7a"/><path d="M24 33 V38 Q24 44 31 44 H42" stroke="#90a4ae" stroke-width="3.6"/><path class="glow" d="M26 16.5 L19 24.5 H23.5 L22 31 L29.5 22.5 H25 Z" fill="#ffd54f"/>`,
  tap: `<path d="M5 20 H25 Q36 20 36 31 H27 Q27 28 23 28 H5 Z" fill="#b0bec5"/><path d="M4 16 V32" stroke="#78909c" stroke-width="4"/><path d="M19 20 V11 M12 9 H26" stroke="#ef5350" stroke-width="4"/><path class="drop" d="M31.5 34 q5 6 0 9 q-5 -3 0 -9 Z" fill="#4fc3f7"/>`,
  chimney: `<path d="M3 45 L24 27 L45 45 Z" fill="#c1532f"/><path d="M26 23 H40 V42 L26 30 Z" fill="#d98a63"/><path d="M24 21 H42" stroke="#a1785a" stroke-width="4.6"/><g class="nudge down"><path d="M33 19 V9" stroke="#eceff1" stroke-width="2.4"/><path d="M33 9 V1 M33 9 L26 3 M33 9 L40 3 M33 9 L24 9 M33 9 L42 9 M33 9 L27 14 M33 9 L39 14" stroke="#90a4ae" stroke-width="2.8"/></g><circle cx="11" cy="10" r="5" fill="#ffcc9c"/><path d="M6 8 V1 H16 V8 M3 8 H19" stroke="#546e7a" stroke-width="3" fill="#546e7a"/><path d="M11 19 V27" stroke="#546e7a" stroke-width="9"/><path d="M9 31 L8 42 M13 31 L16 36" stroke="#455a64" stroke-width="4.4"/><path d="M14 21 L24 19" stroke="#546e7a" stroke-width="4"/>`,
  truck: `<path d="M2 44 H46" stroke="#78909c" stroke-width="2.4"/><g class="drift"><path d="M3 11 H29 V36 H3 Z" fill="#ffb74d"/><path d="M31 18 H38 L44 27 V36 H31 Z" fill="#42a5f5"/><path d="M34 21 H37 L40.5 27 H34 Z" fill="#e1f5fe"/><path d="M16 29 V19 M11.5 23 L16 18 L20.5 23" stroke="#fff" stroke-width="2.8"/><circle cx="12" cy="37.5" r="4.6" fill="#263238" stroke="#cfd8dc" stroke-width="2.2"/><circle cx="36" cy="37.5" r="4.6" fill="#263238" stroke="#cfd8dc" stroke-width="2.2"/></g>`,
  key: `<g class="tilt"><circle cx="15" cy="16" r="9" stroke="#ffca28" stroke-width="5.5"/><path d="M22 23 L41 42 M33 34 L38.5 28.5 M38 39 L43 34" stroke="#ffca28" stroke-width="4.8"/></g><path class="glow" d="M36 6 l1.6 4 l4 1.6 l-4 1.6 l-1.6 4 l-1.6 -4 l-4 -1.6 l4 -1.6 Z" fill="#fff59d"/>`,
  mower: `<path d="M3 45 V39 M8 45 V41 M13 45 V39 M39 45 V41 M44 45 V39 M34 45 V40" stroke="#66bb6a" stroke-width="2.8"/><g class="drift"><path d="M20 27 L6 8 H2" stroke="#b0bec5" stroke-width="3"/><path d="M15 26 H36 L42 37 H12 Z" fill="#ef5350"/><path d="M22 18 H33 V26 H22 Z" fill="#546e7a"/><circle cx="17" cy="38" r="5" fill="#263238" stroke="#cfd8dc" stroke-width="2.2"/><circle cx="37" cy="39" r="4" fill="#263238" stroke="#cfd8dc" stroke-width="2.2"/></g>`,
  watering: `<g class="tilt"><path d="M18 21 H37 V41 H18 Z" fill="#26a69a"/><path d="M18 34 L8 21" stroke="#26a69a" stroke-width="4.6"/><path d="M4 23 L12 17" stroke="#80cbc4" stroke-width="4"/><path d="M20 20 Q27 6 35 20 M37 25 Q46 24 43 33 Q41 37 37 37" stroke="#80cbc4" stroke-width="3"/></g><path class="drop" d="M5 28 V31 M10 26 V29 M4 36 V39" stroke="#4fc3f7" stroke-width="2.8"/>`,
  radiator: `<path d="M9 21 V40 M16.5 21 V40 M24 21 V40 M31.5 21 V40 M39 21 V40" stroke="#eceff1" stroke-width="5.6"/><path d="M9 24.5 H39 M9 37 H39" stroke="#b0bec5" stroke-width="2.6"/><path d="M13 43 V45 M35 43 V45" stroke="#90a4ae" stroke-width="3"/><path class="glow" d="M14 14 q-4 -4 0 -8 M24 14 q-4 -4 0 -8 M34 14 q-4 -4 0 -8" stroke="#ff7043" stroke-width="3"/>`,
  recycling: `<g class="beat"><path d="M18 14 L24 5 L31 16 M38 24 L43 33 Q43 37 39 37 H31 M19 37 H9 Q4 36 6 31 L11 22" stroke="#66bb6a" stroke-width="5"/><path d="M34.5 11 L33 20.5 L24.5 17 Z M32 30 V44 L24 37 Z M4 23.5 L13 17.5 L16 27 Z" fill="#66bb6a"/></g>`,
  parcel: `<g class="bounce small"><path d="M5 16 L24 8 L43 16 V36 L24 44 L5 36 Z" fill="#c98a4b"/><path d="M5 16 L24 24 L43 16 L24 8 Z" fill="#e0a96d"/><path d="M24 24 V44" stroke="#8d5a2b" stroke-width="2"/><path d="M14.5 12 L33.5 20 V27" stroke="#fff3e0" stroke-width="3.6"/><path d="M9 31 L15 33.5" stroke="#8d5a2b" stroke-width="2.4"/></g>`,
  mail: `<rect x="4" y="13" width="40" height="28" rx="3.5" fill="#eceff1"/><path d="M6 39 L19 26 M42 39 L29 26" stroke="#b0bec5" stroke-width="2.4"/><path d="M6 15.5 L24 30 L42 15.5" stroke="#78909c" stroke-width="2.8"/><circle class="beat" cx="40" cy="12" r="6" fill="#ef5350"/>`,
  sofa: `<path d="M10 23 V16 q0 -6 6 -6 H32 q6 0 6 6 V23 Z" fill="#ff8a65"/><path d="M24 11 V26" stroke="#e65f2b" stroke-width="2"/><path d="M4 24 q0 -4 4 -4 q4 0 4 4 V28 H36 V24 q0 -4 4 -4 q4 0 4 4 V38 H4 Z" fill="#f4704a"/><path d="M12 30 H36" stroke="#e65f2b" stroke-width="2"/><path d="M9 39 V43 M39 39 V43" stroke="#8d6e63" stroke-width="3.6"/><rect class="tilt" x="15" y="18" width="10" height="10" rx="2.5" fill="#ffd54f"/>`,
};

return { default: main };
})();
modules['src/icons/fun.js'] = (() => {
const main = {
  pizza: `<g class="tilt"><path d="M6 13 Q24 2 42 13 L24 44 Z" fill="#ffd54f"/><path d="M6 13 Q24 2 42 13" stroke="#c98a4b" stroke-width="5.6"/><circle cx="19" cy="19" r="3.6" fill="#e53935"/><circle cx="30" cy="21" r="3.6" fill="#e53935"/><circle cx="24" cy="31" r="3.2" fill="#e53935"/><path d="M25 14 h2 M20 26 h2" stroke="#43a047" stroke-width="2.6"/></g>`,
  grill: `<path class="glow" d="M16 12 q-4 -4 0 -8 M25 12 q-4 -4 0 -8 M34 12 q-4 -4 0 -8" stroke="#cfd8dc" stroke-width="2.6"/><path d="M12 17 H20 M27 17 H36" stroke="#c0603a" stroke-width="5"/><path d="M5 22 H43" stroke="#b0bec5" stroke-width="2.8"/><path d="M7 24 H41 Q39 36 24 36 Q9 36 7 24 Z" fill="#37474f"/><path class="flame" d="M15 28 q3 -4 5 0 q3 -5 6 0 q3 -4 6 0 q-1 5 -9 5 q-7 0 -8 -5 Z"/><path d="M16 36 L11 45 M32 36 L37 45" stroke="#90a4ae" stroke-width="3"/>`,
  icecream: `<path d="M14 24 H34 L24 46 Z" fill="#e0a45c"/><path d="M18 26 L27 38 M30 26 L21 38" stroke="#b87a35" stroke-width="1.8"/><g class="tilt"><circle cx="17" cy="19" r="7.5" fill="#f8bbd0"/><circle cx="31" cy="19" r="7.5" fill="#8d5b4c"/><circle cx="24" cy="12" r="7.5" fill="#fff3d6"/><path d="M12 24 H36" stroke="#f1c98a" stroke-width="3.6"/><circle cx="24" cy="4.5" r="2.6" fill="#e53935"/></g>`,
  wine: `<path d="M22 33 V42 M14 43.5 H30" stroke="#cfd8dc" stroke-width="3"/><path d="M12 6 H32 Q36 33 22 33 Q8 33 12 6 Z" fill="#cfd8dc" opacity=".45"/><path d="M11.3 16 q5 -3 10.7 0 t10.7 0 Q33 32 22 32 Q11 32 11.3 16 Z" fill="#b71c4a"/><path d="M12 6 H32 Q36 33 22 33 Q8 33 12 6 Z" stroke="#eceff1" stroke-width="2.2"/><g class="glow" fill="#8e24aa"><circle cx="39" cy="22" r="3"/><circle cx="43.5" cy="26.5" r="3"/><circle cx="38" cy="28" r="3"/><circle cx="41" cy="33" r="3"/></g>`,
  burger: `<g class="lid flat"><path d="M7 20 Q8 6 24 6 Q40 6 41 20 Z" fill="#e8a04c"/><path d="M17 12 h1.5 M25 10 h1.5 M32 14 h1.5 M23 15.5 h1.5" stroke="#fff3d6" stroke-width="2.2"/></g><path d="M5 25 q5 -4 9.5 0 t9.5 0 t9.5 0 t9.5 0" stroke="#66bb6a" stroke-width="4"/><path d="M8 28 H40 L31 34 Z" fill="#ffca28"/><path d="M8 32 H40" stroke="#6d3b26" stroke-width="5.6"/><path d="M7 36.5 H41 Q41 44 35 44 H13 Q7 44 7 36.5 Z" fill="#e8a04c"/>`,
  cocktail: `<path d="M24 28 V42 M15 43.5 H33" stroke="#cfd8dc" stroke-width="3"/><path d="M11.5 17 H36.5 L24 29 Z" fill="#ff8a50"/><path d="M6 11 H42 L24 29 Z" stroke="#eceff1" stroke-width="2.8"/><g class="tilt"><path d="M21 24 L32 4" stroke="#66bb6a" stroke-width="2.6"/><circle cx="37" cy="9" r="6.5" fill="#ffd54f" stroke="#ffa000" stroke-width="2"/><path d="M37 3.5 V14.5 M31.5 9 H42.5" stroke="#ffa000" stroke-width="1.4"/></g>`,
  breakfast: `<path d="M3 43 H45" stroke="#b0bec5" stroke-width="3"/><path d="M7 27 H25 Q25 36 18 37 V41 H14 V37 Q7 36 7 27 Z" fill="#42a5f5"/><path d="M8 26 Q8 9 16 9 Q24 9 24 26 Z" fill="#fff3e0"/><path d="M9.5 17 L13 14.5 L16 17.5 L19 14.5 L22.5 17 Q20.5 9 16 9 Q11.5 9 9.5 17 Z" fill="#ffca28"/><path d="M29 25 H42 V34 Q42 41 35.5 41 Q29 41 29 34 Z" fill="#ef5350"/><path d="M42 28 q5 0 4 4 q-1 3 -4 3" stroke="#ef5350" stroke-width="2.6"/><path class="glow" d="M33 20 q-3 -4 0 -7 M39 20 q-3 -4 0 -7" stroke="#eceff1" stroke-width="2.6"/>`,
  cookie: `<g class="tilt"><path d="M42 23 A18.5 18.5 0 1 1 25 5.5 Q24 12 30 13 Q30 20 36 19.5 Q38 23 42 23 Z" fill="#d79a56"/><g fill="#5d3420"><circle cx="17" cy="15" r="2.8"/><circle cx="13" cy="26" r="2.6"/><circle cx="25" cy="24" r="3"/><circle cx="21" cy="35" r="2.7"/><circle cx="33" cy="31" r="2.7"/></g></g><g class="glow" fill="#d79a56"><circle cx="37" cy="8" r="2"/><circle cx="42" cy="14" r="1.6"/></g>`,
  microphone: `<g class="tilt"><circle cx="31" cy="15" r="9.5" fill="#90a4ae"/><path d="M24 10 L36 22 M29 6 L40 17 M38 9 L25 22" stroke="#546e7a" stroke-width="1.5"/><path d="M23 17 L29 23 L11 42 Q8 44 5.5 41.5 Q3 39 5 36 Z" fill="#37474f"/><path d="M22 16 L30 24" stroke="#ffca28" stroke-width="3.4"/></g><path class="glow" d="M8 8 V17 M8 17 a3 2.4 0 1 1 -.1 -.1 M8 8 L15 6 V14" stroke="#ff6b9d" stroke-width="2.2"/>`,
  headphones: `<path d="M8 30 V24 Q8 7 24 7 Q40 7 40 24 V30" stroke="#b0bec5" stroke-width="4"/><rect x="4" y="25" width="10" height="17" rx="4.5" fill="#7e57c2"/><rect x="34" y="25" width="10" height="17" rx="4.5" fill="#7e57c2"/><path class="glow" d="M20 28 V34 M24 24 V38 M28 28 V34" stroke="#4fc3f7" stroke-width="3"/>`,
  gamepad: `<g class="tilt"><path d="M14 13 H34 Q43 13 45 31 Q46 40 40 39 Q36 38 33 32 H15 Q12 38 8 39 Q2 40 3 31 Q5 13 14 13 Z" fill="#5c6bc0"/><path d="M11 22 H19 M15 18 V26" stroke="#fff" stroke-width="3.4"/></g><g class="glow"><circle cx="32" cy="19" r="2.5" fill="#ffca28"/><circle cx="37" cy="23" r="2.5" fill="#ef5350"/><circle cx="31.5" cy="26" r="2.5" fill="#66bb6a"/></g>`,
  dice: `<g class="tilt"><rect x="4" y="17" width="24" height="24" rx="5" transform="rotate(-10 16 29)" fill="#fafafa"/><g fill="#263238"><circle cx="9.8" cy="24" r="2.3"/><circle cx="16" cy="29" r="2.3"/><circle cx="22.2" cy="34" r="2.3"/></g></g><g class="bounce small"><rect x="26" y="7" width="18" height="18" rx="4" transform="rotate(14 35 16)" fill="#ef5350"/><g fill="#fff"><circle cx="31.5" cy="11" r="1.9"/><circle cx="38.5" cy="21" r="1.9"/><circle cx="40" cy="13" r="1.9"/><circle cx="30" cy="19" r="1.9"/></g></g>`,
  chess: `<g class="tilt"><path d="M15 37 Q14 28 22 23 L15 25 Q9 26 9 20 L17 11 L18 5 L23 9 Q37 11 35 37 Z" fill="#f5eee0"/><circle cx="20" cy="15.5" r="1.7" fill="#4e342e"/><path d="M27 13 Q32 19 31 32" stroke="#c9b99b" stroke-width="2.2"/></g><path d="M10 38 H38 V44 H10 Z" fill="#6d4c41"/>`,
  camera: `<path d="M16 13 L19 7 H29 L32 13" fill="#455a64" stroke="#455a64" stroke-width="2"/><rect x="4" y="13" width="40" height="27" rx="4.5" fill="#546e7a"/><path d="M4 20 H44" stroke="#78909c" stroke-width="2"/><circle cx="24" cy="27" r="9.5" fill="#263238" stroke="#cfd8dc" stroke-width="2.8"/><circle cx="24" cy="27" r="4.6" fill="#42a5f5"/><path class="glow" d="M38 3 V8 M33 5.5 L36 9 M43 5.5 L40 9" stroke="#ffd54f" stroke-width="2.4"/><path d="M9 16.7 h3" stroke="#ef5350" stroke-width="2.6"/>`,
  museum: `<path d="M4 18 L24 5 L44 18 Z" fill="#eceff1"/><circle class="glow" cx="24" cy="13.5" r="2.5" fill="#ffca28"/><path d="M6 21 H42" stroke="#b0bec5" stroke-width="3.4"/><path d="M11 25 V37 M20 25 V37 M28 25 V37 M37 25 V37" stroke="#cfd8dc" stroke-width="4.6"/><path d="M6 40 H42 M4 44 H44" stroke="#b0bec5" stroke-width="3"/>`,
  circus: `<path d="M6 25 H42 L39 44 H9 Z" fill="#fafafa"/><path d="M13 25 H19 L18 44 H12.5 Z M29 25 H35 L35.5 44 H30 Z" fill="#ef5350"/><path d="M24 9 L45 25 q-3.5 4 -7 0 q-3.5 4 -7 0 q-3.5 4 -7 0 q-3.5 4 -7 0 q-3.5 4 -7 0 q-3.5 4 -7 0 Z" fill="#ef5350"/><path d="M24 9 L31 25 q-3.5 4 -7 0 q-3.5 4 -7 0 Z" fill="#ffd54f"/><path d="M20 44 V37 q4 -6 8 0 V44 Z" fill="#4e342e"/><path d="M24 9 V3" stroke="#b0bec5" stroke-width="2"/><path class="wag" d="M24 2 L33 4.5 L24 7.5 Z" fill="#42a5f5"/>`,
  ferriswheel: `<path d="M24 22 L13 45 M24 22 L35 45 M9 45 H39" stroke="#90a4ae" stroke-width="3.2"/><g class="turn high"><circle cx="24" cy="22" r="15" stroke="#ec407a" stroke-width="2.8"/><path d="M24 7 V37 M11 14.5 L37 29.5 M37 14.5 L11 29.5" stroke="#f8bbd0" stroke-width="1.6"/><g><circle cx="24" cy="7" r="4" fill="#ffca28"/><circle cx="24" cy="37" r="4" fill="#4fc3f7"/><circle cx="11" cy="14.5" r="4" fill="#66bb6a"/><circle cx="37" cy="29.5" r="4" fill="#ff8a50"/><circle cx="37" cy="14.5" r="4" fill="#ab47bc"/><circle cx="11" cy="29.5" r="4" fill="#ef5350"/></g></g><circle cx="24" cy="22" r="3" fill="#fff"/>`,
  balloon: `<g class="tilt"><path d="M17 27 Q21 36 24 45 M31 24 Q27 35 24 45" stroke="#b0bec5" stroke-width="1.8"/><path d="M31 25 C22 21 21 4 32 4 C43 4 41 21 31 25 Z" fill="#42a5f5"/><path d="M17 29 C6 25 5 7 17 7 C29 7 28 25 17 29 Z" fill="#ef5350"/><path d="M11.5 16 q0 -5 4 -5.5" stroke="#fff" stroke-width="2.2" opacity=".7"/></g>`,
  gift: `<rect x="8" y="22" width="32" height="22" rx="2" fill="#ef5350"/><path d="M24 22 V44" stroke="#ffd54f" stroke-width="5" stroke-linecap="butt"/><g class="lid flat"><rect x="5" y="14" width="38" height="9" rx="2" fill="#e53935"/><path d="M24 14 V23" stroke="#ffd54f" stroke-width="5" stroke-linecap="butt"/><path d="M24 13 Q12 13 13 7 Q16 2 24 13 Q32 2 35 7 Q36 13 24 13 Z" stroke="#ffd54f" stroke-width="3"/></g>`,
  ticket: `<g class="tilt"><path d="M4 15 H44 V20 a4 4 0 0 0 0 8 V34 H4 V28 a4 4 0 0 0 0 -8 Z" fill="#ffb74d"/><path d="M32 17 V32" stroke="#b26a00" stroke-width="2" stroke-dasharray="2 3.5"/><path d="M18 18 L20 22 L24.5 22.5 L21 25.5 L22 30 L18 27.6 L14 30 L15 25.5 L11.5 22.5 L16 22 Z" fill="#fff3e0"/></g>`,
  elephant: `<path d="M22 21 Q37 14 42 25 V41 H35 V34 H27 V41 H20 Z" fill="#90a4ae"/><path d="M42 25 Q46 28 44 33" stroke="#78909c" stroke-width="2.2"/><g class="wag"><circle cx="17" cy="19" r="10.5" fill="#90a4ae"/><path d="M9 21 Q4 28 7 36 Q9 40 13 38" stroke="#90a4ae" stroke-width="5"/><ellipse cx="24" cy="18" rx="7" ry="9" fill="#b0bec5"/><circle cx="13" cy="17" r="1.6" fill="#263238"/><path d="M13 27 q-1 3 -4 3" stroke="#fff" stroke-width="2.6"/></g><path d="M3 44 H45" stroke="#66bb6a" stroke-width="3"/>`,
  palette: `<path d="M24 7 Q44 7 44 23 Q44 33 34 31 Q28 30 29 36 Q30 42 23 42 Q4 41 4 24 Q5 8 24 7 Z" fill="#e0b483"/><circle cx="14" cy="18" r="3.7" fill="#ef5350"/><circle cx="25" cy="14" r="3.7" fill="#ffca28"/><circle cx="36" cy="19" r="3.7" fill="#42a5f5"/><circle cx="12" cy="29" r="3.7" fill="#66bb6a"/><g class="write"><path d="M44 28 L30 42" stroke="#8d6e63" stroke-width="3.2"/><path d="M31 41 L25 46 L27 39 Z" fill="#ab47bc" stroke="#ab47bc" stroke-width="2"/></g>`,
};

return { default: main };
})();
modules['src/icons/life.js'] = (() => {
const main = {
  baby: `<path d="M8 23 H38 Q37 36 23 36 Q9 36 8 23 Z" fill="#4fc3f7"/><path d="M22 23 V7 Q8 8 8 23 Z" fill="#81d4fa"/><path d="M15 10 L22 23" stroke="#4fc3f7" stroke-width="2"/><path d="M38 23 L43 13" stroke="#b0bec5" stroke-width="3"/><path d="M15 35 L31 39 M31 35 L15 39" stroke="#b0bec5" stroke-width="2.4"/><circle cx="14" cy="41" r="4" fill="#263238" stroke="#cfd8dc" stroke-width="2"/><circle cx="32" cy="41" r="4" fill="#263238" stroke="#cfd8dc" stroke-width="2"/><g class="bounce small"><circle cx="29" cy="17" r="5.6" fill="#ffcc9c"/><path d="M27 17 h.1 M31 17 h.1" stroke="#5d4037" stroke-width="1.8"/><path d="M28 19.6 q1 1 2 0" stroke="#5d4037" stroke-width="1.2"/></g>`,
  glasses: `<g class="nudge"><circle cx="13" cy="27" r="8.5" fill="#b3e5fc" fill-opacity=".45" stroke="#ab47bc" stroke-width="3.4"/><circle cx="35" cy="27" r="8.5" fill="#b3e5fc" fill-opacity=".45" stroke="#ab47bc" stroke-width="3.4"/><path d="M21.5 25 q2.5 -3 5 0 M4.5 25 L8 13 M43.5 25 L40 13" stroke="#ab47bc" stroke-width="3"/></g><path class="glow" d="M10 25 L14 21 M32 25 L36 21" stroke="#fff" stroke-width="2.2"/>`,
  syringe: `<g class="nudge"><path d="M5 43 L15 33" stroke="#cfd8dc" stroke-width="2.2"/><path d="M12 30 L29 13 L35 19 L18 36 Z" fill="#e1f5fe" stroke="#90a4ae" stroke-width="2.2"/><path d="M14 30 L21 23 L25 27 L18 34 Z" fill="#26c6da"/><path d="M32 16 L41 7 M37 3 L45 11 M26 10 L38 22" stroke="#90a4ae" stroke-width="3.2"/></g><path class="drop" d="M6 26 q4 5 0 7 q-4 -2 0 -7 Z" fill="#26c6da"/>`,
  blood: `<path class="beat" d="M24 4 Q39 22 39 30 Q39 44 24 44 Q9 44 9 30 Q9 22 24 4 Z" fill="#e53935"/><path d="M24 22 V36 M17 29 H31" stroke="#fff" stroke-width="4"/>`,
  yoga: `<ellipse cx="24" cy="42" rx="20" ry="3.6" fill="#7e57c2"/><g class="beat soft"><circle cx="24" cy="10" r="5" fill="#ffcc9c"/><path d="M24 17 V29" stroke="#26c6da" stroke-width="9"/><path d="M20 19 L11 27 L16 33 M28 19 L37 27 L32 33" stroke="#ffcc9c" stroke-width="3.2"/><path d="M21 33 Q9 32 9 37 Q16 40 29 37 M27 33 Q39 32 39 37 Q32 40 19 37" stroke="#5e35b1" stroke-width="5"/></g>`,
  sauna: `<path d="M3 6 H45 M3 14 H45 M3 22 H45" stroke="#7a4f30" stroke-width="6" stroke-linecap="butt"/><path d="M3 38 H45 M9 40 V45 M39 40 V45" stroke="#d79a56" stroke-width="4.6"/><circle cx="17" cy="13" r="5" fill="#ffcc9c"/><path d="M17 21 V32" stroke="#ffcc9c" stroke-width="8.5"/><path d="M17 33 H28 V43" stroke="#ffcc9c" stroke-width="4.6"/><path d="M15 33 H24" stroke="#fafafa" stroke-width="7"/><path class="glow" d="M31 29 q-4 -4 0 -8 t0 -9 M39 29 q-4 -4 0 -8 t0 -9" stroke="#fff" stroke-width="3"/>`,
  nails: `<path d="M14 22 H34 V39 Q34 44 29 44 H19 Q14 44 14 39 Z" fill="#ec407a"/><path d="M18 27 V37" stroke="#f8bbd0" stroke-width="2.6"/><path class="lid flat" d="M19 21 L20.5 4 H27.5 L29 21 Z" fill="#37474f"/><path class="glow" d="M39 10 l1.6 4 l4 1.6 l-4 1.6 l-1.6 4 l-1.6 -4 l-4 -1.6 l4 -1.6 Z" fill="#ffd54f"/>`,
  graduation: `<path d="M12 23 V34 Q24 42 36 34 V23 Z" fill="#37474f"/><path d="M24 9 L46 20 L24 31 L2 20 Z" fill="#546e7a"/><g class="wag"><path d="M24 20 L40 24 V34" stroke="#ffca28" stroke-width="2.4"/><path d="M38 34 H42 L43 42 H37 Z" fill="#ffca28"/></g>`,
  backpack: `<path d="M18 10 Q18 4 24 4 Q30 4 30 10" stroke="#90a4ae" stroke-width="3"/><path d="M10 21 Q10 9 24 9 Q38 9 38 21 V40 Q38 44 34 44 H14 Q10 44 10 40 Z" fill="#42a5f5"/><path d="M15 29 H33 V40 H15 Z" fill="#1e88e5"/><path d="M15 32.5 H33" stroke="#ffca28" stroke-width="2.4"/><path d="M7 28 V39 M41 28 V39" stroke="#1565c0" stroke-width="4"/><path class="beat" d="M24 14 L25.8 17.8 L30 18.3 L27 21.2 L27.7 25.3 L24 23.3 L20.3 25.3 L21 21.2 L18 18.3 L22.2 17.8 Z" fill="#ffd54f"/>`,
  laptop: `<rect x="8" y="8" width="32" height="24" rx="3" fill="#455a64"/><rect x="11.5" y="11.5" width="25" height="17" fill="#e1f5fe"/><path d="M3 37 H45 L42 42 H6 Z" fill="#90a4ae"/><path class="glow" d="M15 16 H25 M15 20 H31 M15 24 H22" stroke="#42a5f5" stroke-width="2.2"/><path d="M20 37.5 H28" stroke="#546e7a" stroke-width="2"/>`,
  presentation: `<path d="M24 4 V8 M24 34 L14 45 M24 34 L34 45 M24 34 V41" stroke="#a1887f" stroke-width="3"/><rect x="6" y="9" width="36" height="25" fill="#fafafa"/><path d="M4 9 H44" stroke="#78909c" stroke-width="4"/><path d="M14 29 V24 M21 29 V20 M28 29 V22" stroke="#42a5f5" stroke-width="4" stroke-linecap="butt"/><path class="pulse" pathLength="100" d="M12 20 L20 16 L27 18 L36 13" stroke="#ef5350" stroke-width="2.6"/>`,
  briefcase: `<path d="M17 14 V8 H31 V14" stroke="#8d6e63" stroke-width="3.6"/><rect x="4" y="14" width="40" height="27" rx="4" fill="#8d5a3b"/><path d="M4 25 Q24 33 44 25" stroke="#5d3a24" stroke-width="2.6"/><rect class="beat" x="20" y="24" width="8" height="8" rx="2" fill="#ffca28"/>`,
  clock: `<path d="M11 40 L7 44 M37 40 L41 44" stroke="#b0bec5" stroke-width="3.6"/><path d="M5 14 Q6 6 14 6 M43 14 Q42 6 34 6" stroke="#ef5350" stroke-width="4.6"/><circle cx="24" cy="26" r="16" fill="#fafafa" stroke="#ef5350" stroke-width="3.6"/><path d="M24 26 L31 29" stroke="#37474f" stroke-width="3.2"/><path class="turn mid" d="M24 26 V15" stroke="#37474f" stroke-width="2.4"/><circle cx="24" cy="26" r="2" fill="#ef5350"/>`,
  flask: `<path d="M18 6 V19 L7 38 Q5 44 11 44 H37 Q43 44 41 38 L30 19 V6 Z" fill="#e1f5fe" fill-opacity=".35"/><path d="M14 29 q5 -3 10 0 t10 0 L41 40 Q41 43 37 43 H11 Q7 43 7 40 Z" fill="#66bb6a"/><path d="M18 6 V19 L7 38 Q5 44 11 44 H37 Q43 44 41 38 L30 19 V6 M15 5.5 H33" stroke="#cfd8dc" stroke-width="2.8"/><g class="glow" fill="#e8f5e9"><circle cx="18" cy="36" r="2.4"/><circle cx="27" cy="39" r="2"/><circle cx="29" cy="33" r="1.8"/><circle cx="24" cy="23" r="1.8"/></g>`,
  blocks: `<rect x="3" y="25" width="19" height="19" rx="2.5" fill="#ef5350"/><rect x="26" y="25" width="19" height="19" rx="2.5" fill="#42a5f5"/><path d="M8.5 39.5 L12.5 29.5 L16.5 39.5 M10 36.5 H15 M39 32 a4.5 4.5 0 1 0 0 5" stroke="#fff" stroke-width="2.4"/><g class="bounce small"><rect x="14.5" y="5" width="19" height="19" rx="2.5" fill="#ffca28"/><path d="M21 9.5 V19.5 M21 9.5 h3 a2.3 2.3 0 0 1 0 5 h-3 h3.5 a2.4 2.4 0 0 1 0 5 h-3.5" stroke="#fff" stroke-width="2.4"/></g>`,
  heart: `<g class="beat"><path d="M19 38 C5 29 2 20 6 14 C10 8 17 10 19 16 C21 10 28 8 32 14 C36 20 33 29 19 38 Z" fill="#ec407a"/><path d="M9 18 q0 -4 4 -4.5" stroke="#fff" stroke-width="2.4" opacity=".7"/></g><path class="glow" d="M37 43 C30 38.5 28.5 34 30.5 31 C32.5 28 36 29 37 32 C38 29 41.5 28 43.5 31 C45.5 34 44 38.5 37 43 Z" fill="#ff8ab0"/>`,
  cat: `<g class="tilt"><path d="M8 7 L18 13 Q24 11.5 30 13 L40 7 L41 25 Q41 41 24 41 Q7 41 7 25 Z" fill="#ffa04d"/><path d="M11.5 12 L16 15 L12 19 Z M36.5 12 L32 15 L36 19 Z" fill="#ffd0a6"/><path d="M24 13 V19 M19 14 V18 M29 14 V18" stroke="#d9731c" stroke-width="2.4"/><ellipse cx="17" cy="25" rx="2" ry="3" fill="#263238"/><ellipse cx="31" cy="25" rx="2" ry="3" fill="#263238"/><path d="M22 30 H26 L24 32.5 Z" fill="#ec407a"/><path d="M24 32.5 q-2 4 -5 2 M24 32.5 q2 4 5 2" stroke="#6d3b12" stroke-width="1.7"/><path d="M3 28 L11 30 M3 35 L11 33.5 M45 28 L37 30 M45 35 L37 33.5" stroke="#fff3e0" stroke-width="1.5"/></g>`,
  fish: `<g class="glow" stroke="#b3e5fc" stroke-width="1.8"><circle cx="8" cy="12" r="2.6"/><circle cx="13" cy="6" r="1.8"/><circle cx="5" cy="20" r="1.5"/></g><g class="drift"><path d="M34 26 L46 16 Q43 26 46 36 Z" fill="#ff7043"/><path d="M5 27 Q15 12 28 16 Q34 19 37 26 Q34 34 28 37 Q15 41 5 27 Z" fill="#ff8a50"/><path d="M19 15.5 Q23 26 19 38 M28 16.5 Q32 26 28 36.5" stroke="#fff" stroke-width="3.2"/><circle cx="12.5" cy="25" r="1.9" fill="#263238"/></g>`,
  bee: `<g class="bounce small"><g class="glow"><ellipse cx="20" cy="13" rx="6" ry="9" transform="rotate(-18 20 13)" fill="#e1f5fe"/><ellipse cx="31" cy="13" rx="6" ry="9" transform="rotate(18 31 13)" fill="#e1f5fe"/></g><ellipse cx="26" cy="28" rx="16" ry="11" fill="#ffca28"/><path d="M22 17.5 V38.5 M30 17.5 V38.5 M37 21 V35" stroke="#3e2723" stroke-width="4" stroke-linecap="butt"/><path d="M42 28 H46" stroke="#3e2723" stroke-width="2.4"/><circle cx="15" cy="26" r="1.8" fill="#3e2723"/><path d="M13 19 Q9 14 6 16" stroke="#3e2723" stroke-width="2"/></g>`,
  ballot: `<g class="nudge down"><rect x="15" y="4" width="18" height="21" rx="1.5" fill="#fafafa"/><path d="M19 12.5 L22.5 16 L29 8.5" stroke="#43a047" stroke-width="3"/></g><path d="M6 24 H42 V44 H6 Z" fill="#5c6bc0"/><path d="M4 23.5 H44" stroke="#3949ab" stroke-width="4.6"/><path d="M14 23.5 H34" stroke="#1a237e" stroke-width="2.4"/><path d="M17 34 H31" stroke="#c5cae9" stroke-width="3"/>`,
  scales: `<path d="M24 6 V41 M14 43 H34" stroke="#ffb300" stroke-width="3.6"/><g class="tilt"><path d="M7 13 H41" stroke="#ffb300" stroke-width="3.2"/><path d="M10 13 L4.5 28 H15.5 Z M38 13 L32.5 28 H43.5 Z" stroke="#cfd8dc" stroke-width="1.7"/><path d="M3 28 H17 Q16 34.5 10 34.5 Q4 34.5 3 28 Z M31 28 H45 Q44 34.5 38 34.5 Q32 34.5 31 28 Z" fill="#ffca28"/></g><circle cx="24" cy="7" r="3" fill="#ffca28"/>`,
  document: `<path d="M9 4 H30 L39 13 V44 H9 Z" fill="#eceff1"/><path d="M30 4 V13 H39 Z" fill="#b0bec5"/><path d="M15 17 H28 M15 23 H33 M15 29 H33" stroke="#90a4ae" stroke-width="2.4"/><path class="pulse" pathLength="100" d="M15 38 q3 -6 5 -1 q2 4 5 -2 q2 3 7 1" stroke="#1e88e5" stroke-width="2.4"/>`,
  shield: `<path d="M24 4 L41 10 V22 Q41 37 24 45 Q7 37 7 22 V10 Z" fill="#42a5f5"/><path d="M24 4 L41 10 V22 Q41 37 24 45 Z" fill="#1e88e5"/><path class="beat" d="M15.5 24 L22 30.5 L33 17.5" stroke="#fff" stroke-width="4.4"/>`,
  fire: `<path class="beat" d="M25 3 Q26 12 34 18 Q41 25 39 33 Q37 44 24 45 Q10 44 9 32 Q9 24 15 19 Q16 25 20 25 Q16 13 25 3 Z" fill="#f4511e"/><path class="flame" d="M25 23 Q26 28 30 31 Q33 42 24 42 Q15 42 17 33 Q19 34 21 33 Q20 27 25 23 Z"/>`,
  rocket: `<g class="nudge"><path d="M17 26 L7 28 L14 18 L21 18 Z M22 31 L20 41 L30 34 V27 Z" fill="#ef5350"/><path d="M16 27 Q22 9 43 5 Q39 26 21 32 Z" fill="#eceff1"/><path d="M36 7.5 L40.5 12 Q42 9 43 5 Q39 6 36 7.5 Z" fill="#ef5350"/><circle cx="29.5" cy="18.5" r="4" fill="#42a5f5" stroke="#90a4ae" stroke-width="2"/></g><path class="flame" d="M14 30 Q7 32 5 43 Q16 41 18 34 Z"/>`,
  umbrella: `<g class="tilt"><path d="M24 10 V38 q0 5 -5 5 q-4 0 -4 -4" stroke="#a1887f" stroke-width="3"/><path d="M4 26 Q5 8 24 8 Q43 8 44 26 q-5 -5 -10 0 q-5 -5 -10 0 q-5 -5 -10 0 q-5 -5 -10 0 Z" fill="#7e57c2"/><path d="M14 26 Q15 13 24 8 Q33 13 34 26 q-5 -5 -10 0 q-5 -5 -10 0 Z" fill="#9575cd"/><path d="M24 8 V5" stroke="#a1887f" stroke-width="3"/></g><path class="drop" d="M34 33 V37 M41 32 V36 M8 33 V37" stroke="#4fc3f7" stroke-width="2.6"/>`,
};

return { default: main };
})();
modules['src/icons/holidays.js'] = (() => {
const main = {
  pumpkin: `<path d="M24 13 Q23 7 28 4" stroke="#66bb6a" stroke-width="4"/><ellipse cx="13" cy="28" rx="9" ry="14" fill="#ef6c00"/><ellipse cx="35" cy="28" rx="9" ry="14" fill="#ef6c00"/><ellipse cx="24" cy="28" rx="11" ry="15" fill="#fb8c00"/><path class="glow" d="M13 25 L17 19 L20 25 Z M28 25 L31 19 L35 25 Z M12 31 L17 33 L20 31 L24 34 L28 31 L31 33 L36 31 Q33 40 24 40 Q15 40 12 31 Z" fill="#ffee58"/>`,
  mask: `<g class="tilt"><path d="M34 17 Q38 3 45 3 Q45 12 38 20 M12 17 Q10 6 4 5" stroke="#26c6da" stroke-width="4"/><path d="M4 17 Q14 12 24 18 Q34 12 44 17 Q45 34 33 34 Q27 34 24 28 Q21 34 15 34 Q3 34 4 17 Z" fill="#ab47bc"/><path d="M10 23 Q15 19 20 25 Q15 29 10 23 Z M38 23 Q33 19 28 25 Q33 29 38 23 Z" fill="#311b3f"/></g><g class="glow"><circle cx="24" cy="21" r="1.8" fill="#ffd54f"/><circle cx="10" cy="40" r="2" fill="#ffd54f"/><circle cx="24" cy="42" r="2" fill="#ef5350"/><circle cx="38" cy="40" r="2" fill="#66bb6a"/></g>`,
  menorah: `<path d="M24 16 V41 M15 43 H33 M6 17 Q6 33 24 33 Q42 33 42 17 M12 17 Q12 28 24 28 Q36 28 36 17 M18 17 Q18 23 24 23 Q30 23 30 17" stroke="#ffca28" stroke-width="2.6"/><g class="flame"><path d="M6 6 q3.4 4 0 7.5 q-3.4 -3.5 0 -7.5 Z M12 6 q3.4 4 0 7.5 q-3.4 -3.5 0 -7.5 Z M18 6 q3.4 4 0 7.5 q-3.4 -3.5 0 -7.5 Z M24 3 q3.4 4 0 7.5 q-3.4 -3.5 0 -7.5 Z M30 6 q3.4 4 0 7.5 q-3.4 -3.5 0 -7.5 Z M36 6 q3.4 4 0 7.5 q-3.4 -3.5 0 -7.5 Z M42 6 q3.4 4 0 7.5 q-3.4 -3.5 0 -7.5 Z"/></g>`,
  crescent: `<path d="M29 6 A18.5 18.5 0 1 0 41 33 A15.5 15.5 0 0 1 29 6 Z" fill="#ffd54f"/><path class="beat" d="M36 12 L38 17 L43.5 17.4 L39.3 21 L40.6 26.3 L36 23.4 L31.4 26.3 L32.7 21 L28.5 17.4 L34 17 Z" fill="#fff59d"/>`,
  wreath: `<path d="M13 30 V17 M20.5 27 V14 M28 27 V17 M35.5 30 V20" stroke="#ef5350" stroke-width="5" stroke-linecap="butt"/><g class="flame"><path d="M13 6 q4 5 0 9 q-4 -4 0 -9 Z M20.5 3 q4 5 0 9 q-4 -4 0 -9 Z"/></g><ellipse cx="24" cy="34" rx="18" ry="7" stroke="#388e3c" stroke-width="7"/><path d="M8 30 L4 27 M8 38 L4 41 M17 41 L15 45 M31 41 L33 45 M40 38 L44 41 M40 30 L44 27 M24 41 V45" stroke="#66bb6a" stroke-width="2.6"/><g class="glow"><circle cx="9" cy="35" r="2.2" fill="#e53935"/><circle cx="39" cy="35" r="2.2" fill="#e53935"/><circle cx="24" cy="40.5" r="2.2" fill="#ffd54f"/></g>`,
  santa: `<g class="tilt"><path d="M9 32 Q9 9 29 7 Q41 9 42 24 Q36 17 33 17 L38 32 Z" fill="#e53935"/><circle cx="42" cy="26" r="4.6" fill="#fff"/><path d="M8 35 H39" stroke="#fff" stroke-width="8.5"/></g><g class="glow" fill="#b3e5fc"><circle cx="7" cy="10" r="1.9"/><circle cx="17" cy="5" r="1.9"/><circle cx="44" cy="8" r="1.9"/></g>`,
  clover: `<g class="tilt"><path d="M24 25 Q25 36 31 44" stroke="#2e7d32" stroke-width="3.4"/><path d="M24 24 Q9 21 13 11 Q18 7 24 14 Q30 7 35 11 Q39 21 24 24 Z" fill="#43a047"/><path d="M24 24 Q9 13 5 23 Q5 29 13 29 Q12 37 19 36 Q26 33 24 24 Z" fill="#66bb6a"/><path d="M24 24 Q39 13 43 23 Q43 29 35 29 Q36 37 29 36 Q22 33 24 24 Z" fill="#66bb6a"/></g>`,
  turkey: `<g class="tilt"><path d="M5 26 Q3 15 12 13 Q15 4 24 5 Q33 4 36 13 Q45 15 43 26 Q42 34 33 34 H15 Q6 34 5 26 Z" fill="#e8742c"/><path d="M12 13 L20 28 M24 5 V25 M36 13 L28 28 M5 26 L19 32 M43 26 L29 32" stroke="#ffca28" stroke-width="2.8"/></g><path d="M24 15 Q30 15 29 22 Q36 26 35 34 Q34 42 24 42 Q14 42 13 34 Q12 26 19 22 Q18 15 24 15 Z" fill="#7a4a2b"/><circle cx="21.8" cy="20" r="1.3" fill="#fff"/><circle cx="26.2" cy="20" r="1.3" fill="#fff"/><path d="M22.5 23 H25.5 L24 26 Z" fill="#ffb300"/><path d="M24 26 v3.5" stroke="#e53935" stroke-width="2.4"/><path d="M20 42 V45 M28 42 V45" stroke="#ffb300" stroke-width="2.4"/>`,
};

return { default: main };
})();
modules['src/icons/animals.js'] = (() => {
const eyes = (x1, x2, y, r = 1.8) => `<circle cx="${x1}" cy="${y}" r="${r}" fill="#263238"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#263238"/>`;
const muzzle = (y, color = '#5d4037') => `<path d="M24 ${y} v3 M24 ${y + 3} q-2 3 -5 1.5 M24 ${y + 3} q2 3 5 1.5" stroke="${color}" stroke-width="1.8"/>`;

const main = {
  dog: `<g class="tilt"><path d="M12 14 Q12 7 24 7 Q36 7 36 14 L37 29 Q36 42 24 42 Q12 42 11 29 Z" fill="#c98a4b"/><path d="M13 10 Q3 9 4 25 Q6 32 11 27 Z M35 10 Q45 9 44 25 Q42 32 37 27 Z" fill="#7a4a2b"/><ellipse cx="24" cy="31" rx="9" ry="8" fill="#f3dcc0"/>${eyes(18, 30, 20)}<ellipse cx="24" cy="27" rx="3.4" ry="2.4" fill="#3e2723"/>${muzzle(29)}<path d="M22 36 h4 v3 a2 2 0 0 1 -4 0 Z" fill="#ec407a"/></g>`,
  horse: `<g class="tilt"><path d="M18 8 L20 3 L25 8 Q36 10 40 26 L42 44 H22 L23 30 Q17 34 11 35 Q5 33 7 28 L15 13 Z" fill="#a9683a"/><path d="M23 6 Q38 6 42 24 Q44 34 43 42 L36 40 Q37 20 25 11 Z" fill="#5d3420"/><circle cx="19" cy="17" r="1.9" fill="#263238"/><path d="M9 30 h.1" stroke="#3e2723" stroke-width="2.6"/></g>`,
  cow: `<g class="tilt"><path d="M11 12 Q6 10 7 4 M37 12 Q42 10 41 4" stroke="#e0c9a6" stroke-width="3.6"/><path d="M13 14 L3 15 Q4 23 13 21 Z M35 14 L45 15 Q44 23 35 21 Z" fill="#f8bbd0"/><path d="M12 11 Q24 5 36 11 L35 30 H13 Z" fill="#fafafa"/><path d="M12 11 Q18 7 22 8 Q23 20 13 22 Z" fill="#37474f"/>${eyes(18, 30, 20)}<rect x="10" y="27" width="28" height="16" rx="8" fill="#f8a5b8"/><path d="M18 35 h.1 M30 35 h.1" stroke="#b0566c" stroke-width="3.6"/></g>`,
  pig: `<g class="tilt"><path d="M9 8 L20 11 L10 21 Z M39 8 L28 11 L38 21 Z" fill="#ec7fa0"/><circle cx="24" cy="26" r="17" fill="#f8a5b8"/>${eyes(16, 32, 21)}<ellipse cx="24" cy="29" rx="8" ry="6" fill="#ec7fa0"/><path d="M21 29 h.1 M27 29 h.1" stroke="#8e3a55" stroke-width="3.2"/><path d="M20 38 q4 3 8 0" stroke="#8e3a55" stroke-width="1.8"/></g>`,
  sheep: `<g class="bounce small"><path d="M16 36 V44 M31 36 V44" stroke="#37474f" stroke-width="4"/><g fill="#fafafa"><circle cx="17" cy="19" r="8"/><circle cx="28" cy="16" r="8.5"/><circle cx="37" cy="23" r="7.5"/><circle cx="34" cy="32" r="7.5"/><circle cx="23" cy="33" r="8"/><circle cx="27" cy="25" r="9"/></g><path d="M5 21 Q12 13 19 21 Q19 34 12 34 Q5 34 5 21 Z" fill="#455a64"/><circle cx="9.5" cy="24" r="1.5" fill="#fff"/><circle cx="14.5" cy="24" r="1.5" fill="#fff"/></g>`,
  chicken: `<path d="M20 38 V44 H16 M28 38 V44 H24" stroke="#ffb300" stroke-width="2.6"/><g class="bounce small"><path d="M9 16 Q9 8 17 8 Q24 8 25 18 L43 12 Q45 39 25 39 Q8 39 9 16 Z" fill="#fafafa"/><path d="M12 9 q-1 -6 3 -5 q2 -4 4 0 q4 -1 3 5 Z" fill="#e53935"/><path d="M9 15 L2 18 L9 20 Z" fill="#ffb300"/><path d="M9 21 q-3 5 1 5 q3 -1 1 -5 Z" fill="#e53935"/><circle cx="15" cy="15" r="1.8" fill="#263238"/><path d="M22 26 q8 7 14 -1" stroke="#cfd8dc" stroke-width="3"/></g>`,
  duck: `<g class="bounce small"><path d="M14 20 Q6 7 18 6 Q29 6 26 20 Q36 23 45 16 Q46 39 24 39 Q7 38 14 20 Z" fill="#ffd54f"/><path d="M11 13 L2 16 L12 19 Z" fill="#ff8a3c"/><circle cx="17" cy="12.5" r="1.9" fill="#263238"/><path d="M23 27 q8 7 14 -2" stroke="#ffb300" stroke-width="3"/></g><g class="wave"><path d="M0 41 q4 -4 8 0 t8 0 t8 0 t8 0 t8 0 t8 0" stroke="#4fc3f7" stroke-width="3.6"/></g>`,
  rabbit: `<g class="tilt"><path d="M18 21 Q9 4 15 3 Q21 3 22 20 Z M30 21 Q39 4 33 3 Q27 3 26 20 Z" fill="#eceff1"/><path d="M18 16 Q14 7 16 6 Q19 8 20 17 Z M30 16 Q34 7 32 6 Q29 8 28 17 Z" fill="#f8a5b8"/><ellipse cx="24" cy="31" rx="14" ry="13" fill="#eceff1"/>${eyes(18, 30, 28)}<path d="M22 32 H26 L24 34 Z" fill="#ec407a"/>${muzzle(34, '#78909c')}<path d="M22 39 h4 v3.5 h-4 Z" fill="#fff"/></g>`,
  hamster: `<g class="tilt"><circle cx="12" cy="13" r="5.5" fill="#d98e4a"/><circle cx="36" cy="13" r="5.5" fill="#d98e4a"/><ellipse cx="24" cy="26" rx="18" ry="16" fill="#eaa863"/><ellipse cx="15" cy="32" rx="8" ry="7" fill="#fff3e0"/><ellipse cx="33" cy="32" rx="8" ry="7" fill="#fff3e0"/>${eyes(17, 31, 22, 2.2)}<path d="M22 27 H26 L24 29.5 Z" fill="#ec407a"/>${muzzle(29)}</g>`,
  bird: `<path d="M3 41 H45" stroke="#8d6e63" stroke-width="3.6"/><path d="M22 36 V41 M28 36 V41" stroke="#ffb300" stroke-width="2.4"/><g class="bounce small"><path d="M9 17 Q9 7 19 7 Q28 8 30 18 L46 25 L33 29 Q30 37 22 36 Q9 34 9 17 Z" fill="#42a5f5"/><path d="M10 13 L2 16 L10 19 Z" fill="#ffb300"/><path d="M12 24 Q14 34 23 34 Q20 24 12 24 Z" fill="#ff8a65"/><circle cx="16" cy="14.5" r="1.9" fill="#263238"/><path d="M22 20 Q31 20 33 27 Q24 29 22 20 Z" fill="#1e88e5"/></g>`,
  owl: `<g class="tilt"><path d="M9 7 L18 11 H30 L39 7 V28 Q39 43 24 43 Q9 43 9 28 Z" fill="#8d6e63"/><path d="M16 29 q8 -5 16 0 q-1 12 -8 12 q-7 0 -8 -12 Z" fill="#d7bfa6"/><circle cx="17" cy="19" r="7" fill="#fff3e0"/><circle cx="31" cy="19" r="7" fill="#fff3e0"/>${eyes(17, 31, 19, 3)}<path d="M21.5 23 H26.5 L24 28 Z" fill="#ffb300"/></g><path d="M18 44 h3 M27 44 h3" stroke="#ffb300" stroke-width="2.8"/>`,
  penguin: `<g class="tilt"><path d="M10 22 L4 32 M38 22 L44 32" stroke="#37474f" stroke-width="4.4"/><path d="M24 4 Q37 4 37 26 Q38 43 24 43 Q10 43 11 26 Q11 4 24 4 Z" fill="#37474f"/><path d="M24 14 Q31 9 32 17 Q33 41 24 41 Q15 41 16 17 Q17 9 24 14 Z" fill="#fafafa"/>${eyes(20.5, 27.5, 17, 1.6)}<path d="M21 20 H27 L24 24 Z" fill="#ffb300"/><path d="M14 44 H21 M27 44 H34" stroke="#ffb300" stroke-width="3.4"/></g>`,
  lion: `<g class="tilt"><circle cx="24" cy="24" r="18" fill="#bf6a26"/><circle cx="24" cy="24" r="19" stroke="#a3561a" stroke-width="4" stroke-dasharray="4 5.95"/><circle cx="24" cy="26" r="12.5" fill="#ffc266"/>${eyes(19, 29, 23)}<path d="M21 28 H27 L24 31 Z" fill="#6d3b12"/>${muzzle(31, '#6d3b12')}</g>`,
  monkey: `<g class="tilt"><circle cx="7" cy="23" r="5.5" fill="#d7a06d"/><circle cx="41" cy="23" r="5.5" fill="#d7a06d"/><circle cx="24" cy="24" r="17" fill="#7a4a2b"/><path d="M24 17 Q35 10 36 21 Q36 39 24 39 Q12 39 12 21 Q13 10 24 17 Z" fill="#edc39a"/>${eyes(19, 29, 22)}<path d="M22 28 h.1 M26 28 h.1" stroke="#5d3420" stroke-width="2"/><path d="M18 32 q6 5 12 0" stroke="#5d3420" stroke-width="2.2"/></g>`,
  giraffe: `<g class="wag"><path d="M17 12 V5 M27 12 V5" stroke="#8d5a2b" stroke-width="3"/><circle cx="17" cy="4.5" r="2.2" fill="#6d3b12"/><circle cx="27" cy="4.5" r="2.2" fill="#6d3b12"/><path d="M12 12 H31 L33 45 H19 L20 28 H12 Q6 28 7 22 Z" fill="#ffca5f"/><path d="M33 14 L40 11 L34 20 Z" fill="#ffca5f"/><path d="M27 21 h.1 M24 31 h.1 M29 37 h.1 M23 42 h.1 M29 29 h.1" stroke="#b56a28" stroke-width="4.6"/><circle cx="17" cy="17.5" r="1.9" fill="#263238"/><path d="M10 23.5 h.1" stroke="#8d5a2b" stroke-width="2.2"/></g>`,
  bear: `<g class="tilt"><circle cx="11" cy="12" r="6.5" fill="#7a4a2b"/><circle cx="37" cy="12" r="6.5" fill="#7a4a2b"/><circle cx="11" cy="12" r="3" fill="#c98a5f"/><circle cx="37" cy="12" r="3" fill="#c98a5f"/><circle cx="24" cy="25" r="17.5" fill="#8d5a3b"/><ellipse cx="24" cy="31" rx="8.5" ry="7" fill="#e3bd97"/>${eyes(17, 31, 21)}<ellipse cx="24" cy="28" rx="3.2" ry="2.2" fill="#3e2723"/>${muzzle(30)}</g>`,
  fox: `<g class="tilt"><path d="M6 5 L18 13 H30 L42 5 L43 23 L24 43 L5 23 Z" fill="#f4782a"/><path d="M5 23 Q17 23 24 36 Q31 23 43 23 L24 43 Z" fill="#fff3e0"/><path d="M9 11 L15 15 L10 19 Z M39 11 L33 15 L38 19 Z" fill="#5d3420"/>${eyes(17, 31, 22)}<circle cx="24" cy="40.5" r="2.8" fill="#263238"/></g>`,
  hedgehog: `<g class="drift"><path d="M8 34 L4 25 L10 26 L8 16 L16 19 L17 9 L24 15 L29 7 L32 16 L40 13 L38 23 L45 24 L36 36 Z" fill="#6d4c41"/><path d="M3 34 Q8 22 20 24 Q28 30 26 39 H10 Q4 39 3 34 Z" fill="#e3bd97"/><circle cx="4.5" cy="33.5" r="2.4" fill="#263238"/><circle cx="13" cy="30" r="1.7" fill="#263238"/><path d="M14 40 V42 M32 38 V42" stroke="#a1785a" stroke-width="4"/></g>`,
  turtle: `<g class="drift"><circle cx="8" cy="25" r="5.5" fill="#9ccc65"/><path d="M15 34 V40 M35 34 V40 M41 33 L46 35" stroke="#9ccc65" stroke-width="6"/><path d="M12 33 Q13 13 27 13 Q41 13 42 33 Z" fill="#43a047"/><path d="M22 15 L20 24 L27 29 L34 24 L32 15 M20 24 L14 26 M34 24 L41 26 M27 29 V33" stroke="#2e7d32" stroke-width="2.2"/><path d="M11 33.5 H43" stroke="#c5e1a5" stroke-width="3.4"/><circle cx="6.5" cy="24" r="1.3" fill="#263238"/></g>`,
  snake: `<g class="nudge"><path d="M12 42 H31 Q40 42 40 35 Q40 28 31 28 H18 Q9 28 9 21 Q9 13 18 13 H29" stroke="#66bb6a" stroke-width="8"/><path d="M14 42 H31 Q40 42 40 35 Q40 28 31 28 H18 Q9 28 9 21 Q9 13 18 13" stroke="#c5e1a5" stroke-width="2.4" stroke-dasharray="1 6"/><ellipse cx="32" cy="12.5" rx="7.5" ry="6" fill="#66bb6a"/><circle cx="33" cy="10.5" r="1.5" fill="#263238"/></g><path class="glow" d="M40 13 H44 L46 11 M44 13 L46 15" stroke="#ef5350" stroke-width="1.7"/>`,
  frog: `<g class="bounce small"><circle cx="13" cy="14" r="7" fill="#66bb6a"/><circle cx="35" cy="14" r="7" fill="#66bb6a"/><ellipse cx="24" cy="27" rx="20" ry="14" fill="#66bb6a"/><circle cx="13" cy="13.5" r="4" fill="#fff"/><circle cx="35" cy="13.5" r="4" fill="#fff"/>${eyes(13, 35, 13.5, 2)}<path d="M10 28 q14 10 28 0" stroke="#2e7d32" stroke-width="2.6"/></g><path d="M9 43 H39" stroke="#43a047" stroke-width="4"/>`,
  butterfly: `<g class="beat soft"><path d="M23 22 Q8 2 4 13 Q3 25 21 26 Q5 28 10 38 Q17 45 23 28 Z" fill="#ab47bc"/><path d="M25 22 Q40 2 44 13 Q45 25 27 26 Q43 28 38 38 Q31 45 25 28 Z" fill="#ab47bc"/><g fill="#ffd54f"><circle cx="11" cy="15" r="2.8"/><circle cx="37" cy="15" r="2.8"/><circle cx="15" cy="35" r="2.3"/><circle cx="33" cy="35" r="2.3"/></g></g><path d="M24 15 V37" stroke="#4a2c5a" stroke-width="4"/><path d="M23 13 L18 6 M25 13 L30 6" stroke="#4a2c5a" stroke-width="1.9"/>`,
  ladybug: `<g class="drift"><path d="M9 21 L4 18 M8 29 H2 M10 36 L5 40 M39 21 L44 18 M40 29 H46 M38 36 L43 40 M20 9 L16 4 M28 9 L32 4" stroke="#263238" stroke-width="2.2"/><circle cx="24" cy="14" r="8" fill="#263238"/><ellipse cx="24" cy="28" rx="16" ry="15.5" fill="#e53935"/><path d="M24 13 V43" stroke="#263238" stroke-width="2.2"/><g fill="#263238"><circle cx="16" cy="22" r="3"/><circle cx="32" cy="22" r="3"/><circle cx="15" cy="32" r="3"/><circle cx="33" cy="32" r="3"/></g></g>`,
  dolphin: `<g class="nudge"><path d="M3 25 Q9 21 13 17 Q21 8 33 12 L31 5 Q39 8 39 16 Q46 25 40 38 L46 43 L36 44 L30 38 L36 37 Q37 27 29 25 Q20 24 14 27 Z" fill="#4f9ddb"/><path d="M8 26 Q20 20 30 25 Q20 24 14 27 Z" fill="#e1f5fe"/><path d="M22 24 L20 33 L28 26 Z" fill="#3880bd"/><circle cx="16.5" cy="19" r="1.6" fill="#263238"/></g><path class="glow" d="M4 41 q4 -4 8 0 t8 0" stroke="#4fc3f7" stroke-width="3.2"/>`,
  whale: `<path class="glow" d="M17 14 V8 M17 9 Q16 3 10 5 M17 9 Q18 3 24 5" stroke="#81d4fa" stroke-width="2.8"/><g class="bounce small"><path d="M3 28 Q3 15 18 15 Q30 15 35 26 Q41 26 41 18 L35 13 Q41 11 42.5 14 Q45 10 47 13 Q48 38 30 40 H15 Q3 40 3 28 Z" fill="#1e88e5"/><path d="M4 31 H24 Q26 37 20 40 H15 Q5 39 4 31 Z" fill="#e1f5fe"/><circle cx="12" cy="25" r="1.9" fill="#263238"/></g><path d="M3 44 H45" stroke="#4fc3f7" stroke-width="2.8"/>`,
  shark: `<g class="drift"><path d="M21 6 Q32 13 33 33 H15 Q23 23 21 6 Z" fill="#78909c"/></g><g class="wave"><path d="M-8 34 q4 -5 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 V46 H-8 Z" fill="#0288d1"/><path d="M-8 34 q4 -5 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0" stroke="#4fc3f7" stroke-width="3.2"/></g>`,
  octopus: `<g class="bounce small"><path d="M14 27 Q12 38 4 36 M19 29 Q19 42 11 43 M24 30 V44 M29 29 Q29 42 37 43 M34 27 Q36 38 44 36" stroke="#8e44ad" stroke-width="4.6"/><path d="M10 20 Q10 4 24 4 Q38 4 38 20 Q38 32 24 32 Q10 32 10 20 Z" fill="#ab47bc"/><circle cx="19" cy="19" r="3.6" fill="#fff"/><circle cx="29" cy="19" r="3.6" fill="#fff"/>${eyes(19.5, 28.5, 19.5)}<path d="M21 26 q3 2.5 6 0" stroke="#4a148c" stroke-width="2"/></g>`,
  crab: `<g class="wag"><path d="M13 24 L8 16 M35 24 L40 16" stroke="#e53935" stroke-width="3.8"/><path d="M8 17 Q0 14 4 5 L8 11 L12 5 Q16 13 8 17 Z M40 17 Q48 14 44 5 L40 11 L36 5 Q32 13 40 17 Z" fill="#ef5350"/></g><path d="M12 33 L4 36 M14 37 L8 43 M36 33 L44 36 M34 37 L40 43" stroke="#e53935" stroke-width="3"/><ellipse cx="24" cy="30" rx="14" ry="10" fill="#ef5350"/><path d="M19 21 V15 M29 21 V15" stroke="#ef5350" stroke-width="2.6"/>${eyes(19, 29, 14.5, 2.4)}<path d="M19 32 q5 4 10 0" stroke="#8e1b1b" stroke-width="2.2"/>`,
  deer: `<g class="tilt"><path d="M17 15 L11 3 M13 8 L6 7 M15 11 L17 4 M31 15 L37 3 M35 8 L42 7 M33 11 L31 4" stroke="#a1785a" stroke-width="2.8"/><path d="M15 18 L5 18 L14 24 Z M33 18 L43 18 L34 24 Z" fill="#a9683a"/><path d="M14 17 Q24 10 34 17 L30 37 Q24 46 18 37 Z" fill="#b9783f"/><path d="M19 33 Q24 28 29 33 Q29 43 24 43 Q19 43 19 33 Z" fill="#f0d9bf"/>${eyes(19, 29, 23)}<ellipse cx="24" cy="36" rx="3.2" ry="2.3" fill="#3e2723"/></g>`,
  dinosaur: `<g class="drift"><path d="M13 14 L16 8 L20 12 L25 9 L27 17 L33 18 L33 25 L39 27 L38 32" fill="#ffb74d"/><path d="M4 10 Q4 5 10 5 H15 Q21 6 21 14 V20 Q32 19 36 30 Q39 38 46 36 Q42 44 34 41 V45 H28 V39 H22 V45 H16 V37 Q12 32 13 24 V18 H8 Q3 17 4 10 Z" fill="#66bb6a"/><circle cx="12" cy="10" r="1.7" fill="#263238"/><path d="M5 14 H11" stroke="#2e7d32" stroke-width="1.9"/><path d="M14 26 L9 28" stroke="#66bb6a" stroke-width="3"/></g>`,
  unicorn: `<path class="glow" d="M22 9 L33 1 L27 12 Z" fill="#ffd54f" transform="rotate(-28 26 8)"/><g class="tilt"><path d="M19 11 L23 5 L27 11 Q37 14 39 27 L40 44 H22 L23 31 Q17 34 11 35 Q5 33 7 28 L15 15 Z" fill="#fafafa"/><path d="M26 9 Q40 11 42 26 L43 43" stroke="#ec7fc0" stroke-width="4.4"/><path d="M29 14 Q37 19 37 31 V41" stroke="#7e9cf0" stroke-width="4"/><circle cx="19" cy="19" r="1.9" fill="#4a2c5a"/><path d="M9 30 h.1" stroke="#b39ddb" stroke-width="2.4"/></g>`,
  parrot: `<path d="M4 34 H44" stroke="#8d6e63" stroke-width="3.6"/><g class="tilt"><path d="M14 14 Q14 4 24 4 Q35 5 35 18 Q35 33 27 34 L30 46 L20 34 Q13 28 14 14 Z" fill="#43a047"/><path d="M14 13 Q14 4 24 4 Q30 5 31 12 Q22 18 14 13 Z" fill="#e53935"/><path d="M14 9 Q6 9 9 18 Q14 17 16 13 Z" fill="#ffca28"/><path d="M24 19 Q35 17 34 26 Q31 33 26 33 Z" fill="#1e88e5"/><circle cx="20.5" cy="10.5" r="1.9" fill="#263238"/></g>`,
  mouse: `<g class="drift"><path d="M38 34 Q48 33 45 22 Q43 16 38 20" stroke="#f8a5b8" stroke-width="2.6"/><path d="M3 34 Q9 17 24 18 Q40 19 40 38 H10 Q3 38 3 34 Z" fill="#90a4ae"/><circle cx="19" cy="17" r="7" fill="#b0bec5"/><circle cx="19" cy="17" r="4" fill="#f8a5b8"/><circle cx="11" cy="28" r="1.7" fill="#263238"/><circle cx="3.5" cy="34" r="2.2" fill="#ec407a"/><path d="M14 40 h4 M30 40 h4" stroke="#f8a5b8" stroke-width="3"/></g>`,
  squirrel: `<g class="tilt"><path d="M28 42 Q47 39 44 21 Q42 6 31 9 Q24 13 31 19 Q36 24 27 33 Z" fill="#c0602a"/><path d="M10 14 L12 6 L18 11 Q25 14 22 22 Q31 29 28 43 H13 L16 33 L9 30 L15 25 Q6 25 6 19 Q7 15 10 14 Z" fill="#e07a3a"/><circle cx="13" cy="17" r="1.7" fill="#263238"/><ellipse cx="8" cy="30" rx="3.6" ry="4.2" fill="#8d5a2b"/></g><path d="M8 44 H40" stroke="#66bb6a" stroke-width="2.8"/>`,
  spider: `<path d="M24 2 V17" stroke="#b0bec5" stroke-width="1.7"/><g class="bounce small"><path d="M16 21 L6 13 L3 18 M15 25 L4 25 L2 31 M16 30 L7 35 L6 42 M32 21 L42 13 L45 18 M33 25 L44 25 L46 31 M32 30 L41 35 L42 42" stroke="#546e7a" stroke-width="2.4"/><circle cx="24" cy="31" r="10" fill="#546e7a"/><circle cx="24" cy="20" r="6.5" fill="#455a64"/><circle cx="21.5" cy="19.5" r="1.7" fill="#fff"/><circle cx="26.5" cy="19.5" r="1.7" fill="#fff"/><path d="M21 28 L27 34 M27 28 L21 34" stroke="#ef5350" stroke-width="2.4"/></g>`,
  snail: `<g class="drift"><path d="M9 20 L6 11 M13 20 L15 11" stroke="#e3bd97" stroke-width="2.4"/><path d="M5 24 Q5 19 11 19 Q17 20 17 32 H44 Q42 42 34 42 H16 Q5 41 5 24 Z" fill="#e3bd97"/><circle cx="30" cy="25" r="13" fill="#c0603a"/><path d="M30 25 q0 -4 4 -3 q5 2 2 8 q-5 6 -11 1 q-5 -7 1 -13" stroke="#ffd0a6" stroke-width="2.6"/><circle cx="6" cy="10.5" r="1.8" fill="#263238"/><circle cx="15" cy="10.5" r="1.8" fill="#263238"/></g>`,
  aquarium: `<rect x="4" y="10" width="40" height="30" rx="3" fill="#29b6f6" fill-opacity=".55" stroke="#b0bec5" stroke-width="2.6"/><path d="M6 34 q9 -4 18 0 t18 0 V38 H6 Z" fill="#ffe0a3"/><path d="M11 33 q-3 -5 0 -9 q3 -4 0 -8" stroke="#66bb6a" stroke-width="3"/><g class="drift"><path d="M20 24 Q27 16 34 24 L39 20 V28 L34 24 Q27 32 20 24 Z" fill="#ff8a50"/><circle cx="24.5" cy="23" r="1.3" fill="#263238"/></g><g class="glow" fill="#e1f5fe"><circle cx="18" cy="17" r="1.7"/><circle cx="21" cy="14" r="1.2"/></g><path d="M8 44 H40" stroke="#78909c" stroke-width="3"/>`,
  birdhouse: `<path d="M24 40 V46" stroke="#8d6e63" stroke-width="4"/><path d="M10 20 H38 V39 H10 Z" fill="#c98a4b"/><path d="M5 22 L24 5 L43 22" stroke="#ef5350" stroke-width="4.6" fill="#c98a4b"/><circle cx="24" cy="25" r="5.5" fill="#4e342e"/><g class="nudge"><circle cx="24" cy="26" r="3.2" fill="#42a5f5"/><path d="M26.5 26 L31 27.5 L26.5 28.5 Z" fill="#ffb300"/></g><path d="M24 34 V37" stroke="#8d6e63" stroke-width="3"/>`,
  petfood: `<g class="bounce small"><path d="M13 15 q-6 -1 -5 -5 q3 -4 6 0 q3 -4 6 0 L28 13 q3 -4 6 0 q4 3 -1 6 q1 6 -4 5 q-4 -1 -3 -5 L18 16 q-1 5 -5 -1 Z" fill="#f5eee0"/></g><path d="M9 27 H39 L44 43 H4 Z" fill="#ef5350"/><path d="M9 27 Q24 20 39 27 Z" fill="#8d5a3b"/><g fill="#fff"><circle cx="24" cy="37" r="3"/><circle cx="19.5" cy="33" r="1.5"/><circle cx="24" cy="31.5" r="1.5"/><circle cx="28.5" cy="33" r="1.5"/></g>`,
};

return { default: main };
})();
modules['src/icons/food.js'] = (() => {
const leaf = (x, y) => `<path d="M${x} ${y} q2 -8 10 -7 q0 7 -10 7 Z" fill="#66bb6a"/>`;
const steam = '<path class="glow" d="M17 12 q-4 -4 0 -8 M25 12 q-4 -4 0 -8 M33 12 q-4 -4 0 -8" stroke="#cfd8dc" stroke-width="2.6"/>';

const main = {
  apple: `<g class="tilt"><path d="M24 14 V7" stroke="#8d6e63" stroke-width="3"/>${leaf(25, 9)}<path d="M24 15 Q31 9 38 15 Q44 25 36 37 Q30 45 24 41 Q18 45 12 37 Q4 25 10 15 Q17 9 24 15 Z" fill="#e53935"/><path d="M12 23 q0 -5 4 -6" stroke="#fff" stroke-width="2.4" opacity=".7"/></g>`,
  banana: `<g class="tilt"><path d="M33 5 L38 4 L39 10 Q43 30 27 39 Q15 45 6 38 L6 34 Q30 32 33 5 Z" fill="#ffd54f"/><path d="M36 12 Q36 31 12 37" stroke="#f9a825" stroke-width="2"/><path d="M34 5 L38 4 M6 34 V38" stroke="#6d4c41" stroke-width="3.4"/></g>`,
  strawberry: `<g class="tilt"><path d="M24 44 Q7 33 8 20 Q10 12 24 14 Q38 12 40 20 Q41 33 24 44 Z" fill="#e53935"/><path d="M24 14 V6 M12 11 L24 17 L36 11 L31 20 L24 16 L17 20 Z" fill="#43a047" stroke="#43a047" stroke-width="2.6"/><path d="M16 25 h.1 M24 24 h.1 M32 25 h.1 M20 31 h.1 M28 31 h.1 M24 37 h.1" stroke="#ffe082" stroke-width="2.6"/></g>`,
  cherry: `<g class="tilt"><path d="M14 30 Q17 14 33 6 Q33 20 34 27" stroke="#66bb6a" stroke-width="2.8"/><path d="M33 6 Q43 4 45 12 Q36 15 33 6 Z" fill="#66bb6a"/><circle cx="14" cy="34" r="9" fill="#d81b43"/><circle cx="34" cy="34" r="9" fill="#d81b43"/><path d="M10 32 q1 -4 4 -4 M30 32 q1 -4 4 -4" stroke="#fff" stroke-width="2" opacity=".7"/></g>`,
  grapes: `<g class="tilt"><path d="M24 12 V4" stroke="#8d6e63" stroke-width="3"/><path d="M24 9 Q34 2 40 9 Q35 17 25 12 Z" fill="#66bb6a"/><g fill="#7e3fb0"><circle cx="13" cy="17" r="5.5"/><circle cx="24" cy="17" r="5.5"/><circle cx="35" cy="17" r="5.5"/><circle cx="18.5" cy="26" r="5.5"/><circle cx="29.5" cy="26" r="5.5"/><circle cx="24" cy="35" r="5.5"/></g><g fill="#b387dd"><circle cx="11.5" cy="15.5" r="1.5"/><circle cx="22.5" cy="15.5" r="1.5"/><circle cx="33.5" cy="15.5" r="1.5"/><circle cx="17" cy="24.5" r="1.5"/><circle cx="28" cy="24.5" r="1.5"/></g></g>`,
  lemon: `<g class="tilt"><path d="M5 27 Q4 23 9 20 Q18 6 33 11 Q42 7 42 12 Q45 28 33 36 Q21 43 11 35 Q6 33 5 27 Z" fill="#ffeb3b"/><path d="M14 22 q4 -7 11 -7" stroke="#fffde7" stroke-width="2.6"/>${leaf(33, 11)}</g>`,
  orange: `<circle cx="20" cy="27" r="15" fill="#fb8c00"/>${leaf(20, 12)}<g class="tilt"><circle cx="33" cy="33" r="11" fill="#ffe0b2" stroke="#fb8c00" stroke-width="3"/><path d="M33 25 V41 M26 29 L40 37 M40 29 L26 37" stroke="#fb8c00" stroke-width="2.2"/></g>`,
  pear: `<g class="tilt"><path d="M25 10 L27 4" stroke="#8d6e63" stroke-width="3"/>${leaf(27, 9)}<path d="M24 9 Q31 9 31 18 Q39 24 38 33 Q36 44 24 44 Q12 44 10 33 Q9 24 17 18 Q17 9 24 9 Z" fill="#c0ca33"/><path d="M15 31 q0 -5 4 -8" stroke="#f0f4c3" stroke-width="2.6"/></g>`,
  pineapple: `<g class="tilt"><path d="M24 18 L15 8 L22 10 L24 2 L26 10 L33 8 Z" fill="#43a047" stroke="#43a047" stroke-width="2"/><ellipse cx="24" cy="31" rx="12" ry="14.5" fill="#ffb300"/><path d="M14 24 L30 43 M19 18.5 L35 37 M34 24 L18 43 M29 18.5 L13 37" stroke="#c77700" stroke-width="1.8"/></g>`,
  watermelon: `<g class="tilt"><path d="M4 15 H44 Q43 39 24 39 Q5 39 4 15 Z" fill="#43a047"/><path d="M8 15 H40 Q39 35 24 35 Q9 35 8 15 Z" fill="#fff"/><path d="M10 15 H38 Q37 32.5 24 32.5 Q11 32.5 10 15 Z" fill="#ef5350"/><path d="M17 20 v1.5 M24 20 v1.5 M31 20 v1.5 M20.5 26 v1.5 M27.5 26 v1.5" stroke="#263238" stroke-width="2.6"/></g>`,
  avocado: `<g class="tilt"><path d="M24 4 Q33 4 34 17 Q41 24 39 33 Q36 44 24 44 Q12 44 9 33 Q7 24 14 17 Q15 4 24 4 Z" fill="#558b2f"/><path d="M24 9 Q30 9 30.5 19 Q36 25 35 32 Q32 40 24 40 Q16 40 13 32 Q12 25 17.5 19 Q18 9 24 9 Z" fill="#e6ee9c"/><circle cx="24" cy="30" r="6" fill="#8d5a2b"/></g>`,
  tomato: `<g class="tilt"><ellipse cx="24" cy="28" rx="18" ry="15" fill="#e53935"/><path d="M24 15 V8 M14 13 L24 16 L34 13 L28 19 L24 25 L20 19 Z" fill="#43a047" stroke="#43a047" stroke-width="2.6"/><path d="M10 28 q0 -5 4 -7" stroke="#ff8a80" stroke-width="2.6"/></g>`,
  carrot: `<g class="tilt"><path d="M31 16 Q28 6 32 4 M33 16 Q38 5 42 7 M34 17 Q43 11 44 16" stroke="#66bb6a" stroke-width="3.6"/><path d="M27 14 Q36 15 35 23 Q25 40 5 44 Q9 24 27 14 Z" fill="#fb8c00"/><path d="M22 20 L26 24 M16 27 L20 31 M29 28 L25 25" stroke="#e65100" stroke-width="2"/></g>`,
  corn: `<g class="tilt"><path d="M24 4 Q33 10 32 29 Q30 40 24 41 Q18 40 16 29 Q15 10 24 4 Z" fill="#ffd54f"/><path d="M20 12 h.1 M24 10 h.1 M28 12 h.1 M20 18 h.1 M24 16.5 h.1 M28 18 h.1 M20 24 h.1 M24 23 h.1 M28 24 h.1" stroke="#f9a825" stroke-width="3"/><path d="M24 45 Q8 38 10 18 Q20 24 24 45 Q28 24 38 18 Q40 38 24 45 Z" fill="#66bb6a"/></g>`,
  mushroom: `<g class="tilt"><path d="M18 26 H30 L32 42 Q24 46 16 42 Z" fill="#f5eee0"/><path d="M4 27 Q5 7 24 7 Q43 7 44 27 Q24 33 4 27 Z" fill="#e53935"/><g fill="#fff"><circle cx="16" cy="17" r="3"/><circle cx="28" cy="13" r="2.6"/><circle cx="35" cy="21" r="2.8"/><circle cx="24" cy="23" r="2.2"/><circle cx="10" cy="24" r="1.8"/></g></g>`,
  salad: `<g class="wag"><circle cx="14" cy="18" r="7" fill="#66bb6a"/><circle cx="24" cy="14" r="8" fill="#9ccc65"/><circle cx="34" cy="18" r="7" fill="#43a047"/><circle cx="19" cy="21" r="4" fill="#e53935"/><circle cx="31" cy="21" r="3.4" fill="#ffca28"/></g><path d="M4 23 H44 Q43 41 30 42 H18 Q5 41 4 23 Z" fill="#eceff1"/><path d="M9 29 q2 7 8 9" stroke="#b0bec5" stroke-width="2.6"/>`,
  bread: `<g class="tilt"><path d="M5 20 Q5 10 15 10 H36 Q44 11 44 19 Q44 24 41 25 V39 H8 V26 Q5 24 5 20 Z" fill="#d79a56"/><path d="M10 20 Q10 15 16 15 H24 Q30 15 30 20 Q30 23 27 24 V35 H13 V24 Q10 23 10 20 Z" fill="#fbe3bf"/><path d="M34 15 L38 19 M34 24 L38 28" stroke="#a9683a" stroke-width="2.4"/></g>`,
  croissant: `<g class="tilt"><path d="M4 35 Q3 14 23 11 Q45 12 44 35 Q38 40 34 31 Q31 25 24 25 Q17 25 14 31 Q10 40 4 35 Z" fill="#e0a050"/><path d="M12 18 L17 27 M21 11 L22 25 M34 16 L29 26 M6 27 L13 32 M42 27 L35 32" stroke="#a9683a" stroke-width="2.4"/></g>`,
  pretzel: `<g class="tilt"><path d="M18 41 L33 22 Q42 9 31 7 Q24 7 24 15 Q24 7 17 7 Q6 9 15 22 L30 41 M9 14 Q3 33 18 39 M39 14 Q45 33 30 39" stroke="#b56a28" stroke-width="5.6"/><path d="M10 27 h.1 M37 27 h.1 M22 33 h.1 M27 33 h.1 M15 10 h.1 M33 10 h.1" stroke="#fff" stroke-width="2.2"/></g>`,
  sandwich: `<g class="tilt"><path d="M4 33 L24 7 L44 33 Z" fill="#f3d3a2"/><path d="M4 33 L24 7 L44 33" stroke="#c98a4b" stroke-width="3.6"/><path d="M4 34 q4 5 8 0 t8 0 t8 0 t8 0 t8 0" stroke="#66bb6a" stroke-width="3.8"/><path d="M6 39 H42" stroke="#ef5350" stroke-width="3.6"/><path d="M5 43.5 H43" stroke="#e0a96d" stroke-width="4.4"/></g>`,
  hotdog: `<g class="tilt"><g transform="rotate(-32 24 24)"><rect x="5" y="13" width="38" height="22" rx="11" fill="#e8a04c"/><path d="M3 24 H45" stroke="#b8432e" stroke-width="9"/><path d="M6 24 q3 -5 6 0 t6 0 t6 0 t6 0 t6 0 t6 0" stroke="#ffd54f" stroke-width="2.6"/></g></g>`,
  fries: `<g class="bounce small"><path d="M14 24 L12 8 M19 24 V5 M24 24 V9 M29 24 L30 4 M34 24 L37 9" stroke="#ffd54f" stroke-width="4.2" stroke-linecap="butt"/></g><path d="M9 20 Q24 30 39 20 L35 44 H13 Z" fill="#e53935"/><path d="M20 33 q4 -5 8 0 q-1 5 -4 6 q-3 -1 -4 -6 Z" fill="#ffca28"/>`,
  taco: `<g class="tilt"><path d="M7 26 q3 -9 9 -8 q3 -7 9 -4 q7 -3 9 4 q7 0 8 8 Z" fill="#66bb6a"/><circle cx="17" cy="20" r="3.4" fill="#e53935"/><circle cx="30" cy="18" r="3.4" fill="#e53935"/><path d="M4 38 Q4 18 24 18 Q44 18 44 38 Z" fill="#ffca5f"/><path d="M14 31 h.1 M22 26 h.1 M31 30 h.1 M25 34 h.1 M37 34 h.1" stroke="#c98a2b" stroke-width="2.6"/></g>`,
  sushi: `<ellipse cx="13" cy="33" rx="10" ry="9" fill="#263238"/><ellipse cx="13" cy="30" rx="10" ry="7" fill="#fafafa" stroke="#263238" stroke-width="2.4"/><circle cx="13" cy="30" r="3.2" fill="#ff7043"/><path d="M26 34 Q26 27 35 27 Q45 27 45 34 Q45 41 35 41 Q26 41 26 34 Z" fill="#fafafa"/><path d="M24 31 Q27 22 36 22 Q46 23 46 31 Q35 27 24 31 Z" fill="#ff8a65"/><path d="M31 24 L30 28 M37 23 L37 27 M42 25 L43 29" stroke="#fff" stroke-width="1.7"/><path class="nudge" d="M6 19 L41 7 M8 14 L41 3" stroke="#c98a4b" stroke-width="2.4"/>`,
  noodles: `${steam}<path d="M9 24 q3 -8 6 0 q3 -8 6 0 q3 -8 6 0 q3 -8 6 0 q3 -8 6 0" stroke="#ffd54f" stroke-width="3.4"/><path d="M4 25 H44 Q43 42 30 43 H18 Q5 42 4 25 Z" fill="#ef5350"/><path d="M10 32 q14 6 28 0" stroke="#fff" stroke-width="2.6"/>`,
  soup: `${steam}<ellipse cx="24" cy="23" rx="20" ry="6" fill="#eceff1"/><ellipse cx="24" cy="23" rx="16" ry="4" fill="#ff8a3c"/><path d="M4 23 Q5 41 18 42 H30 Q43 41 44 23 Q34 31 24 30 Q14 31 4 23 Z" fill="#eceff1"/><path d="M18 22.5 h.1 M27 23.5 h.1 M33 22 h.1" stroke="#66bb6a" stroke-width="3"/><path d="M13 45 H35" stroke="#90a4ae" stroke-width="2.8"/>`,
  steak: `<g class="tilt"><path d="M6 21 Q8 8 23 9 Q41 9 43 23 Q43 32 33 32 Q28 32 25 37 Q18 43 11 38 Q4 32 6 21 Z" fill="#fbe0d8"/><path d="M10 22 Q12 12 23 13 Q38 13 39 23 Q38 28 32 28 Q26 28 22 33 Q17 38 13 34 Q8 29 10 22 Z" fill="#c62f3b"/><circle cx="17" cy="23" r="3.8" fill="#fbe0d8"/><path d="M25 18 q5 0 8 4" stroke="#f08a90" stroke-width="2.4"/></g>`,
  drumstick: `<g class="tilt"><path d="M27 28 L38 39" stroke="#f5eee0" stroke-width="5.6"/><circle cx="41" cy="38" r="3.6" fill="#f5eee0"/><circle cx="37" cy="42" r="3.6" fill="#f5eee0"/><path d="M8 26 Q3 11 17 6 Q30 4 34 15 Q36 25 28 31 Q16 38 8 26 Z" fill="#c0692e"/><path d="M12 19 q1 -7 8 -8" stroke="#eeb27a" stroke-width="2.8"/></g>`,
  cheese: `<g class="tilt"><path d="M4 23 L32 8 Q43 12 44 23 Z" fill="#ffe082"/><path d="M4 23 H44 V38 H4 Z" fill="#ffca28"/><g fill="#f5a300"><circle cx="13" cy="31" r="3.6"/><circle cx="26" cy="28" r="2.6"/><circle cx="34" cy="33" r="3.4"/><circle cx="22" cy="35" r="1.8"/><ellipse cx="29" cy="16" rx="3.6" ry="2"/></g></g>`,
  milk: `<path d="M14 15 L18 5 H30 L34 15 V44 H14 Z" fill="#fafafa"/><path d="M14 15 H34" stroke="#b0bec5" stroke-width="2"/><path d="M14 23 H34 V37 H14 Z" fill="#42a5f5"/><path class="drop" d="M24 25 q6 7 0 9.5 q-6 -2.5 0 -9.5 Z" fill="#fff"/><path d="M18 5 H30" stroke="#42a5f5" stroke-width="4"/>`,
  tea: `${steam}<path d="M7 18 H36 V29 Q36 41 26 41 H17 Q7 41 7 29 Z" fill="#81c784"/><path d="M36 21 Q45 21 44 28 Q43 34 35 34" stroke="#81c784" stroke-width="3.6"/><path d="M20 18 V27" stroke="#eceff1" stroke-width="1.8"/><path class="wag" d="M15.5 27 H24.5 V36 H15.5 Z" fill="#fff8e1"/><path d="M4 45 H40" stroke="#90a4ae" stroke-width="2.8"/>`,
  juice: `<path d="M27 16 L31 3 L38 5" stroke="#ef5350" stroke-width="3"/><path d="M11 13 H37 L34 44 H14 Z" fill="#e1f5fe" fill-opacity=".5"/><path d="M12 20 H36 L34 44 H14 Z" fill="#ffa726"/><path d="M11 13 H37 L34 44 H14 Z" stroke="#eceff1" stroke-width="2.2"/><circle class="tilt" cx="11" cy="13" r="7" fill="#ffd54f" stroke="#fb8c00" stroke-width="2.6"/>`,
  water: `<path d="M19 4 H29 V9 H19 Z" fill="#1e88e5"/><path d="M19 11 H29 Q35 15 35 21 V41 Q35 45 31 45 H17 Q13 45 13 41 V21 Q13 15 19 11 Z" fill="#81d4fa"/><path d="M13 23 H35 V33 H13 Z" fill="#e1f5fe"/><path class="glow" d="M17 28 q3.5 -4 7 0 t7 0" stroke="#1e88e5" stroke-width="2.6"/>`,
  champagne: `<g class="tilt"><path d="M10 14 L21 11 L23 24 Q22 30 18 31 Q13 30 11 26 Z" fill="#ffe082" stroke="#eceff1" stroke-width="1.9"/><path d="M18 31 L21 42 M15 44 L27 41" stroke="#eceff1" stroke-width="2.6"/></g><path d="M38 14 L27 11 L25 24 Q26 30 30 31 Q35 30 37 26 Z" fill="#ffe082" stroke="#eceff1" stroke-width="1.9"/><path d="M30 31 L29 42 M22 43 L35 44" stroke="#eceff1" stroke-width="2.6"/><path class="glow" d="M24 7 V2 M17 7 L14 3 M31 7 L34 3" stroke="#ffd54f" stroke-width="2.6"/>`,
  whisky: `<path d="M8 13 H40 L37 43 H11 Z" fill="#e1f5fe" fill-opacity=".35"/><path d="M9.5 27 H38.5 L37 43 H11 Z" fill="#d9822b"/><g class="nudge" fill="#e1f5fe" fill-opacity=".85"><rect x="14" y="21" width="10" height="10" rx="2" transform="rotate(-12 19 26)"/><rect x="25" y="24" width="9" height="9" rx="2" transform="rotate(15 29 28)"/></g><path d="M8 13 H40 L37 43 H11 Z" stroke="#eceff1" stroke-width="2.6"/>`,
  donut: `<g class="tilt"><circle cx="24" cy="24" r="13" stroke="#d79a56" stroke-width="13"/><path d="M24 24 m-13 0 a13 13 0 1 1 26 0 a13 13 0 1 1 -26 0" stroke="#f48fb1" stroke-width="9.5"/><path d="M13 15 l2 2 M24 9 v3 M35 15 l-2 3 M38 26 h-3 M31 36 l-1 -3 M18 37 l2 -2 M9 26 h3" stroke="#fff" stroke-width="2.2"/><path d="M19 11 l2 1 M36 32 l-2 -1 M12 32 l1 -2" stroke="#4fc3f7" stroke-width="2.2"/></g>`,
  cupcake: `<path d="M10 27 H38 L34 44 H14 Z" fill="#42a5f5"/><path d="M17 28 L19 43 M24 28 V43 M31 28 L29 43" stroke="#90caf9" stroke-width="2"/><path d="M7 25 Q6 18 14 18 Q12 11 21 11 Q24 5 29 11 Q37 11 35 18 Q42 18 41 25 Q38 29 24 29 Q10 29 7 25 Z" fill="#f8bbd0"/><path d="M16 23 h.1 M23 17 h.1 M30 23 h.1" stroke="#ab47bc" stroke-width="2.6"/><circle class="bounce small" cx="25" cy="7" r="3.6" fill="#e53935"/>`,
  pie: `<path d="M5 27 H43 L38 41 H10 Z" fill="#b0bec5"/><path d="M4 26 Q8 12 24 12 Q40 12 44 26 Z" fill="#d79a56"/><path d="M16 15 L13 25 M24 12 V25 M32 15 L35 25" stroke="#a9502e" stroke-width="2.6"/><path d="M4 26 q3.3 4 6.6 0 t6.7 0 t6.7 0 t6.7 0 t6.6 0 t6.7 0" stroke="#e8b06a" stroke-width="4"/><path class="glow" d="M19 8 q-3 -3 0 -6 M29 8 q-3 -3 0 -6" stroke="#cfd8dc" stroke-width="2.4"/>`,
  chocolate: `<g class="tilt"><rect x="9" y="4" width="30" height="30" rx="2.5" fill="#6d3b26"/><path d="M19 5 V24 M29 5 V24 M10 14 H38" stroke="#4a2415" stroke-width="2.4"/><path d="M7 24 L12 20 L17 24 L22 20 L27 24 L32 20 L37 24 L41 21 V44 H7 Z" fill="#e53935"/><path d="M14 34 H34" stroke="#ffd54f" stroke-width="4"/></g>`,
  candy: `<g class="tilt"><path d="M14 20 L4 13 L6 23 L2 31 L14 28 Z M34 20 L44 13 L42 23 L46 31 L34 28 Z" fill="#f48fb1"/><circle cx="24" cy="24" r="12" fill="#ec407a"/><path d="M17 15 Q24 24 17 33 M25 12 Q32 24 25 36" stroke="#fff" stroke-width="3.2"/></g>`,
  lollipop: `<path d="M27 26 L38 45" stroke="#eceff1" stroke-width="3.6"/><g class="nudge"><circle cx="20" cy="17" r="14" fill="#ff6b9d"/><path d="M20 17 q0 -4 4 -3 q5 3 1 8 q-6 5 -11 -1 q-4 -7 3 -12 q8 -3 13 4" stroke="#fff" stroke-width="2.8"/></g>`,
  popcorn: `<g class="bounce small" fill="#fff3c4"><circle cx="13" cy="15" r="5.5"/><circle cx="22" cy="11" r="6"/><circle cx="32" cy="12" r="5.5"/><circle cx="37" cy="18" r="4.5"/><circle cx="25" cy="17" r="6"/></g><path d="M8 19 H40 L35 45 H13 Z" fill="#fafafa"/><path d="M13 19 L17 45 H13 L8 19 Z M21 19 H27 L26 45 H22 Z M35 19 H40 L35 45 H31 Z" fill="#e53935"/>`,
  honey: `<path d="M11 16 H37 Q42 22 41 32 Q40 44 33 44 H15 Q8 44 7 32 Q6 22 11 16 Z" fill="#ffb300"/><path d="M11 13 H37" stroke="#8d5a2b" stroke-width="5"/><path d="M14 25 H34 V36 H14 Z" fill="#fff8e1"/><path class="beat" d="M24 27 L27.5 29 V33 L24 35 L20.5 33 V29 Z" fill="#ffa000"/><path d="M30 12 L39 3" stroke="#c98a4b" stroke-width="3.4"/>`,
  jam: `<path d="M12 18 H36 Q39 21 39 26 V40 Q39 44 35 44 H13 Q9 44 9 40 V26 Q9 21 12 18 Z" fill="#c2185b"/><path d="M10 8 H38 L40 18 H8 Z" fill="#fafafa"/><path d="M15 8 V18 M24 8 V18 M33 8 V18 M9 13 H39" stroke="#ef5350" stroke-width="2.4"/><rect x="15" y="25" width="18" height="13" rx="1.5" fill="#fff8e1"/><circle class="beat" cx="24" cy="31.5" r="3.6" fill="#e53935"/>`,
  pancakes: `<path d="M5 43 H43" stroke="#cfd8dc" stroke-width="3.4"/><path d="M9 38 H39 M9 31 H39 M9 24 H39" stroke="#c98a4b" stroke-width="6"/><path d="M8 20 Q24 13 40 20 Q42 24 36 24 Q36 31 33 31 Q31 31 31 26 Q24 28 17 25 Q16 35 13 35 Q11 34 12 24 Q6 24 8 20 Z" fill="#a34a1c"/><path class="bounce small" d="M19 11 L27 9 L30 14 L22 16.5 Z" fill="#ffe082"/>`,
  waffle: `<g class="tilt"><rect x="6" y="6" width="36" height="36" rx="6" fill="#dc9a48"/><path d="M15 8 V40 M24 8 V40 M33 8 V40 M8 15 H40 M8 24 H40 M8 33 H40" stroke="#a9683a" stroke-width="2.8"/><circle cx="28" cy="20" r="8" fill="#fff"/><path d="M28 24 Q22 19 25 16 Q27 15 28 17.5 Q29 15 31 16 Q34 19 28 24 Z" fill="#e53935"/></g>`,
  fondue: `<path d="M15 38 L10 45 M33 38 L38 45" stroke="#90a4ae" stroke-width="3"/><path d="M39 26 H46" stroke="#5d4037" stroke-width="4.4"/><path d="M7 20 H41 Q41 37 30 37 H18 Q7 37 7 20 Z" fill="#c0392b"/><ellipse cx="24" cy="20" rx="17" ry="4" fill="#ffe082"/><g class="nudge"><path d="M20 17 L9 3 M29 17 L38 3" stroke="#b0bec5" stroke-width="2.2"/><rect x="17" y="14" width="7" height="6" rx="1.5" fill="#d79a56"/><rect x="26" y="14" width="7" height="6" rx="1.5" fill="#d79a56"/></g><path class="flame" d="M24 40 q3 3 0 6 q-3 -3 0 -6 Z"/>`,
};

return { default: main };
})();
modules['src/icons/everyday.js'] = (() => {
/* Things that keep turning up in family calendars. */
const wheelieBin = (body, lid, sign) => `<g class="lid"><path d="M8 13 H38" stroke="${lid}" stroke-width="5"/><path d="M19 9 H27" stroke="${lid}" stroke-width="3.6"/></g><path d="M10 17 H36 L33 41 H13 Z" fill="${body}"/><circle cx="31" cy="42" r="4" fill="#263238" stroke="#b0bec5" stroke-width="2"/>${sign}`;
const subject = (color, sign) => `<path d="M9 6 H36 Q40 6 40 10 V42 H13 Q9 42 9 38 Z" fill="${color}"/><path d="M9 38 Q9 34 13 34 H40 V42 H13 Q9 42 9 38 Z" fill="#eceff1"/><path d="M14 38 H39" stroke="#b0bec5" stroke-width="1.6"/><g class="beat soft">${sign}</g>`;
const person = (skin, hair, shirt, extra = '') => `<path d="M7 45 Q8 32 24 32 Q40 32 41 45 Z" fill="${shirt}"/><path d="M20 26 H28 V34 Q24 38 20 34 Z" fill="${skin}"/>${hair}<g class="tilt"><circle cx="24" cy="19" r="10.5" fill="${skin}"/><circle cx="20" cy="18.5" r="1.5" fill="#4e342e"/><circle cx="28" cy="18.5" r="1.5" fill="#4e342e"/><path d="M20 23.5 q4 3.5 8 0" stroke="#a1503e" stroke-width="1.9"/>${extra}</g>`;

const main = {
  'bin-paper': wheelieBin('#1e88e5', '#64b5f6', '<path d="M17 21 H26 L29 24 V35 H17 Z" fill="#fafafa"/><path d="M20 26.5 H26 M20 30.5 H26" stroke="#90a4ae" stroke-width="1.7"/>'),
  'bin-plastic': `<g class="bounce small"><path d="M14 2 H20 V7 Q25 10 25 15 V26 H9 V15 Q9 10 14 7 Z" fill="#81d4fa"/><path d="M14 3 H20" stroke="#1e88e5" stroke-width="4"/><path d="M9 14 H25 V19 H9 Z" fill="#1e88e5"/><path d="M27 11 H42 L39 27 H30 Z" fill="#fafafa"/><path d="M26 10.5 H43" stroke="#ef5350" stroke-width="3.2"/></g><path d="M5 20 L10 23 L15 20 L20 23 L25 20 L30 23 L35 20 L39 23 L43 20 L42 41 Q42 46 37 46 H11 Q6 46 6 41 Z" fill="#ffeb3b"/><path d="M12 28 V38 M36 28 V38" stroke="#d4b800" stroke-width="2"/><path d="M20 34 L24 28 L28 34 M29.5 37 L28 41 H20 L18.5 37" stroke="#43a047" stroke-width="3"/>`,
  'bin-organic': wheelieBin('#795548', '#a1887f', '<path d="M23 36 Q15 28 25 21 Q32 29 23 36 Z" fill="#8bc34a"/><path d="M23 36 L24.5 26" stroke="#33691e" stroke-width="1.7"/>'),
  'bin-waste': wheelieBin('#546e7a', '#90a4ae', '<path d="M18 23 V35 M23 23 V35 M28 23 V35" stroke="#90a4ae" stroke-width="2.6"/>'),
  'bin-glass': `<path d="M18 4 H25 V13 Q30 17 30 23 V40 Q30 44 26 44 H17 Q13 44 13 40 V23 Q13 17 18 13 Z" fill="#43a047"/><path d="M13 26 H30 V35 H13 Z" fill="#e8f5e9"/><path d="M17 19 q0 -2 2 -4" stroke="#a5d6a7" stroke-width="2"/><g class="tilt"><path d="M33 22 H44 L42.5 44 H34.5 Z" fill="#b3e5fc" fill-opacity=".8"/><path d="M33 27 H44" stroke="#4fc3f7" stroke-width="2.4"/></g>`,
  mom: person('#ffcc9c', '<path d="M12 33 Q9 6 24 6 Q39 6 36 33 Z" fill="#8d4a2b"/>', '#ec407a', '<path d="M13.5 17 Q14 7 24 7 Q34 7 34.5 17 Q27 16 23 11 Q20 16 13.5 17 Z" fill="#8d4a2b"/>'),
  dad: person('#f1bd90', '', '#1e88e5', '<path d="M13.5 16 Q12 6 24 6 Q36 6 34.5 16 Q31 11 24 11 Q17 11 13.5 16 Z" fill="#4e342e"/><path d="M13.7 20 Q15 32 24 32 Q33 32 34.3 20 Q31 22 28 21.5 H20 Q17 22 13.7 20 Z" fill="#4e342e"/><path d="M20.5 25 q3.5 3 7 0" stroke="#ffcdd2" stroke-width="2"/>'),
  grandma: person('#ffd2b0', '<circle cx="24" cy="6" r="5" fill="#cfd8dc"/>', '#9575cd', '<path d="M13 18 Q12 7 24 7 Q36 7 35 18 Q31 12 24 12 Q17 12 13 18 Z" fill="#eceff1"/><circle cx="19.5" cy="18.5" r="3.8" stroke="#7e57c2" stroke-width="1.5"/><circle cx="28.5" cy="18.5" r="3.8" stroke="#7e57c2" stroke-width="1.5"/>'),
  grandpa: person('#f6c9a4', '', '#66bb6a', '<path d="M12 13 Q14 5 25 5 Q35 6 35 13 Z" fill="#8d6e63"/><path d="M11 13.5 H39" stroke="#6d4c41" stroke-width="3"/><path d="M17 23 Q21 20 24 22.5 Q27 20 31 23 Q28 26 24 24.5 Q20 26 17 23 Z" fill="#eceff1"/>'),
  family: `<g fill="#1e88e5"><circle cx="13" cy="12" r="6"/><path d="M4 42 V27 Q4 20 13 20 Q22 20 22 27 V42 Z"/></g><g fill="#ec407a"><circle cx="35" cy="13" r="6"/><path d="M26 42 V28 Q26 21 35 21 Q44 21 44 28 V42 Z"/></g><g class="bounce small" fill="#ffca28"><circle cx="24" cy="27" r="4.6" stroke="#1c2530" stroke-width="1.6"/><path d="M17 43 V38 Q17 33 24 33 Q31 33 31 38 V43 Z" stroke="#1c2530" stroke-width="1.6"/></g>`,
  friends: `<g class="tilt"><circle cx="15" cy="16" r="9.5" fill="#ffca5f"/><circle cx="12" cy="15" r="1.4" fill="#4e342e"/><circle cx="18" cy="15" r="1.4" fill="#4e342e"/><path d="M11 19 q4 4 8 0" stroke="#4e342e" stroke-width="1.9"/></g><g class="wag"><circle cx="34" cy="20" r="9.5" fill="#ff9e80"/><circle cx="31" cy="19" r="1.4" fill="#4e342e"/><circle cx="37" cy="19" r="1.4" fill="#4e342e"/><path d="M30 23 q4 4 8 0" stroke="#4e342e" stroke-width="1.9"/></g><path d="M4 42 Q5 30 15 30 Q22 30 24.5 35 Q27 33 34 33 Q43 33 44 42 Z" fill="#7e57c2"/>`,
  anniversary: `<path d="M6 11 H42 V43 H6 Z" fill="#fafafa"/><path d="M6 11 H42 V19 H6 Z" fill="#ec407a"/><path d="M15 6 V14 M33 6 V14" stroke="#cfd8dc" stroke-width="3.2"/><path class="beat" d="M24 40 C13 33 12 24 18 23 Q22 23 24 27 Q26 23 30 23 C36 24 35 33 24 40 Z" fill="#ec407a"/>`,
  piggybank: `<g class="bounce small"><circle cx="25" cy="7" r="5" fill="#ffca28" stroke="#ffa000" stroke-width="1.9"/></g><path d="M12 36 V43 M33 36 V43" stroke="#ec7fa0" stroke-width="6"/><path d="M5 23 Q8 14 22 14 Q42 14 42 28 Q41 40 25 40 Q11 40 9 33 L4 32 Z" fill="#f8a5b8"/><path d="M13 17 L11 9 L20 14 Z" fill="#ec7fa0"/><path d="M21 17.5 H30" stroke="#8e3a55" stroke-width="2.6"/><circle cx="13" cy="24" r="1.7" fill="#4e342e"/><path d="M42 26 q4 -1 3 -5" stroke="#ec7fa0" stroke-width="2.4"/>`,
  fleamarket: `<path d="M8 20 V44 M40 20 V44" stroke="#a1887f" stroke-width="3"/><path d="M6 31 H42 V38 H6 Z" fill="#c98a4b"/><path d="M6 7 H42 L46 18 H2 Z" fill="#fafafa"/><path d="M6 7 H13 L11 18 H2 Z M20 7 H28 L29 18 H19 Z M35 7 H42 L46 18 H37 Z" fill="#ef5350"/><path d="M2 18 q4.4 7 8.8 0 q4.4 7 8.8 0 q4.4 7 8.8 0 q4.4 7 8.8 0 q4.4 7 8.8 0" fill="#ef5350"/><g class="bounce small"><rect x="12" y="25" width="7" height="6" fill="#42a5f5"/><circle cx="25" cy="28" r="3.2" fill="#ffca28"/><path d="M31 31 L34 24 L37 31 Z" fill="#66bb6a"/></g>`,
  'christmas-market': `<path d="M8 22 H40 V44 H8 Z" fill="#8d5a3b"/><path d="M3 22 L24 6 L45 22 Z" fill="#c62828"/><path d="M3 22 q3.5 5 7 0 q3.5 5 7 0 q3.5 5 7 0 q3.5 5 7 0 q3.5 5 7 0 q3.5 5 7 0" fill="#fafafa"/><path d="M13 29 H35 V37 H13 Z" fill="#ffe082"/><g class="glow"><circle cx="13" cy="16" r="1.9" fill="#ffd54f"/><circle cx="24" cy="11" r="1.9" fill="#66bb6a"/><circle cx="35" cy="16" r="1.9" fill="#ffd54f"/></g><path d="M20 37 V32 H28 V37 Z" fill="#c62828"/>`,
  demo: `<g class="wag"><path d="M15 23 V43" stroke="#a1887f" stroke-width="3.4"/><path d="M4 6 H30 V23 H4 Z" fill="#fafafa"/><path d="M9 12 H25 M9 17 H20" stroke="#ef5350" stroke-width="2.8"/></g><g class="tilt"><path d="M36 29 V44" stroke="#a1887f" stroke-width="3.2"/><path d="M27 17 H45 V30 H27 Z" fill="#ffca28"/><path d="M36 19.5 V24 M36 27.2 h.1" stroke="#6d4c41" stroke-width="3"/></g>`,
  tattoo: `<path d="M4 46 V34 Q4 25 13 24 Q22 22 26 27 L28 18 Q22 17 22 10 Q22 4 29 4 Q37 4 38 12 L42 36 Q42 44 34 45 L20 46 Z" fill="#f1b98a"/><path d="M27 27 Q30 30 29 35" stroke="#c98a5b" stroke-width="2"/><path class="beat soft" d="M17 43 C8 37 9 30 13.5 30 Q16 30 17 33 Q18 30 20.5 30 C25 30 26 37 17 43 Z" fill="#c62828"/><path d="M8 40 L26 34" stroke="#1a237e" stroke-width="2.4"/>`,
  comedy: `<path d="M4 44 H44" stroke="#8d6e63" stroke-width="4"/><path d="M19 42 V22" stroke="#b0bec5" stroke-width="2.8"/><rect x="14.5" y="8" width="9" height="15" rx="4.5" fill="#546e7a"/><path d="M14.5 14 H23.5" stroke="#cfd8dc" stroke-width="1.8"/><g class="tilt"><path d="M27 10 H44 Q45 26 35 26 Q26 26 27 10 Z" fill="#ffca28"/><path d="M31 15 q1.5 -2 3 0 M37.5 15 q1.5 -2 3 0" stroke="#5d4037" stroke-width="1.9"/><path d="M31 18.5 H40 Q39 24 35.5 24 Q32 24 31 18.5 Z" fill="#b71c1c"/></g>`,
  rehearsal: `<path d="M24 30 V42 M14 45 L24 40 L34 45" stroke="#90a4ae" stroke-width="3"/><path d="M5 8 L24 11 L43 8 V28 L24 31 L5 28 Z" fill="#fafafa"/><path d="M24 11 V31" stroke="#b0bec5" stroke-width="1.9"/><path d="M9 15 L20 16.5 M9 21 L20 22.5 M28 16.5 L39 15 M28 22.5 L39 21" stroke="#b0bec5" stroke-width="1.5"/><g class="bounce small"><path d="M13 23 V14 L18 15 M33 24 V15 L38 14" stroke="#7e57c2" stroke-width="2.2"/><circle cx="11.5" cy="23.5" r="2.4" fill="#7e57c2"/><circle cx="31.5" cy="24.5" r="2.4" fill="#7e57c2"/></g>`,
  therapy: `<path d="M4 18 Q3 13 8 13 Q12 13 13 18 L16 28 H41 Q45 28 45 32 V36 H8 Z" fill="#26a69a"/><path d="M11 37 V43 M41 37 V43" stroke="#8d6e63" stroke-width="3.6"/><g class="bounce small"><path d="M22 4 H42 Q45 4 45 7 V17 Q45 20 42 20 H32 L26 25 V20 H22 Q19 20 19 17 V7 Q19 4 22 4 Z" fill="#fff8e1"/><path d="M32 17 C25 13 26 7.5 29 7.5 Q31 7.5 32 9.5 Q33 7.5 35 7.5 C38 7.5 39 13 32 17 Z" fill="#ec407a"/></g>`,
  lungs: `<g class="beat soft"><path d="M24 5 V20 M24 20 L17 26 M24 20 L31 26" stroke="#b0bec5" stroke-width="3.6"/><path d="M19 15 Q5 17 5 37 Q6 45 14 41 Q21 39 20 30 Z M29 15 Q43 17 43 37 Q42 45 34 41 Q27 39 28 30 Z" fill="#f48fb1"/><path d="M16 24 Q11 28 12 35 M32 24 Q37 28 36 35" stroke="#d8587f" stroke-width="2"/></g>`,
  skin: `<path d="M4 10 H34 L35 21 Q35 41 19 43 Q3 41 3 21 Z" fill="#ffcc9c"/><path d="M2 23 Q0 3 19 3 Q38 3 36 23 Q33 13 25 12 Q12 14 6 13 Q4 17 2 23 Z" fill="#6d4c41"/><circle cx="12" cy="23" r="2.1" fill="#37474f"/><path d="M12 35 Q16 38 20 36" stroke="#a1583a" stroke-width="2.4"/><path d="M8 29 h.1 M13 29.5 h.1 M19 17.5 h.1" stroke="#e53935" stroke-width="3"/><g class="nudge"><path d="M37 37 L44 44" stroke="#1e88e5" stroke-width="5.6"/><circle cx="29" cy="28" r="11" fill="#ffe0c2" stroke="#eceff1" stroke-width="3.4"/><path d="M25 25 h.1 M33 31 h.1" stroke="#e53935" stroke-width="5.4"/><path d="M32 23.5 h.1 M26 32.5 h.1" stroke="#e53935" stroke-width="3.4"/></g>`,
  scouts: `<path d="M4 44 H44" stroke="#66bb6a" stroke-width="3"/><path d="M8 40 L40 32 M8 32 L40 40" stroke="#8d5a3b" stroke-width="5"/><path class="flame" d="M24 11 Q34 20 31 29 Q29 35 24 35 Q18 35 17 28 Q17 24 20 21 Q21 24 23 24 Q21 17 24 11 Z"/><path d="M4 26 L10 12 L16 26 Z" fill="#26a69a"/><g class="glow" fill="#fff59d"><circle cx="37" cy="9" r="1.7"/><circle cx="24" cy="5" r="1.5"/><circle cx="43" cy="19" r="1.5"/></g>`,
  timetable: `<path d="M5 9 H43 V42 H5 Z" fill="#fafafa"/><path d="M5 9 H43 V16 H5 Z" fill="#5c6bc0"/><path d="M14.5 16 V42 M24 16 V42 M33.5 16 V42 M5 25 H43 M5 33.5 H43" stroke="#cfd8dc" stroke-width="1.7"/><g class="glow"><path d="M15.5 17 H23 V24 H15.5 Z" fill="#ef5350"/><path d="M25 26 H32.5 V32.5 H25 Z" fill="#66bb6a"/><path d="M34.5 17 H42 V24 H34.5 Z" fill="#ffca28"/><path d="M6 34.5 H13.5 V41 H6 Z" fill="#42a5f5"/></g>`,
  grades: `<path d="M8 5 H40 V44 H8 Z" fill="#fff8e1"/><path d="M14 12 H28 M14 19 H25 M14 26 H27" stroke="#b0bec5" stroke-width="2.4"/><circle cx="33" cy="12" r="1.6" fill="#66bb6a"/><circle cx="33" cy="19" r="1.6" fill="#66bb6a"/><circle cx="33" cy="26" r="1.6" fill="#ffca28"/><g class="tilt"><circle cx="31" cy="36" r="8" fill="#ef5350"/><path d="M28 34 L31.5 31 V41" stroke="#fff" stroke-width="2.8"/></g>`,
  opendoor: `<path d="M10 5 H38 V44 H10 Z" fill="#ffe082"/><path d="M38 5 V44 M10 5 H38 M10 5 V44" stroke="#8d6e63" stroke-width="3.4"/><path d="M10 5 L28 11 V47 L10 44 Z" fill="#26a69a"/><circle cx="24" cy="28" r="2" fill="#ffca28"/><path class="nudge" d="M46 26 H34 M38 21 L33 26 L38 31" stroke="#ef5350" stroke-width="3"/>`,
  welding: `<path d="M3 42 H45" stroke="#b0bec5" stroke-width="5"/><path d="M5 9 Q5 3 14 3 Q23 3 23 9 V22 Q21 30 14 30 Q7 30 5 22 Z" fill="#ffa726"/><path d="M8 11 H20 V18 H8 Z" fill="#263238"/><path d="M10 13 L13 16" stroke="#80cbc4" stroke-width="2"/><path d="M44 8 L34 30" stroke="#ef5350" stroke-width="5"/><path d="M33 32 L31 36" stroke="#cfd8dc" stroke-width="2.6"/><path class="flame" d="M30 28 L32 34 L39 32 L35 37 L41 41 H19 L25 37 L20 32 L27 34 Z"/>`,
  milling: `<path d="M5 44 H43 M9 44 V6 H30" stroke="#78909c" stroke-width="5"/><path d="M23 5 H37 V18 H23 Z" fill="#42a5f5"/><path d="M27 18 H33 V28 L30 32 L27 28 Z" fill="#cfd8dc"/><path d="M27 23 L33 20 M27 28 L33 25" stroke="#78909c" stroke-width="1.7"/><path d="M17 34 H43 V41 H17 Z" fill="#b0bec5"/><path class="glow" d="M22 30 L18 27 M38 30 L42 27 M23 25 L20 21 M37 25 L40 21" stroke="#ffca28" stroke-width="2.2"/>`,
  meat: `<path d="M5 41 H43" stroke="#c98a4b" stroke-width="5"/><path d="M5 25 Q9 14 20 18 Q29 23 38 21 Q44 22 42 29 Q36 37 23 37 Q6 37 5 25 Z" fill="#ef8a80"/><path d="M11 25 q6 -4 12 2 q7 4 14 0" stroke="#fff" stroke-width="2.8"/><g class="write"><path d="M19 4 H42 V16 H19 Z" fill="#cfd8dc"/><path d="M19 8 H8" stroke="#6d4c41" stroke-width="4.6"/><path d="M38 7.5 h.1" stroke="#78909c" stroke-width="2.6"/></g>`,
  salary: `<path d="M5 12 H43 V36 H5 Z" fill="#66bb6a"/><path d="M9 16 H39 V32 H9 Z" stroke="#c8e6c9" stroke-width="1.9"/><circle cx="24" cy="24" r="6.5" fill="#e8f5e9"/><path d="M27 21.5 a4 4 0 1 0 0 5 M19.5 23 H25 M19.5 25.5 H25" stroke="#2e7d32" stroke-width="1.7"/><path class="nudge" d="M38 45 V34 M33 39 L38 33.5 L43 39" stroke="#ffca28" stroke-width="3.6"/>`,
  jobcenter: `<circle cx="19" cy="19" r="14" fill="#e1f5fe" stroke="#90a4ae" stroke-width="3.6"/><path d="M30 30 L43 43" stroke="#546e7a" stroke-width="5.6"/><g class="beat soft"><circle cx="19" cy="14.5" r="4.2" fill="#5c6bc0"/><path d="M11 27 Q12 20 19 20 Q26 20 27 27 Q19 32 11 27 Z" fill="#5c6bc0"/></g>`,
  volunteers: `<path d="M2 30 H10 V45 H2 Z" fill="#42a5f5"/><path d="M10 32 Q16 28 22 31 L30 32 Q33 34 30 36 H22 L32 37 L42 31 Q46 30 45 34 L33 43 H10 Z" fill="#ffcc9c"/><path d="M22 36 H30" stroke="#c98a5f" stroke-width="1.8"/><path class="beat" d="M27 27 C15 19 16 9 22 8 Q26 8 27 12 Q28 8 32 8 C38 9 39 19 27 27 Z" fill="#ef5350"/>`,
  ladiesnight: `<path d="M5 17 H25 L15 29 Z" fill="#ff8ab0"/><path d="M3 13 H27 L15 29 V41 M8 43 H22" stroke="#eceff1" stroke-width="2.6"/><g class="tilt"><path d="M28 29 Q36 29 41 38 L45 39 V43 H38 Q34 37 31 36 V44" fill="#e53935" stroke="#e53935" stroke-width="1.7"/></g><path class="glow" d="M36 8 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z" fill="#ffd54f"/>`,
  baptism: `<path d="M8 25 H40 Q39 35 28 36 V42 H20 V36 Q9 35 8 25 Z" fill="#cfd8dc"/><path d="M14 44 H34" stroke="#90a4ae" stroke-width="3.6"/><path d="M11 25 q3.2 -3 6.5 0 t6.5 0 t6.5 0 t6.5 0" stroke="#4fc3f7" stroke-width="3"/><path class="drop" d="M24 10 q6 7 0 9.5 q-6 -2.5 0 -9.5 Z" fill="#4fc3f7"/><path class="glow" d="M9 6 V16 M5.5 9.5 H12.5 M39 6 V16 M35.5 9.5 H42.5" stroke="#ffd54f" stroke-width="2.2"/>`,
  sportshall: `<path d="M3 20 Q24 2 45 20 V43 H3 Z" fill="#607d8b"/><path d="M3 20 Q24 2 45 20" stroke="#ef5350" stroke-width="4"/><path d="M8 26 H15 V32 H8 Z M33 26 H40 V32 H33 Z" fill="#b3e5fc"/><path d="M18 43 V28 H30 V43 Z" fill="#37474f"/><path d="M24 28 V43" stroke="#90a4ae" stroke-width="1.7"/><circle class="bounce small" cx="24" cy="19.5" r="4.6" fill="#ffb74d"/>`,
  parking: `<rect x="6" y="5" width="36" height="38" rx="6" fill="#1e88e5"/><path class="beat soft" d="M18 36 V13 H26 Q33 13 33 20 Q33 27 26 27 H18" stroke="#fff" stroke-width="5"/>`,
  viewing: `<path d="M4 23 L19 9 L34 23 V43 H4 Z" fill="#a1887f"/><path d="M2 24 L19 8 L36 24" stroke="#ef5350" stroke-width="3.6"/><path d="M14 43 V32 H23 V43 Z" fill="#5d4037"/><g class="nudge"><path d="M25 29 Q34 19 45 29 Q34 39 25 29 Z" fill="#fafafa" stroke="#37474f" stroke-width="2.2"/><circle cx="35" cy="29" r="3.8" fill="#1e88e5"/></g>`,
  privacy: `<path d="M24 4 L40 10 V22 Q40 36 24 44 Q8 36 8 22 V10 Z" fill="#26a69a"/><path d="M18 22 V18 Q18 12.5 24 12.5 Q30 12.5 30 18 V22" stroke="#fff" stroke-width="3"/><rect class="beat soft" x="15" y="21" width="18" height="13" rx="2.5" fill="#fff"/><path d="M24 26 V29.5" stroke="#00695c" stroke-width="3"/>`,
  testament: `<path d="M12 6 H40 Q35 9 36 14 V36 H15 V13 Q15 7 12 6 Z" fill="#fbe9c6"/><path d="M12 6 Q7 6 7 11 Q7 15 15 14 M10 36 H31 Q31 43 36 42 Q41 41 40 36 Z" fill="#e8cd98" stroke="#e8cd98" stroke-width="1.6"/><path d="M20 14 H31 M20 20 H31 M20 26 H27" stroke="#a1887f" stroke-width="2"/><circle class="beat" cx="30" cy="31" r="4.6" fill="#c62828"/>`,
  'subject-math': subject('#1e88e5', '<path d="M15 13 V21 M11.5 17 H18.5 M27 17 H34 M12 26 L18 31 M18 26 L12 31 M27 28.5 H34 M30.5 25 h.1 M30.5 32 h.1" stroke="#fff" stroke-width="2.8"/>'),
  'subject-language': subject('#ef5350', '<path d="M12 28 L18 12 L24 28 M14 23 H22 M31 19 a4.3 4.3 0 1 0 .1 7 M35 17.5 V28" stroke="#fff" stroke-width="2.8"/>'),
  'subject-biology': subject('#43a047', '<path d="M24 29 Q11 27 13 12 Q24 12 24 23 Q26 15 36 16 Q36 27 24 29 Z" fill="#c5e1a5"/><path d="M24 31 V23" stroke="#fff" stroke-width="2.4"/>'),
  'subject-physics': subject('#7e57c2', '<ellipse cx="24" cy="20" rx="12" ry="4.6" stroke="#fff" stroke-width="2"/><ellipse cx="24" cy="20" rx="12" ry="4.6" transform="rotate(60 24 20)" stroke="#fff" stroke-width="2"/><ellipse cx="24" cy="20" rx="12" ry="4.6" transform="rotate(120 24 20)" stroke="#fff" stroke-width="2"/><circle cx="24" cy="20" r="2.6" fill="#ffca28"/>'),
  'subject-geography': subject('#00897b', '<circle cx="24" cy="20" r="10.5" fill="#4fc3f7"/><path d="M17 14 q5 -4 8 -1 q0 5 -4 5 q-1 4 -4 2 Z M24 21 q7 -3 8 1 q-1 6 -5 7 q-2 -4 -3 -8 Z" fill="#c5e1a5"/>'),
  'subject-history': subject('#8d6e63', '<path d="M14 14 L24 9 L34 14 Z" fill="#fff"/><path d="M17 17 V26 M24 17 V26 M31 17 V26 M14 29.5 H34" stroke="#fff" stroke-width="2.8"/>'),
};

return { default: main };
})();
modules['src/icons/vehicles.js'] = (() => {
const wheels = (...xs) => xs.map(x => `<circle cx="${x}" cy="38" r="4.6" fill="#263238" stroke="#cfd8dc" stroke-width="2.2"/>`).join('');
const road = '<path d="M2 44.5 H46" stroke="#78909c" stroke-width="2.4"/>';

const main = {
  tram: `<path d="M24 8 L17 2 H31" stroke="#90a4ae" stroke-width="2.2"/><path d="M4 45 H44" stroke="#78909c" stroke-width="2.6"/><g class="drift"><rect x="5" y="9" width="38" height="29" rx="5" fill="#26a69a"/><path d="M9 14 H17 V24 H9 Z M20 14 H28 V24 H20 Z M31 14 H39 V24 H31 Z" fill="#e1f5fe"/><path d="M5 30 H43" stroke="#ffca28" stroke-width="3"/><path d="M13 40 h.1 M20 40 h.1 M28 40 h.1 M35 40 h.1" stroke="#37474f" stroke-width="5"/></g>`,
  subway: `<path d="M4 44 V24 Q4 4 24 4 Q44 4 44 24 V44 Z" fill="#455a64"/><g class="bounce small"><path d="M12 18 Q12 11 24 11 Q36 11 36 18 V36 H12 Z" fill="#ffb300"/><path d="M15 18 H33 V26 H15 Z" fill="#e1f5fe"/><circle cx="17.5" cy="31" r="2.2" fill="#fff"/><circle cx="30.5" cy="31" r="2.2" fill="#fff"/></g><path d="M16 38 L11 45 M32 38 L37 45" stroke="#cfd8dc" stroke-width="2.6"/>`,
  taxi: `${road}<g class="drift"><path d="M18 8 H30 V15 H18 Z" fill="#fff3c4"/><path d="M21 11.5 H27" stroke="#263238" stroke-width="2"/><path d="M4 37 V27 L10 25 L15 15 H33 L38 25 L44 27 V37 Z" fill="#ffca28"/><path d="M14.5 24 L18 18 H23 V24 Z M26 18 H31 L34.5 24 H26 Z" fill="#e1f5fe"/><path d="M6 30.5 H42" stroke="#263238" stroke-width="3" stroke-dasharray="3 3" stroke-linecap="butt"/>${wheels(13, 35)}</g>`,
  ambulance: `${road}<path class="glow" d="M14 7 H20" stroke="#42a5f5" stroke-width="5"/><g class="drift"><path d="M3 11 H31 V37 H3 Z" fill="#fafafa"/><path d="M31 17 H37 L44 26 V37 H31 Z" fill="#eceff1"/><path d="M34 20 H36.5 L40.5 26 H34 Z" fill="#4fc3f7"/><path d="M17 15 V27 M11 21 H23" stroke="#e53935" stroke-width="4.6"/><path d="M3 31 H44" stroke="#e53935" stroke-width="2.4"/>${wheels(12, 36)}</g>`,
  police: `${road}<g class="glow"><path d="M18 11 H23" stroke="#ef5350" stroke-width="5"/><path d="M26 11 H31" stroke="#42a5f5" stroke-width="5"/></g><g class="drift"><path d="M4 37 V27 L10 25 L15 15 H33 L38 25 L44 27 V37 Z" fill="#eceff1"/><path d="M4 27 L10 25 H38 L44 27 V32 H4 Z" fill="#1e4fa3"/><path d="M14.5 24 L18 18 H23 V24 Z M26 18 H31 L34.5 24 H26 Z" fill="#90caf9"/>${wheels(13, 35)}</g>`,
  firetruck: `${road}<path class="glow" d="M35 12 H39" stroke="#42a5f5" stroke-width="5"/><g class="drift"><path d="M3 18 H28 V37 H3 Z" fill="#e53935"/><path d="M29 15 H40 L45 25 V37 H29 Z" fill="#c62828"/><path d="M33 18.5 H38 L41 25 H33 Z" fill="#e1f5fe"/><path d="M4 11 H30 M4 16 H30 M9 11 V16 M15 11 V16 M21 11 V16 M27 11 V16" stroke="#cfd8dc" stroke-width="2"/><path d="M7 26 H24" stroke="#ffca28" stroke-width="3"/>${wheels(12, 36)}</g>`,
  tractor: `<path d="M2 44.5 H46" stroke="#8d6e63" stroke-width="3"/><path class="glow" d="M37 11 q-3 -3 0 -7" stroke="#cfd8dc" stroke-width="2.6"/><g class="bounce small"><path d="M10 10 H25 L27 23 H43 V34 H10 Z" fill="#43a047"/><path d="M14 13.5 H22 L23.5 23 H14 Z" fill="#e1f5fe"/><path d="M37 23 V14" stroke="#546e7a" stroke-width="3"/><circle cx="15" cy="33" r="9.5" fill="#263238" stroke="#ffca28" stroke-width="3.4"/><circle cx="38" cy="37" r="5.5" fill="#263238" stroke="#ffca28" stroke-width="2.6"/></g>`,
  excavator: `<rect x="3" y="35" width="25" height="9" rx="4.5" fill="#37474f" stroke="#78909c" stroke-width="2"/><path d="M5 20 H23 V34 H5 Z" fill="#ffb300"/><path d="M12 11 H23 V20 H12 Z" fill="#ffca28"/><path d="M15 14 H21 V20 H15 Z" fill="#e1f5fe"/><g class="nudge"><path d="M22 24 L33 8 L41 24" stroke="#fb8c00" stroke-width="4.6"/><path d="M35 25 H45 Q46 35 38 36 L34 32 Z" fill="#78909c"/></g>`,
  crane: `<path d="M14 45 V8 M22 45 V8 M14 40 L22 33 L14 26 L22 19 L14 12 M8 45 H28" stroke="#ffb300" stroke-width="2.6"/><path d="M4 9 H45 M18 2 L42 9 M18 2 L6 9" stroke="#ffb300" stroke-width="2.8"/><path d="M4 10 H10 V17 H4 Z" fill="#78909c"/><g class="bounce small"><path d="M38 9 V25" stroke="#cfd8dc" stroke-width="1.9"/><path d="M31 26 H45 V35 H31 Z" fill="#c0603a"/></g>`,
  helicopter: `<g class="bounce small"><path class="glow" d="M6 8 H42" stroke="#cfd8dc" stroke-width="3"/><path d="M24 8 V14" stroke="#90a4ae" stroke-width="3"/><path d="M27 21 H45 L46 14 L41 16 L39 19 H27 Z" fill="#c62828"/><path d="M5 26 Q7 13 22 13 Q34 14 34 24 Q33 34 22 34 H12 Q5 33 5 26 Z" fill="#ef5350"/><path d="M8 24 Q10 16 19 16 V24 Z" fill="#b3e5fc"/><path d="M14 34 V39 M27 34 V39 M7 40 H34" stroke="#90a4ae" stroke-width="2.6"/></g>`,
  hotairballoon: `<g class="bounce small"><path d="M24 3 Q41 4 41 19 Q40 28 29 34 H19 Q8 28 7 19 Q7 4 24 3 Z" fill="#ef5350"/><path d="M24 3 Q14 8 17 24 L20 34 H28 L31 24 Q34 8 24 3 Z" fill="#ffca28"/><path d="M20 34 V39 M28 34 V39" stroke="#a1887f" stroke-width="1.7"/><path d="M18 38 H30 L28.5 46 H19.5 Z" fill="#8d5a3b"/></g>`,
  cablecar: `<path d="M2 15 L46 4" stroke="#90a4ae" stroke-width="2.6"/><path d="M2 45 L13 31 L20 39 L28 45 Z" fill="#78909c"/><path d="M13 31 L9.5 35.5 L13 34.5 L16 36 Z" fill="#fff"/><g class="drift"><path d="M28 9 V19" stroke="#cfd8dc" stroke-width="2.8"/><rect x="16" y="18" width="25" height="20" rx="5" fill="#e53935"/><path d="M20 22 H27 V30 H20 Z M30 22 H37 V30 H30 Z" fill="#e1f5fe"/></g>`,
  scooter: `${road}<g class="drift"><path d="M32 6 H40 M37 7 L40 36 M39 32 L30 35 H12" stroke="#26c6da" stroke-width="3.8"/><circle cx="10" cy="38" r="4.2" fill="#263238" stroke="#cfd8dc" stroke-width="2.2"/><circle cx="40" cy="38" r="4.2" fill="#263238" stroke="#cfd8dc" stroke-width="2.2"/></g>`,
  camper: `${road}<g class="drift"><path d="M3 9 Q3 6 6 6 H37 Q41 6 41 11 L38 17 L45 27 V37 H3 Z" fill="#fafafa"/><path d="M3 29 H45 V33 H3 Z" fill="#fb8c00"/><path d="M8 13 H17 V21 H8 Z M34 18 L40 26 H31 V18 Z" fill="#81d4fa"/><path d="M21 14 H28 V36 H21 Z" fill="#cfd8dc"/>${wheels(12, 36)}</g>`,
  sailboat: `<g class="tilt"><path d="M23 4 V35" stroke="#a1887f" stroke-width="2.8"/><path d="M26 6 Q40 17 41 31 H26 Z" fill="#fafafa"/><path d="M20 11 Q9 21 7 31 H20 Z" fill="#ef5350"/><path d="M5 34 H43 L37 42 H12 Z" fill="#8d5a3b"/></g><g class="wave"><path d="M0 43 q4 -4 8 0 t8 0 t8 0 t8 0 t8 0 t8 0" stroke="#4fc3f7" stroke-width="3.4"/></g>`,
  canoe: `<g class="tilt"><circle cx="24" cy="11" r="5" fill="#ffcc9c"/><path d="M24 18 V31" stroke="#fb8c00" stroke-width="8"/><path d="M8 13 L40 32" stroke="#a1887f" stroke-width="2.6"/><path d="M4 9 L11 11 L10 17 Z M44 36 L37 34 L38 28 Z" fill="#ffca28"/><path d="M2 28 Q24 36 46 28 Q40 41 24 41 Q8 41 2 28 Z" fill="#e53935"/></g><path class="glow" d="M5 44.5 H43" stroke="#4fc3f7" stroke-width="3"/>`,
  map: `<path d="M4 11 L17 6 L31 11 L44 6 V37 L31 42 L17 37 L4 42 Z" fill="#c5e1a5"/><path d="M17 6 V37 L4 42 V11 Z M31 11 V42 L44 37 V6 Z" fill="#aed581"/><path d="M4 28 Q14 22 20 28 T44 24" stroke="#4fc3f7" stroke-width="3.4"/><path class="bounce small" d="M29 30 Q20 20 21 15 Q23 8 29 8 Q35 8 37 15 Q38 20 29 30 Z" fill="#e53935"/><circle class="bounce small" cx="29" cy="16" r="3" fill="#fff"/>`,
  compass: `<circle cx="24" cy="25" r="18" fill="#fafafa" stroke="#b58a3a" stroke-width="4"/><path d="M24 11.5 V14 M24 36 V38.5 M10.5 25 H13 M35 25 H37.5" stroke="#90a4ae" stroke-width="2.2"/><g class="wag"><path d="M31 15 L27 27 L21 23 Z" fill="#e53935"/><path d="M17 35 L21 23 L27 27 Z" fill="#546e7a"/></g><path d="M21 4 H27" stroke="#b58a3a" stroke-width="4"/>`,
  signpost: `<path d="M24 4 V45" stroke="#8d6e63" stroke-width="4"/><path d="M10 45 H38" stroke="#66bb6a" stroke-width="3"/><g class="tilt"><path d="M12 8 H36 L43 13.5 L36 19 H12 Z" fill="#ffb74d"/><path d="M36 22 H12 L5 27.5 L12 33 H36 Z" fill="#4db6ac"/><path d="M17 13.5 H31 M17 27.5 H31" stroke="#fff" stroke-width="2.4"/></g>`,
  lighthouse: `<path d="M18 16 H30 L34 42 H14 Z" fill="#fafafa"/><path d="M17 22 H31 L32 28 H16 Z M15 35 H33 L34 42 H14 Z" fill="#e53935"/><path d="M18 9 H30 V16 H18 Z" fill="#ffe082"/><path d="M16 9 L24 3 L32 9 Z" fill="#37474f"/><path d="M15 16.5 H33" stroke="#37474f" stroke-width="2.4"/><path class="glow" d="M14 12 L3 8 V17 Z M34 12 L45 8 V17 Z" fill="#fff176"/><path d="M4 44 H44" stroke="#4fc3f7" stroke-width="3.2"/>`,
  castle: `<path d="M5 17 H9 V20 H12 V17 H16 V23 H20 V20 H22.5 V23 H25.5 V20 H28 V23 H32 V17 H36 V20 H39 V17 H43 V44 H5 Z" fill="#90a4ae"/><path d="M19 44 V34 Q24 27 29 34 V44 Z" fill="#5d4037"/><path d="M10.5 28 V32 M37.5 28 V32" stroke="#37474f" stroke-width="3"/><path d="M24 20 V5" stroke="#cfd8dc" stroke-width="2"/><path class="wag" d="M24 5 L35 8.5 L24 12 Z" fill="#e53935"/>`,
  city: `<path d="M4 20 H16 V44 H4 Z" fill="#5c6bc0"/><path d="M17 6 H31 V44 H17 Z" fill="#42a5f5"/><path d="M32 16 H44 V44 H32 Z" fill="#7e57c2"/><g class="glow"><path d="M8 25 h.1 M12 25 h.1 M8 31 h.1 M12 37 h.1 M21 12 h.1 M27 12 h.1 M21 19 h.1 M27 26 h.1 M21 33 h.1 M36 22 h.1 M40 28 h.1 M36 34 h.1" stroke="#ffe082" stroke-width="3"/></g><path d="M24 6 V2" stroke="#cfd8dc" stroke-width="2"/><path d="M2 45 H46" stroke="#90a4ae" stroke-width="2.6"/>`,
  factory: `<path d="M33 22 L34.5 9 H40.5 L42 22 Z" fill="#a1887f"/><path class="glow" d="M37 5 q-4 -3 -8 0 q-3 2 -7 0" stroke="#cfd8dc" stroke-width="3.4"/><path d="M4 44 V22 L14 28 V22 L24 28 V22 H44 V44 Z" fill="#607d8b"/><path d="M10 34 H15 V39 H10 Z M21 34 H26 V39 H21 Z M32 34 H37 V39 H32 Z" fill="#ffca28"/>`,
  island: `<circle class="glow" cx="38" cy="10" r="5" fill="#ffd54f"/><path d="M8 37 Q24 24 40 37 Z" fill="#ffe0a3"/><path d="M23 32 Q21 21 26 13" stroke="#8d6e63" stroke-width="3.6"/><path class="tilt" d="M26 13 Q17 6 10 13 Q18 12 24 14 Q15 16 14 24 Q20 17 26 15 Q32 19 34 26 Q35 17 28 14 Q35 11 40 16 Q36 7 26 13 Z" fill="#43a047"/><g class="wave"><path d="M-6 40 q4.5 -5 9 0 t9 0 t9 0 t9 0 t9 0 t9 0 t9 0 V47 H-6 Z" fill="#29b6f6"/></g>`,
  volcano: `<path d="M3 44 L18 18 H30 L45 44 Z" fill="#6d4c41"/><path d="M18 18 H30 L34 25 Q31 30 28 24 Q26 38 22 27 Q18 31 15 24 Z" fill="#ff7043"/><g class="flame"><path d="M24 14 V5 M17 13 L13 6 M31 13 L35 6" stroke="#ff7043" stroke-width="3.6"/></g>`,
  trafficlight: `<path d="M24 38 V46" stroke="#78909c" stroke-width="4"/><rect x="14" y="3" width="20" height="36" rx="5" fill="#37474f"/><circle class="glow" cx="24" cy="10.5" r="4.2" fill="#ef5350"/><circle cx="24" cy="21" r="4.2" fill="#ffca28"/><circle class="glow" cx="24" cy="31.5" r="4.2" fill="#66bb6a"/>`,
  roadworks: `<path d="M5 42 H43" stroke="#e65100" stroke-width="5"/><path d="M20 6 H28 L37 40 H11 Z" fill="#fb8c00"/><path d="M17.5 16 H30.5 L33 25 H15 Z" fill="#fff"/><path d="M13 33 H35" stroke="#fff" stroke-width="3" stroke-linecap="butt"/><path class="glow" d="M24 2 V3" stroke="#ffd54f" stroke-width="5"/>`,
};

return { default: main };
})();
modules['src/icons/sport2.js'] = (() => {
const main = {
  volleyball: `<path d="M3 30 H45 M3 38 H45 M10 30 V45 M19 30 V45 M29 30 V45 M38 30 V45" stroke="#b0bec5" stroke-width="1.9"/><g class="bounce"><circle cx="24" cy="21" r="11" fill="#fafafa"/><path d="M24 21 Q22 14 26 10.5 M24 21 Q31 20 34 24.5 M24 21 Q18 25 19 31 M15 15 Q22 14 24 21 M31 12.5 Q35 18 31 21 M27 31.5 Q32 28 29 22" stroke="#1e88e5" stroke-width="1.9"/></g>`,
  tabletennis: `<g class="tilt"><path d="M20 29 L10 42" stroke="#c98a4b" stroke-width="6.5"/><path d="M12 25 Q7 10 21 5 Q36 3 38 17 Q37 31 23 32 Z" fill="#e53935"/><path d="M13 27 L25 32" stroke="#fff3e0" stroke-width="2.6"/></g><circle class="bounce" cx="40" cy="31" r="4.6" fill="#fff"/>`,
  badminton: `<g class="nudge"><path d="M17 30 L6 14 L15 14 L19 6 L25 12 L33 7 L32 16 Q36 20 30 27 Z" fill="#fafafa"/><path d="M20 28 L12 16 M23 26 L20 11 M27 25 L30 12" stroke="#b0bec5" stroke-width="1.9"/><path d="M17 30 Q22 24 30 27 Q33 37 25 40 Q17 39 17 30 Z" fill="#ef5350"/></g><path class="glow" d="M36 38 L42 44 M40 32 L45 36" stroke="#4fc3f7" stroke-width="2.6"/>`,
  boxing: `<g class="nudge"><path d="M12 31 Q5 20 11 10 Q17 4 30 6 Q42 9 41 21 Q41 28 34 32 Z" fill="#e53935"/><path d="M12 22 Q3 22 6 14 Q10 10 16 15 Q21 18 28 18" stroke="#b71c1c" stroke-width="2.6"/><path d="M12 32 H35 V43 H12 Z" fill="#fafafa"/><path d="M12 37.5 H35" stroke="#e53935" stroke-width="2.6"/></g>`,
  archery: `<g class="wag"><path d="M13 4 Q39 10 41 35 L13 4 Z" fill="none" stroke="#cfd8dc" stroke-width="1.6"/><path d="M13 4 Q24 6 30 13 Q38 22 41 35" stroke="#a9683a" stroke-width="4.4"/><path d="M8 40 L36 11" stroke="#eceff1" stroke-width="2.6"/><path d="M34 6 L42 5 L41 13 Z" fill="#78909c"/><path d="M8 40 L4 38 M8 40 L10 44" stroke="#ef5350" stroke-width="3"/></g>`,
  surfing: `<g class="tilt"><path d="M35 3 Q44 20 26 44 Q14 24 35 3 Z" fill="#ffca28"/><path d="M34 7 Q36 22 26 40" stroke="#ef5350" stroke-width="3"/></g><path class="glow" d="M2 40 Q4 22 17 22 Q10 27 15 32 Q20 36 24 40 Q30 44 46 41 V46 H2 Z" fill="#29b6f6"/>`,
  diving: `<rect x="6" y="14" width="30" height="17" rx="7" fill="#81d4fa" stroke="#1e88e5" stroke-width="4"/><path d="M18 31 Q21 25 24 31" stroke="#1e88e5" stroke-width="3.4"/><path d="M41 6 V31 Q41 38 34 38 H27" stroke="#ffb300" stroke-width="3.8"/><path d="M12 20 L16 17.5" stroke="#fff" stroke-width="2.2"/><g class="glow" stroke="#b3e5fc" stroke-width="1.9"><circle cx="15" cy="41" r="2.6"/><circle cx="8" cy="37" r="1.8"/></g>`,
  snowboard: `<g class="tilt"><path d="M7 41 Q2 35 9 29 L31 7 Q38 2 43 8 Q46 14 40 19 L18 41 Q12 46 7 41 Z" fill="#7e57c2"/><path d="M15 35 L36 14" stroke="#ffca28" stroke-width="3"/><path d="M15 25 L24 34 M25 15 L34 24" stroke="#37474f" stroke-width="4.6"/></g><g class="glow" fill="#e1f5fe"><circle cx="9" cy="11" r="2"/><circle cx="18" cy="6" r="1.8"/><circle cx="39" cy="35" r="2"/></g>`,
  curling: `<path d="M3 43 H45" stroke="#b3e5fc" stroke-width="3.4"/><g class="drift"><path d="M17 20 V12 H32" stroke="#e53935" stroke-width="4.6"/><path d="M12 20 H36 V25 H12 Z" fill="#e53935"/><path d="M12 24 H36 Q43 25 43 32 Q43 39 36 39 H12 Q5 39 5 32 Q5 25 12 24 Z" fill="#90a4ae"/><path d="M6 32 H42" stroke="#607d8b" stroke-width="3"/></g>`,
  rollerskate: `<g class="drift"><path d="M10 5 H25 V17 L38 22 Q43 24 42 32 H10 Z" fill="#ff6b9d"/><path d="M25 9 H19 M25 14 H19 M30 19 L27 22" stroke="#fff" stroke-width="2.4"/><path d="M9 33 H43" stroke="#7e57c2" stroke-width="3.4"/><circle cx="16" cy="40" r="4.6" fill="#ffca28"/><circle cx="36" cy="40" r="4.6" fill="#ffca28"/></g>`,
  cricket: `<path d="M31 18 V44 M37 18 V44 M43 18 V44" stroke="#ffcc80" stroke-width="3"/><path d="M31 16 H43" stroke="#ffcc80" stroke-width="2.4"/><g class="tilt"><path d="M7 41 L20 17 L27 21 L14 44 Q9 45 7 41 Z" fill="#e0b483"/><path d="M24 18 L30 7" stroke="#ef5350" stroke-width="4"/></g><circle class="bounce small" cx="8" cy="11" r="4.6" fill="#c62828"/>`,
  billiards: `<path d="M5 42 L30 15" stroke="#c98a4b" stroke-width="3.4"/><path d="M29 16 L32 13" stroke="#42a5f5" stroke-width="3.4"/><g class="nudge"><circle cx="33" cy="30" r="12" fill="#263238"/><circle cx="33" cy="28" r="6" fill="#fff"/><circle cx="33" cy="26.2" r="1.7" stroke="#263238" stroke-width="1.5"/><circle cx="33" cy="30" r="2" stroke="#263238" stroke-width="1.5"/></g><circle cx="11" cy="16" r="6.5" fill="#ef5350"/>`,
  medal: `<path d="M12 3 H20 L27 19 H19 Z" fill="#1e88e5"/><path d="M36 3 H28 L21 19 H29 Z" fill="#ef5350"/><g class="tilt"><circle cx="24" cy="31" r="13" fill="#ffca28"/><circle cx="24" cy="31" r="9" stroke="#ffa000" stroke-width="2"/><path d="M21 28.5 L25 26 V36" stroke="#8d5a00" stroke-width="3"/></g>`,
  whistle: `<path class="glow" d="M17 10 L14 4 M24 9 V3 M31 10 L34 4" stroke="#ffca28" stroke-width="2.8"/><g class="tilt"><path d="M4 17 H42 V25 H31 Q32 41 18 41 Q6 40 6 28 Q6 22 10 19 Z" fill="#26a69a"/><circle cx="18" cy="29" r="6" fill="#004d40"/><path d="M24 17 V21" stroke="#004d40" stroke-width="3"/></g>`,
  stopwatch: `<path d="M20 4 H28 M24 4 V10 M37 12 L40 9" stroke="#90a4ae" stroke-width="3.6"/><circle cx="24" cy="27" r="16" fill="#fafafa" stroke="#1e88e5" stroke-width="4"/><path d="M24 15 V17 M24 37 V39 M12 27 H14 M34 27 H36" stroke="#90a4ae" stroke-width="2.2"/><path class="turn low" d="M24 28.5 V18" stroke="#ef5350" stroke-width="2.8"/><circle cx="24" cy="28.5" r="2.2" fill="#37474f"/>`,
  finishflag: `<path d="M9 4 V45" stroke="#b0bec5" stroke-width="3.6"/><g class="tilt"><path d="M11 6 H43 V30 H11 Z" fill="#fafafa"/><path d="M11 6 H19 V14 H11 Z M27 6 H35 V14 H27 Z M19 14 H27 V22 H19 Z M35 14 H43 V22 H35 Z M11 22 H19 V30 H11 Z M27 22 H35 V30 H27 Z" fill="#263238"/></g>`,
  racecar: `${'<path d="M2 44 H46" stroke="#78909c" stroke-width="2.4"/>'}<g class="drift"><path d="M3 22 H11 V32 H3 Z" fill="#b71c1c"/><path d="M5 31 L17 28 L21 21 H28 L31 28 L46 34 V38 H5 Z" fill="#e53935"/><circle cx="24.5" cy="19" r="4.6" fill="#ffca28"/><path d="M34 33 H40" stroke="#fff" stroke-width="2.6"/><circle cx="12" cy="37" r="6" fill="#263238" stroke="#cfd8dc" stroke-width="2.4"/><circle cx="36" cy="37" r="6" fill="#263238" stroke="#cfd8dc" stroke-width="2.4"/></g>`,
  parachute: `<g class="tilt"><path d="M4 21 Q6 4 24 4 Q42 4 44 21 q-5 -5 -10 0 q-5 -5 -10 0 q-5 -5 -10 0 q-5 -5 -10 0 Z" fill="#fb8c00"/><path d="M14 21 Q15 9 24 4 Q33 9 34 21 q-5 -5 -10 0 q-5 -5 -10 0 Z" fill="#ffe082"/><path d="M5 22 L22 35 M14 22 L23 34 M34 22 L25 34 M43 22 L26 35" stroke="#cfd8dc" stroke-width="1.5"/><circle cx="24" cy="34" r="3.4" fill="#ffcc9c"/><path d="M24 39 V44" stroke="#1e88e5" stroke-width="5.6"/></g>`,
  hikingboot: `<path d="M12 5 H27 V20 L39 26 Q44 28 43 36 H8 Q8 26 12 18 Z" fill="#8d5a3b"/><path d="M27 10 H21 M27 15 H21 M28 20 L24 24 M33 23 L30 27" stroke="#ffca28" stroke-width="2.4"/><path d="M11 5 H28" stroke="#5d3a24" stroke-width="4"/><path d="M7 37.5 H44 V42 H38 V40 H32 V42 H26 V40 H20 V42 H7 Z" fill="#37474f" stroke="#37474f" stroke-width="1.6"/>`,
  lifebuoy: `<g class="tilt"><circle cx="24" cy="24" r="14" stroke="#fafafa" stroke-width="9.5"/><path d="M14.1 14.1 A14 14 0 0 1 19 10.9 M33.9 14.1 A14 14 0 0 1 37.1 19 M33.9 33.9 A14 14 0 0 1 29 37.1 M14.1 33.9 A14 14 0 0 1 10.9 29" stroke="#e53935" stroke-width="9.5" stroke-linecap="butt"/><circle cx="24" cy="24" r="20" stroke="#b0bec5" stroke-width="1.7" stroke-dasharray="10 21.4"/></g>`,
  fencing: `<g class="wag"><path d="M8 5 L34 36 M31 39 L39 32 M35 36 L41 43" stroke="#cfd8dc" stroke-width="3"/><path d="M35 36 L41 43" stroke="#6d4c41" stroke-width="4.6"/></g><g class="tilt"><path d="M40 5 L14 36 M17 39 L9 32" stroke="#b0bec5" stroke-width="3"/><path d="M13 36 L7 43" stroke="#6d4c41" stroke-width="4.6"/></g>`,
  cardsgame: `<g class="tilt"><rect x="6" y="9" width="22" height="31" rx="3" transform="rotate(-12 17 24)" fill="#fafafa"/><path d="M16 30 C9 25 9 19 12.5 18.5 Q15 18.5 16 21 Q17 18.5 19.5 18.5 C23 19 23 25 16 30 Z" fill="#e53935"/></g><g class="wag"><rect x="22" y="10" width="21" height="30" rx="3" transform="rotate(10 32 25)" fill="#fff" stroke="#90a4ae" stroke-width="1.5"/><path d="M33 17 Q41 25 37.5 29 Q35 30.5 33.5 28 L35 33 H31 L32.5 28 Q31 30.5 28.5 29 Q25 25 33 17 Z" fill="#263238"/></g>`,
};

return { default: main };
})();
modules['src/icons/house.js'] = (() => {
const main = {
  lamp: `<path d="M24 26 V41 M14 43 H34" stroke="#a1887f" stroke-width="3.8"/><path d="M16 6 H32 L40 26 H8 Z" fill="#ffca28"/><path class="glow" d="M13 31 L9 37 M35 31 L39 37" stroke="#fff59d" stroke-width="3"/>`,
  idea: `<path class="glow" d="M24 1 V4 M6 9 L8.5 11 M42 9 L39.5 11 M2 24 H5 M43 24 H46" stroke="#ffca28" stroke-width="2.8"/><path d="M24 7 Q37 8 37 21 Q37 27 31 32 V36 H17 V32 Q11 27 11 21 Q11 8 24 7 Z" fill="#ffee58"/><path d="M20 24 L24 20 L28 24 M24 20 V34" stroke="#f9a825" stroke-width="2.2"/><path d="M18 39.5 H30 M21 44 H27" stroke="#90a4ae" stroke-width="3.6"/>`,
  window: `<path d="M7 5 H41 V39 H7 Z" fill="#81d4fa" stroke="#fafafa" stroke-width="4"/><path d="M24 5 V39 M7 22 H41" stroke="#fafafa" stroke-width="3"/><path d="M4 42.5 H44" stroke="#cfd8dc" stroke-width="4"/><path class="glow" d="M12 16 L17 10 M29 34 L35 27" stroke="#e1f5fe" stroke-width="2.6"/>`,
  door: `<path d="M11 4 H37 V44 H11 Z" fill="#8d5a3b" stroke="#6d4c41" stroke-width="3"/><path d="M16 9 H32 V21 H16 Z M16 26 H32 V39 H16 Z" fill="#a9724e"/><circle class="beat" cx="32" cy="24" r="2.2" fill="#ffca28"/><path d="M6 45 H42" stroke="#90a4ae" stroke-width="2.6"/>`,
  bathtub: `<path d="M9 25 V11 Q9 5 14 5 Q19 5 19 10" stroke="#b0bec5" stroke-width="3.2"/><path d="M3 26 H45 Q45 41 34 41 H14 Q3 41 3 26 Z" fill="#fafafa"/><path d="M2 26 H46" stroke="#cfd8dc" stroke-width="3.6"/><path d="M12 42 V45 M36 42 V45" stroke="#90a4ae" stroke-width="3.6"/><g class="glow" fill="#b3e5fc"><circle cx="24" cy="20" r="4"/><circle cx="31" cy="18" r="5"/><circle cx="38" cy="21" r="3.6"/><circle cx="34" cy="9" r="2"/></g>`,
  shower: `<path d="M8 45 V10 Q8 4 15 4 Q23 4 25 11" stroke="#b0bec5" stroke-width="3.6"/><path d="M15 21 Q16 11 26 11 Q36 11 37 21 Z" fill="#78909c"/><path class="drop" d="M18 26 V30 M26 26 V30 M34 26 V30 M22 34 V38 M30 34 V38" stroke="#4fc3f7" stroke-width="3"/>`,
  toilet: `<path d="M10 4 H22 V24 H10 Z" fill="#eceff1"/><path d="M14 9 H18" stroke="#90a4ae" stroke-width="2.6"/><path d="M10 24 H42 Q42 35 30 37 L32 44 H15 L16 36 Q10 32 10 24 Z" fill="#fafafa"/><path d="M9 23.5 H43" stroke="#b0bec5" stroke-width="3.4"/>`,
  fridge: `<rect x="11" y="3" width="26" height="40" rx="3.5" fill="#cfd8dc"/><path d="M11 18 H37" stroke="#90a4ae" stroke-width="2.2"/><path d="M16 9 V14 M16 23 V31" stroke="#78909c" stroke-width="3"/><path class="glow" d="M28 7 V14 M25 8.7 L31 12.3 M31 8.7 L25 12.3" stroke="#29b6f6" stroke-width="1.9"/><path d="M15 45 H17 M31 45 H33" stroke="#546e7a" stroke-width="3"/>`,
  oven: `<rect x="6" y="4" width="36" height="40" rx="3.5" fill="#78909c"/><path d="M12 11 h.1 M19 11 h.1 M29 11 h.1 M36 11 h.1" stroke="#fafafa" stroke-width="4.6"/><rect x="11" y="20" width="26" height="18" rx="2" fill="#37474f"/><path d="M12 17 H36" stroke="#cfd8dc" stroke-width="2.6"/><path class="glow" d="M16 34 H32" stroke="#ff7043" stroke-width="3"/><path d="M17 31 Q18 24 24 24 Q30 24 31 31 Z" fill="#e0a050"/>`,
  toaster: `<g class="bounce small"><path d="M12 22 V11 Q12 7 16 7 H22 V22 Z M26 22 V7 H32 Q36 7 36 11 V22 Z" fill="#e0a050"/></g><path d="M5 23 Q5 19 9 19 H39 Q43 19 43 23 V40 H5 Z" fill="#ef5350"/><path d="M10 20 H38" stroke="#7f1d1d" stroke-width="2.8"/><path d="M43 26 H46" stroke="#cfd8dc" stroke-width="3.6"/><circle cx="13" cy="32" r="3" fill="#fff"/><path d="M9 43 H13 M35 43 H39" stroke="#546e7a" stroke-width="3"/>`,
  dishes: `<g class="glow" fill="#e1f5fe"><circle cx="9" cy="11" r="3.4"/><circle cx="17" cy="6" r="2.2"/></g><circle cx="29" cy="20" r="15" fill="#fafafa"/><circle cx="29" cy="20" r="9.5" stroke="#90caf9" stroke-width="2.4"/><g class="write"><rect x="5" y="25" width="21" height="12" rx="3" fill="#ffca28"/><path d="M5 35 H26 V37 Q26 40 23 40 H8 Q5 40 5 37 Z" fill="#43a047"/></g><path d="M3 45 H45" stroke="#4fc3f7" stroke-width="3"/>`,
  vacuum: `<path d="M20 27 Q17 7 30 7 Q38 7 39 17 L41 39" stroke="#78909c" stroke-width="3.4"/><path d="M34 41 H46" stroke="#546e7a" stroke-width="5"/><g class="drift"><path d="M4 36 Q4 23 16 23 Q29 23 29 36 Z" fill="#ef5350"/><circle cx="10" cy="38" r="5" fill="#37474f" stroke="#cfd8dc" stroke-width="2.2"/><circle cx="25" cy="40" r="3" fill="#37474f"/><path d="M12 29 H20" stroke="#ffcdd2" stroke-width="2.6"/></g>`,
  robotvacuum: `<g class="drift"><ellipse cx="24" cy="28" rx="20" ry="11" fill="#546e7a"/><ellipse cx="24" cy="24" rx="20" ry="11" fill="#eceff1"/><ellipse cx="24" cy="22.5" rx="7" ry="4" fill="#90a4ae"/><path d="M37 24 h.1" stroke="#66bb6a" stroke-width="3.6"/></g><path class="glow" d="M10 43 h.1 M18 44 h.1 M29 45 h.1 M37 42 h.1" stroke="#a1887f" stroke-width="2.8"/><path class="glow" d="M17 9 q7 -6 14 0 M20.5 13 q3.5 -3 7 0" stroke="#4fc3f7" stroke-width="2.4"/>`,
  ironing: `<path d="M3 41 H45" stroke="#b0bec5" stroke-width="4"/><g class="drift"><path d="M4 37 Q6 22 23 22 H40 L43 37 Z" fill="#7e57c2"/><path d="M16 22 Q15 10 26 10 H38 L40 22" stroke="#9575cd" stroke-width="4.6"/><path d="M5 34 H42" stroke="#d1c4e9" stroke-width="2.6"/></g><path class="glow" d="M6 17 q-3 -4 0 -8 M12 14 q-3 -4 0 -8" stroke="#cfd8dc" stroke-width="2.4"/>`,
  broom: `<g class="tilt"><path d="M36 4 L23 26" stroke="#c98a4b" stroke-width="4"/><path d="M16 23 L31 32 L27 38 L12 29 Z" fill="#ef5350"/><path d="M12 29 L27 38 L22 45 L3 39 Q9 36 12 29 Z" fill="#ffd54f"/><path d="M14 33 L10 40 M20 36.5 L16 43" stroke="#e0a030" stroke-width="1.9"/></g><path class="glow" d="M33 43 h.1 M39 40 h.1 M43 44 h.1" stroke="#b0bec5" stroke-width="3"/>`,
  ladder: `<path d="M17 4 L9 45 M31 4 L39 45" stroke="#ffb74d" stroke-width="4"/><path d="M15.5 13 H32.5 M14 21 H34 M12.5 29 H35.5 M11 37 H37" stroke="#fb8c00" stroke-width="3.4"/>`,
  hammer: `<g class="wag"><path d="M27 19 L9 42" stroke="#c98a4b" stroke-width="5.6"/><path d="M16 9 Q22 3 30 7 L43 17 L36 26 L25 18 Q19 15 14 17 Z" fill="#90a4ae"/></g><path class="glow" d="M36 34 L41 38 M31 38 L33 44 M41 30 L46 31" stroke="#ffca28" stroke-width="2.6"/>`,
  saw: `<path d="M3 38 H45" stroke="#c98a4b" stroke-width="7" stroke-linecap="butt"/><g class="drift"><path d="M16 14 L45 22 L44 32 L41 29 L38 32 L35 29 L32 32 L29 29 L26 32 L23 29 L20 32 L16 29 Z" fill="#cfd8dc"/><path d="M4 12 Q4 9 8 9 H18 V30 H10 Q4 30 4 24 Z" fill="#ef5350"/><path d="M10 15 V23" stroke="#1c2530" stroke-width="3.6"/></g>`,
  drill: `<g class="nudge"><path d="M5 11 H30 V23 H5 Z" fill="#26a69a"/><path d="M8 23 H18 L20 37 H9 Z" fill="#37474f"/><path d="M5 38 H23 V45 H5 Z" fill="#ffca28"/><path d="M30 13 H35 V21 H30 Z" fill="#78909c"/><path d="M35 17 H46" stroke="#cfd8dc" stroke-width="3" /><path d="M21 27 H18" stroke="#ef5350" stroke-width="3.4"/><path d="M11 17 H20" stroke="#80cbc4" stroke-width="2.6"/></g>`,
  bricks: `<path d="M4 33 H18 V42 H4 Z M20 33 H34 V42 H20 Z M36 33 H44 V42 H36 Z M4 22 H11 V31 H4 Z M13 22 H27 V31 H13 Z M29 22 H44 V31 H29 Z" fill="#c0603a"/><g class="nudge"><path d="M22 18 L42 14 L36 4 Z" fill="#b0bec5"/><path d="M29 11 L20 6 L14 9" stroke="#8d6e63" stroke-width="3.6"/></g><path d="M4 11 H16 V20 H4 Z" fill="#d9774e"/>`,
  shovel: `<g class="tilt"><path d="M36 4 L20 26 M31 2 L41 8" stroke="#c98a4b" stroke-width="4.4"/><path d="M14 21 L26 30 Q23 42 7 44 Q7 29 14 21 Z" fill="#90a4ae"/></g><path d="M24 45 Q32 33 44 45 Z" fill="#8d5a3b"/><path d="M34 38 V31 q-5 0 -5 -4 q5 0 5 4 q0 -5 5 -5 q0 5 -5 5" fill="#66bb6a" stroke="#66bb6a" stroke-width="1.7"/>`,
  wheelbarrow: `<path d="M3 16 L30 34 M36 30 L25 42" stroke="#a1887f" stroke-width="3.6"/><path d="M12 17 Q24 3 38 17 Z" fill="#8d5a3b"/><path d="M9 17 H44 L36 32 H18 Z" fill="#43a047"/><circle cx="37" cy="39" r="5" fill="#263238" stroke="#cfd8dc" stroke-width="2.4"/><path d="M16 33 V44" stroke="#90a4ae" stroke-width="3.4"/>`,
  plant: `<path d="M12 29 H36 L33 45 H15 Z" fill="#e07a4a"/><path d="M10 29 H38" stroke="#c0603a" stroke-width="4.4"/><g class="tilt"><path d="M24 28 V14" stroke="#2e7d32" stroke-width="3"/><path d="M24 24 Q7 23 9 9 Q23 9 24 24 Q25 9 39 7 Q41 22 24 24 Z" fill="#66bb6a"/><path d="M24 16 Q18 9 24 2 Q30 9 24 16 Z" fill="#43a047"/></g>`,
  cactus: `<path d="M13 34 H35 L32 45 H16 Z" fill="#e07a4a"/><path d="M24 33 V9" stroke="#43a047" stroke-width="10"/><path d="M24 26 H13 V17 M24 22 H36 V13" stroke="#43a047" stroke-width="6"/><path d="M24 11 V14 M24 19 V22 M24 27 V30" stroke="#c5e1a5" stroke-width="2.2"/><circle class="beat soft" cx="24" cy="5" r="3.6" fill="#ec407a"/>`,
  planting: `<path d="M24 45 V22" stroke="#8d5a3b" stroke-width="5"/><g class="tilt"><circle cx="24" cy="14" r="11" fill="#43a047"/><circle cx="14" cy="21" r="8.5" fill="#66bb6a"/><circle cx="34" cy="21" r="8.5" fill="#66bb6a"/><circle cx="24" cy="21" r="9" fill="#4caf50"/><path d="M17 17 h.1 M29 12 h.1 M32 22 h.1 M22 23 h.1" stroke="#ef5350" stroke-width="4"/></g><path d="M8 45 H40" stroke="#8bc34a" stroke-width="3.4"/>`,
  pool: `<path d="M4 25 H44 V44 H4 Z" fill="#29b6f6"/><g class="wave"><path d="M-6 26 q4 -4 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0" stroke="#b3e5fc" stroke-width="3.2"/></g><path d="M16 34 V9 Q16 4 20 4 Q24 4 24 8 M31 34 V9 Q31 4 35 4 Q39 4 39 8 M16 15 H31 M16 23 H31" stroke="#cfd8dc" stroke-width="3.4"/>`,
  solar: `<circle class="glow" cx="38" cy="9" r="6" fill="#ffd54f"/><g class="nudge"><path d="M11 15 H33 L43 36 H3 Z" fill="#1e4fa3" stroke="#cfd8dc" stroke-width="2.6"/><path d="M18.5 15 L15.5 36 M26.5 15 L30 36 M8 22 H36.5 M5.5 29 H40" stroke="#90caf9" stroke-width="1.7"/></g><path d="M23 37 V44 M14 45 H32" stroke="#90a4ae" stroke-width="3.4"/>`,
  battery: `<path d="M19 3 H29 V8 H19 Z" fill="#b0bec5"/><rect x="12" y="8" width="24" height="36" rx="4" fill="#455a64" stroke="#cfd8dc" stroke-width="2.8"/><path class="glow" d="M16 25 H32 V40 H16 Z" fill="#66bb6a"/><path d="M25.5 13 L18.5 26 H23.5 L22 36 L30 22.5 H24.5 Z" fill="#ffd54f"/>`,
  windmill: `<path d="M22.5 20 L20 45 H28 L25.5 20 Z" fill="#eceff1"/><g class="turn hub"><path d="M24 17 Q19 9 24 0 Q28 9 24 17 Q34 16 39.5 25 Q29 26 24 17 Q20 27 8.5 25 Q14 16 24 17 Z" fill="#cfd8dc"/></g><circle cx="24" cy="17" r="2.8" fill="#78909c"/><path d="M8 45 H40" stroke="#66bb6a" stroke-width="3"/>`,
  oil: `<path d="M9 9 Q9 5 24 5 Q39 5 39 9 V39 Q39 43 24 43 Q9 43 9 39 Z" fill="#c62828"/><ellipse cx="24" cy="9" rx="15" ry="4" fill="#ef5350"/><path d="M9 19 q15 5 30 0 M9 31 q15 5 30 0" stroke="#8e1b1b" stroke-width="2.4"/><path class="beat" d="M24 19 Q32 29 24 35 Q16 29 24 19 Z" fill="#263238"/>`,
  gas: `<path d="M19 4 H29 M24 4 V11" stroke="#90a4ae" stroke-width="3.6"/><path d="M12 20 Q12 11 24 11 Q36 11 36 20 V41 Q36 44 33 44 H15 Q12 44 12 41 Z" fill="#fb8c00"/><path d="M12 24 H36 M12 38 H36" stroke="#e65100" stroke-width="2.2"/><path class="flame" d="M24 25 q6 6 0 11 q-6 -5 0 -11 Z"/>`,
  firewood: `<circle cx="13" cy="35" r="8.5" fill="#e0b483" stroke="#8d5a3b" stroke-width="3"/><circle cx="34" cy="35" r="8.5" fill="#e0b483" stroke="#8d5a3b" stroke-width="3"/><circle cx="23.5" cy="20" r="8.5" fill="#e0b483" stroke="#8d5a3b" stroke-width="3"/><path d="M13 35 m-3.5 0 a3.5 3.5 0 1 1 3.5 3.5 M34 35 m-3.5 0 a3.5 3.5 0 1 1 3.5 3.5 M23.5 20 m-3.5 0 a3.5 3.5 0 1 1 3.5 3.5" stroke="#a9683a" stroke-width="1.7"/><g class="wag"><path d="M45 21 L34 5" stroke="#c98a4b" stroke-width="3"/><path d="M34 2 L43 6 Q40 13 33 13 Z" fill="#b0bec5"/></g>`,
  fireplace: `<path d="M5 10 H43 V44 H5 Z" fill="#a1553a"/><path d="M3 8 H45" stroke="#e0b483" stroke-width="5"/><path d="M12 19 H36 V44 H12 Z" fill="#263238"/><path d="M15 41 H33" stroke="#8d5a3b" stroke-width="4.6"/><path class="flame" d="M24 21 Q33 29 30 36 Q28 39 24 39 Q19 39 18 35 Q17 31 20 28 Q21 31 23 31 Q22 26 24 21 Z"/><path d="M5 20 H10 M7 30 H10 M38 20 H43 M38 30 H41" stroke="#7a3b26" stroke-width="1.9"/>`,
  thermometer: `<path d="M17 9 Q17 4 22 4 Q27 4 27 9 V28 Q32 31 32 36 Q31 45 22 45 Q13 45 12 36 Q12 31 17 28 Z" fill="#eceff1"/><path class="glow" d="M22 16 V34" stroke="#e53935" stroke-width="4"/><circle cx="22" cy="36" r="6" fill="#e53935"/><path d="M32 10 H38 M32 17 H36 M32 24 H38" stroke="#b0bec5" stroke-width="2.6"/>`,
  meter: `<rect x="6" y="5" width="36" height="38" rx="5" fill="#eceff1"/><path d="M12 13 H36 V22 H12 Z" fill="#263238"/><path d="M16 15.5 V19.5 M21 15.5 V19.5 M26 15.5 V19.5" stroke="#fff" stroke-width="2.4"/><path class="glow" d="M31.5 15.5 V19.5" stroke="#ef5350" stroke-width="2.4"/><circle cx="24" cy="33" r="6.5" fill="#b0bec5"/><path class="beat soft" d="M26 27.5 L20.5 34 H24 L22.5 39 L28 32 H24.5 Z" fill="#fb8c00"/>`,
  smokealarm: `<path d="M9 13 Q9 6 16 6 H32 Q39 6 39 13 L36 22 H12 Z" fill="#fafafa"/><path d="M15 12 H33" stroke="#cfd8dc" stroke-width="2.4"/><path class="glow" d="M24 17 h.1" stroke="#ef5350" stroke-width="4.6"/><path class="glow" d="M15 44 q-5 -5 0 -9 q3 -3 0 -7 M24 44 q-5 -5 0 -9 q3 -3 0 -7 M33 44 q-5 -5 0 -9 q3 -3 0 -7" stroke="#90a4ae" stroke-width="3.2"/>`,
  router: `<path d="M11 30 V14 M37 30 V14" stroke="#90a4ae" stroke-width="3"/><rect x="4" y="29" width="40" height="13" rx="3.5" fill="#455a64"/><path class="glow" d="M10 35.5 h.1 M16 35.5 h.1 M22 35.5 h.1" stroke="#66bb6a" stroke-width="3.2"/><path class="glow" d="M16 17 q8 -8 16 0 M19.5 21.5 q4.5 -4 9 0 M24 26 h.1" stroke="#4fc3f7" stroke-width="3"/>`,
  printer: `<path d="M13 4 H35 V17 H13 Z" fill="#fafafa"/><rect x="4" y="16" width="40" height="19" rx="3.5" fill="#607d8b"/><path class="glow" d="M37 22 h.1" stroke="#66bb6a" stroke-width="3.6"/><g class="nudge down"><path d="M12 28 H36 V45 H12 Z" fill="#fafafa"/><path d="M17 34 H31 M17 39 H27" stroke="#90a4ae" stroke-width="2.4"/></g><path d="M10 28 H38" stroke="#37474f" stroke-width="2.6"/>`,
  garage: `<path d="M3 18 L24 5 L45 18 V44 H3 Z" fill="#a1887f"/><path d="M10 22 H38 V44 H10 Z" fill="#37474f"/><g class="lid flat"><path d="M10 22 H38 V30 H10 Z" fill="#eceff1"/><path d="M10 26 H38" stroke="#b0bec5" stroke-width="1.7"/></g><path d="M14 43 V38 L18 33 H30 L34 38 V43 Z" fill="#ef5350"/><path d="M18 39 h.1 M30 39 h.1" stroke="#ffe082" stroke-width="3.6"/>`,
};

return { default: main };
})();
modules['src/icons/office.js'] = (() => {
const main = {
  calculator: `<rect x="9" y="3" width="30" height="42" rx="4.5" fill="#546e7a"/><rect x="14" y="8" width="20" height="9" rx="1.5" fill="#c5e1a5"/><path d="M16 24 h.1 M24 24 h.1 M16 31 h.1 M24 31 h.1 M16 38 h.1 M24 38 h.1" stroke="#eceff1" stroke-width="5"/><path class="glow" d="M32 24 h.1 M32 31 V38" stroke="#fb8c00" stroke-width="5"/>`,
  ruler: `<path d="M6 42 V9 L39 42 Z" fill="#ffca28"/><path d="M13 35 V25.5 L22.5 35 Z" fill="#1c2530"/><path d="M6 16 H9 M6 23 H9 M6 30 H9" stroke="#8d5a00" stroke-width="1.7"/><g class="write"><path d="M43 7 L27 25" stroke="#ef5350" stroke-width="5"/><path d="M27 25 L23 29" stroke="#fbe3bf" stroke-width="3.6"/></g>`,
  folder: `<path d="M4 10 H18 L22 15 H44 V41 H4 Z" fill="#ffa000"/><path d="M12 11 H36 V24 H12 Z" fill="#fafafa"/><path class="nudge down" d="M17 15.5 H31" stroke="#90a4ae" stroke-width="2.2"/><path d="M4 20 H44 L42 42 H6 Z" fill="#ffca28"/>`,
  magnifier: `<g class="nudge"><circle cx="20" cy="20" r="14" fill="#b3e5fc" fill-opacity=".5" stroke="#90a4ae" stroke-width="4"/><path d="M31 31 L43 43" stroke="#ef5350" stroke-width="6"/><path d="M12 18 q2 -6 8 -6" stroke="#fff" stroke-width="2.8"/></g>`,
  chart: `<path d="M5 5 V43 H44" stroke="#b0bec5" stroke-width="3"/><path d="M13 38 V30 M22 38 V23 M31 38 V27 M40 38 V15" stroke="#42a5f5" stroke-width="6" stroke-linecap="butt"/><path class="pulse" pathLength="100" d="M11 22 L21 14 L30 18 L41 6" stroke="#66bb6a" stroke-width="3"/>`,
  piechart: `<circle cx="22" cy="26" r="17" fill="#42a5f5"/><path d="M22 26 L5.5 21.5 A17 17 0 0 0 14 41 Z" fill="#66bb6a"/><path class="nudge" d="M26 22 V4 A18 18 0 0 1 44 22 Z" fill="#ffca28"/>`,
  handshake: `<g class="bounce small"><path d="M3 15 L12 12 L24 17 L36 12 L45 15 V31 L39 32 L27 41 L9 31 L3 31 Z" fill="#ffcc9c"/><path d="M24 17 L16 24 Q19 29 24 25 L28 23 L39 32 M22 37 L18 33 M27 38 L22 31 M32 36 L27 30" stroke="#c98a5f" stroke-width="2.2"/><path d="M1 12 H8 V34 H1 Z" fill="#1e88e5"/><path d="M40 12 H47 V34 H40 Z" fill="#ef5350"/></g>`,
  team: `<g fill="#90a4ae"><circle cx="11" cy="17" r="5"/><path d="M3 38 V31 Q3 25 11 25 Q19 25 19 31 V38 Z"/><circle cx="37" cy="17" r="5"/><path d="M29 38 V31 Q29 25 37 25 Q45 25 45 31 V38 Z"/></g><g class="beat soft"><circle cx="24" cy="14" r="7" fill="#ffca28"/><path d="M12 43 V34 Q12 24 24 24 Q36 24 36 34 V43 Z" fill="#fb8c00" stroke="#1c2530" stroke-width="1.7"/></g>`,
  idcard: `<path d="M20 3 L24 10 L28 3" stroke="#1e88e5" stroke-width="3.4"/><g class="wag"><rect x="6" y="11" width="36" height="29" rx="4" fill="#fafafa"/><path d="M6 11 H42 V17 H6 Z" fill="#1e88e5"/><circle cx="16" cy="25" r="4" fill="#ffb74d"/><path d="M9 36 Q10 30 16 30 Q22 30 23 36 Z" fill="#5c6bc0"/><path d="M27 24 H37 M27 29 H37 M27 34 H33" stroke="#b0bec5" stroke-width="2.2"/></g>`,
  server: `<rect x="7" y="4" width="34" height="12" rx="2.5" fill="#546e7a"/><rect x="7" y="18" width="34" height="12" rx="2.5" fill="#546e7a"/><rect x="7" y="32" width="34" height="12" rx="2.5" fill="#546e7a"/><path class="glow" d="M13 10 h.1 M13 24 h.1 M13 38 h.1" stroke="#66bb6a" stroke-width="4"/><path d="M22 10 H35 M22 24 H35 M22 38 H35" stroke="#90a4ae" stroke-width="2.6"/>`,
  code: `<rect x="3" y="7" width="42" height="34" rx="4" fill="#263238" stroke="#78909c" stroke-width="2.4"/><path d="M9 13 h.1 M14 13 h.1 M19 13 h.1" stroke="#ffca28" stroke-width="3"/><path d="M16 21 L10 27 L16 33 M32 21 L38 27 L32 33" stroke="#4fc3f7" stroke-width="3"/><path class="glow" d="M26.5 20 L21.5 34" stroke="#66bb6a" stroke-width="3"/>`,
  smartphone: `<rect x="13" y="3" width="22" height="42" rx="4.5" fill="#37474f" stroke="#90a4ae" stroke-width="2.2"/><path d="M16.5 9 H31.5 V37 H16.5 Z" fill="#42a5f5"/><path d="M22.5 41 H25.5" stroke="#cfd8dc" stroke-width="2.2"/><path class="beat" d="M19 16 H31 V26 H25 L21 30 V26 H19 Z" fill="#fff"/>`,
  tablet: `<rect x="4" y="8" width="40" height="32" rx="4" fill="#37474f" stroke="#90a4ae" stroke-width="2.2"/><path d="M9 13 H36 V35 H9 Z" fill="#e1f5fe"/><path class="pulse" pathLength="100" d="M13 29 q5 -13 9 -5 q4 8 10 -7" stroke="#ab47bc" stroke-width="2.8"/><path d="M40 24 h.1" stroke="#cfd8dc" stroke-width="3"/>`,
  megaphone: `<g class="tilt"><path d="M7 19 L33 7 V37 L7 27 Q3 27 3 23 Q3 19 7 19 Z" fill="#ef5350"/><path d="M33 6 V38" stroke="#fafafa" stroke-width="4"/><path d="M12 29 L15 41 H21 L18.5 31.5" fill="#b71c1c"/></g><path class="glow" d="M39 14 L44 10 M40 22 H46 M39 30 L44 34" stroke="#ffca28" stroke-width="3"/>`,
  newspaper: `<path d="M37 15 H44 V38 Q44 42 40 42 H34 Z" fill="#b0bec5"/><path d="M4 6 H37 V38 Q37 42 41 42 H8 Q4 42 4 38 Z" fill="#fafafa"/><path d="M9 12.5 H32" stroke="#37474f" stroke-width="4.4"/><path d="M9 20 H19 V30 H9 Z" fill="#42a5f5"/><path d="M23 21 H32 M23 25.5 H32 M23 30 H32 M9 35.5 H32" stroke="#90a4ae" stroke-width="2.2"/>`,
  library: `<path d="M3 43 H45" stroke="#8d6e63" stroke-width="4"/><path d="M6 9 H14 V41 H6 Z" fill="#ef5350"/><path d="M15 14 H22 V41 H15 Z" fill="#ffca28"/><path d="M23 6 H31 V41 H23 Z" fill="#42a5f5"/><g class="wag"><path d="M31.5 14 L38 11.5 L47 38 L40 41 Z" fill="#66bb6a"/></g><path d="M8 15 H12 M8 35 H12 M25 12 H29 M25 16 H29 M17 20 H20" stroke="#fff" stroke-width="2"/>`,
  dna: `<g class="beat soft"><path d="M15 3 Q15 14 24 24 Q33 34 33 45" stroke="#42a5f5" stroke-width="4"/><path d="M33 3 Q33 14 24 24 Q15 34 15 45" stroke="#ec407a" stroke-width="4"/><path d="M17 8 H31 M20 15 H28 M20 33 H28 M17 40 H31" stroke="#cfd8dc" stroke-width="2.4"/></g>`,
  microscope: `<path d="M8 43 H40" stroke="#607d8b" stroke-width="4.4"/><path d="M28 13 Q41 17 40 29 Q38 38 29 41" stroke="#90a4ae" stroke-width="4.4"/><path d="M11 34 H27" stroke="#90a4ae" stroke-width="3.6"/><g class="nudge down"><path d="M16 6 L25 3 L32 21 L23 25 Z" fill="#42a5f5"/><path d="M26 24 L28 29" stroke="#cfd8dc" stroke-width="4"/><path d="M15 6 L25 2.5" stroke="#37474f" stroke-width="4"/></g><circle class="glow" cx="19" cy="31" r="2" fill="#66bb6a"/>`,
  telescope: `<path d="M24 27 L13 45 M24 27 L35 45 M24 27 V42" stroke="#a1887f" stroke-width="3"/><g class="wag"><path d="M6 25 L32 9 L37 18 L10 32 Z" fill="#5c6bc0"/><path d="M31 6 L39 20" stroke="#ffca28" stroke-width="4.4"/><path d="M5 24 L9 33" stroke="#37474f" stroke-width="4"/></g><path class="glow" d="M43 4 l1 2.5 l2.5 1 l-2.5 1 l-1 2.5 l-1 -2.5 l-2.5 -1 l2.5 -1 Z M12 6 l1 2.5 l2.5 1 l-2.5 1 l-1 2.5 l-1 -2.5 l-2.5 -1 l2.5 -1 Z" fill="#fff59d"/>`,
  planet: `<circle cx="24" cy="24" r="13" fill="#ffb74d"/><path d="M12 20 q12 5 24 -2 M12 28 q10 4 23 0" stroke="#f57c00" stroke-width="2.6"/><path class="tilt" d="M12 28 Q1 35 4 38 Q9 42 25 32 Q43 21 44 13 Q43 8 34 14" stroke="#90caf9" stroke-width="3.4"/><g class="glow" fill="#fff"><circle cx="8" cy="10" r="1.5"/><circle cx="19" cy="5" r="1.2"/><circle cx="40" cy="37" r="1.5"/></g>`,
  school: `<path d="M3 24 H45 V44 H3 Z" fill="#e0a96d"/><path d="M14 20 L24 11 L34 20 V44 H14 Z" fill="#f0c48c"/><path d="M12 21 L24 10 L36 21" stroke="#c0392b" stroke-width="3.6"/><circle cx="24" cy="24" r="3.6" fill="#fff"/><path d="M24 22.5 V24 H25.5" stroke="#37474f" stroke-width="1.3"/><path d="M20 44 V34 H28 V44 Z" fill="#8d5a3b"/><path d="M7 29 H11 V35 H7 Z M37 29 H41 V35 H37 Z" fill="#81d4fa"/><path d="M24 10 V3" stroke="#b0bec5" stroke-width="1.9"/><path class="wag" d="M24 2 L32 4.5 L24 7 Z" fill="#42a5f5"/>`,
  blackboard: `<path d="M3 6 H45 V36 H3 Z" fill="#2e6b4f" stroke="#a1785a" stroke-width="4"/><path class="glow" d="M10 14 L15 25 M10 25 L15 14 M20 19.5 H26 M23 16.5 V22.5 M31 14 L34 19.5 L38 14 M34 19.5 V25" stroke="#fff" stroke-width="2.6"/><path d="M12 31 H20" stroke="#ffca28" stroke-width="2.6"/><path d="M12 38 L9 45 M36 38 L39 45" stroke="#a1785a" stroke-width="3"/>`,
  certificate: `<path d="M4 6 H44 V34 H4 Z" fill="#fff8e1" stroke="#e0b45c" stroke-width="2.8"/><path d="M15 14 H33 M11 20 H37 M11 26 H24" stroke="#bfa46a" stroke-width="2.4"/><path d="M31 33 L28 45 L34 41.5 L40 45 L37 33 Z" fill="#c62828"/><circle class="beat soft" cx="34" cy="30" r="6.5" fill="#ef5350"/><circle cx="34" cy="30" r="2.8" fill="#ffcdd2"/>`,
  checklist: `<rect x="8" y="7" width="32" height="38" rx="3.5" fill="#a1785a"/><path d="M12 11 H36 V41 H12 Z" fill="#fafafa"/><path d="M18 4 H30 V11 H18 Z" fill="#90a4ae"/><path class="glow" d="M15.5 18.5 L17.5 20.5 L21 16.5 M15.5 26.5 L17.5 28.5 L21 24.5" stroke="#43a047" stroke-width="2.6"/><path d="M25 19 H32 M25 27 H32 M25 35 H32 M16.5 35 H19.5" stroke="#90a4ae" stroke-width="2.6"/>`,
  note: `<g class="tilt"><path d="M7 8 H41 V31 L30 42 H7 Z" fill="#ffee58"/><path d="M41 31 H30 V42 Z" fill="#fbc02d"/><path d="M14 18 H34 M14 25 H34 M14 32 H24" stroke="#c7a000" stroke-width="2.6"/><circle cx="24" cy="8" r="4" fill="#ef5350"/></g>`,
  repair: `<g class="turn"><circle cx="24" cy="24" r="15" stroke="#607d8b" stroke-width="6" stroke-dasharray="6 5.78" stroke-linecap="butt"/><circle cx="24" cy="24" r="12" fill="#607d8b"/></g><path class="tilt" d="M15 33 L25 23 Q22 16 28 13 L32 12.5 L29 17 L32 20 L36 17 Q36 26 28 26 L18 36 Q15 38 13.5 36 Q12.5 34.5 15 33 Z" fill="#ffca28"/>`,
};

return { default: main };
})();
modules['src/icons/body.js'] = (() => {
const main = {
  bandage: `<g class="tilt"><g transform="rotate(-42 24 24)"><rect x="2" y="15" width="44" height="18" rx="9" fill="#f0b98a"/><path d="M16 15 H32 V33 H16 Z" fill="#ffe0c2"/><path d="M20.5 20 h.1 M27.5 20 h.1 M20.5 28 h.1 M27.5 28 h.1 M24 24 h.1 M8 24 h.1 M40 24 h.1" stroke="#c98a5f" stroke-width="2.6"/></g></g>`,
  crutch: `<g class="wag"><path d="M10 6 H26 M12 7 L17 30 M24 7 L19 30 M14 18 H22 M18 30 V44" stroke="#b0bec5" stroke-width="3.4"/><path d="M9 6 H27" stroke="#37474f" stroke-width="5"/></g><path d="M33 9 H41 V32 L46 36 V43 H33 Z" fill="#fafafa"/><path d="M33 17 L41 14 M33 25 L41 22 M33 33 L41 30" stroke="#b0bec5" stroke-width="1.9"/>`,
  wheelchair: `<circle cx="19" cy="8" r="5" fill="#42a5f5"/><path d="M19 15 V27 H31 L36 39 H41 M19 20 H29" stroke="#42a5f5" stroke-width="4.6"/><path d="M14 21 A12 12 0 1 0 31 37" stroke="#cfd8dc" stroke-width="3.6"/>`,
  hospital: `<path d="M4 20 H16 V44 H4 Z M32 20 H44 V44 H32 Z" fill="#cfd8dc"/><path d="M14 6 H34 V44 H14 Z" fill="#fafafa"/><path class="beat soft" d="M24 11 V22 M18.5 16.5 H29.5" stroke="#e53935" stroke-width="4.6"/><path d="M20 44 V34 H28 V44 Z" fill="#4fc3f7"/><path d="M8 26 H12 M8 33 H12 M36 26 H40 M36 33 H40 M18.5 28 H21 M27 28 H29.5" stroke="#4fc3f7" stroke-width="3.2"/>`,
  eye: `<path d="M3 24 Q24 1 45 24 Q24 47 3 24 Z" fill="#fafafa"/><g class="nudge"><circle cx="24" cy="24" r="9.5" fill="#42a5f5"/><circle cx="24" cy="24" r="4.6" fill="#263238"/><circle cx="27.5" cy="20.5" r="2" fill="#fff"/></g><path d="M3 24 Q24 1 45 24" stroke="#90a4ae" stroke-width="3"/>`,
  ear: `<path d="M12 22 Q10 5 25 5 Q40 6 38 21 Q37 28 31 32 Q31 43 22 43 Q15 43 14 36" fill="#f1bd90" stroke="#e0a070" stroke-width="2.4"/><path d="M18 21 Q17 11 25 11 Q32 12 31 20 Q30 25 25 26 Q24 32 21 34" stroke="#c0805a" stroke-width="2.8"/><path class="glow" d="M5 14 q-3 7 0 14" stroke="#4fc3f7" stroke-width="2.8"/>`,
  brain: `<g class="beat soft"><path d="M23 7 Q17 3 13 8 Q6 9 7 16 Q2 21 6 27 Q4 34 11 37 Q15 44 23 40 Z M25 7 Q31 3 35 8 Q42 9 41 16 Q46 21 42 27 Q44 34 37 37 Q33 44 25 40 Z" fill="#f48fb1"/><path d="M17 13 q-4 1 -3 5 M12 23 q4 -2 6 2 M14 32 q3 -4 6 -1 M31 13 q4 1 3 5 M36 23 q-4 -2 -6 2 M34 32 q-3 -4 -6 -1" stroke="#c2557d" stroke-width="2.2"/></g>`,
  bone: `<g class="tilt"><path d="M15 27 L27 15 Q24 6 31 5 Q36 5 36 11 Q43 12 42 18 Q40 24 33 21 L21 33 Q24 42 17 43 Q12 43 12 37 Q5 36 6 30 Q8 24 15 27 Z" fill="#f5eee0"/><path d="M20 30 L30 20" stroke="#d6c9ae" stroke-width="1.9"/></g>`,
  foot: `<g class="tilt"><path d="M15 17 Q27 11 33 20 Q36 27 30 32 Q29 37 30 41 Q28 46 21 45 Q15 43 16 34 Q10 24 15 17 Z" fill="#f1bd90"/><g fill="#f1bd90"><circle cx="14" cy="11" r="4"/><circle cx="22" cy="7.5" r="3.2"/><circle cx="28.5" cy="9" r="2.8"/><circle cx="33.5" cy="12.5" r="2.5"/><circle cx="37" cy="17.5" r="2.2"/></g></g>`,
  inhaler: `<path d="M18 3 H31 V14 H18 Z" fill="#cfd8dc"/><path d="M14 11 H35 V33 H29 L31 44 H9 L11 33 H14 Z" fill="#42a5f5"/><path d="M9 34 H25 V44 H9 Z" fill="#1e88e5"/><path class="glow" d="M5 35 H2 M5 39.5 H1 M5 44 H2" stroke="#b3e5fc" stroke-width="2.6"/>`,
  facemask: `<path d="M9 20 Q1 19 4 28 Q6 33 12 32 M39 20 Q47 19 44 28 Q42 33 36 32" stroke="#cfd8dc" stroke-width="2.6"/><path d="M9 15 Q24 8 39 15 V29 Q34 39 24 40 Q14 39 9 29 Z" fill="#81d4fa"/><path d="M14 21 H34 M14 27 H34 M16 33 H32" stroke="#29b6f6" stroke-width="2.2"/>`,
  weight: `<rect x="5" y="7" width="38" height="36" rx="7" fill="#607d8b"/><path d="M13 23 Q13 12 24 12 Q35 12 35 23 Z" fill="#fafafa"/><path d="M17 20 h.1 M20 16.5 h.1 M28 16.5 h.1 M31 20 h.1" stroke="#90a4ae" stroke-width="2.4"/><path class="wag" d="M24 22 L27 15.5" stroke="#ef5350" stroke-width="2.6"/>`,
  toothbrush: `<path d="M4 41 L42 17" stroke="#26c6da" stroke-width="5"/><path d="M27 21 L24 13 M31.5 18.5 L28.5 10.5 M36 15.5 L33 7.5 M40.5 13 L37.5 5" stroke="#fafafa" stroke-width="3.4"/><g class="glow" fill="#e1f5fe"><circle cx="17" cy="16" r="3"/><circle cx="10" cy="22" r="2.2"/><circle cx="20" cy="7" r="2.2"/></g>`,
  soap: `<path d="M13 23 H35 V41 Q35 44 32 44 H16 Q13 44 13 41 Z" fill="#81c784"/><path d="M19 16 H29 V23 H19 Z" fill="#66bb6a"/><path d="M24 16 V9 H13 Q11 9 11 12" stroke="#cfd8dc" stroke-width="3.4"/><path d="M18 30 H30 V37 H18 Z" fill="#e8f5e9"/><path class="drop" d="M11 16 q3.6 4 0 6 q-3.6 -2 0 -6 Z" fill="#4fc3f7"/><g class="glow" fill="#e1f5fe"><circle cx="39" cy="17" r="3"/><circle cx="42" cy="9" r="2"/></g>`,
  lipstick: `<path d="M18 22 V11 Q24 2 30 5 V22 Z" fill="#e91e63"/><path d="M16 22 H32 V31 H16 Z" fill="#ffca28"/><path d="M13 31 H35 V45 H13 Z" fill="#37474f"/><path class="glow" d="M40 9 l1.3 3.2 l3.2 1.3 l-3.2 1.3 l-1.3 3.2 l-1.3 -3.2 l-3.2 -1.3 l3.2 -1.3 Z" fill="#f8bbd0"/>`,
  hairdryer: `<g class="wag"><path d="M22 27 L27 44 H34 L32 26 Z" fill="#37474f"/><path d="M11 12 L25 7 Q41 6 42 18 Q41 30 25 28 L11 23 Z" fill="#ec407a"/><circle cx="32" cy="17.5" r="5" fill="#f8bbd0"/></g><path class="glow" d="M6 12 H2 M6 17.5 H1 M6 23 H2" stroke="#ffb74d" stroke-width="2.8"/>`,
  massage: `<ellipse cx="24" cy="40" rx="18" ry="5" fill="#607d8b"/><ellipse cx="24" cy="31" rx="13.5" ry="5" fill="#78909c"/><ellipse cx="24" cy="23" rx="9" ry="4" fill="#90a4ae"/><g class="tilt"><path d="M24 18 Q15 15 17 6 Q21 8 24 13 Q27 8 31 6 Q33 15 24 18 Z" fill="#f48fb1"/><path d="M24 18 Q19 10 24 3 Q29 10 24 18 Z" fill="#f8bbd0"/></g>`,
  pregnancy: `<circle cx="22" cy="8" r="5.5" fill="#ffcc9c"/><path d="M17 16 H26 Q27 20 33 24 Q39 31 31 37 V45 H17 Z" fill="#ab47bc"/><path d="M19 21 V30 L27 32" stroke="#ffcc9c" stroke-width="3.4"/><path class="beat" d="M29 34 C24.5 31 25 27 27.3 27 Q28.5 27 29 28.5 Q29.5 27 30.7 27 C33 27 33.5 31 29 34 Z" fill="#fff"/>`,
  babybottle: `<path d="M21 9 Q21 3 24 3 Q27 3 27 9 L31 12 H17 Z" fill="#ffcc80"/><path d="M14 12 H34 V18 H14 Z" fill="#ec407a"/><path d="M15 18 H33 V41 Q33 45 29 45 H19 Q15 45 15 41 Z" fill="#e1f5fe" fill-opacity=".55"/><path class="glow" d="M15 27 H33 V41 Q33 45 29 45 H19 Q15 45 15 41 Z" fill="#fff"/><path d="M28 24 H33 M28 30 H33 M28 36 H33" stroke="#4fc3f7" stroke-width="1.9"/>`,
  teddy: `<g class="tilt"><circle cx="13" cy="9" r="5" fill="#b9783f"/><circle cx="35" cy="9" r="5" fill="#b9783f"/><path d="M12 30 L6 26 M36 30 L42 26 M16 42 L11 44 M32 42 L37 44" stroke="#c98a4b" stroke-width="8"/><ellipse cx="24" cy="34" rx="11" ry="11" fill="#c98a4b"/><circle cx="24" cy="16" r="12" fill="#c98a4b"/><ellipse cx="24" cy="20" rx="5.5" ry="4.5" fill="#f3dcc0"/><circle cx="19" cy="14" r="1.6" fill="#263238"/><circle cx="29" cy="14" r="1.6" fill="#263238"/><path d="M23 18.5 h2" stroke="#3e2723" stroke-width="2.6"/><ellipse cx="24" cy="35" rx="6" ry="6.5" fill="#f3dcc0"/></g>`,
};

return { default: main };
})();
modules['src/icons/play.js'] = (() => {
const main = {
  guitar: `<g class="tilt"><path d="M41 4 L26 21" stroke="#6d4c41" stroke-width="4.6"/><path d="M38 3 L45 9" stroke="#37474f" stroke-width="4"/><path d="M27 17 Q33 22 29 28 Q31 37 22 41 Q11 46 5 37 Q2 27 12 23 Q17 22 19 17 Q23 13 27 17 Z" fill="#e08a3c"/><circle cx="19" cy="28" r="4.6" fill="#4e2a14"/><path d="M12 35 L37 8" stroke="#fff3e0" stroke-width="1.4"/><path d="M9 32 L15 38" stroke="#4e2a14" stroke-width="2.8"/></g>`,
  piano: `<path d="M4 9 H44 V40 H4 Z" fill="#fafafa"/><path d="M4 7 H44 V13 H4 Z" fill="#37474f"/><path d="M12 13 V40 M20 13 V40 M28 13 V40 M36 13 V40" stroke="#b0bec5" stroke-width="1.7"/><path d="M12 14 V27 M20 14 V27 M36 14 V27" stroke="#263238" stroke-width="5" stroke-linecap="butt"/><path class="glow" d="M22 33 H26" stroke="#ec407a" stroke-width="5"/>`,
  drum: `<path d="M5 18 V35 Q5 42 24 42 Q43 42 43 35 V18 Z" fill="#e53935"/><path d="M5 22 L14 40 L24 24 L34 40 L43 22" stroke="#ffca28" stroke-width="2.4"/><ellipse cx="24" cy="18" rx="19" ry="7" fill="#fafafa" stroke="#ffca28" stroke-width="2.6"/><g class="write"><path d="M20 17 L6 4 M28 17 L43 5" stroke="#c98a4b" stroke-width="3.2"/></g>`,
  violin: `<g class="tilt"><path d="M24 3 V20" stroke="#37474f" stroke-width="4"/><path d="M20 5 H28" stroke="#6d4c41" stroke-width="3"/><path d="M17 17 Q24 13 31 17 Q33 23 29 27 Q36 33 32 40 Q24 47 16 40 Q12 33 19 27 Q15 23 17 17 Z" fill="#b5562a"/><path d="M24 14 V37 M20 37 H28" stroke="#fff3e0" stroke-width="1.5"/><path d="M18.5 29 q-1.5 3 0 6 M29.5 29 q1.5 3 0 6" stroke="#4e1f0c" stroke-width="1.7"/></g><path class="write" d="M43 8 L36 44" stroke="#c98a4b" stroke-width="2.4"/>`,
  trumpet: `<g class="tilt"><path d="M7 24 H34 M12 24 Q9 35 17 35 H27 Q34 35 31 24" stroke="#ffca28" stroke-width="4"/><path d="M32 22 Q40 20 44 11 V37 Q40 28 32 26 Z" fill="#ffb300"/><path d="M17 24 V15 M22.5 24 V15 M28 24 V15" stroke="#ffa000" stroke-width="3"/><path d="M4 21 V27" stroke="#ffca28" stroke-width="3.4"/></g>`,
  accordion: `<path d="M3 11 H14 V39 H3 Z M34 11 H45 V39 H34 Z" fill="#c62828"/><g class="beat soft"><path d="M15 12 L18 9 L21 12 L24 9 L27 12 L30 9 L33 12 V38 L30 41 L27 38 L24 41 L21 38 L18 41 L15 38 Z" fill="#fafafa"/><path d="M18 10 V40 M21 13 V37 M24 10 V40 M27 13 V37 M30 10 V40" stroke="#b0bec5" stroke-width="1.5"/></g><path d="M7 17 H10 M7 23 H10 M7 29 H10 M7 35 H10" stroke="#fff" stroke-width="2.6"/><path d="M39 17 h.1 M39 23 h.1 M39 29 h.1 M39 35 h.1" stroke="#ffca28" stroke-width="3.6"/>`,
  vinyl: `<g class="turn"><circle cx="21" cy="26" r="18" fill="#11161b" stroke="#90a4ae" stroke-width="2.4"/><path d="M21 13 A13 13 0 0 1 34 26 M21 39 A13 13 0 0 1 8 26" stroke="#90a4ae" stroke-width="2"/><circle cx="21" cy="26" r="7.5" fill="#ef5350"/><circle cx="21" cy="26" r="1.9" fill="#fff"/></g><path d="M43 5 V20 L31 31" stroke="#eceff1" stroke-width="3"/><circle cx="43" cy="5" r="3.6" fill="#ffca28"/>`,
  radio: `<path d="M11 14 L35 3" stroke="#b0bec5" stroke-width="2.6"/><rect x="4" y="14" width="40" height="28" rx="4.5" fill="#fb8c00"/><circle class="beat soft" cx="16" cy="29" r="8" fill="#5d3a24"/><circle cx="16" cy="29" r="3.6" fill="#ffcc80"/><path d="M28 20 H39 V27 H28 Z" fill="#fff8e1"/><path class="glow" d="M34 20 V27" stroke="#ef5350" stroke-width="1.9"/><path d="M30 34.5 h.1 M37 34.5 h.1" stroke="#fff8e1" stroke-width="5"/>`,
  speaker: `<rect x="10" y="3" width="28" height="42" rx="4.5" fill="#455a64"/><circle cx="24" cy="13" r="4.6" fill="#b0bec5"/><g class="beat soft"><circle cx="24" cy="30" r="10" fill="#263238" stroke="#b0bec5" stroke-width="2.6"/><circle cx="24" cy="30" r="4" fill="#78909c"/></g><path class="glow" d="M5 20 q-3 6 0 12 M43 20 q3 6 0 12" stroke="#4fc3f7" stroke-width="2.6"/>`,
  tv: `<rect x="3" y="7" width="42" height="29" rx="3.5" fill="#263238" stroke="#78909c" stroke-width="2.6"/><path class="glow" d="M6.5 10.5 H41.5 V32.5 H6.5 Z" fill="#5c6bc0"/><path d="M20 15 L31 21.5 L20 28 Z" fill="#fff"/><path d="M15 42 H33 M24 37 V42" stroke="#78909c" stroke-width="3.4"/>`,
  puzzle: `<path d="M5 24 H16 q-2.5 -6 3 -6 q5.5 0 3 6 H25 V43 H5 Z" fill="#42a5f5"/><path d="M25 43 V34 q6 2.5 6 -3 q0 -5.5 -6 -3 V24 H43 V43 Z" fill="#66bb6a"/><path class="nudge" d="M25 21 V14 q-6 2.5 -6 -3 q0 -4 6 -2 V4 H43 V21 H37 q2 -5 -3 -5 q-5 0 -3 5 Z" fill="#ffca28"/>`,
  kite: `<g class="tilt"><path d="M28 3 L42 14 L25 33 L14 12 Z" fill="#ef5350"/><path d="M28 3 L25 33 L42 14 Z" fill="#ffca28"/><path d="M28 3 L25 33 M14 12 L42 14" stroke="#8d6e63" stroke-width="1.7"/><path d="M25 33 Q16 36 19 40 Q20 45 8 44" stroke="#b0bec5" stroke-width="1.9"/><path d="M17 34 L23 39 M22 33 L17 40 M12 41 L16 47 M17 41.5 L11 46" stroke="#42a5f5" stroke-width="2.6"/></g>`,
  bricksgame: `<g class="bounce small"><path d="M13 13 H35 V23 H13 Z" fill="#ffca28"/><path d="M17 10.5 H20 M28 10.5 H31" stroke="#ffca28" stroke-width="5"/></g><path d="M4 28 H23 V42 H4 Z" fill="#e53935"/><path d="M8.5 25.5 H11 M16 25.5 H18.5" stroke="#e53935" stroke-width="5"/><path d="M25 28 H44 V42 H25 Z" fill="#1e88e5"/><path d="M29.5 25.5 H32 M37 25.5 H39.5" stroke="#1e88e5" stroke-width="5"/>`,
  robot: `<path d="M24 9 V4" stroke="#b0bec5" stroke-width="2.6"/><circle class="glow" cx="24" cy="4" r="2.8" fill="#ef5350"/><rect x="11" y="9" width="26" height="18" rx="5" fill="#90a4ae"/><circle cx="19" cy="17" r="3.4" fill="#4fc3f7"/><circle cx="29" cy="17" r="3.4" fill="#4fc3f7"/><path d="M19 23 H29" stroke="#37474f" stroke-width="2.2"/><path d="M14 30 H34 V43 H14 Z" fill="#78909c"/><g class="wag"><path d="M10 31 L5 38 M38 31 L43 25" stroke="#90a4ae" stroke-width="4"/></g><path d="M20 36 h.1 M24 36 h.1 M28 36 h.1" stroke="#ffca28" stroke-width="3"/>`,
  magic: `<path d="M12 22 H36 L34 43 H14 Z" fill="#37474f"/><path d="M13 28 H35.5 L35 33 H13.5 Z" fill="#ab47bc"/><path d="M6 22 H42" stroke="#546e7a" stroke-width="4.6"/><g class="bounce small"><path d="M20 19 Q15 5 19 4 Q23 5 23 19 Z M27 19 Q32 5 28 4 Q24 5 24 19 Z" fill="#fafafa"/></g><path class="glow" d="M39 5 l1.4 3.6 l3.6 1.4 l-3.6 1.4 l-1.4 3.6 l-1.4 -3.6 l-3.6 -1.4 l3.6 -1.4 Z M8 6 l1 2.5 l2.5 1 l-2.5 1 l-1 2.5 l-1 -2.5 l-2.5 -1 l2.5 -1 Z" fill="#ffd54f"/>`,
  clown: `<g class="tilt"><circle cx="8" cy="20" r="7.5" fill="#ef5350"/><circle cx="40" cy="20" r="7.5" fill="#ef5350"/><circle cx="24" cy="26" r="16" fill="#ffe0c2"/><path d="M17 12 L25 1 L31 12 Z" fill="#42a5f5"/><circle cx="25" cy="2.5" r="2.4" fill="#ffca28"/><circle cx="18" cy="22" r="1.9" fill="#263238"/><circle cx="30" cy="22" r="1.9" fill="#263238"/><path d="M15 30 Q24 36 33 30 Q32 40 24 40 Q16 40 15 30 Z" fill="#fff" stroke="#e53935" stroke-width="2.4"/><circle cx="24" cy="27" r="3.8" fill="#e53935"/></g>`,
  rollercoaster: `<path d="M3 38 Q10 38 13 23 Q17 8 24 21 Q31 36 37 25 Q40 18 45 18" stroke="#ef5350" stroke-width="3.6"/><path d="M12 27 V45 M18 18 V45 M27 28 V45 M34 31 V45 M41 21 V45" stroke="#90a4ae" stroke-width="2"/><g class="nudge"><path d="M7 21 L12 8 L21 11 L17 24 Z" fill="#ffca28" transform="rotate(8 14 16)"/><circle cx="15" cy="7" r="3" fill="#ffcc9c"/></g><path d="M2 45 H46" stroke="#66bb6a" stroke-width="2.6"/>`,
  carousel: `<path d="M24 14 V41" stroke="#b0bec5" stroke-width="3"/><path d="M4 16 L24 3 L44 16 q-5 5 -10 0 q-5 5 -10 0 q-5 5 -10 0 q-5 5 -10 0 Z" fill="#ec407a"/><path d="M14 16 L24 3 L34 16 q-5 5 -10 0 q-5 5 -10 0 Z" fill="#ffe082"/><g class="bounce small"><path d="M12 18 V38 M36 18 V38" stroke="#ffca28" stroke-width="1.9"/><path d="M6 29 q1 -4 5 -2 h5 l2 -4 l3 3 l-3 4 v5 M7 30 v5 M30 29 q1 -4 5 -2 h5 l2 -4 l3 3 l-3 4 v5 M31 30 v5" stroke="#fafafa" stroke-width="3"/></g><path d="M5 43 H43" stroke="#ab47bc" stroke-width="4.6"/>`,
  playground: `<path d="M3 45 H45" stroke="#66bb6a" stroke-width="2.8"/><path d="M8 44 V11 M18 44 V11 M8 20 H18 M8 27 H18 M8 34 H18" stroke="#fb8c00" stroke-width="3"/><path d="M5 11 L13 4 L21 11 Z" fill="#42a5f5"/><path d="M18 17 Q25 17 29 30 Q33 41 44 41" stroke="#ef5350" stroke-width="5.6"/><circle class="nudge" cx="25" cy="13" r="4" fill="#ffcc9c"/>`,
  swing: `<path d="M5 44 L12 5 H36 L43 44" stroke="#a1785a" stroke-width="3.8"/><g class="wag"><path d="M18 6 L16 33 M30 6 L28 33" stroke="#cfd8dc" stroke-width="1.9"/><path d="M13 34 H31" stroke="#ef5350" stroke-width="4"/><circle cx="22" cy="17" r="4" fill="#ffcc9c"/><path d="M22 23 V32 H29 V39" stroke="#42a5f5" stroke-width="4.4"/></g>`,
  sandcastle: `<path d="M3 45 Q24 33 45 45 Z" fill="#ffe0a3"/><path d="M9 41 V24 H12 V27 H15 V24 H18 V29 H21 V16 H24 V19 H27 V16 H30 V29 H33 V24 H36 V27 H39 V24 H41 V41 Z" fill="#f0c070"/><path d="M22 41 V35 Q25 31 28 35 V41 Z" fill="#b5803a"/><path d="M25.5 16 V6" stroke="#a1887f" stroke-width="1.7"/><path class="wag" d="M26 5 L34 8 L26 11 Z" fill="#ef5350"/>`,
  picnic: `<path d="M9 22 Q9 5 24 5 Q39 5 39 22" stroke="#a9683a" stroke-width="3.4"/><path d="M4 22 H44 L40 43 H8 Z" fill="#d79a56"/><path d="M6 29 H42 M7 36 H41 M16 23 L18 43 M24 23 V43 M32 23 L30 43" stroke="#a9683a" stroke-width="1.7"/><path d="M4 22 H32 V28 L28 34 L24 28 L19 34 L14 28 L10 33 L5 28 Z" fill="#ef5350"/><path class="glow" d="M10 25 h.1 M17 25 h.1 M24 25 h.1 M29 27 h.1" stroke="#fff" stroke-width="3"/>`,
  comic: `<path d="M5 4 H43 V44 H5 Z" fill="#fafafa"/><path d="M9 8 H22 V21 H9 Z" fill="#4fc3f7"/><path d="M26 8 H39 V21 H26 Z" fill="#ffca28"/><path d="M9 25 H39 V40 H9 Z" fill="#ec407a"/><circle cx="15.5" cy="16" r="3" fill="#ffcc9c"/><path d="M12 21 Q15.5 17 19 21 Z" fill="#c62828"/><path d="M29 11 H36 V16 H33 L31 19 V16 H29 Z" fill="#fff"/><path class="beat soft" d="M24 23 L27 28 L33 25 L32 30 L38 32 L32 34.5 L34 40 L27 37.5 L24 42 L21 37.5 L14 40 L16 34.5 L10 32 L16 30 L15 25 L21 28 Z" fill="#ffee58" stroke="#263238" stroke-width="1.7"/><path d="M24 29 V33 M24 36.5 h.1" stroke="#263238" stroke-width="3"/>`,
  knitting: `<path d="M5 6 L27 31 M43 6 L20 31" stroke="#cfd8dc" stroke-width="2.8"/><circle cx="5" cy="6" r="3" fill="#ffca28"/><circle cx="43" cy="6" r="3" fill="#ffca28"/><g class="tilt"><circle cx="24" cy="30" r="14" fill="#ec407a"/><path d="M12 25 Q24 20 36 25 M10.5 31 Q24 26 37.5 31 M13 38 Q24 32 35 38 M18 18 Q15 30 20 43" stroke="#f8bbd0" stroke-width="1.9"/></g><path d="M36 38 Q41 45 45 41" stroke="#ec407a" stroke-width="2.6"/>`,
  sewing: `<path d="M3 40 H45" stroke="#a1785a" stroke-width="5"/><path d="M8 11 H38 Q43 11 43 17 V37 H33 V23 H18 V28 H8 Z" fill="#26a69a"/><path class="bounce small" d="M13 28 V37" stroke="#cfd8dc" stroke-width="2.4"/><circle cx="38" cy="19" r="3" fill="#ffca28"/><path d="M22 7 H28 V11 H22 Z" fill="#ec407a"/><path d="M25 7 Q14 4 13 16" stroke="#ec407a" stroke-width="1.5"/><path d="M8 37 H24" stroke="#ec407a" stroke-width="2.2" stroke-dasharray="3 3"/>`,
  pottery: `<path d="M8 44 H40" stroke="#78909c" stroke-width="3.6"/><path d="M12 38 H36" stroke="#b0bec5" stroke-width="4"/><g class="beat soft"><path d="M18 7 H30 Q27 13 32 17 Q38 24 33 36 H15 Q10 24 16 17 Q21 13 18 7 Z" fill="#c0683f"/><path d="M13 24 q4 -4 7.5 0 t7.5 0 t7.5 0" stroke="#ffcc80" stroke-width="2.4"/><path d="M16 7 H32" stroke="#a04f2a" stroke-width="3.4"/></g>`,
  painting: `<path d="M24 3 L14 11 M24 3 L34 11" stroke="#b0bec5" stroke-width="1.9"/><g class="tilt"><path d="M4 11 H44 V43 H4 Z" fill="#81d4fa" stroke="#c99a3b" stroke-width="4"/><path d="M6 41 L18 25 L26 34 L32 28 L42 41 Z" fill="#66bb6a"/><circle cx="33" cy="20" r="4" fill="#ffd54f"/></g>`,
  discoball: `<path d="M24 1 V9" stroke="#b0bec5" stroke-width="2"/><circle cx="24" cy="24" r="15" fill="#b39ddb"/><path d="M9 24 H39 M11.5 16.5 H36.5 M11.5 31.5 H36.5 M24 9 V39 M24 9 Q12 24 24 39 M24 9 Q36 24 24 39" stroke="#5e35b1" stroke-width="1.5"/><path class="glow" d="M6 8 L10 12 M42 8 L38 12 M4 40 L9 36 M44 40 L39 36" stroke="#ffd54f" stroke-width="3"/><path class="glow" d="M17 18 h.1 M29 28 h.1 M29 14 h.1" stroke="#fff" stroke-width="3.6"/>`,
  binoculars: `<g class="nudge"><path d="M11 9 H20 V18 H28 V9 H37 L44 34 Q44 42 35 42 Q27 42 27 34 V28 H21 V34 Q21 42 13 42 Q4 42 4 34 Z" fill="#546e7a"/><circle cx="12.5" cy="34" r="5" fill="#81d4fa"/><circle cx="35.5" cy="34" r="5" fill="#81d4fa"/><path d="M11 8 H20 M28 8 H37" stroke="#37474f" stroke-width="4"/></g>`,
};

return { default: main };
})();
modules['src/icons/seasons.js'] = (() => {
const cloud = (color = '#cfd8dc') => `<path d="M12 27 Q3 27 4 19 Q6 12 13 13 Q17 4 27 6 Q35 8 35 15 Q44 14 44 21 Q44 27 37 27 Z" fill="${color}"/>`;
const flakes = '<g class="glow" fill="#e1f5fe"><circle cx="7" cy="9" r="1.9"/><circle cx="41" cy="7" r="1.9"/><circle cx="43" cy="24" r="1.6"/></g>';

const main = {
  rain: `${cloud()}<path class="drop" d="M13 31 L11 37 M23 31 L21 37 M33 31 L31 37 M18 38 L16 43 M28 38 L26 43" stroke="#4fc3f7" stroke-width="3"/>`,
  thunderstorm: `${cloud('#78909c')}<path class="flame" d="M25 23 L15 36 H22 L19 46 L32 31 H25 L29 23 Z"/><path class="drop" d="M10 31 L8 37 M38 31 L36 37" stroke="#4fc3f7" stroke-width="3"/>`,
  snowflake: `<g class="turn"><path d="M24 4 V44 M6.7 14 L41.3 34 M41.3 14 L6.7 34" stroke="#81d4fa" stroke-width="3"/><path d="M19 7 L24 12 L29 7 M19 41 L24 36 L29 41 M7 20 L14 18 L12 11 M41 28 L34 30 L36 37 M36 11 L34 18 L41 20 M12 37 L14 30 L7 28" stroke="#81d4fa" stroke-width="2.4"/></g>`,
  rainbow: `<path d="M5 37 Q5 11 24 11 Q43 11 43 37" stroke="#ef5350" stroke-width="4"/><path d="M9 37 Q9 15 24 15 Q39 15 39 37" stroke="#ffca28" stroke-width="4"/><path d="M13 37 Q13 19 24 19 Q35 19 35 37" stroke="#66bb6a" stroke-width="4"/><path d="M17 37 Q17 23 24 23 Q31 23 31 37" stroke="#42a5f5" stroke-width="4"/><g class="drift" fill="#fafafa"><circle cx="7" cy="38" r="5"/><circle cx="14" cy="37" r="6"/><circle cx="34" cy="37" r="6"/><circle cx="41" cy="38" r="5"/></g>`,
  wind: `<g class="drift"><path d="M4 17 H28 Q35 17 35 11 Q34 6 29 7 Q26 8 27 11" stroke="#81d4fa" stroke-width="3.6"/><path d="M4 25 H38 Q45 25 45 31 Q44 37 38 36 Q35 35 36 31" stroke="#cfd8dc" stroke-width="3.6"/><path d="M4 33 H23 Q28 33 28 38 Q27 42 23 41" stroke="#81d4fa" stroke-width="3.6"/></g>`,
  cloudy: `<circle class="glow" cx="32" cy="15" r="9" fill="#ffd54f"/><g class="drift"><path d="M12 40 Q3 40 4 32 Q6 25 13 26 Q17 17 27 19 Q35 21 35 28 Q44 27 44 34 Q44 40 37 40 Z" fill="#eceff1"/></g>`,
  sunrise: `<path class="glow" d="M24 6 V11 M8 13 L11.5 16.5 M40 13 L36.5 16.5 M3 28 H7 M41 28 H45" stroke="#ffb300" stroke-width="3.4"/><path d="M11 33 Q11 18 24 18 Q37 18 37 33 Z" fill="#ffca28"/><path d="M3 34 H45" stroke="#ff7043" stroke-width="3.4"/><path d="M9 40 H39 M16 45 H32" stroke="#ffab91" stroke-width="2.8"/>`,
  sunflower: `<path d="M24 30 V45 M24 41 q-9 1 -11 -6 q9 -1 11 6 M24 43 q9 0 10 -6 q-8 0 -10 6" stroke="#43a047" stroke-width="2.6" fill="#66bb6a"/><g class="tilt"><path d="M24 2 L28 8 L35 5 L35 12 L42 14 L38 19 L42 25 L35 26 L34 33 L28 29 L24 35 L20 29 L14 33 L13 26 L6 25 L10 19 L6 14 L13 12 L13 5 L20 8 Z" fill="#ffca28"/><circle cx="24" cy="18.5" r="7" fill="#6d3b1a"/></g>`,
  tulip: `<path d="M24 25 V45 M24 43 Q12 39 13 27 Q23 31 24 43 Q26 32 36 29 Q36 40 24 43" stroke="#43a047" stroke-width="2.6" fill="#66bb6a"/><g class="tilt"><path d="M12 7 L18 12 L24 4 L30 12 L36 7 Q39 26 24 27 Q9 26 12 7 Z" fill="#ec407a"/><path d="M18 12 Q18 22 24 26 Q30 22 30 12 L24 4 Z" fill="#f48fb1"/></g>`,
  rose: `<path d="M24 26 V45 M24 37 q8 1 10 -7 q-9 0 -10 7 M24 42 q-8 0 -9 -7 q8 0 9 7" stroke="#43a047" stroke-width="2.6" fill="#66bb6a"/><g class="tilt"><path d="M24 4 Q38 5 36 17 Q34 28 24 28 Q14 28 12 17 Q10 5 24 4 Z" fill="#e53935"/><path d="M24 15 q0 -4 4 -3 q4 3 0 7 q-6 3 -9 -2 q-2 -7 5 -9 M14 18 q5 8 14 7" stroke="#8e1b1b" stroke-width="2"/></g>`,
  acorn: `<g class="tilt"><path d="M24 9 V3" stroke="#6d4c41" stroke-width="3.6"/><path d="M12 21 H36 Q36 36 24 44 Q12 36 12 21 Z" fill="#c98a4b"/><path d="M8 21 Q9 8 24 8 Q39 8 40 21 Z" fill="#7a4a2b"/><path d="M15 15 L19 20 M22 11 L27 20 M30 11 L35 20" stroke="#a1785a" stroke-width="1.9"/><path d="M17 26 q1 5 4 8" stroke="#ecc090" stroke-width="2.6"/></g>`,
  snowshovel: `<path d="M3 45 Q10 31 22 37 Q32 29 45 45 Z" fill="#fafafa"/><g class="nudge"><path d="M40 4 L22 25 M36 1 L44 8" stroke="#a1785a" stroke-width="3.6"/><path d="M15 19 L29 31 L20 41 L6 29 Z" fill="#1e88e5"/></g>${flakes}`,
  sunglasses: `<circle class="glow" cx="24" cy="10" r="6" fill="#ffd54f"/><g class="tilt"><path d="M4 20 H44" stroke="#ec407a" stroke-width="4"/><path d="M5 20 H21 Q22 35 13 35 Q4 34 5 20 Z M27 20 H43 Q44 34 35 35 Q26 35 27 20 Z" fill="#37474f" stroke="#ec407a" stroke-width="2.6"/><path d="M10 25 L15 30 M32 25 L37 30" stroke="#90a4ae" stroke-width="2.2"/></g>`,
  swimsuit: `<g class="tilt"><path d="M12 7 H36 L38 21 Q40 30 41 41 H28 L24 28 L20 41 H7 Q8 30 10 21 Z" fill="#26c6da"/><path d="M12 11 H36" stroke="#fff" stroke-width="4"/><path d="M17 20 h.1 M30 19 h.1 M14 30 h.1 M34 31 h.1 M24 23 h.1" stroke="#ffca28" stroke-width="5"/></g>`,
  flipflops: `<g class="wag"><path d="M15 5 Q24 6 21 22 Q22 42 14 43 Q6 42 7 24 Q5 7 15 5 Z" fill="#ffb74d"/><path d="M14 12 Q9 16 9 24 M14 12 Q19 16 19 24" stroke="#ef5350" stroke-width="3"/></g><g class="tilt"><path d="M34 5 Q43 7 41 24 Q42 42 34 43 Q26 42 27 22 Q24 6 34 5 Z" fill="#ffb74d"/><path d="M34 12 Q29 16 29 24 M34 12 Q39 16 39 24" stroke="#ef5350" stroke-width="3"/></g>`,
  mittens: `${flakes}<g class="wag"><path d="M8 32 V18 Q8 9 15 9 Q22 9 22 18 V21 Q27 17 28 22 Q28 27 22 32 Z" fill="#e53935"/><path d="M7 32 H23 V40 H7 Z" fill="#fafafa"/><path d="M11 20 H19" stroke="#fff" stroke-width="2.4"/></g><g class="tilt"><path d="M41 35 V24 Q41 16 35 16 Q30 16 30 23 L31 35 Z" fill="#e53935"/><path d="M29 35 H43 V43 H29 Z" fill="#fafafa"/><path d="M33 26 H38" stroke="#fff" stroke-width="2.4"/></g>`,
  candycane: `<g class="tilt"><path d="M18 43 V17 Q18 6 27 6 Q36 6 36 17" stroke="#fafafa" stroke-width="8.5"/><path d="M15 35 L21 31 M15 26 L21 22 M16 15 L22 15 M23 5 L26 11 M33 7 L31 12" stroke="#e53935" stroke-width="4.6" stroke-linecap="butt"/><path d="M18 26 Q8 20 7 28 Q8 34 18 28 Q28 35 30 28 Q29 20 18 26 Z" fill="#43a047"/></g>`,
  gingerbread: `<g class="tilt"><path d="M9 25 H39 M19 40 L21 29 M29 40 L27 29" stroke="#b56a34" stroke-width="8.5"/><circle cx="24" cy="13" r="9.5" fill="#b56a34"/><path d="M18 21 H30 V34 H18 Z" fill="#b56a34"/><path d="M20.5 11.5 h.1 M27.5 11.5 h.1" stroke="#fff" stroke-width="2.8"/><path d="M20 16 q4 3 8 0 M8 22 V28 M40 22 V28" stroke="#fff" stroke-width="2"/><path d="M24 24 h.1 M24 30 h.1" stroke="#ef5350" stroke-width="3.6"/></g>`,
  sleigh: `${flakes}<g class="drift"><path d="M6 12 Q13 12 13 21 H31 Q38 21 39 12 Q45 24 37 32 H14 Q6 30 6 12 Z" fill="#c62828"/><path d="M6 12 Q13 12 13 21 H31" stroke="#ffca28" stroke-width="2.6"/><path d="M15 32 V38 M33 32 V38 M7 39 H38 Q44 39 44 34" stroke="#ffca28" stroke-width="3"/><path d="M17 10 H28 V21 H17 Z" fill="#43a047"/><path d="M22.5 10 V21" stroke="#ffe082" stroke-width="2.6"/></g>`,
  reindeer: `<g class="tilt"><path d="M18 15 L11 3 M14 9 L7 7 M30 15 L37 3 M34 9 L41 7" stroke="#8d5a3b" stroke-width="3"/><path d="M14 18 L4 17 L13 25 Z M34 18 L44 17 L35 25 Z" fill="#a9683a"/><path d="M24 12 Q37 13 35 28 Q33 43 24 43 Q15 43 13 28 Q11 13 24 12 Z" fill="#b9783f"/><circle cx="19" cy="23" r="1.9" fill="#263238"/><circle cx="29" cy="23" r="1.9" fill="#263238"/><circle class="glow" cx="24" cy="33" r="5" fill="#e53935"/></g>`,
  bells: `<g class="wag"><path d="M15 12 Q26 12 26 24 L29 32 H4 L7 24 Q6 13 15 12 Z" fill="#ffca28" transform="rotate(12 16 22)"/><circle cx="12" cy="36" r="3.6" fill="#ffa000"/></g><g class="tilt"><path d="M33 12 Q43 13 42 24 L45 32 H21 L24 24 Q23 12 33 12 Z" fill="#ffd54f" transform="rotate(-12 33 22)"/><circle cx="37" cy="36" r="3.6" fill="#ffa000"/></g><path d="M24 11 Q13 1 11 8 Q12 14 24 11 Q36 14 37 8 Q35 1 24 11 Z" fill="#e53935"/>`,
  stocking: `<g class="wag"><path d="M16 11 H34 V27 Q34 32 28 36 L18 43 Q9 45 8 37 Q8 33 13 30 L16 27 Z" fill="#c62828"/><path d="M13 5 H37 V14 H13 Z" fill="#fafafa"/><path d="M8 37 Q8 33 13 30 Q18 33 18 43 Q9 45 8 37 Z" fill="#43a047"/><path d="M25 18 l1.4 3.2 l3.4 .4 l-2.5 2.4 l.7 3.4 l-3 -1.7 l-3 1.7 l.7 -3.4 l-2.5 -2.4 l3.4 -.4 Z" fill="#ffd54f"/></g>`,
  snowglobe: `<circle cx="24" cy="20" r="17" fill="#4f7fa8"/><path d="M9 28 Q24 21 39 28 Q34 37 24 37 Q14 37 9 28 Z" fill="#fafafa"/><path d="M24 9 L31 20 H28 L33 28 H15 L20 20 H17 Z" fill="#43a047"/><g class="glow" fill="#fff"><circle cx="13" cy="17" r="1.5"/><circle cx="35" cy="17" r="1.5"/><circle cx="17" cy="9" r="1.5"/><circle cx="32" cy="9" r="1.5"/></g><path d="M12 36 H36 L39 45 H9 Z" fill="#8d5a3b"/>`,
  ornament: `<path d="M24 1 V9" stroke="#ffca28" stroke-width="2"/><g class="wag"><path d="M20 8 H28 V13 H20 Z" fill="#ffca28"/><circle cx="24" cy="28" r="16" fill="#e53935"/><path d="M9 24 q3.75 -5 7.5 0 t7.5 0 t7.5 0 t7.5 0 M9 33 H39" stroke="#ffe082" stroke-width="2.6"/><path d="M14 20 q2 -4 6 -5" stroke="#fff" stroke-width="2.2" opacity=".7"/></g>`,
  easterbasket: `<path d="M8 25 Q8 5 24 5 Q40 5 40 25" stroke="#c98a4b" stroke-width="3.6"/><g class="bounce small"><ellipse cx="15" cy="22" rx="6" ry="8" fill="#ec407a"/><ellipse cx="33" cy="22" rx="6" ry="8" fill="#42a5f5"/><ellipse cx="24" cy="20" rx="6.5" ry="9" fill="#ffca28"/><path d="M18 19 q3 3 6 0 q3 3 6 0 M10 22 H20 M28 22 H38" stroke="#fff" stroke-width="1.9"/></g><path d="M4 25 H44 L39 44 H9 Z" fill="#d79a56"/><path d="M6 32 H42 M8 38 H40" stroke="#a9683a" stroke-width="1.9"/><path d="M4 26 L8 22 L11 26 L16 22 L20 26 L25 22 L29 26 L34 22 L38 26 L42 22 L44 26" stroke="#66bb6a" stroke-width="2.6"/>`,
  ghost: `<g class="bounce small"><path d="M9 42 V20 Q9 5 24 5 Q39 5 39 20 V42 L34 37 L29 42 L24 37 L19 42 L14 37 Z" fill="#fafafa"/><ellipse cx="18" cy="19" rx="2.6" ry="3.6" fill="#37474f"/><ellipse cx="30" cy="19" rx="2.6" ry="3.6" fill="#37474f"/><ellipse cx="24" cy="28" rx="3.6" ry="4.6" fill="#37474f"/></g>`,
  witch: `<g class="tilt"><path d="M12 33 Q18 13 32 4 Q31 12 35 16 L37 33 Z" fill="#5e35b1"/><path d="M13 28 Q24 33 36.5 28 L37 33 H12 Z" fill="#fb8c00"/><path d="M22 28.5 H28 V33.5 H22 Z" stroke="#ffe082" stroke-width="1.9"/><ellipse cx="24" cy="36" rx="21" ry="5" fill="#4527a0"/></g><path class="glow" d="M8 10 l1 2.5 l2.5 1 l-2.5 1 l-1 2.5 l-1 -2.5 l-2.5 -1 l2.5 -1 Z" fill="#ffd54f"/>`,
  bat: `<circle cx="34" cy="13" r="10" fill="#ffe082"/><g class="bounce small"><path d="M24 20 L20 13 L18 20 Q9 13 2 19 Q8 21 7 29 Q12 25 16 31 Q20 28 24 37 Q28 28 32 31 Q36 25 41 29 Q40 21 46 19 Q39 13 30 20 L28 13 Z" fill="#5e35b1"/><path d="M21 24 h.1 M27 24 h.1" stroke="#ffca28" stroke-width="2.8"/></g>`,
  angel: `<ellipse class="glow" cx="24" cy="5" rx="8" ry="2.6" stroke="#ffd54f" stroke-width="2.6"/><g class="beat soft"><path d="M19 25 Q4 11 3 23 Q3 34 18 34 Z M29 25 Q44 11 45 23 Q45 34 30 34 Z" fill="#e1f5fe"/></g><path d="M24 20 L36 44 H12 Z" fill="#fafafa"/><circle cx="24" cy="16" r="6.5" fill="#ffcc9c"/><path d="M17 15 Q18 8 24 8 Q30 8 31 15 Q27 12 24 12 Q21 12 17 15 Z" fill="#ffca28"/><path d="M19 31 L24 27 L29 31" stroke="#ffcc9c" stroke-width="3.2"/>`,
  dove: `<g class="nudge"><path d="M3 21 Q8 14 14 18 Q19 23 24 21 Q25 7 39 3 Q41 17 33 25 Q41 27 46 34 Q35 36 29 33 Q20 40 12 34 Q6 29 8 23 Z" fill="#fafafa"/><circle cx="11" cy="20.5" r="1.5" fill="#37474f"/><path d="M27 23 Q31 17 36 9" stroke="#b0bec5" stroke-width="2"/></g><path class="tilt" d="M3 23 Q1 31 5 36 M3 28 L-1 27 M4 32 L8 32" stroke="#66bb6a" stroke-width="2.2"/>`,
  lantern: `<path d="M5 3 L41 9" stroke="#a1785a" stroke-width="3"/><path d="M24 6 V12" stroke="#b0bec5" stroke-width="2"/><g class="wag"><path d="M14 12 H34 M14 41 H34" stroke="#c62828" stroke-width="4"/><path d="M14 13 Q5 26 14 40 H34 Q43 26 34 13 Z" fill="#ffb300"/><path class="glow" d="M19 13 Q13 26 19 40 H29 Q35 26 29 13 Z" fill="#ffee58"/><path d="M24 20 L26 25 L31 25.5 L27.5 29 L28.5 34 L24 31.5 L19.5 34 L20.5 29 L17 25.5 L22 25 Z" fill="#ef5350"/></g>`,
};

return { default: main };
})();
modules['src/icons/chores.js'] = (() => {
const paper = 'M10 4 H30 L38 12 V44 H10 Z';
const parcelBox = '<path d="M7 17 H41 V43 H7 Z" fill="#c98a4b"/><path d="M7 17 L12 8 H36 L41 17 Z" fill="#e0a86a"/><path d="M24 8 V17" stroke="#f3dcc0" stroke-width="5"/>';

const main = {
  raisedbed: `<g class="nudge"><path d="M12 25 V15 M24 25 V11 M36 25 V15" stroke="#66bb6a" stroke-width="3"/><path d="M12 17 Q4 16 4 8 Q12 8 12 17 Q12 9 19 9 Q19 16 12 17 Z M36 17 Q29 16 29 9 Q36 8 36 17 Q36 8 44 8 Q44 16 36 17 Z" fill="#81c784"/><circle cx="24" cy="9" r="5.5" fill="#ef5350"/></g><path d="M5 24 H43 V29 H5 Z" fill="#5d4037"/><path d="M3 28 H45 V35 H3 Z M3 36.5 H45 V43 H3 Z" fill="#b9814f"/><path d="M8 27 V45 M40 27 V45" stroke="#7a4a2b" stroke-width="4"/>`,
  weeds: `<path d="M3 34 Q24 29 45 34 V45 H3 Z" fill="#6d4c41"/><path d="M17 34 V44 M17 38 L12 42 M17 37 L22 41" stroke="#d7ccc8" stroke-width="2.2"/><g class="nudge"><path d="M17 33 V15" stroke="#66bb6a" stroke-width="3"/><path d="M17 33 Q12 30 10 31 L9 28 L6 29 L5 25 L2 25 Q8 20 17 33 Z M17 33 Q22 30 24 31 L25 28 L28 29 L29 25 L32 25 Q26 20 17 33 Z" fill="#7cb342"/><path d="M17 11 L25.5 11.0 M17 11 L24.4 15.3 M17 11 L21.2 18.4 M17 11 L17.0 19.5 M17 11 L12.7 18.4 M17 11 L9.6 15.2 M17 11 L8.5 11.0 M17 11 L9.6 6.7 M17 11 L12.8 3.6 M17 11 L17.0 2.5 M17 11 L21.3 3.6 M17 11 L24.4 6.8" stroke="#ffca28" stroke-width="3.4"/><circle cx="17" cy="11" r="4" fill="#fb8c00"/></g><path d="M44 4 L39 17" stroke="#c98a4b" stroke-width="5.4"/><path d="M34 17 L45 21 L38 37 Q31 32 34 17 Z" fill="#b0bec5"/>`,
  pruning: `<path d="M3 13 Q20 15 45 7" stroke="#8d5a3b" stroke-width="5"/><path d="M12 13 Q7 3 17 3 Q19 9 12 13 Z M38 9 Q42 19 33 20 Q30 13 38 9 Z M9 15 Q14 23 6 25 Q2 19 9 15 Z" fill="#66bb6a"/><path class="snip" d="M27 26 L19 12 Q16 20 22 28 Z" fill="#cfd8dc"/><path class="snip b" d="M22 27 L28 11 Q33 20 27 28 Z" fill="#90a4ae"/><path d="M22 28 Q13 34 14 44 M27 28 Q36 34 34 44" stroke="#ef5350" stroke-width="5.6"/><circle cx="24.5" cy="27.5" r="2.8" fill="#455a64"/>`,
  descale: `<path d="M13 17 Q12 4 24 4 Q36 4 35 17" stroke="#455a64" stroke-width="4"/><path d="M32 26 L43 16 L46 19 L37 36 Z" fill="#90a4ae"/><path d="M8 40 Q6 17 24 16 Q42 17 40 40 Z" fill="#b0bec5"/><path d="M18 16.5 Q24 11 30 16.5 Z" fill="#455a64"/><path d="M8 34 Q11 29 15 32 Q18 27 23 31 Q27 27 31 31 Q36 28 40 34 V41 H8 Z" fill="#fafafa"/><path d="M14 36.5 h.1 M22 36 h.1 M30 37 h.1 M35 35.5 h.1" stroke="#bcaaa4" stroke-width="3"/><path d="M6 43 H42" stroke="#455a64" stroke-width="4"/><path d="M14 25 Q16 21 20 20" stroke="#fff" stroke-width="2.4"/>`,
  filter: `<path d="M5 8 H43 V40 H5 Z" fill="#eceff1" stroke="#78909c" stroke-width="4"/><path d="M12 11 V37 M18 11 V37 M24 11 V37 M30 11 V37 M36 11 V37" stroke="#90a4ae" stroke-width="2.6"/><g class="drift"><circle cx="24" cy="24" r="10.5" fill="#26a69a"/><path d="M18.5 25 A6 6 0 0 1 28 19.5 M29.5 23 A6 6 0 0 1 20 28.5" stroke="#fff" stroke-width="2.6"/><path d="M29.5 16.5 V21 H25 Z M18.5 31.5 V27 H23 Z" fill="#fff"/></g>`,
  curtains: `<path d="M13 9 H35 V40 H13 Z" fill="#81d4fa"/><path d="M24 9 V40 M13 24 H35" stroke="#fafafa" stroke-width="2.6"/><path d="M6 7 H23 Q22 22 11 29 Q14 36 13 44 H6 Z M42 7 H25 Q26 22 37 29 Q34 36 35 44 H42 Z" fill="#ec407a"/><path d="M11 9 Q12 19 8 27 M17 9 Q16 18 10 26 M37 9 Q36 19 40 27 M31 9 Q32 18 38 26" stroke="#ad1457" stroke-width="1.8"/><path d="M6 29 H12 M36 29 H42" stroke="#ffca28" stroke-width="3.4"/><path d="M3 6 H45" stroke="#c98a4b" stroke-width="4"/>`,
  carpet: `<path d="M10 9 H38 L44 39 H4 Z" fill="#c62828"/><path d="M14 13 H34 L38 35 H10 Z" stroke="#ffca28" stroke-width="2.4"/><path d="M24 16 L31 24 L24 32 L17 24 Z" fill="#ffca28"/><path d="M24 20.5 L27 24 L24 27.5 L21 24 Z" fill="#1565c0"/><path d="M11 5 V8 M17 5 V8 M24 5 V8 M31 5 V8 M37 5 V8 M5 41 V44.5 M12 41 V44.5 M20 41 V44.5 M28 41 V44.5 M36 41 V44.5 M43 41 V44.5" stroke="#f3dcc0" stroke-width="2.4"/>`,
  clothesdonation: `<path d="M6 21 H42 V45 H6 Z" fill="#43a047"/><path d="M6 21 Q6 13 14 13 H34 Q42 13 42 21 Z" fill="#2e7d32"/><path d="M13 21 H35" stroke="#1b3a1d" stroke-width="4"/><g class="nudge down"><path d="M18 3 L10 7 L13 13 L16 12 V20 H32 V12 L35 13 L38 7 L30 3 Q24 8 18 3 Z" fill="#42a5f5"/></g><path d="M24 41 Q13 34 17 29 Q21 26 24 30 Q27 26 31 29 Q35 34 24 41 Z" fill="#fff"/>`,
  hazardous: `<path d="M9 9 H39 V42 H9 Z" fill="#fb8c00"/><path d="M7 8 H41 M7 43 H41" stroke="#e65100" stroke-width="4.4"/><path d="M24 12 L36.5 34 H11.5 Z" fill="#fff176" stroke="#263238" stroke-width="2.6"/><g class="beat soft"><path d="M24 19.5 V25" stroke="#263238" stroke-width="3.2"/><path d="M24 30 h.1" stroke="#263238" stroke-width="3.6"/></g>`,
  fuel: `<path d="M7 7 Q7 4 10 4 H26 Q29 4 29 7 V42 H7 Z" fill="#e53935"/><path d="M11 9 H25 V20 H11 Z" fill="#e1f5fe"/><path d="M4 43.5 H32" stroke="#90a4ae" stroke-width="4"/><path d="M29 25 H33 Q36 25 36 29 V35 Q36 39 39.5 39 Q43 39 43 35 V17 L36 9" stroke="#90a4ae" stroke-width="3.2"/><path d="M37 14 L43 18 V24 H38 Z" fill="#cfd8dc"/><path class="beat soft" d="M18 24 Q24 31 24 34 A6 6 0 0 1 12 34 Q12 31 18 24 Z" fill="#ffca28"/>`,
  vignette: `<path d="M4 38 Q5 9 13 8 Q24 5 35 8 Q43 9 44 38 Z" fill="#b3e5fc" stroke="#546e7a" stroke-width="3.6"/><path d="M12 32 L19 14" stroke="#fff" stroke-width="3"/><g class="beat soft"><path d="M23 13 H39 V33 H23 Z" fill="#ffca28" stroke="#fff" stroke-width="2.4"/><path d="M28 30 L30 17 M34 30 L32 17" stroke="#37474f" stroke-width="2.4"/><path d="M31 18 V20 M31 23 V25 M31 28 V30" stroke="#37474f" stroke-width="1.6"/></g><path d="M4 43 H44" stroke="#546e7a" stroke-width="3.6"/>`,
  rentalcar: `<path d="M4 34 V26 Q5 23 10 22 L15 14 Q16 12 19 12 H29 Q32 12 34 15 L38 22 Q44 23 44 27 V34 Z" fill="#42a5f5"/><path d="M15 22 L18.5 16 H23 V22 Z M26 16 H30 L34 22 H26 Z" fill="#e1f5fe"/><circle cx="13" cy="35" r="5" fill="#37474f"/><circle cx="35" cy="35" r="5" fill="#37474f"/><g class="tilt"><circle cx="35" cy="9" r="5" stroke="#ffca28" stroke-width="3.6"/><path d="M31 13 L22 23 M25 20 L28 23" stroke="#ffca28" stroke-width="3.6"/></g>`,
  invoice: `<path d="M9 3 H39 V44 L34 40 L29 44 L24 40 L19 44 L14 40 L9 44 Z" fill="#fafafa"/><path d="M14 10 H28 M14 16 H24 M14 22 H22" stroke="#90a4ae" stroke-width="2.6"/><path d="M34 10 h.1 M34 16 h.1" stroke="#90a4ae" stroke-width="3"/><g class="beat soft"><circle cx="30" cy="28" r="9" fill="#43a047"/><path d="M34 24 Q28 21 27 28 Q28 35 34 32 M24 26.5 H31 M24 29.5 H31" stroke="#fff" stroke-width="2"/></g>`,
  contractend: `<path d="${paper}" fill="#fafafa"/><path d="M30 4 V12 H38 Z" fill="#cfd8dc"/><path d="M15 13 H24 M15 19 H33 M15 25 H25" stroke="#90a4ae" stroke-width="2.6"/><path d="M14 38 Q17 32 19 37 Q21 40 23 36" stroke="#1565c0" stroke-width="2.2"/><g class="beat soft"><circle cx="34" cy="34" r="10" fill="#e53935"/><path d="M30 30 L38 38 M38 30 L30 38" stroke="#fff" stroke-width="3.6"/></g>`,
  voucher: `<g class="tilt"><path d="M3 12 H45 V20 A4.5 4.5 0 0 0 45 29 V37 H3 V29 A4.5 4.5 0 0 0 3 20 Z" fill="#ff7043"/><path d="M16 14 V35" stroke="#fff" stroke-width="2.2" stroke-dasharray="2.5 4"/><path d="M36 17 L25 32" stroke="#fff" stroke-width="3"/><circle cx="25.5" cy="19.5" r="3" stroke="#fff" stroke-width="2.6"/><circle cx="35.5" cy="29.5" r="3" stroke="#fff" stroke-width="2.6"/></g>`,
  warranty: `<path d="M17 28 L11 45 L18 42 L22 47 L25 32 Z M31 28 L37 45 L30 42 L26 47 L23 32 Z" fill="#1e88e5"/><path class="beat soft" d="M24 2 L28.5 5 L34 4.5 L36 9.5 L41 12 L40 17.5 L42 22.5 L37.5 26 L36 31 L30.5 31.5 L26 35 L24 34 L22 35 L17.5 31.5 L12 31 L10.5 26 L6 22.5 L8 17.5 L7 12 L12 9.5 L14 4.5 L19.5 5 Z" fill="#ffca28"/><circle cx="24" cy="18.5" r="10.5" fill="#fff8e1"/><path d="M18.5 19 L22.5 23 L30 14.5" stroke="#43a047" stroke-width="4"/>`,
  returns: `${parcelBox}<g class="drift"><path d="M17 23 L10 30 L17 37 V32.5 H27 Q32 32.5 32 38 H37 Q38 27.5 27 27.5 H17 Z" fill="#fff" stroke="#1e88e5" stroke-width="2.4"/></g>`,
  donation: `<path d="M8 23 H40 V44 H8 Z" fill="#ef5350"/><path d="M5 18 H43 V25 H5 Z" fill="#c62828"/><path d="M17 21.5 H31" stroke="#4a1010" stroke-width="3"/><g class="nudge down"><circle cx="24" cy="10" r="7.5" fill="#ffca28" stroke="#f9a825" stroke-width="2"/><path d="M27 7 Q22 5 21.5 10 Q22 15 27 13 M19.5 10 H25" stroke="#8d6200" stroke-width="1.8"/></g><path d="M24 41 Q14 35 17.5 30 Q21 27.5 24 31 Q27 27.5 30.5 30 Q34 35 24 41 Z" fill="#fff"/>`,
};

return { default: main };
})();
modules['src/icons/special.js'] = (() => {
const skin = '#f0b48a';
const head = (x, y, r = 4.5, fill = skin) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#263238"/><circle cx="${x}" cy="${y}" r="${r * 0.42}" fill="#b0bec5"/>`;

const main = {
  colonoscopy: `<path d="M10 38 V15 Q10 8 17 9 Q21 12 25 9 Q31 6 36 10 Q40 14 37 20 Q41 26 37 32 Q34 38 26 36 Q23 38 23 45" stroke="#f48fb1" stroke-width="8.5"/><path d="M6.5 20 H9 M6.5 28 H9 M20 5.5 V8 M30 4 V7 M41 16 H38.5 M41.5 27 H39" stroke="#c2185b" stroke-width="2"/><path class="pulse" pathLength="100" d="M23 46 V41 Q23 36 28 36.5 Q36 37 37 30" stroke="#263238" stroke-width="2.8"/><circle class="glow" cx="37" cy="28" r="3" fill="#ffee58"/>`,
  deworming: `<g class="drift"><path d="M7 31 Q11 20 17 28 Q23 36 28 27 Q31 21 36 22" stroke="#f48fb1" stroke-width="7"/><path d="M12 24 L13 29 M18 28 L15 31 M24 30 L26 34 M29 24 L32 28" stroke="#c2185b" stroke-width="1.8"/><path d="M36 20.5 h.1" stroke="#263238" stroke-width="2.6"/></g><circle cx="24" cy="24" r="20" stroke="#e53935" stroke-width="4"/><path d="M10 10 L38 38" stroke="#e53935" stroke-width="4"/>`,
  period: `<path d="M5 9 H43 V43 H5 Z" fill="#fafafa"/><path d="M5 9 H43 V18 H5 Z" fill="#ec407a"/><path d="M14 5 V12 M34 5 V12" stroke="#cfd8dc" stroke-width="3.6"/><path d="M11 24 h.1 M11 31 h.1 M11 38 h.1 M37 24 h.1 M37 31 h.1 M37 38 h.1" stroke="#cfd8dc" stroke-width="4"/><path class="beat soft" d="M24 20 Q32 30 32 34 A8 8 0 0 1 16 34 Q16 30 24 20 Z" fill="#e53935"/><path d="M20 34 Q20 38 24 38.5" stroke="#ff8a80" stroke-width="2.2"/>`,
  fertility: `<circle cx="29" cy="24" r="15" fill="#f8bbd0"/><circle cx="29" cy="24" r="15" stroke="#ec407a" stroke-width="3"/><path class="beat" d="M29 32 Q20 26 23 21 Q26 18.5 29 22 Q32 18.5 35 21 Q38 26 29 32 Z" fill="#ec407a"/><g class="nudge"><path d="M2 38 Q4 33 7 35 Q9 36 11 32" stroke="#e1f5fe" stroke-width="2.4"/><ellipse cx="13" cy="30" rx="3.6" ry="2.8" fill="#e1f5fe"/><path d="M2 16 Q4 11 6.5 14 Q8 16 9 17" stroke="#e1f5fe" stroke-width="2.4"/><ellipse cx="11" cy="18" rx="3.6" ry="2.8" fill="#e1f5fe"/></g>`,
  supportgroup: `${head(24, 8, 5)}${head(8, 20, 5, '#c98a4b')}${head(40, 20, 5, '#f3dcc0')}<path d="M16 21 Q16 14 24 14 Q32 14 32 21 Z" fill="#42a5f5"/><path d="M2 37 Q1 26 8 26 Q15 27 14 37 Z" fill="#66bb6a"/><path d="M46 37 Q47 26 40 26 Q33 27 34 37 Z" fill="#ffa726"/><path class="beat" d="M24 42 Q13 34 17 27.5 Q21 24 24 29 Q27 24 31 27.5 Q35 34 24 42 Z" fill="#ec407a"/>`,
  eyelashes: `<path d="M4 27 Q24 9 44 27 Q24 43 4 27 Z" fill="#fafafa"/><circle cx="24" cy="27" r="8" fill="#26a69a"/><circle cx="24" cy="27" r="3.8" fill="#263238"/><path d="M4 27 Q24 9 44 27" stroke="#ec407a" stroke-width="3.6"/><path class="nudge" d="M8 21 L2 14 M14 17 L10 7 M21 14.5 L19 4 M28 14.5 L30 4 M35 17 L39 7 M41 21 L46.5 14" stroke="#f8bbd0" stroke-width="3"/>`,
  waxing: `<path d="M13 2 H33 Q34 18 31 27 Q30 33 36 37 L44 40 Q46 45 41 45 H17 Q14 42 16 35 Q19 27 15 16 Z" fill="${skin}"/><path d="M29 8 l3 2 M29 14 l3 2 M28 20 l3 2" stroke="#6d4c41" stroke-width="1.8"/><g class="nudge"><path d="M16 9 H27 V29 H18 Q20 22 16 12 Z" fill="#ffca28"/><path d="M27 29 H18 Q15 34 6 33 Q8 28 11 27 L16 26 Z" fill="#fff8e1"/><path d="M19 13 l2 -1.5 M23 17 l2 -1.5 M21 22 l2 -1.5" stroke="#8d5a00" stroke-width="1.6"/></g>`,
  sunbed: `<path d="M3 20 Q5 5 20 4 H45 V11 H20 Q12 12 10 21 Z" fill="#78909c"/><path class="glow" d="M19 14.5 H43" stroke="#b388ff" stroke-width="4.4"/><path class="glow" d="M20 19 V22 M28 19 V22 M36 19 V22 M43 19 V22" stroke="#d1c4e9" stroke-width="2.6"/>${head(15, 29, 5, '#d08447')}<path d="M12.5 28 H17" stroke="#263238" stroke-width="3"/><path d="M23 31 H43" stroke="#d08447" stroke-width="6"/><path d="M29 31 H33" stroke="#ec407a" stroke-width="6.4"/><path d="M3 36 H45 V41 H3 Z" fill="#90a4ae"/><path d="M9 41 V45 M39 41 V45" stroke="#78909c" stroke-width="4"/>`,
  dirndl: `<path d="M16 5 L19 17 H29 L32 5" stroke="#37474f" stroke-width="3.4"/><path d="M13 7 Q8 9 9 15 L16 15 L17 9 Z M35 7 Q40 9 39 15 L32 15 L31 9 Z" fill="#fafafa"/><path d="M16 12 Q24 16 32 12 L30 24 H18 Z" fill="#2e7d32"/><path d="M22 16 L26 19 M26 16 L22 19 M22 20 L26 23 M26 20 L22 23" stroke="#ffca28" stroke-width="1.5"/><g class="drift"><path d="M18 24 H30 L42 43 Q24 48 6 43 Z" fill="#c62828"/><path d="M20 24 H28 L33 42 Q24 44 15 42 Z" fill="#f8bbd0"/><path d="M28 25 L33 30 M28 25 L30 32" stroke="#ec407a" stroke-width="2.6"/></g>`,
  shoemaker: `<path d="M4 25 Q11 28 17 19 L31 31 Q43 32 43 40 H4 Z" fill="#8d5a3b"/><path d="M4 40 H43 V44 H18 L15 42 V46 H4 Z" fill="#3e2723"/><path d="M19 24 L22 21 M23 27.5 L26 24.5" stroke="#f3dcc0" stroke-width="2.4"/><g class="tilt"><path d="M27 21 L40 7" stroke="#c98a4b" stroke-width="4"/><path d="M33 3 L45 13 L41 17 L30 7 Z" fill="#b0bec5"/></g>`,
  padel: `<g class="tilt"><path d="M19 4 Q34 4 33 18 Q32 27 24 31 L22 33 L17 32 L15 28 Q5 22 6 14 Q8 4 19 4 Z" fill="#1e88e5" stroke="#0d47a1" stroke-width="2.6"/><path d="M15 11 h.1 M21 10 h.1 M27 13 h.1 M12 16 h.1 M18 16 h.1 M24 17 h.1 M15 21 h.1 M21 22 h.1 M27 20 h.1" stroke="#bbdefb" stroke-width="3"/><path d="M20 33 L23 44" stroke="#37474f" stroke-width="6"/></g><circle class="beat" cx="38" cy="33" r="6" fill="#d4e157"/><path d="M34 29.5 Q38 33 34.5 37.5" stroke="#fff" stroke-width="1.8"/>`,
  sup: `${head(23, 8)}<path d="M23 13 V25 L18 36 M23 25 L28 36" stroke="#ff7043" stroke-width="5"/><path d="M23 15 L34 11 M23 17 L36 23" stroke="${skin}" stroke-width="3.4"/><path d="M33 4 L38 36" stroke="#c98a4b" stroke-width="3"/><path d="M36.5 34 L41 34 L41.5 42 L37 42 Z" fill="#ffca28"/><path d="M3 35 Q8 40 14 40 H36 Q40 40 43 36 L36 36 H14 Z" fill="#26c6da"/><path class="drift" d="M2 44 Q7 41 12 44 T22 44 T32 44 T42 44 T47 44" stroke="#42a5f5" stroke-width="3"/>`,
  wrestling: `<ellipse cx="24" cy="41" rx="21" ry="5" fill="#ffca28"/><g class="drift">${head(17, 13, 5)}${head(31, 13, 5, '#c98a4b')}<path d="M15 20 L9 28 L13 41 M10 28 L5 40" stroke="#e53935" stroke-width="6"/><path d="M33 20 L39 28 L35 41 M38 28 L43 40" stroke="#1e88e5" stroke-width="6"/><path d="M16 21 L31 20" stroke="${skin}" stroke-width="4"/><path d="M32 24 L18 26" stroke="#c98a4b" stroke-width="4"/></g>`,
  canyoning: `<path d="M2 3 H18 L15 14 L19 25 L14 35 L17 45 H2 Z" fill="#78909c"/><path d="M4 3 H11 L9 14 L12 25 L8 35 L10 45 H4 Z" fill="#4fc3f7"/><path class="dash" d="M7.5 5 V43" stroke="#e1f5fe" stroke-width="2" stroke-dasharray="7 6"/><g class="nudge down"><path d="M36 1 L33 25" stroke="#ffca28" stroke-width="2.6"/><path d="M34 26 L21 24 M34 28 L21 35" stroke="#37474f" stroke-width="4.4"/><path d="M39 16 L34 27" stroke="#ff7043" stroke-width="8"/><path d="M38 17 L35 11" stroke="${skin}" stroke-width="3.4"/>${head(42, 9, 4.6)}<path d="M37 9 Q37 3.5 42 3.5 Q47 3.5 47 9 Z" fill="#e53935"/></g><path d="M13 45 Q20 40 27 44 T46 43" stroke="#42a5f5" stroke-width="3.4"/>`,
  bungee: `<path d="M2 7 H46" stroke="#78909c" stroke-width="5"/><path d="M8 7 V15 M40 7 V15 M2 15 H46" stroke="#78909c" stroke-width="2.4"/><g class="nudge down"><path d="M24 7 Q18 11 24 14 Q30 17 24 20 Q19 22 24 25" stroke="#ffca28" stroke-width="3"/><path d="M24 25 V35" stroke="#42a5f5" stroke-width="6"/><path d="M24 34 L14 39 M24 34 L34 39" stroke="${skin}" stroke-width="3.4"/>${head(24, 41, 4.5)}</g>`,
  quad: `<path d="M10 22 Q14 18 22 21 L30 21 L34 16 Q42 18 43 26 L36 26 L31 32 H17 L13 26 H4 Q5 21 10 22 Z" fill="#e53935"/><path d="M11 18 Q17 16 24 19" stroke="#37474f" stroke-width="5"/><path d="M34 17 L31 9 L25 10" stroke="#90a4ae" stroke-width="3.4"/><path class="glow" d="M42 21 h.1" stroke="#fff176" stroke-width="4"/>${wheel(12, 35, 9)}${wheel(37, 35, 9)}`,
  segway: `${head(20, 8)}<path d="M20 14 L18 26 L19 37" stroke="#42a5f5" stroke-width="6"/><path d="M20 17 L32 21" stroke="${skin}" stroke-width="3.6"/><path d="M29 20 H35 M33 20 L28 37" stroke="#546e7a" stroke-width="3.4"/><path d="M12 38 H32" stroke="#90a4ae" stroke-width="4"/>${wheel(23, 37, 8)}<path class="drift" d="M4 30 H9 M2 36 H9" stroke="#b0bec5" stroke-width="2.6"/>`,
  krampus: `<path d="M13 15 Q3 13 6 2 Q10 9 18 9 Z M35 15 Q45 13 42 2 Q38 9 30 9 Z" fill="#d7ccc8" stroke="#8d6e63" stroke-width="1.6"/><path d="M8 20 L12 10 L18 12 L24 7 L30 12 L36 10 L40 20 L42 32 L36 33 L35 41 L29 39 L24 46 L19 39 L13 41 L12 33 L6 32 Z" fill="#4e342e"/><path d="M14 18 Q24 12 34 18 Q36 32 24 36 Q12 32 14 18 Z" fill="#b71c1c"/><g class="glow"><path d="M16.5 19 L22 22 L17.5 23.5 Z M31.5 19 L26 22 L30.5 23.5 Z" fill="#ffee58"/></g><path d="M17 27 Q24 31 31 27 Q30 33 24 33 Q18 33 17 27 Z" fill="#3e0b0b"/><path d="M19 28 L20.5 31 L22 28.8 Z M29 28 L27.5 31 L26 28.8 Z" fill="#fff"/><path class="wag" d="M22 32 H26 V41 Q24 44 22 41 Z" fill="#ff5252"/>`,
  mosque: `<path d="M5 14 H11 V44 H5 Z M37 14 H43 V44 H37 Z" fill="#eceff1"/><path d="M4 14 L8 5 L12 14 Z M36 14 L40 5 L44 14 Z" fill="#26a69a"/><path d="M4 22 H12 M36 22 H44" stroke="#90a4ae" stroke-width="2.4"/><path d="M13 27 Q11 18 24 11 Q37 18 35 27 Z" fill="#26a69a"/><path d="M13 27 H35 V44 H13 Z" fill="#fafafa"/><path d="M19 44 V36 Q19 32 24 29 Q29 32 29 36 V44 Z" fill="#00695c"/><path class="glow" d="M26 2 A4 4 0 1 0 27.5 8 A3.5 3.5 0 0 1 26 2 Z" fill="#ffca28"/>`,
  confession: `<path d="M4 9 L24 3 L44 9 V45 H4 Z" fill="#8d5a3b"/><path d="M8 15 H22 V41 H8 Z M26 15 H40 V41 H26 Z" fill="#4e342e"/><path d="M24 4 V11 M21.5 6.5 H26.5" stroke="#ffca28" stroke-width="2.2"/>${head(15, 24, 4)}<path d="M9 41 Q9 29 15 29 Q21 29 21 41 Z" fill="#212121"/><path d="M13 30.5 H17" stroke="#fff" stroke-width="2.4"/>${head(33, 27, 4, '#c98a4b')}<path d="M27 41 Q27 32 33 32 Q39 32 39 41 Z" fill="#42a5f5"/><path d="M24 15 V41" stroke="#8d5a3b" stroke-width="4"/><path class="glow" d="M24 20 h.1 M24 25 h.1 M24 30 h.1" stroke="#ffe082" stroke-width="2.6"/>`,
  ashcross: `<path d="M10 20 Q10 6 24 6 Q38 6 38 20 V29 Q37 44 24 45 Q11 44 10 29 Z" fill="${skin}"/><path d="M9 21 Q7 3 24 3 Q41 3 39 21 Q36 11 24 10 Q12 11 9 21 Z" fill="#5d4037"/><path class="beat soft" d="M24 12.5 V24 M20 16.5 H28" stroke="#424242" stroke-width="3.6"/><path d="M14 28 Q17 30.5 20 28 M28 28 Q31 30.5 34 28" stroke="#5d4037" stroke-width="2.2"/><path d="M20.5 38 H27.5" stroke="#a1583a" stroke-width="2.4"/>`,
  fasting: `<circle cx="24" cy="25" r="15" fill="#fafafa"/><circle cx="24" cy="25" r="10" stroke="#cfd8dc" stroke-width="2.4"/><path d="M4 7 V14 Q4 18 6 18 V42 M8 7 V14 Q8 18 6 18 M44 42 V7 Q39 11 40 26 H44" stroke="#b0bec5" stroke-width="2.6"/><path d="M24 25 V18 M24 25 L29 28" stroke="#fb8c00" stroke-width="3.2"/><circle class="beat soft" cx="24" cy="25" r="2" fill="#e65100"/>`,
  gravestone: `<path d="M12 41 V17 Q12 5 24 5 Q36 5 36 17 V41 Z" fill="#90a4ae"/><path d="M24 12 V26 M18.5 17 H29.5" stroke="#455a64" stroke-width="3.6"/><path d="M18 32 H30" stroke="#607d8b" stroke-width="2.4"/><path d="M3 41 Q24 36 45 41 V45 H3 Z" fill="#558b2f"/><path d="M8 40 V34 M40 40 V34" stroke="#66bb6a" stroke-width="2.6"/><circle cx="8" cy="32" r="3.6" fill="#ec407a"/><circle cx="40" cy="32" r="3.6" fill="#ffca28"/>`,
  bouncycastle: `<path d="M11 19 H37 V38 H11 Z" fill="#ffca28"/><path d="M15 21 V34 M21 23 V34 M27 23 V34 M33 21 V34" stroke="#ffa000" stroke-width="2"/><g class="bounce small">${head(24, 7, 4.6)}<path d="M24 13 V20" stroke="#66bb6a" stroke-width="6"/><path d="M23 14 L16 8 M25 14 L32 8" stroke="${skin}" stroke-width="3.2"/><path d="M23 22 L18 26 M25 22 L30 26" stroke="#1e88e5" stroke-width="3.8"/></g><path d="M7.5 36 V17 M40.5 36 V17" stroke="#42a5f5" stroke-width="9"/><path d="M1.5 14 L7.5 3 L13.5 14 Z M34.5 14 L40.5 3 L46.5 14 Z" fill="#ec407a"/><path d="M7 38 H41" stroke="#e53935" stroke-width="10"/><path d="M8 38 H40" stroke="#ffca28" stroke-width="2.6" stroke-dasharray=".1 6.3"/>`,
  modelmaking: `<path d="M4 6 H44 M4 6 V42 M44 6 V42 M4 42 H44" stroke="#78909c" stroke-width="3.6"/><path d="M24 6 V12 M24 36 V42 M4 23 H9 M39 23 H44" stroke="#78909c" stroke-width="2.6"/><g class="beat soft"><path d="M24 10 Q28 14 27 20 L40 25 V29 L27 27 L26 34 L31 37 V39 H17 V37 L22 34 L21 27 L8 29 V25 L21 20 Q20 14 24 10 Z" fill="#66bb6a"/><path d="M24 15 V18" stroke="#e1f5fe" stroke-width="3.4"/></g><path d="M13 26 h.1 M35 26 h.1" stroke="#e53935" stroke-width="3.6"/>`,
  drone: `<g class="bounce small"><path d="M9 14 L20 23 M39 14 L28 23 M9 34 L20 27 M39 34 L28 27" stroke="#90a4ae" stroke-width="3.6"/><path d="M16 19 H32 V31 H16 Z" fill="#eceff1" stroke="#546e7a" stroke-width="2.4"/><circle cx="24" cy="25" r="3.8" fill="#263238"/><path d="M24 25 h.1" stroke="#4fc3f7" stroke-width="2.6"/><g class="glow"><ellipse cx="9" cy="13" rx="8" ry="3" fill="#4fc3f7"/><ellipse cx="39" cy="13" rx="8" ry="3" fill="#4fc3f7"/><ellipse cx="9" cy="35" rx="8" ry="3" fill="#4fc3f7"/><ellipse cx="39" cy="35" rx="8" ry="3" fill="#4fc3f7"/></g><path d="M9 13 h.1 M39 13 h.1 M9 35 h.1 M39 35 h.1" stroke="#37474f" stroke-width="4"/></g>`,
  diary: `<path d="M9 5 H37 Q40 5 40 8 V41 Q40 44 37 44 H9 Z" fill="#ab47bc"/><path d="M9 5 V44" stroke="#6a1b9a" stroke-width="5"/><path d="M24 23 Q15 17 18.5 12.5 Q21.5 10 24 13.5 Q26.5 10 29.5 12.5 Q33 17 24 23 Z" fill="#f8bbd0"/><path d="M32 29 H44 V38 H32 Z" fill="#ffca28"/><path d="M35 29 V26.5 Q35 23.5 38 23.5 Q41 23.5 41 26.5 V29" stroke="#ffca28" stroke-width="2.4"/><path d="M38 33 V35" stroke="#8d6200" stroke-width="2.4"/><g class="write"><path d="M15 38 L27 28" stroke="#4fc3f7" stroke-width="3.6"/><path d="M14 39 h.1" stroke="#263238" stroke-width="2.6"/></g>`,
  kebab: `<g class="tilt"><path d="M9 17 Q12 9 18 13 Q22 6 27 12 Q34 7 37 14 Q42 16 40 22 L10 24 Z" fill="#7cb342"/><path d="M11 18 Q17 13 21 18 Q27 13 31 18 Q36 14 39 20 L36 28 H12 Z" fill="#8d5a3b"/><path d="M15 14 h.1 M33 12 h.1" stroke="#ef5350" stroke-width="7"/><path d="M14 20 Q20 16 25 20 T37 20" stroke="#fff8e1" stroke-width="3"/><path d="M6 21 Q24 27 42 21 Q42 43 24 45 Q6 43 6 21 Z" fill="#e8b974"/><path d="M14 31 h.1 M21 35 h.1 M29 32 h.1 M35 35 h.1 M25 40 h.1" stroke="#b9814f" stroke-width="3"/></g>`,
  update: `<path d="M4 6 H44 V34 H4 Z" fill="#e1f5fe" stroke="#546e7a" stroke-width="4"/><path d="M24 35 V42 M14 43 H34" stroke="#546e7a" stroke-width="4"/><g class="nudge down"><path d="M24 10 V22 M18 17 L24 23 L30 17" stroke="#1e88e5" stroke-width="4"/></g><path d="M13 29 H35" stroke="#b0bec5" stroke-width="3"/><path d="M13 29 H27" stroke="#43a047" stroke-width="3"/>`,
  alarmsystem: `<path d="M12 28 V20 Q12 9 24 9 Q36 9 36 20 V28 Z" fill="#e53935"/><path d="M18 24 V20 Q18 15 23 14.5" stroke="#ff8a80" stroke-width="3"/><path class="glow" d="M24 1.5 V4 M7 7 L9.5 9.5 M41 7 L38.5 9.5 M2 20 H6 M42 20 H46" stroke="#ffca28" stroke-width="3"/><path d="M6 28 H42 V44 H6 Z" fill="#546e7a"/><path d="M19 36 V34 Q19 31 24 31 Q29 31 29 34 V36" stroke="#eceff1" stroke-width="2.4"/><path d="M17 35.5 H31 V42 H17 Z" fill="#eceff1"/>`,
  flood: `<path d="M9 21 L24 7 L39 21 V38 H9 Z" fill="#fff3e0"/><path d="M5 22 L24 5 L43 22" stroke="#e53935" stroke-width="4.6"/><path d="M20 22 H28 V32 H20 Z" fill="#8d5a3b"/><path d="M2 32 Q8 27 14 32 T26 32 T38 32 T47 31 V46 H2 Z" fill="#1e88e5"/><path class="drift" d="M4 39 Q9 35 14 39 T24 39 T34 39 T44 39" stroke="#90caf9" stroke-width="2.8"/>`,
  blasting: `<path d="M8 23 H15 V43 H8 Z M18 23 H25 V43 H18 Z M28 23 H35 V43 H28 Z" fill="#e53935" stroke="#e53935" stroke-width="2"/><path d="M6 33 H37" stroke="#ffca28" stroke-width="5"/><path d="M21.5 22 Q21 12 29 13 Q36 14 38 9" stroke="#d7ccc8" stroke-width="2.8"/><path class="flame" d="M39 1 L41 6 L46 5 L43 9.5 L46 14 L40.5 12.5 L38 17 L36.5 12 L31.5 11 L36 8 L35 3 L38.5 5.5 Z"/>`,
};

return { default: main };
})();
modules['src/icons/shapes.js'] = (() => {
/* Short forms for the drawings in cities*.js and holidays2.js. */
const cls = name => (name ? `class="${name}" ` : '');
const fill = (d, color, move) => `<path ${cls(move)}d="${d}" fill="${color}"/>`;
const line = (d, color, width = 3, move) => `<path ${cls(move)}d="${d}" stroke="${color}" stroke-width="${width}"/>`;
const dot = (x, y, r, color, move) => `<circle ${cls(move)}cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const box = (x, y, w, h, color) => fill(`M${x} ${y} h${w} v${h} h${-w} Z`, color);
/* Openings with a round top, all the same size: x values, top, width, height */
const arches = (xs, y, w, h, color) => fill(xs.map(x => `M${x} ${y + h} V${y + w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 V${y + h} Z`).join(' '), color);
const water = (y = 42, color = '#42a5f5') => line(`M4 ${y} Q9 ${y - 4} 14 ${y} T24 ${y} T34 ${y} T44 ${y}`, color, 3.4, 'drift');
const ground = (color = '#66bb6a') => line('M4 44.5 H44', color, 4);
const move = (name, body) => `<g class="${name}">${body}</g>`;

return { fill, line, dot, box, arches, water, ground, move };
})();
modules['src/icons/holidays2.js'] = (() => {
const { box, dot, fill, ground, line, move } = modules['src/icons/shapes.js'];

const flame = (x, y, s = 1) => `<path class="flame" d="M${x} ${y - 6 * s} Q${x + 4 * s} ${y - 1 * s} ${x} ${y + 1 * s} Q${x - 4 * s} ${y - 1 * s} ${x} ${y - 6 * s} Z"/>`;
const leaves = (points, color) => fill(points.map(([x, y, a, b]) => `M${x} ${y} Q${x + a} ${y + b * 0.2} ${x + a} ${y + b} Q${x + a * 0.2} ${y + b} ${x} ${y} Z`).join(' '), color);
const petals = (x, y, r, n, color) => Array.from({ length: n }, (_, i) => dot(+(x + r * Math.cos(2 * Math.PI * i / n - 1.57)).toFixed(1), +(y + r * Math.sin(2 * Math.PI * i / n - 1.57)).toFixed(1), r * 0.72, color)).join('');

const main = {
  palmsunday: move('tilt', line('M22 46 Q21 24 30 4', '#8d9e3b', 3) + leaves([[23, 36, -14, -9], [22, 30, -16, -10], [23, 23, -15, -10], [25, 16, -12, -10], [23, 36, 15, -5], [23, 30, 17, -7], [24, 23, 17, -8], [26, 16, 15, -8]], '#66bb6a')) + line('M17 40 Q23 36 28 41 M22 39 L17 46 M23 39 L29 46', '#ab47bc', 3),
  goodfriday: fill('M2 45 Q24 30 46 45 Z', '#6d7a52') + line('M24 4 V39 M11 15 H37', '#8d5a3b', 6) + fill('M11 12 Q18 20 24 14 Q30 20 37 12 L35 30 Q33 24 32 18 Q28 21 24 18 Q20 21 16 18 Q15 24 13 30 Z', '#8e24aa', 'drift'),
  corpuschristi: line('M24 1 V8 M20.5 4 H27.5', '#ffca28', 2.6) + line('M24 19 L24 7 M24 19 L33 9.5 M24 19 L36.5 19 M24 19 L33 28.5 M24 19 L15 28.5 M24 19 L11.5 19 M24 19 L15 9.5', '#ffca28', 3.6, 'glow') + dot(24, 19, 8.4, '#f9a825') + dot(24, 19, 5.6, '#fafafa') + line('M24 16 V22 M21.5 18.5 H26.5', '#c9973a', 1.6) + line('M24 29 V40', '#ffca28', 4) + dot(24, 34, 3.4, '#f9a825') + fill('M13 45 Q15 39 24 39 Q33 39 35 45 Z', '#ffca28'),
  maypole: line('M24 9 V44', '#fafafa', 4) + line('M22.5 18 L25.5 15 M22.5 28 L25.5 25 M22.5 36 L25.5 33 M22.5 43 L25.5 40', '#1e88e5', 2.4) + fill('M24 0 L29 7 H26.5 L31 13 H17 L21.5 7 H19 Z', '#43a047') + `<ellipse cx="24" cy="21" rx="12" ry="3.6" stroke="#43a047" stroke-width="4"/>` + line('M13 24 Q9 31 12 38 M35 24 Q39 31 36 38', '#ef5350', 2.6, 'drift') + line('M18 25 Q15 32 18 39 M30 25 Q33 32 30 39', '#ffca28', 2.6, 'drift') + ground(),
  womensday: move('beat soft', `<circle cx="24" cy="16" r="11.5" stroke="#ab47bc" stroke-width="5"/>` + line('M24 28 V45 M16 37 H32', '#ab47bc', 5)) + petals(24, 16, 3.6, 5, '#ffca28') + dot(24, 16, 2, '#fb8c00'),
  aprilfools: move('tilt', fill('M9 33 Q9 16 3 14 Q9 5 17 13 Q20 3 24 2 Q28 3 31 13 Q39 5 45 14 Q39 16 39 33 Z', '#e53935') + fill('M17 13 Q20 3 24 2 Q28 3 31 13 Q32 22 31 33 H17 Q16 22 17 13 Z', '#43a047') + dot(4, 15, 3.4, '#ffca28') + dot(24, 3.5, 3.4, '#ffca28') + dot(44, 15, 3.4, '#ffca28') + fill('M8 32 L12 42 L18 34 L24 44 L30 34 L36 42 L40 32 Z', '#ffca28') + line('M8 32 H40', '#fafafa', 4)),
  poppy: move('nudge', line('M24 45 Q26 36 24 28', '#558b2f', 3.4) + fill('M25 41 Q35 40 38 32 Q28 31 25 41 Z', '#66bb6a') + dot(24, 11, 9.5, '#e53935') + dot(14, 18, 9.5, '#ef5350') + dot(34, 18, 9.5, '#ef5350') + dot(24, 24, 9.5, '#d32f2f') + dot(24, 18, 5.4, '#263238') + line('M24 15 V21 M21 18 H27', '#9ccc65', 1.6)),
  harvest: line('M12 24 L8 6 M17 23 L15 3', '#e0b04c', 2.4) + line('M8 6 h.1 M6 10 h.1 M11 10 h.1 M8 14 h.1 M12.5 15 h.1 M15 3 h.1 M13 7 h.1 M18 7 h.1 M14 11 h.1 M18.5 11 h.1', '#ffca28', 4) + dot(32, 19, 9.5, '#fb8c00') + line('M32 10 Q28 19 32 28 M32 10 Q36 19 32 28', '#e65100', 1.8) + line('M32 9 L34 5', '#558b2f', 3) + dot(18, 22, 6, '#e53935') + line('M18 16 L19 13', '#6d4c41', 2) + fill('M4 26 H44 L39 44 H9 Z', '#b9814f') + line('M5 26 H43', '#e0b680', 3.6) + line('M9 32 H39 M10 38 H38 M17 28 L18 43 M24 28 V43 M31 28 L30 43', '#8d5a3b', 1.8),
  lucia: fill('M8 45 Q9 34 24 34 Q39 34 40 45 Z', '#fafafa') + line('M18 38 L24 43 L30 38', '#e53935', 3) + fill('M11 38 Q10 16 24 16 Q38 16 37 38 L32 38 V26 H16 V38 Z', '#ffca28') + dot(24, 27, 8.6, '#f6c9a4') + line('M20.5 27 h.1 M27.5 27 h.1', '#3e2723', 2.4) + line('M21.5 31 Q24 33 26.5 31', '#a1583a', 1.8) + line('M14 9.5 V16 M24 8 V14 M34 9.5 V16', '#fafafa', 3.4) + flame(14, 6.5, 0.9) + flame(24, 5, 0.9) + flame(34, 6.5, 0.9) + line('M12 19 Q24 12 36 19', '#43a047', 5) + line('M17 17 h.1 M31 17 h.1 M24 15.5 h.1', '#e53935', 2.6),
  barbara: line('M24 30 Q22 16 13 7 M24 30 Q26 14 36 4 M23 20 Q31 18 39 17', '#6d4c41', 3) + petals(13, 8, 3.4, 5, '#f8bbd0') + dot(13, 8, 1.6, '#ec407a') + petals(35, 6, 3.4, 5, '#f8bbd0') + dot(35, 6, 1.6, '#ec407a') + petals(39, 19, 3, 5, '#f8bbd0') + dot(39, 19, 1.5, '#ec407a') + petals(24, 15, 3, 5, '#fce4ec') + dot(24, 15, 1.5, '#ec407a') + fill('M16 28 H32 L35 37 Q35 45 29 45 H19 Q13 45 13 37 Z', '#4fc3f7') + line('M17 37 Q17 41 20 42', '#e1f5fe', 2.2),
  goose: move('tilt', fill('M4 29 Q12 32 18 27 Q17 18 18 11 Q19 3 26 3 Q33 4 32 11 Q29 19 30 24 Q43 25 43 33 Q41 41 28 41 Q9 41 4 29 Z', '#fafafa') + fill('M31.5 8 L41 11.5 L31.5 13.5 Z', '#fb8c00') + line('M27 9 h.1', '#263238', 2.8) + fill('M13 32 Q22 26 33 30 Q30 38 20 37 Q15 36 13 32 Z', '#cfd8dc')) + line('M22 41 V45 H26 M30 41 V45 H34', '#fb8c00', 2.6),
  starofdavid: move('beat soft', line('M24 4 L41 34 H7 Z M24 44 L7 14 H41 Z', '#42a5f5', 4.4)),
  lotus: fill('M24 34 Q2 36 3 21 Q14 20 24 34 Q34 20 45 21 Q46 36 24 34 Z', '#ec407a') + fill('M24 35 Q8 30 11 12 Q22 18 24 35 Q26 18 37 12 Q40 30 24 35 Z', '#f48fb1') + fill('M24 35 Q14 22 24 6 Q34 22 24 35 Z', '#f8bbd0') + fill('M24 30 Q20 24 24 18 Q28 24 24 30 Z', '#ffca28', 'glow') + line('M5 41 Q14 36 24 40 Q34 36 43 41', '#43a047', 4),
  diya: '<path class="flame" d="M24 2 Q34 14 24 25 Q14 14 24 2 Z"/>' + fill('M24 11 Q28.5 18 24 24 Q19.5 18 24 11 Z', '#fff59d') + fill('M3 25 Q24 33 45 25 Q42 43 24 43 Q6 43 3 25 Z', '#c0562f') + fill('M3 25 Q24 18 45 25 Q24 33 3 25 Z', '#8d3a1c') + line('M11 34 h.1 M18 37 h.1 M24 38 h.1 M30 37 h.1 M37 34 h.1', '#ffca28', 3.4) + line('M24 24 V28', '#fafafa', 2.6),
  colorpowder: move('beat soft', fill('M24 24 Q14 18 13 9 Q17 2 24 6 Q31 1 35 9 Q33 18 24 24 Z', '#ec407a') + fill('M24 24 Q14 14 6 17 Q1 23 6 28 Q14 32 24 24 Z', '#ffca28') + fill('M24 24 Q34 14 42 17 Q47 23 42 28 Q34 32 24 24 Z', '#26c6da') + dot(24, 23, 6, '#ab47bc')) + line('M8 9 h.1 M41 8 h.1 M18 30 h.1', '#66bb6a', 3.6) + fill('M9 33 H39 Q38 45 24 45 Q10 45 9 33 Z', '#c98a4b') + fill('M11 33 Q24 24 37 33 Z', '#66bb6a'),
  redlantern: line('M24 1 V7', '#ffca28', 2.6) + move('tilt', `<ellipse cx="24" cy="20" rx="17" ry="12" fill="#e53935"/>` + line('M24 8 V32 M16 10 Q10 20 16 30 M32 10 Q38 20 32 30', '#ffca28', 2) + line('M17 8.5 H31 M17 31.5 H31', '#ffca28', 4) + line('M24 33 V39', '#ffca28', 2.4) + line('M21 39 V46 M24 39 V46 M27 39 V46', '#e53935', 2.4)),
  kinara: [6, 12, 18, 24, 30, 36, 42].map((x, i) => line(`M${x} ${i === 3 ? 13 : 16} V29`, i < 3 ? '#e53935' : i === 3 ? '#546e7a' : '#43a047', 4) + flame(x, i === 3 ? 9 : 12, 0.95)).join('') + fill('M3 30 H45 L39 36 H28 V41 H36 V45 H12 V41 H20 V36 H9 Z', '#8d5a3b'),
};

return { default: main };
})();
modules['src/icons/cities.js'] = (() => {
/* Landmarks of European cities, "city-" + English name. */
const { arches, box, dot, fill, ground, line, move, water } = modules['src/icons/shapes.js'];

const house = (x, y, color, gable) => fill(`M${x} 38 V${y + 6} ${gable} V38 Z`, color) + box(x + 2.5, y + 9, 2.6, 4, '#e1f5fe') + box(x + 6.9, y + 9, 2.6, 4, '#e1f5fe') + box(x + 2.5, y + 17, 2.6, 4, '#e1f5fe') + box(x + 6.9, y + 17, 2.6, 4, '#e1f5fe');
const twinTower = (x, wall, roof) => box(x, 17, 11, 27, wall) + fill(`M${x - 1} 17 Q${x - 1} 8 ${x + 5.5} 6 Q${x + 12} 8 ${x + 12} 17 Z`, roof) + line(`M${x + 5.5} 2 V6`, '#ffca28', 2.4) + arches([x + 3.5], 21, 4, 8, '#5d2e1f');
const spire = (x, top, w, color) => fill(`M${x} 44 L${x + w * 0.12} ${top + 14} Q${x + w * 0.25} ${top + 5} ${x + w / 2} ${top} Q${x + w * 0.75} ${top + 5} ${x + w * 0.88} ${top + 14} L${x + w} 44 Z`, color);
const onion = (x, y, r, color, stripe) => fill(`M${x} ${y - r * 1.7} Q${x + r * 0.2} ${y - r} ${x + r * 0.8} ${y - r * 0.6} Q${x + r * 1.4} ${y + r * 0.2} ${x + r * 0.7} ${y + r * 0.8} H${x - r * 0.7} Q${x - r * 1.4} ${y + r * 0.2} ${x - r * 0.8} ${y - r * 0.6} Q${x - r * 0.2} ${y - r} ${x} ${y - r * 1.7} Z`, color) + line(`M${x - r * 0.75} ${y + r * 0.2} Q${x} ${y - r * 0.2} ${x + r * 0.6} ${y - r * 0.6}`, stripe, 1.8);

const main = {
  'city-paris': line('M24 2 V8', '#c98a4b', 2.6) + fill('M21.5 7 H26.5 L29 20 Q31 34 41 45 H32 Q29 36 24 36 Q19 36 16 45 H7 Q17 34 19 20 Z', '#c98a4b') + line('M17.5 20 H30.5 M13.5 32 H34.5', '#7a4a2b', 3) + dot(24, 2.6, 2, '#fff176', 'glow'),
  'city-london': fill('M17 11 L24 1 L31 11 Z', '#546e7a') + box(15, 11, 18, 17, '#e0b680') + box(17, 28, 14, 17, '#c99a5b') + dot(24, 19.5, 6.6, '#fafafa') + line('M24 15.5 V19.5 L27 21.5', '#263238', 2) + line('M21 32 V41 M27 32 V41', '#8d6233', 2.4) + ground(),
  'city-rome': fill('M3 22 Q4 11 14 8 L29 7 L30 14 L37 15 L38 22 L45 24 V43 H3 Z', '#e0b680') + arches([8, 15, 22], 11, 4, 6, '#7a4a2b') + arches([6, 13, 20, 27, 33.5], 20, 4, 7, '#7a4a2b') + arches([5, 12, 19, 26, 33, 39.5], 32, 4.2, 9, '#7a4a2b') + ground('#a1887f'),
  'city-pisa': `<g transform="rotate(10 24 44)">${box(17, 9, 15, 35, '#fafafa')}${box(19, 4, 11, 6, '#eceff1')}${arches([18.5, 23, 27.5], 13, 3, 5, '#78909c')}${arches([18.5, 23, 27.5], 21, 3, 5, '#78909c')}${arches([18.5, 23, 27.5], 29, 3, 5, '#78909c')}${line('M15.5 10.5 H33.5 M15.5 19 H33.5 M15.5 27 H33.5 M15.5 35.5 H33.5', '#cfd8dc', 2.4)}</g>${ground()}`,
  'city-venice': move('drift', fill('M2 24 Q8 34 24 34 Q38 34 42 18 L46 18 L45 23 Q43 41 25 41 Q7 41 2 24 Z', '#607d8b') + line('M42 18 L46 18 M43 22 L46 22', '#ffca28', 2.2) + line('M12 32 H26', '#e53935', 3.4) + dot(31, 8, 4, '#f0b48a') + line('M26 5.5 H36', '#ffe082', 2.6) + line('M31 14 V23', '#fafafa', 6.4) + line('M28.5 15 H33.5 M28.5 19 H33.5', '#1e88e5', 1.8) + line('M30 25 V32', '#37474f', 5) + line('M22 9 L38 38', '#c98a4b', 2.4)) + water(44),
  'city-florence': box(6, 27, 36, 17, '#fff3e0') + fill('M9 27 Q10 11 24 9 Q38 11 39 27 Z', '#e2703a') + line('M24 10 V26 M17 12 Q14 18 14 26 M31 12 Q34 18 34 26', '#ffccbc', 1.8) + box(21.5, 4, 5, 6, '#fafafa') + dot(24, 3, 1.6, '#ffca28') + line('M6 28 H42', '#2e7d32', 2.4) + dot(12, 35, 2.8, '#6d4c41') + dot(36, 35, 2.8, '#6d4c41') + arches([20.5], 32, 7, 12, '#6d4c41'),
  'city-milan': fill('M4 45 V24 L14 18 L24 9 L34 18 L44 24 V45 Z', '#f8e1dc') + line('M5 25 V16 M14.5 19 V10 M24 10 V3 M33.5 19 V10 M43 25 V16', '#f8e1dc', 2.8) + dot(24, 3, 2, '#ffca28') + line('M14.5 21 V44 M33.5 21 V44', '#cfa79f', 2) + arches([20], 31, 8, 14, '#6d4c41') + arches([7, 37], 34, 4, 11, '#6d4c41') + dot(24, 22, 3.4, '#4fc3f7', 'glow'),
  'city-berlin': fill('M13 9 H35 V14 H41 V22 H7 V14 H13 Z', '#e0c08a') + line('M9 26 V41 M17 26 V41 M24.2 26 V41 M31 26 V41 M39 26 V41', '#d1aa6c', 4) + line('M5 23 H43 M5 43.5 H43', '#c99a5b', 3) + move('nudge', fill('M18 8 L20 3 L23 5 L26 1 L29 5 L31 8 Z', '#4db6ac')),
  'city-munich': box(17, 26, 14, 18, '#c0673f') + fill('M17 26 L24 17 L31 26 Z', '#8d3f28') + twinTower(6, '#c0673f', '#4db6ac') + twinTower(31, '#c0673f', '#4db6ac') + arches([21], 33, 6, 11, '#5d2e1f'),
  'city-cologne': fill('M6 45 V22 L13 2 L20 22 H28 L35 2 L42 22 V45 Z', '#78909c') + line('M13 10 V20 M35 10 V20 M6 25 H42', '#455a64', 2) + fill('M20 25 L24 16 L28 25 Z', '#90a4ae') + arches([10.5, 32.5], 28, 5, 9, '#37474f') + arches([20], 33, 8, 12, '#37474f') + dot(24, 28, 2.4, '#4fc3f7', 'glow'),
  'city-hamburg': fill('M6 25 V12 Q10 4 15 11 Q20 18 25 9 Q31 1 36 9 Q39 13 42 8 V25 Z', '#81d4fa') + line('M12 15 V22 M19 17 V22 M26 13 V22 M33 11 V22', '#e1f5fe', 2, 'glow') + box(6, 26, 36, 13, '#a5432d') + box(10, 29, 3, 6, '#4e1c12') + box(18, 29, 3, 6, '#4e1c12') + box(26, 29, 3, 6, '#4e1c12') + box(34, 29, 3, 6, '#4e1c12') + water(43),
  'city-vienna': fill('M12 45 V20 L16 2 L20 20 V45 Z', '#b0a58f') + line('M12 26 H20 M16 9 V18', '#6d6455', 2) + fill('M20 32 L25 17 H40 L45 32 Z', '#2e7d32') + line('M23 28 L27 23 L31 28 L35 23 L39 28 L42 25', '#ffca28', 2.6) + line('M26 20 H39', '#fafafa', 2) + box(20, 32, 24, 13, '#d7ccb8') + arches([24, 31, 38], 35, 3.6, 8, '#5d4037') + arches([14], 34, 4, 11, '#5d4037'),
  'city-salzburg': fill('M2 45 Q8 26 18 23 H34 Q42 27 46 45 Z', '#558b2f') + box(11, 14, 27, 11, '#fafafa') + box(8, 11, 8, 14, '#eceff1') + box(24, 8, 9, 14, '#eceff1') + fill('M7 11 L12 5 L17 11 Z M23 8 L28.5 2 L34 8 Z', '#c62828') + box(19, 17, 2.4, 3, '#455a64') + box(27, 13, 2.4, 3, '#455a64') + box(35, 17, 2, 3, '#455a64') + box(16, 36, 16, 9, '#fff3e0') + fill('M17 36 Q17 29 24 28 Q31 29 31 36 Z', '#4db6ac') + line('M24 25 V28', '#ffca28', 2),
  'city-graz': fill('M2 45 Q12 36 24 36 Q36 36 46 45 Z', '#558b2f') + box(14, 14, 20, 26, '#fafafa') + fill('M12 13 L18 5 H30 L36 13 Z', '#a5432d') + line('M24 1 V5', '#ffca28', 2.4) + box(11, 28, 26, 5, '#8d5a3b') + dot(24, 20, 6.4, '#263238') + line('M24 16 V20 L27.5 22', '#ffca28', 2.2) + arches([21.5], 35, 5, 6, '#5d4037'),
  'city-innsbruck': fill('M2 28 L13 6 L22 20 L33 3 L46 28 Z', '#78909c') + fill('M9.5 13 L13 6 L17.5 13 L13.5 15 Z M28.5 10 L33 3 L37 10.5 L32.5 13 Z', '#fafafa') + box(6, 23, 36, 22, '#fff3e0') + fill('M12 32 L16 22 H32 L36 32 Z', '#ffca28') + line('M19 23 L17 31 M24 23 V31 M29 23 L31 31', '#f9a825', 1.6) + box(14, 32, 20, 6, '#a5432d') + arches([16, 26], 39, 6, 6, '#5d4037'),
  'city-hallstatt': fill('M2 36 L14 8 L25 24 L36 4 L46 30 V38 H2 Z', '#4f7a5a') + fill('M10.5 16 L14 8 L18.5 14.5 Z M31.5 12 L36 4 L39.5 13 Z', '#fafafa') + box(21, 24, 6, 14, '#fafafa') + fill('M20 24 L24 10 L28 24 Z', '#455a64') + box(6, 30, 11, 8, '#ffcc80') + fill('M4 30 L11.5 24 L19 30 Z', '#8d5a3b') + box(31, 30, 11, 8, '#f8bbd0') + fill('M29 30 L36.5 24 L44 30 Z', '#8d5a3b') + water(43),
  'city-lucerne': box(28, 14, 11, 26, '#d7b377') + fill('M26 15 L33.5 2 L41 15 Z', '#a5432d') + box(32, 19, 3, 4, '#5d4037') + fill('M2 28 L6 22 H42 L46 28 Z', '#8d4a30') + box(3, 28, 42, 6, '#7a4a2b') + line('M6 31 H42', '#ec407a', 1.8) + line('M8 34 V42 M18 34 V42 M40 34 V42', '#5d3420', 3) + water(43),
  'city-zermatt': fill('M2 45 L18 24 L23 5 Q26 1 29 6 L33 22 L46 45 Z', '#78909c') + fill('M18 24 L23 5 Q26 1 27 4 L25 18 L28 25 L22 32 L14 39 L11 34 Z', '#fafafa') + fill('M2 45 L10 36 L18 42 L28 35 L38 41 L46 45 Z', '#558b2f') + dot(40, 9, 4, '#ffca28', 'glow'),
  'city-geneva': fill('M2 36 L14 26 L22 31 L36 22 L46 32 V38 H2 Z', '#546e7a') + line('M20 38 Q20 12 23 3', '#e1f5fe', 5) + line('M23 4 Q33 8 34 34 M23 8 Q28 14 28 34', '#81d4fa', 3, 'glow') + water(41, '#1e88e5') + water(45),
  'city-amsterdam': house(4, 10, '#a5432d', 'L8 16 V12 H12 V16 L16 16') + house(18, 4, '#37474f', 'Q19 9 21 9 Q21 4 24 4 Q27 4 27 9 Q29 9 30 10') + house(32, 10, '#c98a4b', 'L38 9 L44 16') + water(43),
  'city-brussels': line('M24 6 L9 15 V32 L24 42 L39 32 V15 Z M24 6 V42 M9 15 L39 32 M39 15 L9 32', '#90a4ae', 2.6) + [[24, 6], [9, 15], [39, 15], [24, 24], [9, 32], [39, 32], [24, 42]].map(([x, y]) => dot(x, y, 5, '#cfd8dc') + line(`M${x - 2} ${y - 1.5} h.1`, '#fff', 2.4)).join(''),
  'city-copenhagen': fill('M8 42 Q10 30 20 31 Q32 26 38 42 Z', '#78909c') + dot(22, 8, 4.4, '#4db6ac') + line('M18.5 8 Q17 13 19 17', '#2e8b7f', 3.4) + line('M22 14 Q20 20 23 26', '#4db6ac', 7) + line('M21 16 L15 23 L18 29', '#4db6ac', 3) + line('M23 27 Q32 25 34 32 Q35 36 41 34', '#26a69a', 6) + fill('M39 34 L46 28 L44 35 L47 40 Z', '#26a69a') + water(44),
  'city-reykjavik': fill('M3 45 V40 L7 40 V35 H11 V29 H14 V22 H17 V14 H20 V8 L24 2 L28 8 V14 H31 V22 H34 V29 H37 V35 H41 V40 H45 V45 Z', '#cfd8dc') + line('M20 15 V37 M28 15 V37 M15.5 30 V43 M32.5 30 V43', '#90a4ae', 1.8) + arches([22.3], 14, 3.4, 9, '#455a64') + arches([21], 34, 6, 11, '#455a64'),
  'city-lisbon': line('M24 11 L31 3 M18 3 H42', '#90a4ae', 2.4) + fill('M7 15 Q7 11 11 11 H37 Q41 11 41 15 V37 H7 Z', '#ffca28') + box(7, 26, 34, 3, '#fafafa') + box(11, 16, 7, 8, '#e1f5fe') + box(20.5, 16, 7, 8, '#e1f5fe') + box(30, 16, 7, 8, '#e1f5fe') + dot(24, 33, 2.6, '#fff8e1', 'glow') + dot(15, 38, 4, '#37474f') + dot(33, 38, 4, '#37474f') + line('M4 44 H44', '#90a4ae', 3),
  'city-barcelona': spire(4, 12, 10, '#c99a5b') + spire(13, 4, 11, '#d7b377') + spire(24, 4, 11, '#d7b377') + spire(34, 12, 10, '#c99a5b') + line('M18.5 14 V28 M29.5 14 V28 M9 23 V32 M39 23 V32', '#7a4a2b', 2.2) + dot(18.5, 4, 2, '#ef5350') + dot(29.5, 4, 2, '#ef5350') + dot(9, 12, 1.8, '#66bb6a') + dot(39, 12, 1.8, '#66bb6a') + arches([20], 34, 8, 11, '#5d4037'),
  'city-prague': box(5, 14, 14, 26, '#8d7a62') + fill('M4 14 L9 3 H15 L20 14 Z', '#455a64') + arches([9.5], 18, 5, 7, '#ffca28') + fill('M2 27 H46 V41 H40 A6 6 0 0 0 28 41 H24 A6 6 0 0 0 12 41 H2 Z', '#b0a08a') + line('M2 27 H46', '#d7ccb8', 2.6) + line('M27 19 V25 M37 19 V25', '#455a64', 3.4) + dot(27, 16, 2, '#455a64') + dot(37, 16, 2, '#455a64') + water(44),
  'city-budapest': box(4, 26, 40, 13, '#fafafa') + fill('M16 22 Q16 11 24 9 Q32 11 32 22 Z', '#c62828') + box(16, 21, 16, 8, '#eceff1') + line('M24 2 V9', '#c62828', 2.6) + fill('M4 26 L7 14 L10 26 Z M38 26 L41 14 L44 26 Z', '#c62828') + arches([6, 11.5, 17, 22.2, 27.5, 33, 38.5], 30, 3.4, 7, '#8d6e63') + water(43),
  'city-athens': fill('M3 17 L24 4 L45 17 Z', '#f5e6c8') + fill('M14 15 L24 9 L34 15 Z', '#d1aa6c') + box(5, 17, 38, 4, '#e0c08a') + line('M9 24 V38 M16.5 24 V38 M24 24 V38 M31.5 24 V38 M39 24 V38', '#f5e6c8', 4.4) + line('M5 40.5 H43 M3 44.5 H45', '#d1aa6c', 3),
  'city-santorini': fill('M2 45 V32 L20 24 L46 30 V45 Z', '#8d6e63') + box(4, 28, 18, 14, '#fafafa') + fill('M5 28 Q5 17 13 16 Q21 17 21 28 Z', '#1e88e5') + line('M13 11 V16 M11 13 H15', '#fafafa', 2) + box(24, 20, 18, 22, '#eceff1') + fill('M27 20 Q27 11 33 10 Q39 11 39 20 Z', '#1e88e5') + arches([10], 33, 6, 9, '#1565c0') + arches([30], 31, 6, 11, '#1565c0') + dot(33, 25, 1.8, '#1565c0') + water(45),
  'city-istanbul': line('M4 14 V43 M44 14 V43 M10.5 20 V43 M37.5 20 V43', '#cfd8dc', 3) + fill('M2 14 L4 5 L6 14 Z M42 14 L44 5 L46 14 Z', '#546e7a') + fill('M13 24 Q14 12 24 11 Q34 12 35 24 Z', '#78909c') + fill('M9 32 Q10 24 17 24 H31 Q38 24 39 32 Z', '#90a4ae') + box(8, 32, 32, 13, '#e8a08a') + arches([12, 17, 27.5, 32.5], 34, 3.4, 6, '#fff3e0') + arches([21.5], 34, 5, 11, '#5d4037') + line('M24 5 V11', '#ffca28', 2.4),
  'city-moscow': box(10, 27, 28, 18, '#c62828') + box(6, 24, 8, 21, '#e57373') + box(34, 24, 8, 21, '#e57373') + box(19, 19, 10, 26, '#ef5350') + onion(10, 20, 5, '#43a047', '#fff176') + onion(38, 20, 5, '#1e88e5', '#fafafa') + onion(24, 13, 6, '#ffca28', '#e53935') + arches([21], 33, 6, 12, '#4a1010') + arches([8, 36], 31, 4, 7, '#4a1010'),
};

return { default: main };
})();
modules['src/icons/cities2.js'] = (() => {
/* Landmarks of cities outside Europe, "city-" + English name. */
const { arches, box, dot, fill, ground, line, move, water } = modules['src/icons/shapes.js'];

const pyramid = (x, top, right, bottom, light, dark) => fill(`M${x} ${top} L${right} ${bottom} H${2 * x - right} Z`, light) + fill(`M${x} ${top} L${right} ${bottom} H${x + (right - x) * 0.25} Z`, dark);
const tower = (x, color) => fill(`M${x} 45 V22 H${x + 2} V14 H${x + 4} V9 H${x + 8} V14 H${x + 10} V22 H${x + 12} V45 Z`, color) + line(`M${x + 6} 2 V9`, color, 2.4) + line(`M${x + 3} 27 H${x + 9} M${x + 3} 33 H${x + 9} M${x + 3} 39 H${x + 9} M${x + 5} 18 H${x + 7}`, '#e1f5fe', 2);
const roof = (y, half, h) => fill(`M24 ${y} Q26 ${y + h * 0.7} ${24 + half} ${y + h} H${24 - half} Q22 ${y + h * 0.7} 24 ${y} Z`, '#1e88e5') + line(`M${24 - half} ${y + h} H${24 + half}`, '#ffca28', 2.4);

const main = {
  'city-newyork': fill('M14 45 Q12 30 18 27 H33 Q38 31 37 45 Z', '#4db6ac') + line('M19 32 Q26 36 34 44 M20 38 Q25 40 28 45', '#2e8b7f', 2) + line('M17 29 L11 12', '#4db6ac', 5) + line('M8 11 H14', '#ffca28', 3.6) + fill('M11 1 Q16 6 11 10 Q6 6 11 1 Z', '#ffb300', 'glow') + box(23, 22, 6, 7, '#4db6ac') + dot(26, 18, 6.4, '#80cbc4') + line('M19 13 L16 8 M22.5 11 L21 5 M26 10 V3.5 M29.5 11 L31 5 M33 13 L36 8', '#4db6ac', 2.6) + line('M19.5 14.5 Q26 10 32.5 14.5', '#4db6ac', 3.4) + line('M24 18 h.1 M28 18 h.1', '#1b5e56', 2) + line('M24.5 21.5 H27.5', '#1b5e56', 1.6),
  'city-sanfrancisco': line('M2 14 Q8 22 13 8 Q24 40 35 8 Q40 22 46 14', '#ff7043', 2.4) + line('M18.5 21 V32 M24 25 V32 M29.5 21 V32 M7 17 V32 M41 17 V32', '#ff8a65', 1.6) + line('M13 6 V40 M35 6 V40', '#e64a19', 5) + line('M2 32 H46', '#e64a19', 3.6) + water(43),
  'city-lasvegas': line('M12 22 V45 M36 22 V45', '#90a4ae', 3) + fill('M4 22 L10 10 H38 L44 22 L38 34 H10 Z', '#1e88e5') + fill('M9 22 L13.5 13 H34.5 L39 22 L34.5 31 H13.5 Z', '#fff8e1') + line('M17 18 V26 H21 M25 18 L28 26 L31 18', '#e53935', 3) + fill('M24 0 L26 4.5 L31 5 L27 8 L28.5 12.5 L24 10 L19.5 12.5 L21 8 L17 5 L22 4.5 Z', '#ff5252', 'beat soft') + line('M9.5 13 h.1 M38.5 13 h.1 M7 22 h.1 M41 22 h.1 M10 31 h.1 M38 31 h.1', '#ffee58', 2.8, 'glow'),
  'city-washington': line('M24 2 V7', '#eceff1', 2.8) + fill('M14 22 Q14 9 24 7 Q34 9 34 22 Z', '#fafafa') + line('M19 11 Q17 15 17 21 M24 9 V21 M29 11 Q31 15 31 21', '#cfd8dc', 1.8) + box(12, 21, 24, 6, '#eceff1') + fill('M14 32 L24 25 L34 32 Z', '#fafafa') + box(3, 31, 42, 11, '#eceff1') + line('M8 34 V41 M13 34 V41 M18 34 V41 M24 34 V41 M30 34 V41 M35 34 V41 M40 34 V41', '#90a4ae', 2.2) + ground(),
  'city-seattle': line('M24 1 V7', '#eceff1', 2.6) + fill('M15 11 Q24 4 33 11 Z', '#ff7043') + fill('M8 13 H40 L33 19 H15 Z', '#fafafa') + line('M12 14 H36', '#4fc3f7', 2.4, 'glow') + line('M20 20 Q24 32 14 44 M28 20 Q24 32 34 44', '#cfd8dc', 3.4) + line('M24 20 V44', '#90a4ae', 3) + line('M19 35 H29', '#cfd8dc', 3) + ground(),
  'city-rio': fill('M4 45 Q15 34 19 27 H29 Q33 34 44 45 Z', '#558b2f') + box(20, 25, 8, 4, '#90a4ae') + fill('M20 25 L21 15 L4 15.5 V11 L21 10 H27 L44 11 V15.5 L27 15 L28 25 Z', '#eceff1') + dot(24, 6, 3.6, '#eceff1') + line('M22.5 16 L22 23 M25.5 16 L26 23', '#b0bec5', 1.6) + water(45),
  'city-mexico': fill('M3 43 V37 H8 V31 H13 V25 H18 V19 H30 V25 H35 V31 H40 V37 H45 V43 Z', '#d1aa6c') + line('M9 37 H39 M14 31 H34 M18 25 H30', '#a97f45', 1.8) + fill('M21 43 L22.5 19 H25.5 L27 43 Z', '#f5e6c8') + box(18, 11, 12, 8, '#e0c08a') + arches([22], 13, 4, 6, '#5d4037') + dot(39, 10, 5, '#ffca28', 'glow') + ground('#a1887f'),
  'city-dubai': line('M16 3 V41', '#cfd8dc', 3) + fill('M17 5 Q40 14 37 41 H17 Z', '#4fc3f7') + line('M18 14 Q26 14 32 16 M18 21 Q28 21 35.5 23 M18 28 H37 M18 35 H37', '#e1f5fe', 2) + line('M12 12 H22', '#90a4ae', 2.6) + fill('M8 41 H42 L39 45 H11 Z', '#e0b680') + dot(8, 9, 3.6, '#ffca28', 'glow'),
  'city-cairo': dot(38, 10, 5.4, '#ffca28', 'glow') + pyramid(34, 19, 46, 41, '#e0b04c', '#b9842b') + pyramid(18, 9, 35, 41, '#f0c766', '#c9973a') + line('M12 21 H18 M9 27 H20 M6 33 H21', '#c9973a', 1.6) + ground('#e0b680'),
  'city-marrakesh': fill('M5 45 V12 L9 8 L13 12 L17 8 L21 12 L24 8 L27 12 L31 8 L35 12 L39 8 L43 12 V45 Z', '#d2693c') + fill('M14 45 V31 Q10 21 24 15 Q38 21 34 31 V45 Z', '#26a69a') + fill('M18 45 V32 Q15 25 24 20 Q33 25 30 32 V45 Z', '#4a2316') + line('M24 27 V31', '#ffca28', 2.2) + fill('M21 31 H27 L26 37 H22 Z', '#ffca28', 'glow') + line('M10 18 h.1 M38 18 h.1 M9 26 h.1 M39 26 h.1', '#ffcc80', 3.4),
  'city-capetown': fill('M2 38 L10 19 L13 17 H35 L38 19 L46 38 Z', '#6d8a6a') + fill('M10 19 L13 17 H35 L38 19 L40 24 L34 22 L29 27 L23 22 L17 27 L12 23 Z', '#8d9e96') + move('drift', line('M11 14.5 H37 M17 10.5 H31', '#fafafa', 5)) + water(41, '#1e88e5') + water(45),
  'city-jerusalem': line('M24 2 V6', '#ffca28', 2.4) + fill('M12 21 Q12 7 24 6 Q36 7 36 21 Z', '#ffca28') + line('M17 12 Q16 16 16 20 M24 8 V20', '#fff59d', 1.8, 'glow') + box(12, 21, 24, 6, '#1e88e5') + line('M15 24 H33', '#fafafa', 1.8) + fill('M4 28 H44 V44 H4 Z', '#42a5f5') + box(4, 36, 40, 8, '#eceff1') + arches([7, 14, 31, 38], 31, 4, 8, '#0d47a1') + arches([21], 32, 6, 12, '#5d4037'),
  'city-mecca': fill('M7 14 L24 8 L41 14 V40 L24 46 L7 40 Z', '#212121') + line('M7 14 L24 8 L41 14 V40 L24 46 L7 40 Z', '#90a4ae', 2) + fill('M7 14 L24 8 L41 14 L24 20 Z', '#616161') + fill('M7 19 L24 25 L41 19 V24 L24 30 L7 24 Z', '#ffca28') + fill('M29 34 L35 32 V42 L29 44 Z', '#f9a825') + line('M10 22.5 L21 26.5 M27 26.5 L38 22.5', '#8d6200', 1.4),
  'city-agra': line('M5 13 V41 M43 13 V41', '#eceff1', 3.4) + line('M5 9 h.1 M43 9 h.1', '#eceff1', 5) + fill('M24 4 Q26 8 31 11 Q36 16 31 22 H17 Q12 16 17 11 Q22 8 24 4 Z', '#fafafa') + line('M24 1 V5', '#ffca28', 2) + box(11, 22, 26, 19, '#fafafa') + fill('M20 41 V32 Q20 28 24 26 Q28 28 28 32 V41 Z', '#90a4ae') + arches([13.5, 31], 26, 3.5, 5, '#b0bec5') + arches([13.5, 31], 34, 3.5, 6, '#b0bec5') + line('M3 43 H45', '#e0b680', 3.4),
  'city-beijing': dot(24, 3.5, 2, '#ffca28') + box(17, 13, 14, 5, '#c62828') + box(14, 23, 20, 5, '#c62828') + box(11, 33, 26, 7, '#c62828') + roof(4, 10, 9) + roof(14, 14, 8) + roof(24, 18, 8) + line('M15 36 V39 M21 36 V39 M27 36 V39 M33 36 V39', '#ffca28', 2) + line('M7 42 H41 M4 45 H44', '#eceff1', 2.6),
  'city-shanghai': line('M24 1 V10 M24 14 V30', '#cfd8dc', 3.4) + line('M20 34 L14 45 M28 34 L34 45 M24 34 V45', '#90a4ae', 3.4) + dot(24, 12, 4, '#ec407a') + dot(24, 31, 7.4, '#ec407a') + line('M17 31 H31 M20.5 12 H27.5', '#f8bbd0', 2, 'glow') + box(5, 24, 7, 21, '#546e7a') + box(37, 18, 7, 27, '#546e7a') + line('M8.5 28 V40 M40.5 22 V40', '#fff59d', 1.8, 'glow'),
  'city-kualalumpur': tower(6, '#90a4ae') + tower(30, '#90a4ae') + line('M18 27 H30', '#ffca28', 3.4) + line('M24 28 L18 35 M24 28 L30 35', '#cfd8dc', 2),
  'city-singapore': fill('M7 14 H13 L15 38 H6 Z M21 14 H27 L28.5 38 H19.5 Z M35 14 H41 L42 38 H33 Z', '#cfd8dc') + line('M8 20 H13 M8 26 H13 M8 32 H13 M22 20 H26 M22 26 H26 M22 32 H26 M36 20 H40 M36 26 H40 M36 32 H40', '#4fc3f7', 2.2, 'glow') + fill('M2 9 Q24 14 46 7 Q46 13 41 15 H6 Q3 14 2 9 Z', '#fafafa') + line('M12 8 V6 M20 9 V7 M28 9 V7', '#66bb6a', 4) + water(43),
  'city-sydney': fill('M3 34 Q7 20 17 18 Q12 26 15 34 Z M12 34 Q14 14 29 8 Q22 20 26 34 Z M25 34 Q26 20 38 14 Q33 24 36 34 Z M36 34 Q37 26 45 22 Q42 28 43 34 Z', '#fafafa') + line('M16 33 Q17 21 25 13 M28 33 Q29 24 35 18', '#cfd8dc', 1.8) + box(2, 33, 44, 5, '#c99a5b') + water(43),
  'city-tokyo': fill('M2 45 L15 24 H22 L38 45 Z', '#5c7fa3') + fill('M15 24 H22 L27 31 L23 29.5 L19 33 L15 29.5 L10.5 32 Z', '#fafafa') + line('M33 2 V10', '#fafafa', 2.6) + fill('M31 9 H35 L37 22 L44 45 H38 Q36 37 33 37 Q30 37 28 45 H22 L29 22 Z', '#f4511e') + line('M29.5 20 H36.5 M26.5 31 H39.5', '#fafafa', 2.6),
  'city-kyoto': line('M13 16 L11 44 M35 16 L37 44', '#e53935', 5) + line('M9 22 H39', '#e53935', 4) + fill('M2 7 Q24 13 46 7 L44 15 Q24 18 4 15 Z', '#c62828') + fill('M1 4 Q24 11 47 4 L46 8 Q24 14 2 8 Z', '#37474f') + box(21, 14, 6, 9, '#ffca28') + line('M7 44 H15 M33 44 H41', '#546e7a', 3.4) + move('drift', line('M21 32 h.1 M29 28 h.1 M25 39 h.1', '#f8bbd0', 3.6)),
  'city-bangkok': fill('M24 1 Q25 14 30 20 Q36 24 37 33 H11 Q12 24 18 20 Q23 14 24 1 Z', '#ffca28') + line('M17 22 H31 M14 27 H34', '#f9a825', 2) + fill('M8 33 H40 L43 39 H5 Z', '#c62828') + box(6, 38, 36, 7, '#fafafa') + arches([21], 36, 6, 9, '#5d4037') + line('M7 32 Q6 25 9 22 M41 32 Q42 25 39 22', '#ffca28', 2.8, 'glow'),
};

return { default: main };
})();
modules['src/icons/flags.js'] = (() => {
/* Country flags on a pole, "flag-" + ISO code. Coats of arms are left out or simplified, 34 x 24 units are enough for the colours only. */
const X = 11, Y = 7, W = 34, H = 24;
const rect = (x, y, w, h, color) => `<path d="M${X + x} ${Y + y} h${w} v${h} h${-w} Z" fill="${color}"/>`;
const flag = body => `<path d="M8 4 V45" stroke="#b0bec5" stroke-width="3.2"/><circle cx="8" cy="4" r="2.4" fill="#ffca28"/><g class="tilt">${body}</g>`;
const bands = (colors, sizes = colors.map(() => 1), upright = false) => {
  const unit = (upright ? W : H) / sizes.reduce((a, b) => a + b, 0);
  return colors.map((c, i) => {
    const at = sizes.slice(0, i).reduce((a, b) => a + b, 0) * unit, size = sizes[i] * unit;
    return upright ? rect(at, 0, size, H, c) : rect(0, at, W, size, c);
  }).join('');
};
const rows = (...colors) => flag(bands(colors));
const columns = (...colors) => flag(bands(colors, undefined, true));
const nordic = (ground, cross, inner) => flag(rect(0, 0, W, H, ground) + rect(9, 0, 6, H, cross) + rect(0, 9, W, 6, cross) + (inner ? rect(10.5, 0, 3, H, inner) + rect(0, 10.5, W, 3, inner) : ''));
const star = (x, y, r, color) => {
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = Math.PI * (i / 5 - 0.5), d = i % 2 ? r * 0.4 : r;
    return `${(X + x + d * Math.cos(a)).toFixed(1)} ${(Y + y + d * Math.sin(a)).toFixed(1)}`;
  });
  return `<path d="M${points.join(' L')} Z" fill="${color}"/>`;
};
const disc = (x, y, r, color) => `<circle cx="${X + x}" cy="${Y + y}" r="${r}" fill="${color}"/>`;
const wedge = (width, color) => `<path d="M${X} ${Y} L${X + width} ${Y + H / 2} L${X} ${Y + H} Z" fill="${color}"/>`;
/* Both diagonals as closed shapes, so that they end exactly at the edge of the flag. */
const saltire = (color, width) => {
  const length = Math.hypot(W, H), dx = +(width / 2 * length / H).toFixed(2), dy = +(width / 2 * length / W).toFixed(2);
  const [l, t, r, b] = [X, Y, X + W, Y + H];
  return `<path d="M${l} ${t} H${l + dx} L${r} ${b - dy} V${b} H${r - dx} L${l} ${t + dy} Z" fill="${color}"/><path d="M${r} ${t} H${r - dx} L${l} ${b - dy} V${b} H${l + dx} L${r} ${t + dy} Z" fill="${color}"/>`;
};

const main = {
  'flag-at': rows('#ed2939', '#ffffff', '#ed2939'),
  'flag-de': rows('#1a1a1a', '#dd0000', '#ffce00'),
  'flag-ch': flag(rect(5, 0, 24, 24, '#da291c') + rect(14.5, 5, 5, 14, '#ffffff') + rect(10, 9.5, 14, 5, '#ffffff')),
  'flag-it': columns('#009246', '#ffffff', '#ce2b37'),
  'flag-fr': columns('#0055a4', '#ffffff', '#ef4135'),
  'flag-es': flag(bands(['#aa151b', '#f1bf00', '#aa151b'], [1, 2, 1]) + rect(7, 9, 5, 6.5, '#aa151b')),
  'flag-pt': flag(bands(['#046a38', '#da291c'], [2, 3], true) + disc(13.6, 12, 5, '#ffe900') + disc(13.6, 12, 2.6, '#ffffff')),
  'flag-nl': rows('#ae1c28', '#ffffff', '#21468b'),
  'flag-be': columns('#1a1a1a', '#fdda24', '#ef3340'),
  'flag-lu': rows('#ed2939', '#ffffff', '#00a1de'),
  'flag-ie': columns('#169b62', '#ffffff', '#ff883e'),
  'flag-gb': flag(rect(0, 0, W, H, '#012169') + saltire('#ffffff', 5) + saltire('#c8102e', 1.8)
    + rect(13, 0, 8, H, '#ffffff') + rect(0, 8, W, 8, '#ffffff') + rect(14.6, 0, 4.8, H, '#c8102e') + rect(0, 9.6, W, 4.8, '#c8102e')),
  'flag-sct': flag(rect(0, 0, W, H, '#005eb8') + saltire('#ffffff', 5)),
  'flag-dk': nordic('#c8102e', '#ffffff'),
  'flag-se': nordic('#006aa7', '#fecc02'),
  'flag-no': nordic('#ba0c2f', '#ffffff', '#00205b'),
  'flag-fi': nordic('#ffffff', '#002f6c'),
  'flag-is': nordic('#02529c', '#ffffff', '#dc1e35'),
  'flag-ee': rows('#0072ce', '#1a1a1a', '#ffffff'),
  'flag-lv': flag(bands(['#9e3039', '#ffffff', '#9e3039'], [2, 1, 2])),
  'flag-lt': rows('#fdb913', '#006a44', '#c1272d'),
  'flag-pl': rows('#ffffff', '#dc143c'),
  'flag-cz': flag(bands(['#ffffff', '#d7141a']) + wedge(16, '#11457e')),
  'flag-hu': rows('#ce2939', '#ffffff', '#477050'),
  'flag-ro': columns('#002b7f', '#fcd116', '#ce1126'),
  'flag-bg': rows('#ffffff', '#00966e', '#d62612'),
  'flag-gr': flag(bands(Array.from({ length: 9 }, (_, i) => (i % 2 ? '#ffffff' : '#0d5eaf'))) + rect(0, 0, 13.3, 13.3, '#0d5eaf') + rect(5.3, 0, 2.7, 13.3, '#ffffff') + rect(0, 5.3, 13.3, 2.7, '#ffffff')),
  'flag-hr': flag(bands(['#ff0000', '#ffffff', '#171796']) + rect(12, 5, 10, 13, '#ffffff')
    + [0, 1, 2, 3, 4].flatMap(r => [0, 1, 2, 3].filter(c => (r + c) % 2 === 0).map(c => rect(12 + c * 2.5, 5 + r * 2.6, 2.5, 2.6, '#ff0000'))).join('')),
  'flag-ua': rows('#0057b7', '#ffd700'),
  'flag-tr': flag(rect(0, 0, W, H, '#e30a17') + disc(12, 12, 6.2, '#ffffff') + disc(13.8, 12, 5, '#e30a17') + star(20.5, 12, 3.4, '#ffffff')),
  'flag-eu': flag(rect(0, 0, W, H, '#003399') + Array.from({ length: 12 }, (_, i) => star(17 + 8.4 * Math.cos(i * Math.PI / 6), 12 + 8.4 * Math.sin(i * Math.PI / 6), 1.8, '#ffcc00')).join('')),
  'flag-us': flag(bands(Array.from({ length: 13 }, (_, i) => (i % 2 ? '#ffffff' : '#b31942'))) + rect(0, 0, 15, 12.9, '#0a3161')
    + [2.5, 6.4, 10.3].flatMap(y => [2.6, 7.5, 12.4].map(x => star(x, y, 1.6, '#ffffff'))).join('')),
  'flag-ca': flag(bands(['#d80621', '#ffffff', '#d80621'], [1, 2, 1], true)
    + '<path d="M28 11 L30 14.5 L32 13.5 L31.5 18 L35 16.5 L34.3 18.8 L36 20 L31.5 23.5 L32 25 L28.5 24.5 V28 H27.5 V24.5 L24 25 L24.5 23.5 L20 20 L21.7 18.8 L21 16.5 L24.5 18 L24 13.5 L26 14.5 Z" fill="#d80621"/>'),
  'flag-br': flag(rect(0, 0, W, H, '#009739') + '<path d="M28 9.5 L42 19 L28 28.5 L14 19 Z" fill="#fedd00"/>' + disc(17, 12, 5, '#012169') + '<path d="M23.4 18 Q28 17 32.6 20.5" stroke="#ffffff" stroke-width="1.4"/>'),
  'flag-ar': flag(bands(['#74acdf', '#ffffff', '#74acdf']) + disc(17, 12, 3, '#f6b40e')),
  'flag-jp': flag(rect(0, 0, W, H, '#ffffff') + disc(17, 12, 7, '#bc002d')),
  'flag-cn': flag(rect(0, 0, W, H, '#ee1c25') + star(7, 7.5, 4.4, '#ffff00') + [[14, 3], [16.5, 6], [16.5, 10], [14, 13]].map(([x, y]) => star(x, y, 1.7, '#ffff00')).join('')),
  'flag-in': flag(bands(['#ff9933', '#ffffff', '#138808']) + '<circle cx="28" cy="19" r="3" stroke="#000080" stroke-width="1.2"/><path d="M28 16 V22 M25 19 H31" stroke="#000080" stroke-width=".8"/>'),
  'flag-th': flag(bands(['#a51931', '#f4f5f8', '#2d2a4a', '#f4f5f8', '#a51931'], [1, 1, 2, 1, 1])),
  'flag-jm': flag(rect(0, 0, W, H, '#1a1a1a') + '<path d="M11 7 H45 L28 19 Z M11 31 H45 L28 19 Z" fill="#009b3a"/>' + saltire('#fed100', 4.2)),
};

return { default: main };
})();
modules['src/icons/index.js'] = (() => {
const { default: basics } = modules['src/icons/basics.js'];
const { default: sport } = modules['src/icons/sport.js'];
const { default: travel } = modules['src/icons/travel.js'];
const { default: home } = modules['src/icons/home.js'];
const { default: fun } = modules['src/icons/fun.js'];
const { default: life } = modules['src/icons/life.js'];
const { default: holidays } = modules['src/icons/holidays.js'];
const { default: animals } = modules['src/icons/animals.js'];
const { default: food } = modules['src/icons/food.js'];
const { default: everyday } = modules['src/icons/everyday.js'];
const { default: vehicles } = modules['src/icons/vehicles.js'];
const { default: sport2 } = modules['src/icons/sport2.js'];
const { default: house } = modules['src/icons/house.js'];
const { default: office } = modules['src/icons/office.js'];
const { default: body } = modules['src/icons/body.js'];
const { default: play } = modules['src/icons/play.js'];
const { default: seasons } = modules['src/icons/seasons.js'];
const { default: chores } = modules['src/icons/chores.js'];
const { default: special } = modules['src/icons/special.js'];
const { default: holidays2 } = modules['src/icons/holidays2.js'];
const { default: cities } = modules['src/icons/cities.js'];
const { default: cities2 } = modules['src/icons/cities2.js'];
const { default: flags } = modules['src/icons/flags.js'];

const GROUPS = { basics, sport, travel, home, fun, life, holidays, animals, food, everyday, vehicles, sport2, house, office, body, play, seasons, chores, special, holidays2, cities, cities2, flags };
const ICONS = Object.freeze(Object.assign({}, ...Object.values(GROUPS)));

return { GROUPS, ICONS };
})();
modules['src/styles.js'] = (() => {
/* Movements of the drawings. Every class gets the prefix "cei-" when a drawing is written out, so nothing else on the page is touched. */
const PREFIX = 'cei-';

const MOVES = {
  flame: ['flick 1.1s ease-in-out infinite'], glow: ['flick 3s ease-in-out infinite'],
  tilt: ['tilt 3.4s ease-in-out infinite', '24px 24px'], wag: ['tilt 2.2s ease-in-out infinite', '24px 20px'],
  beat: ['beat 2s ease-in-out infinite', '24px 30px'], turn: ['turn 9s linear infinite', '24px 24px'],
  bounce: ['bounce 1.2s cubic-bezier(.4, 0, .6, 1) infinite'], wave: ['wave 2.4s ease-in-out infinite alternate'],
  drift: ['drift 2.8s ease-in-out infinite alternate'], nudge: ['nudge 2.6s ease-in-out infinite'], drop: ['drop 1.8s ease-in infinite'],
  lid: ['lid 4s ease-in-out infinite', '38px 14px'], write: ['write 2.4s ease-in-out infinite'], pulse: ['pulse 2.6s linear infinite'],
  dash: ['dash 2.4s linear infinite'], snip: ['snip 1.8s ease-in-out infinite', '24px 23px'],
};
/* Variants: same class name plus a second one. */
const VARIANTS = {
  'bounce.small': 'animation-name: hop', 'beat.soft': 'animation-name: soft', 'nudge.down': 'animation-name: down', 'lid.flat': 'animation-name: lift',
  'turn.low': 'transform-origin: 24px 28.5px', 'turn.high': 'transform-origin: 24px 22px', 'turn.hub': 'transform-origin: 24px 17px', 'turn.mid': 'transform-origin: 24px 26px', 'snip.b': 'animation-name: snipb',
};
const FRAMES = {
  flick: '50% { opacity: .55; }', lid: '0%, 60%, 100% { transform: rotate(0); } 75% { transform: rotate(18deg); }',
  lift: '0%, 60%, 100% { transform: translateY(0); } 78% { transform: translateY(-3px); }',
  pulse: 'from { stroke-dashoffset: 100; } 60%, to { stroke-dashoffset: 0; }', snip: '50% { transform: rotate(-9deg); }', snipb: '50% { transform: rotate(9deg); }',
  write: '50% { transform: translate(-5px, 1px); }', tilt: '0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(5deg); }',
  bounce: '0%, 100% { transform: translateY(5px); } 50% { transform: translateY(-9px); }', hop: '0%, 100% { transform: translateY(1px); } 50% { transform: translateY(-2px); }',
  wave: 'from { transform: translateX(-8px); } to { transform: translateX(8px); }', drift: 'from { transform: translateX(-1.5px); } to { transform: translateX(1.5px); }',
  nudge: '50% { transform: translate(1.5px, -1.5px); }', down: '50% { transform: translateY(3px); }', drop: 'from { opacity: 1; transform: translateY(-1px); } to { opacity: 0; transform: translateY(6px); }',
  dash: 'to { stroke-dashoffset: -13; }', turn: 'to { transform: rotate(360deg); }', beat: '50% { transform: scale(1.12); }', soft: '50% { transform: scale(1.04); }',
};

const MOVE_NAMES = Object.keys(MOVES);
const VARIANT_NAMES = Object.keys(VARIANTS).map(v => v.split('.')[1]);

const className = names => names.split('.').map(n => `.${PREFIX}${n}`).join('');
const named = css => css.replace(/animation-name: /, `animation-name: ${PREFIX}`);

const CSS = [
  `.${PREFIX}flame { fill: #ffb300; } .${PREFIX}pulse { stroke-dasharray: 100; }`,
  ...Object.entries(MOVES).map(([name, [animation, origin]]) => `${className(name)} { animation: ${PREFIX}${animation};${origin ? ` transform-origin: ${origin};` : ''} }`),
  ...Object.entries(VARIANTS).map(([names, css]) => `${className(names)} { ${named(css)}; }`),
  ...Object.entries(FRAMES).map(([name, steps]) => `@keyframes ${PREFIX}${name} { ${steps} }`),
  `.${PREFIX}still * { animation: none !important; }`,
  `@media (prefers-reduced-motion: reduce) { .${PREFIX}icon * { animation: none !important; } }`,
].join('\n');

return { PREFIX, MOVE_NAMES, VARIANT_NAMES, CSS };
})();
modules['src/svg.js'] = (() => {
const { ICONS } = modules['src/icons/index.js'];
const { CSS, PREFIX } = modules['src/styles.js'];

const escape = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const prefixed = body => body.replace(/class="([^"]+)"/g, (_, names) => `class="${names.split(' ').map(n => PREFIX + n).join(' ')}"`);

const ICON_NAMES = Object.freeze(Object.keys(ICONS));

/**
 * One drawing as SVG text.
 * color: calendar colour, only used by a few drawings; animated: false = still picture; label: text for screen readers;
 * css: false = without the style element (then add CSS once to the page yourself).
 */
function iconSvg(name, { color, animated = true, label, css = true } = {}) {
  if (!Object.hasOwn(ICONS, name)) throw new RangeError(`Unknown icon "${name}"`);
  const a11y = label ? `role="img" aria-label="${escape(label)}"` : 'aria-hidden="true"';
  const style = color ? ` style="--event-color: ${escape(String(color).replace(/[;{}]/g, ''))}"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" class="${PREFIX}icon${animated ? '' : ` ${PREFIX}still`}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${a11y}${style}>`
    + `${css ? `<style>${CSS}</style>` : ''}${prefixed(ICONS[name])}</svg>`;
}

return { ICON_NAMES, iconSvg };
})();
modules['src/words/de.js'] = (() => {
/* German words. One line per icon; "word" = whole word, "word*" = beginning, "*word" = end, "*word*" = anywhere.
   strong beats normal beats weak; inside a level the longest word wins. */
const main = {
  strong: `
lotus: buddhas geburtstag
cake: geburtstag*, *geburtstag, geb, gebfeier*, gebparty*, geb party, 20ger, 20ga, 30ger, 30ga, 40ger, 40ga, 50ger, 50ga, 60ger, 60ga, 70ger, 70ga, 80ger, 80ga, 90ger, 90ga, 18er, 20er, 30er, 40er, 50er, 60er, 70er, 80er, 90er, 100er, 18ter, 30ter, 40ter, 50ter, 60ter
candle: beerdigung*, begräbnis*, todestag*, trauerfeier*, verabschiedung, bestattung*, urnenbeisetzung, allerheiligen, allerseelen, gedenk*
ring: hochzeit, hochzeitsfeier, polterabend, verlobung*, trauung, standesamt*, heirat*, eheringe
anniversary: hochzeitstag*, jahrestag*, silberhochzeit, goldene hochzeit, jubiläum*, *jubiläum, silberne hochzeit
baby: geburt, geburtstermin, entbindung*, babyshower, baby party, babyparty
baptism: taufe, tauffeier, taufgespräch, kindstaufe
church: kommunion*, erstkommunion*, firmung*, konfirmation*
`,
  normal: `
bin: müll, müllabfuhr, mülltonne*, abfuhr, sperrmüll, sperrgut, altstoffsammelstelle
bin-paper: altpapier*, papiertonne*, papiermüll, papierabfuhr, papier, blaue tonne, karton
bin-plastic: kunststoff*, gelber sack, gelbe säcke, gelbe tonne, plastikmüll, plastik, verpackungen, leichtverpackungen
bin-organic: biotonne*, biomüll, bioabfall, bio, kompost*, grüne tonne, braune tonne, grünschnitt, gartenabfall
bin-waste: restmüll*, restabfall, hausmüll, schwarze tonne, graue tonne
bin-glass: altglas*, glascontainer, glasmüll, glastonne
recycling: recycling*, recyclinghof, wertstoffhof, altstoffe, wertstoffe
health: krankenstand, krank, krankmeldung, kur, reha, rehaklinik, gesundheitscheck
hospital: krankenhaus*, spital, spitalstermin, klinik*, operation, op, op termin, ambulanz, notaufnahme, *klinik
doctor: arzt*, *arzt, ärztin, *ärztin, dr, doktor*, hausarzt*, kinderarzt*, frauenarzt*, untersuchung*, vorsorgeuntersuchung*, befund*, mutter kind pass, orthopäd*, internist*, gynäkolog*, urolog*, neurolog*
physio: physio*, osteopath*, ergotherapie*, krankengymnastik, logopäd*, chiropraktiker*
tooth: zahn*, zahnarzt*, *zahnarzt, mundhygiene, kieferorthopäd*, zahnspange*, kfo, wurzelbehandlung
toothbrush: zähne putzen, zahnbürste*, zahnreinigung
pill: apotheke*, medikament*, tabletten*, rezept abholen, rezept, pille
syringe: impf*, *impfung, spritze, zeckenimpfung, grippeimpfung
blood: blutspende*, blutabnahme*, blut*, blutbild, plasmaspende
lungs: lungen*, lunge, lungenfunktion*, lungenarzt, pulmolog*
skin: hautarzt*, hautärztin, hautkontrolle, haut, dermatolog*, muttermal*
therapy: therapie*, *therapie, psycholog*, psychotherapie*, beratungsgespräch, supervision, coaching
eye: augen*, augenarzt*, augenärztin, sehtest
glasses: optiker*, brille*, kontaktlinsen
ear: hno, hörtest*, hörgerät*, ohrenarzt*, ohren*
brain: gehirn*, gedächtnis*, neurologie, mrt, kopf ct, meditationstraining, denksport
bone: röntgen*, knochen*, orthopädie, wirbelsäule
bandage: verband*, erste hilfe*, pflaster, wundversorgung, wundkontrolle
crutch: krücken, gips*, knieoperation, knie op, gipsabnahme
wheelchair: rollstuhl*, pflegeheim, altersheim, seniorenheim, pflegegeld
foot: fußpflege*, pediküre, podolog*, einlagen, fußmassage
inhaler: asthma*, inhalieren, inhalation, allergietest, allergie*
facemask: corona*, covid*, maske tragen, ffp2, schnelltest, pcr test
weight: abnehmen, wiegen, diät*, gewicht, weight watchers, ernährungsberatung
soap: händewaschen, seife*, hygiene*, desinfektion
lipstick: kosmetik*, schminken, make up, schminkkurs, permanent make up
hairdryer: föhn*, haare färben, strähnchen, hochsteckfrisur
massage: massage*, *massage, wellness*, spa
pregnancy: schwanger*, hebamme*, ultraschall*, geburtsvorbereitung*, mutterschutz
babybottle: stillgruppe, krabbelgruppe, babyflasche, tagesmutter*, karenz*
teddy: kindergarten*, kita*, spielgruppe*, kiga, kuscheltier*, krippe eingewöhnung, eingewöhnung
scissors: fris*, haarschnitt, haare schneiden, haare, barbier, barber
nails: nagelstudio, nägel*, maniküre, nagel*, gelnägel
tattoo: tattoo*, tätowier*, piercing*
yoga: yoga*, pilates*, meditation*, qigong, tai chi, stretching
sauna: sauna*, dampfbad, infrarotkabine
paw: tierarzt*, tierärztin, tierklinik*, haustier*, kastration
dog: hund*, hundeschule*, gassi*, welpe*, *hund
cat: katze*, kater, kätzchen, *katze
horse: pferd*, reiten*, reitstunde*, reitkurs, reitunterricht, ponyreiten, pony*, reitstall, voltigieren
cow: kuh, kühe, alm*, almabtrieb, viehscheid, bauernhof*, rinder*
pig: schwein, schweine*, ferkel, sau
sheep: schaf*, lamm, lämmer, schafschur
chicken: huhn, hühner*, henne, hahn, hendl
duck: ente, enten*, entenrennen
rabbit: hase, hasen*, kaninchen*, häschen
hamster: hamster*, meerschweinchen*
bird: vogel*, vögel*, wellensittich*, kanarienvogel
owl: eule*, uhu, eulen*
penguin: pinguin*
lion: löwe*, safari
monkey: affe, affen*, affenberg
giraffe: giraffe*
bear: bär, bären*
fox: fuchs, füchse
hedgehog: igel*
turtle: schildkröte*
snake: schlange, schlangen*, reptilien*
frog: frosch*, frösche, krötenwanderung
butterfly: schmetterling*, raupe*
ladybug: marienkäfer*, käfer*
dolphin: delfin*, delphin*
whale: wal, wale, walbeobachtung
shark: hai, haie
octopus: krake*, oktopus, tintenfisch*
crab: krabbe*, krebs*
deer: reh, rehe, hirsch*, wildpark*, tierpark*, jagd, jäger*
dinosaur: dino*, dinosaurier*, naturkundemuseum, naturhistorisches museum
unicorn: einhorn*
parrot: papagei*
mouse: maus, mäuse*
squirrel: eichhörnchen*
spider: spinne*
snail: schnecke*
aquarium: aquarium*, wasserwechsel, fische füttern, sea life
birdhouse: vogelhaus*, vögel füttern, nistkasten*
petfood: hundefutter, katzenfutter, tierfutter*, füttern, futter*
elephant: zoo*, elefant*, tiergarten
fish: fisch*, fischessen
bee: biene*, imker*, honigernte, wespen*
trampoline: trampolin*
baseball: baseball*, softball
ball: handball*, völkerball*, ballspiel*
swim: schwimm*, baden, strandbad, freibad*, therme, thermenbesuch, thermentag, badetag
pool: pool*, hallenbad*, schwimmbad*, wasserpark, erlebnisbad, aquapark
bike: radtour*, fahrrad*, radfahren, rad service, radservice, mountainbike*, e bike, radrennen, radausflug
run: lauf, laufen, joggen, marathon*, halbmarathon, stundenlauf, *lauf, lauftreff, sport, sporttag*, sportfest*, turnen, *turnen, dreikampf, training, *training, turnier, *turnier, leichtathletik*
skate: eislauf*, eislaufen, schlittschuh*, eisdisco, eislaufplatz
ski: ski, ski*, skifahren, skikurs*, skitag, skiurlaub, schikurs*, schifahren, langlauf*, skirennen
snowboard: snowboard*
soccer: fußball*, *fußball, länderspiel, champions league, bundesliga, em spiel, wm spiel, *fußballturnier
basketball: basketball*
tennis: tennis*
dumbbell: fitness*, fitnessstudio, krafttraining, gym, hanteltraining, crossfit, workout*
golf: golf, golfen, golfplatz, golfturnier, minigolf*
karate: karate*, judo*, taekwondo*, kampfsport*, aikido, selbstverteidigung*, jiu jitsu
ballet: ballett*, tanz*, tanzen, tanzkurs*, tanzstunde*, volkstanz, showtanz, tänzer*, tanzaufführung
horseshoe: hufschmied*, hufeisen, reitturnier*
climbing: klettern*, kletter*, kletterhalle, boulder*, kletterpark
football: american football, super bowl, superbowl, rugby*
hockey: hockey*, eishockey*
bowling: bowling*, bowlen, kegel*
fishing: angeln, fischen, angelschein, fischerprüfung
sled: rodeln, rodel*, schlittenfahren, schlitteln, schlitten
trophy: pokal*, siegerehrung*, meisterschaft*, finale, halbfinale, semifinale, *cup, landesmeisterschaft*, wettkampf*, *wettkampf, wettbewerb*, *wettbewerb
target: schießen, dart, darts*, dartturnier, schützen*, ziel, schießstand
skateboard: skateboard*, skatepark, skaten
volleyball: volleyball*, beachvolleyball*
tabletennis: tischtennis*, ping pong, pingpong
badminton: badminton*, federball*
boxing: boxen, boxtraining, kickboxen, boxkampf
archery: bogenschießen*, bogenparcours
surfing: surfen, surfkurs, windsurfen*, wellenreiten, surf*, stand up paddle
diving: tauchen, tauchkurs*, tauchgang, schnorcheln*, tauchschein
curling: curling*, eisstock*, eisstockschießen
rollerskate: rollschuh*, inlineskat*, inline skaten, rollerdisco
cricket: cricket
billiards: billard*, snooker
medal: medaille*, ehrung*, olympia*, olympische spiele, auszeichnung*
whistle: schiedsrichter*, schiri*, trillerpfeife
stopwatch: zeitmessung, stoppuhr, countdown, bestzeit
finishflag: ziellauf, zieleinlauf, rallye*, seifenkistenrennen
racecar: formel 1, autorennen, rennstrecke, motorsport*, kartfahren, gokart*, kart*
parachute: fallschirm*, paragleiten, gleitschirm*, tandemsprung
hikingboot: wandern*, wanderung*, wandertag*, bergtour*, hüttenwanderung, *wanderung
lifebuoy: rettungsschwimm*, wasserrettung*, bademeister
fencing: fechten*, fechtkurs
cardsgame: kartenspiel*, jassen, jass*, poker*, preisjassen, schnapsen, skat, kartenabend, uno abend
trip: ausflug*, *ausflug, tagesfahrt, exkursion*, klassenfahrt*, projektwoche*, sportwoche*, roadtrip*
plane: flug, flug*, flughafen*, abflug*, *flug, fliegen, rückflug, hinflug
train: zug, bahn, bahnfahrt, zugfahrt*, bahnhof*, öbb, db, sbb, interrail
bus: bus, busfahrt*, reisebus, busreise*, schulbus*
ship: kreuzfahrt*, schifffahrt*, schiff*, fähre*, dampfer*
tent: camping*, zelten*, zeltlager*, campen, zelt*, campingplatz
mountain: berge, berg, gipfel*, bergmesse, alpen*, gebirge, hütte*
beach: strand*, strandurlaub, meer, badeurlaub
bed: hotel*, übernachtung hotel, pension, airbnb, ferienwohnung*, bett*, matratze*, check in, check out
passport: reisepass*, pass, passamt, visum*, personalausweis verlängern, pass abholen
motorbike: motorrad*, moped*, mopedschein, motorradtour, mofa*
charger: ladestation*, e auto*, elektroauto*, wallbox*, ladekarte, laden
tire: reifen*, reifenwechsel, räderwechsel, winterreifen, sommerreifen, räder wechseln
globe: weltreise*, tag der erde, umwelttag, welt*, erdkunde
suitcase: koffer*, kofferpacken, packen, abreise, anreise
tram: straßenbahn*, tram, bim
subway: u bahn, s bahn, ubahn
taxi: taxi*, uber
ambulance: rettung, rettungsdienst*, sanitäter*, rotes kreuz, krankentransport
police: polizei*, anzeige erstatten
firetruck: feuerwehr*, *feuerwehr, feuerwehrübung
tractor: traktor*, landwirtschaft*, heuernte, mähdrescher
excavator: bagger*, aushub, erdarbeiten
crane: kran, baustelle*, richtfest, rohbau, gleichenfeier, firstfeier
helicopter: hubschrauber*, helikopter*
hotairballoon: heißluftballon*, ballonfahrt*
cablecar: seilbahn*, gondel*, bergbahn*, sessellift
scooter: roller*, vespa*, e scooter
camper: wohnmobil*, wohnwagen*, campingbus, camper*
sailboat: segeln, segel*, segelkurs*, bootsfahrt*, boot, bootsschein, regatta
canoe: kanu*, kajak*, rudern, rafting*, ruderboot, paddeln
map: schnitzeljagd*, schatzsuche*, landkarte*, stadtplan, route planen, wanderkarte
compass: orientierungslauf, kompass, geocaching*
signpost: wegweiser, weggabelung, stadtrundgang
lighthouse: leuchtturm*, nordsee*, ostsee*
castle: burg, burgbesichtigung, schloss*, ritterfest*, burgfest, festung
city: stadt, stadtführung*, städtereise*, stadtbummel, innenstadt
factory: fabrik*, werksbesichtigung, betriebsbesichtigung, werksführung
island: insel*, karibik, kanaren, mallorca
volcano: vulkan*, lanzarote
trafficlight: ampel*, fahrschule*, fahrstunde*, verkehrserziehung, fahrprüfung*, führerschein*, theorieprüfung
roadworks: straßensperre*, umleitung, bauarbeiten, straßenbau
parking: parkplatz*, parken, parkhaus, parkschein, parkpickerl
car: toyota, renault, bmw, vw, audi, mercedes, opel, skoda, auto, auto*, auto reparatur, auto service, autoservice, autohaus, pickerl*, tüv, hauptuntersuchung, werkstatt auto, kfz*, probefahrt, autowäsche
cleaning: putzen, putztag, putzfrau, reinigung*, frühjahrsputz, aufräumen, *reinigung, großputz, fensterputzer, müllsammeln
laundry: wäsche*, waschen, waschtag, bügelwäsche, waschmaschine*, wäscherei
tools: handwerker*, montage, werkstatt, ikea*, möbel aufbauen, aufbauen, tischler*, schreiner*, monteur*, bastelwerkstatt
paint: malerarbeiten, maler, ausmalen, streichen, wände streichen, wand streichen
plug: elektriker*, strom, stromablesung, stromabschaltung, stromausfall, steckdose*
tap: installateur*, wasserhahn, rohrbruch, klempner*, sanitär*, wasserabschaltung, wasserzähler*
chimney: rauchfangkehrer*, kaminkehrer*, schornsteinfeger*, kaminfeger*, kamin fegen
truck: umzug, umziehen, übersiedlung, übersiedeln, siedeln, lkw*, spedition, möbellieferung
key: schlüssel*, schlüsselübergabe, wohnungsübergabe, hausübergabe, schlüsseldienst
mower: rasen*, rasenmähen, mähen, mähroboter
watering: gießen, blumen gießen, bewässerung*
radiator: heizung*, heizungswartung, heizkörper*, thermenwartung, kundendienst heizung
parcel: paket*, dhl, päckchen
mail: post, brief, briefe, briefwahl, postamt, einschreiben
sofa: sofa*, couch*, möbel*, möbelhaus, fernsehabend sofa
lamp: lampe*, leuchte*, licht, beleuchtung
idea: idee*, brainstorming, ideen*
window: fenster*, fensterputzen, fenstertausch, rollladen*, jalousie*
door: tür, türen, haustür*, türschloss
bathtub: badezimmer*, badewanne*, badsanierung
shower: dusche*, duschen
toilet: klo*, wc, toilette*
fridge: kühlschrank*, gefrierschrank*, abtauen
oven: backofen*, herd, ofen
toaster: toaster, toast, toasts
dishes: geschirr*, abwasch*, geschirrspüler*, spülmaschine*, spüldienst
vacuum: staubsaug*, saugen
robotvacuum: saugroboter*, roborock, wischroboter
ironing: bügeln, bügeleisen
broom: kehren, kehrwoche*, besen, fegen, stiegenhaus
ladder: leiter, dachrinne*, dachdecker*, dach*, dachboden*
hammer: hammer, heimwerken, bauen, abriss, werkunterricht, werken, renovieren, renovierung*
saw: säge*, holzarbeiten, zimmerer*, holzwerkstatt
drill: bohren, bohrmaschine*, regal montieren
bricks: maurer*, mauer*, hausbau, fassade*, baumeister*, estrich*, fliesen*
shovel: umgraben, spaten*, spatenstich
wheelbarrow: schubkarre*, erde holen, gartenarbeit*, gartenbau
plant: pflanzen, umtopfen, zimmerpflanze*, gärtnerei, pflanzenmarkt, pflanzentausch
cactus: kaktus*, kakteen*
planting: baum pflanzen, bäume*, baumpflege*, obstbaum*, hecke*, heckenschnitt
solar: solar*, photovoltaik*, pv anlage, balkonkraftwerk
battery: batterie*, batterien wechseln, akku*
windmill: windrad*, windmühle*, windpark
oil: heizöl*, öl, öllieferung*, öltank*, ölwechsel, ölbrenner*
gas: gasflasche*, gas, gasableser, gastherme
firewood: brennholz*, holz, holz*, holz machen, holzlieferung, pellets*
fireplace: kamin, kaminabend, kachelofen*, schwedenofen
thermometer: fieber*, temperatur*, hitzefrei
meter: zählerstand*, zählerablesung*, zählertausch, stromzähler*, gaszähler*, ablesung
smokealarm: rauchmelder*, feueralarm*, probealarm, brandschutz*, sirenenprobe
router: internet*, wlan*, router*, glasfaser*, techniker internet
printer: drucker*, drucken, kopieren, 3d druck*, toner
garage: garage*, garagentor, garagenflohmarkt
pizza: pizza*, pizzeria, pizzaessen, italiener
grill: grillen, grill*, barbecue, bbq, grillfest*, grillabend, grillparty
icecream: eis, eis essen, eisdiele*, eisessen, eiscafé
wine: wein, wein*, weinprobe, weinfest*, heuriger, weinverkostung, törggelen, vinothek
burger: burger*, mcdonalds, mcdonald s, burger king
cocktail: cocktail*, aperitif, cocktailbar, apero, sundowner
breakfast: frühstück*, *frühstück, brunch*, weißwurstfrühstück
cookie: kekse*, keks*, plätzchen*, kekse backen, weihnachtsbäckerei, guetzli
beer: bier*, stammtisch*, *hock, hock, frühschoppen*, brauerei*, ausschank, biergarten, oktoberfest*, kneipe*, beisl
coffee: kaffee*, *kaffee, café, kaffeeklatsch, kaffeetrinken
cook: kochen, kochkurs*, backen, backkurs, kochabend, thermomix*
plate: eassa, *eassa, eassa gehen, essen gehen, mittagessen, abendessen, restaurant*, essen, mittag, gasthaus*, gasthof, wirtshaus, dinner, tisch reserviert, tisch reservieren, tisch, tischreservierung, firmenessen
apple: apfel*, äpfel*, apfelernte, obst*
banana: banane*
strawberry: erdbeer*, beeren*
cherry: kirsche*, kirschen*
grapes: weinlese, trauben*, traubenlese, wimmet
lemon: zitrone*, limonade
orange: orange, orangen*, mandarine*
pear: birne*
pineapple: ananas
watermelon: melone*, wassermelone*
avocado: avocado*
tomato: tomate*, paradeiser*
carrot: karotte*, möhre*, rüebli*, gemüse*
corn: mais, maislabyrinth, maiskolben, popcornmais
mushroom: pilze*, schwammerl*, pilz*, schwammerlsuche
salad: salat*, vegan*, vegetarisch*
bread: brot*, bäcker, bäckerei, brotbacken, jause
croissant: croissant*, gipfeli, kipferl
pretzel: breze*, brezel*
sandwich: sandwich*, jausenbrot, butterbrot
hotdog: hotdog*, hot dog*, würstel*, bratwurst*, würstchen*, wurst*
fries: pommes*, imbiss*
taco: taco*, mexikaner, mexikanisch*, burrito*
sushi: sushi*, japaner
noodles: nudeln*, asiate, chinese, chinesisch essen, ramen, wok*, spaghetti*, pasta*
soup: suppe*, eintopf, suppentag
steak: steak*, steakhouse
drumstick: hähnchen*, backhendl*, brathendl, grillhendl, chicken wings
meat: fleisch*, fleischerei, metzger*, schlachten, schlachttag, wildfleisch
cheese: käse*, raclette*, sennerei, käserei, kässpätzle, kässpätzleessen
milk: milch*
tea: tee, teetrinken, teeparty, tee trinken
juice: saft*, smoothie*, mosten, apfelsaft
water: wasser, wasser trinken, wasserkisten, getränke, getränke*
champagne: sekt*, champagner*, sektempfang*, prosecco, umtrunk, anstoßen, neujahrsempfang
whisky: whisky*, whiskey*, gin tasting, schnaps*, rum tasting
donut: donut*, krapfen*, berliner essen, faschingskrapfen
cupcake: cupcake*, muffin*, kuchenverkauf
pie: kuchen*, torte*, strudel*, apfelkuchen
chocolate: schokolade*, schoko*
candy: süßigkeiten*, bonbon*, nikolosackerl
lollipop: lutscher, lolli*, schlecker
popcorn: popcorn*, filmabend*
honey: honig*
jam: marmelade*, marmelade einkochen, einkochen
pancakes: pfannkuchen*, palatschinken*, kaiserschmarrn*
waffle: waffel*
fondue: fondue*
shopping: einkauf*, *einkauf, einkaufen, shopping*, supermarkt*, markt, *markt, wochenmarkt*, bummeln, hofer, spar, lidl, aldi
money: geld*, bank, banktermin, bankberater*, steuer*, steuerberater*, steuererklärung, überweisung, miete*, krypto*, versicherung*, kredit*, finanzamt, crypto, liquidität
salary: gehalt*, lohn*, lohnverhandlung*, gehaltsgespräch*, zahltag, gehaltserhöhung
piggybank: weltspartag*, sparen, sparschwein, sparbuch, bausparer*, taschengeld*
fleamarket: flohmarkt*, *flohmarkt, tauschbörse, basar*, bazar, trödelmarkt, kleidertausch, kinderkleiderbasar
christmas-market: weihnachtsmarkt*, christkindlmarkt*, adventmarkt*, adventsmarkt*, christkindlesmarkt
music: singen, chor*, *chor, chorprobe*, musik*, musikschule*, *musik, singstunde, blasmusik*, ensemble*, orchester*, musikverein, vorspielabend, vorspiel
guitar: gitarre*, gitarrenunterricht, ukulele*, bassunterricht
piano: klavier*, keyboard*, klavierstunde, klavierunterricht, orgel*
drum: schlagzeug*, trommel*, cajon, percussion
violin: geige*, violine*, cello*, geigenunterricht, streichorchester
trumpet: trompete*, posaune*, tuba, horn unterricht, flügelhorn, blockflöte*, flöte*, saxophon*, klarinette*
accordion: akkordeon*, ziehharmonika*, harmonika*, steirische
vinyl: schallplatte*, plattenbörse, dj, dj set
radio: radio*, funk, funkübung
speaker: rave*, technoparty, soundcheck, lautsprecher*, boxen aufbauen
microphone: karaoke*, konzert*, *konzert, open mic, auftritt*, *auftritt, live musik, band*, festival*, open air*
headphones: podcast*, hörbuch*, kopfhörer*, hörspiel
tv: fernseh*, tv, netflix*, serienabend, tatort, songcontest, song contest, eurovision
gamepad: gaming*, zocken, playstation, xbox, nintendo*, lan party, videospiel*, konsole*
dice: spieleabend*, brettspiel*, spielenachmittag*, spieletreff*, würfel*, pen and paper, spiele*
chess: schach*
puzzle: puzzle*, escape room*, escaperoom*, rätsel*, quiz*
kite: drachensteigen, drachen steigen, drachen*
bricksgame: lego*, legoland, duplo
blocks: spielplatz bauklötze, bauklötze, spielzeug*, spielen
robot: robotik*, roboter*, programmierkurs kinder
camera: foto*, fotoshooting*, fotograf*, schulfotograf*, klassenfoto*, shooting
museum: museum*, *museum, ausstellung*, galerie*, vernissage*, kunsthaus
theater: theater*, *theater, aufführung*, *aufführung, musical*, oper, operette, vorstellung, schauspiel*, kleinkunst, premiere*
comedy: comedy*, kabarett*, comedian, poetry slam*, stand up
rehearsal: probe, proben, *probe, generalprobe*, hauptprobe, theaterprobe*
magic: zauber*, zaubershow, zauberer
clown: clown*, kasperl*, kasperletheater, puppentheater
circus: zirkus*, circus*
film: kino*, film*, kinoabend, openairkino, premiere kino
ferriswheel: riesenrad*, kirmes*, kirtag*, prater*, volksfest*, rummel, messepark
rollercoaster: freizeitpark*, achterbahn*, europapark*, europa park, disneyland, vergnügungspark, funworld, skyline park, erlebnispark
carousel: karussell*, ringelspiel
playground: spielplatz*, indoorspielplatz
swing: schaukel*
sandcastle: sandkasten*, sandburg*, sandspielen
picnic: picknick*
comic: comic*, manga*, comic con, cosplay*
knitting: stricken, strickkurs, häkeln, stricktreff, handarbeit*, wolle*
sewing: nähen, nähkurs*, nähmaschine*, schneider*, änderungsschneiderei
pottery: töpfer*, keramik*
palette: malkurs*, malen, basteln*, bastel*, kunst*, zeichnen, zeichenkurs, bildnerische erziehung
painting: bild aufhängen, gemälde*, bilder*, kunstgalerie
discoball: disco*, disko*, clubbing*, club, partynacht, feiern gehen, tanzabend, ausgehen
binoculars: sternwarte besuch, vogelbeobachtung*, fernglas*, aussicht*
balloon: kindergeburtstag deko, luftballon*, einweihung*, einweihungsparty, eröffnung*, *eröffnung
gift: geschenk*, wichteln*, bescherung*, engerl bengerl
ticket: tickets*, ticket*, eintrittskarten, vorverkauf*, karten abholen
opendoor: tag der offenen tür, tag der offenen türe, offene tür, infotag*, schnuppertag*, schnuppern, schnupperlehre
book: buch*, bücherei*, bücher*, lesung*, lesekreis, buchclub, lesen, lernen, nachhilfe*, lesenacht
library: bibliothek*, bücher zurückgeben, bücherregal
exam: schularbeit*, *schularbeit, prüfung*, *prüfung, test, *tests, klausur*, abgabe, referat*, portfolio, matura*, abitur*, klassenarbeit*, sa, vokabeltest, lernzielkontrolle
school: schule, sommerschule, schul*, schulbeginn, schulanfang*, schulschluss, erster schultag, elternsprechtag*, sprechtag*, elternabend*, volksschule*, gymnasium*, einschulung*, schuleinschreibung, elternverein*, suppl*, supplierung*
graduation: abschluss*, abschlussfeier*, sponsion*, promotion*, diplomfeier*, maturafeier, abiball, maturaball, zeugnisverleihung
backpack: schulrucksack, rucksack*, schultasche*, schulsachen*, skiwoche packen, turnsachen
timetable: stundenplan*, dienstplan*, zeitplan*, fahrplan*, frühaufsicht, aufsicht*, *aufsicht, pausenaufsicht
grades: notenkonferenz*, noten*, zeugnis*, notenschluss, notenabgabe, klassenkonferenz*, benotung
blackboard: lehrer*, lehrprobe, vertretung, klassenforum*, schulforum*, klassenvorstand
certificate: zertifikat*, urkunde*, diplom*, bescheinigung*, bewerbung*
subject-math: mathe*, mathematik*, m sa, m schularbeit, m test, m schularbeiten
subject-language: deutsch schularbeit, d sa, e sa, f sa, l sa, englisch*, französisch*, latein*, spanischkurs, sprachkurs*, d schularbeit, e schularbeit, e test, d test, f test, l test, vokabel*, deutschkurs, sprachreise*
subject-biology: biologie*, bio test, bio referat, bu test, biotest
subject-physics: physik*, ph test, physiktest
subject-geography: geografie*, geographie*, gw test, gwk test, geo test, geotest
subject-history: geschichte*, gs test, ge test, gpb test, geschichtetest
flask: chemie*, labor*, ch test, experiment*, chemietest
dna: genetik*, dna, gentest
microscope: forschung*, mikroskop*, wissenschaft*
telescope: astronomie*, sternwarte*, teleskop*, sternschnuppen*, sterne schauen, perseiden
planet: planetarium*, weltraum*, mondfinsternis, sonnenfinsternis
rocket: raketenstart*, projektstart*, launch, go live, kickoff, kick off, release*
calculator: buchhaltung*, budget*, abrechnung*, *abrechnung, kalkulation*, inventur*
ruler: vermessung*, technisches zeichnen, tz*, geometrie*, aufmaß*
folder: ablage, unterlagen*, akten*, ordner*, dokumentation
magnifier: suche*, prüfen, recherche*, fundbüro, inspektion*
chart: quartalszahlen, umsatz*, bericht*, controlling, report*, börse*, aktien*
piechart: statistik*, auswertung*, umfrage*
handshake: vertrag*, verhandlung*, vorstellungsgespräch*, bewerbungsgespräch*, kundentermin*, kunden*, geschäftsessen, unterzeichnung
team: team*, teambuilding*, teamsitzung, betriebsausflug, betriebsversammlung, firmenfeier*, workshop*, generalversammlung*, jahreshauptversammlung, versammlung*, *versammlung
idcard: ausweis*, personalausweis*, id austria, mitgliedsausweis, handysignatur
server: server*, backup*, wartungsfenster
code: programmier*, coding*, hackathon*, sprint*, deploy*, coder dojo, informatik*
laptop: computer*, laptop*, pc, homeoffice*, home office, webinar*, online kurs, edv*, it*
smartphone: handy*, smartphone*, sim karte, handyvertrag, iphone*
tablet: tablet*, ipad*
phone: anruf*, telefon*, call, anrufen, *telefonat, zoom*, videokonferenz*, teams call, telko
megaphone: durchsage, werbung*, marketing*, kampagne*, ankündigung
newspaper: zeitung*, presse*, interview*, magazin*
presentation: präsentation*, präsentieren, vortrag*, vorträge, *vortrag, fortbildung*, seminar*, schulung*, kurs, *kurs, *seminar, konferenz tagung, tagung*, kongress*
briefcase: dienstreise*, geschäftsreise*, büro*, messebesuch, geschäftlich*, firma*
talk: konferenz*, *konferenz, besprechung*, *besprechung, gespräch*, *gespräch, sitzung*, *sitzung, meeting*, *meeting, kel, kel gespräch*, jour fixe, abstimmung, elterngespräch*, diskussion*, forum, beratung*
checklist: todo*, to do, checkliste*, planung*, *planung, vorbereitung*, *vorbereitung, organisieren
note: erinnerung*, notiz*, nicht vergessen, merken, frist*, deadline*, abgabefrist, kündigungsfrist
clock: zeitumstellung*, sommerzeit*, winterzeit*, uhr umstellen, wecker*
repair: reparatur*, reparieren, wartung*, *wartung, service, *service, repair café, kundendienst*
gear: maschinen*, einstellungen, technik*, automatisierung*
welding: schweißen, schweiß*, schweißkurs, schlosser*, metallbau*
milling: fräsen, fräs*, cnc*, drehen, drehbank
jobcenter: ams, arbeitsamt*, jobcenter*, arbeitsagentur, arbeitslos*, arbeitssuche
volunteers: helfer*, helferfest*, ehrenamt*, freiwillige*, arbeitseinsatz, verein*, *verein, gemeinschaftsarbeit
fire: lagerfeuer*, funken*, funkenabbrennen, osterfeuer*, sonnwendfeuer*, sonnwend*, johannisfeuer
scouts: pfadfinder*, jungschar*, jugendlager*, jungscharlager, ferienlager*, sommerlager*, *lager
friends: freunde*, freundin*, freund, freundestreffen, treffen mit, klassentreffen*, jahrgangstreffen, wiedersehen
ladiesnight: mädelsabend*, mädls*, mädelstag, junggesellinnen*, mädelsrunde, frauenabend, frauenrunde, damenabend
demo: demo, demonstration*, streik*, kundgebung*, protest*, warnstreik
ballot: wahl, *wahl, wahltag*, wahlen, landtagswahl*, nationalratswahl*, bundestagswahl*, gemeinderatswahl*, volksabstimmung*
scales: anwalt*, anwältin, notar*, gericht*, rechtsanwalt*, verhandlung gericht, scheidung*, rechtsberatung
testament: testament*, erbschaft*, nachlass*, verlassenschaft*, vorsorgevollmacht, patientenverfügung
document: formular*, antrag*, dokument*, gemeindeamt, bürgeramt, rathaus, amt, behörde*, bezirkshauptmannschaft, bh, anmeldung*, *anmeldung, anmeldeschluss
privacy: datenschutz*, dsgvo*, passwort*, passwörter
shield: sicherheit*, bundesheer, musterung*, stellung bundesheer, zivildienst*, wehrdienst*, bundeswehr*
viewing: besichtigung*, *besichtigung, wohnungsbesichtigung*, hausbesichtigung*, wohnung*, makler*, immobilien*
sportshall: turnhalle*, sporthalle*, turnsaal*, hallentraining, geräteturnen, turnverein
heart: valentinstag*, date, date night, rendezvous, pärchen*, zeit zu zweit
umbrella: schirm*, regenschirm, schlechtwetter*
mom: muttertag*
dad: vatertag*
family: familientag*, familienfest*, familientreffen*, familienfeier*, familie*, verwandt*, familienrat
winter: weihnachtsferien, winterferien*, schneemann*, winterfest*, wintereinbruch, winterbeginn, winter*
snowflake: schnee, schneefall*, frost, erster schnee, schnee*, eiszeit
snowshovel: schneeschaufeln, schneeräum*, schnee schaufeln, winterdienst*, schneeschippen
leaf: herbst*, herbstferien, herbstbeginn, laub*, laub rechen
flower: pfingstferien, frühling*, garten*, blumen*, blumenmarkt, frühjahr*, floristin, florist*, osterglocken
sunflower: sonnenblume*
tulip: tulpe*, frühlingsbeginn, frühlingsanfang, frühlingsfest
rose: rose, rosen, blumenstrauß, rosen*
acorn: eichel*, kastanien*, kastanien sammeln, nüsse*, wald, waldtag*, waldkindergarten, waldspielgruppe
sun: ferien, *ferien, feiertag*, schulfrei, frei, freier tag, sommerbeginn, sommer*, sonnenbaden, brückentag, fenstertag, zeitausgleich, urlaubstag
palm: sommerferien, hauptferien, große ferien, sommerurlaub
sunglasses: sonnenbrille*, sonnencreme*
swimsuit: badehose*, badeanzug*, badesachen*, schwimmsachen, bikini*
flipflops: badeschlapfen, flip flops, flipflops, badeschuhe
mittens: handschuhe*, winterkleidung*, schneeanzug*
rain: regen*, regentag
thunderstorm: gewitter*, unwetter*
rainbow: regenbogen*, pride*, csd, christopher street day
wind: sturm*, wind, föhnsturm, sturmwarnung
cloudy: wetter*, bewölkt
sunrise: sonnenaufgang*, sonnenuntergang*, frühschicht*, sommersonnenwende
moon: übernacht*, schlafen, vollmond*, neumond, nachtdienst*, nachtschicht*, pyjamaparty, *übernachtung, lange nacht*, bettgehzeit
tree: weihnacht*, christtag, heiliger abend, heilig abend, heiligabend, stefanitag, stephanstag, stefanstag, christbaum*, zweiter weihnachtstag, weihnachtsfeier*, *weihnachtsfeier, weihnachten
wreath: advent*, adventkranz*, adventskranz*, erster advent
santa: nikolaus*, nikolo*, weihnachtsmann, klausabend, samichlaus
candycane: zuckerstange*
gingerbread: lebkuchen*
sleigh: pferdeschlitten*, schlittenfahrt*, kutschenfahrt
reindeer: rentier*, rudolph
bells: glocken*, glockenläuten, weihnachtssingen
stocking: nikolausstiefel, nikolostiefel, adventskalender*, adventkalender*
snowglobe: schneekugel*, winterzauber*, winterwunderland
ornament: christbaum schmücken, baum schmücken, weihnachtsdeko*, christbaumkugeln, christbaumschmuck
dove: frieden*, pfingstsonntag, heiliger geist
angel: engel, engel*, krippenspiel*, christkind*, schutzengel*
egg: osterferien, oster*, gründonnerstag, ostermontag, ostersonntag, karsamstag, eier*
easterbasket: osterkorb*, osternest*, ostereiersuche*, eiersuche*, speisenweihe
lantern: laternen*, martinsfest*, laternenfest*, st martin, martinstag, laternenumzug*, sankt martin
pumpkin: halloween*, kürbis*
ghost: geister*, gespenster*, geisterbahn, gespenst
witch: hexe*, hexen*, walpurgis*, hexennacht
bat: fledermaus*, fledermäuse, vampir*, batman*
mask: fasching*, karneval*, fasnacht*, fastnacht*, narren*, kostüm*, maskenball*, faschingsumzug, verkleiden, rosenmontag, faschingsdienstag, guggenmusik, fasnat*
firework: silvester*, neujahr*, feuerwerk*, jahreswechsel
crown: heilige drei könige, dreikönig*, hl drei könige, königs*, sternsinger*, könige
flag: nationalfeiertag*, staatsfeiertag, tag der arbeit, landesfeiertag, unabhängigkeitstag, erster mai, 1 mai
clover: glücks*, st patrick s day, st patricks day, lotto*, tombola*, kleeblatt, lotterie
turkey: thanksgiving*, truthahn*, martinigans*, gansl*
menorah: chanukka*, hanukkah
crescent: ramadan*, zuckerfest*, opferfest*, eid, bayram, fastenbrechen
party: party*, *party, feier, *feier, fest, *fest, fescht, *fescht, geburtstagsparty, fete, *ball, ball, *hock fest
flag-at: österreich*, tirol, linz, kärnten, steiermark
flag-de: deutschland*, tag der deutschen einheit, bayern
flag-ch: schweiz*, zürich, basel, bern, st gallen, bundesfeier
flag-it: italien*, südtirol, gardasee, toskana, sizilien, sardinien, jesolo
flag-fr: frankreich*, elsass, nizza, korsika, bretagne
flag-es: spanien*, madrid, valencia, andalusien, ibiza
flag-pt: portugal*, madeira, algarve, porto
flag-nl: niederlande*, holland*, rotterdam
flag-be: belgien*, antwerpen
flag-lu: luxemburg*
flag-ie: irland*, dublin
flag-gb: england*, großbritannien, vereinigtes königreich
flag-sct: schottland*, edinburgh
flag-dk: dänemark*
flag-se: schweden*, stockholm, midsommar
flag-no: norwegen*, oslo, nordkap
flag-fi: finnland*, helsinki, lappland
flag-is: island, islandreise
flag-ee: estland*, tallinn
flag-lv: lettland*, riga
flag-lt: litauen*, vilnius
flag-pl: polen, warschau, krakau, danzig
flag-cz: tschechien*, brünn
flag-hu: ungarn*, plattensee
flag-ro: rumänien*, bukarest
flag-bg: bulgarien*, sofia reise, goldstrand
flag-gr: griechenland*, kreta, korfu, rhodos
flag-hr: kroatien*, zagreb, istrien, split, dubrovnik
flag-ua: ukraine*, kiew
flag-tr: türkei*, antalya
flag-eu: europatag*, europawahl*, eu wahl, europa
flag-us: usa, amerika*, kalifornien, florida, los angeles
flag-ca: kanada*, toronto
flag-br: brasilien*
flag-ar: argentinien*, buenos aires
flag-jp: japan, japanreise
flag-cn: china, chinareise
flag-in: indien*
flag-th: thailand*, phuket
flag-jm: jamaika*, reggae*
raisedbed: hochbeet*, gemüsebeet*, beet anlegen, beete*
weeds: unkraut*, jäten, unkraut jäten, löwenzahn*
pruning: baumschnitt*, baum schneiden, bäume schneiden, obstbaumschnitt*, obstbäume schneiden, rosen schneiden, rosenschnitt, rebschnitt, sträucher schneiden, strauchschnitt
descale: entkalk*, kaffeemaschine entkalken, wasserkocher entkalken
filter: filter, filterwechsel*, filter wechseln, filter tauschen, filter reinigen, luftfilter*, wasserfilter*, pollenfilter*, lüftungsfilter*
curtains: vorhang, vorhänge*, gardine*, vorhänge waschen, rollo, rollos
carpet: teppich*, teppichreinigung
clothesdonation: altkleider*, kleidersammlung*, kleiderspende*, kleidercontainer*
hazardous: problemstoff*, sondermüll*, schadstoff*, giftmüll*, altöl, problemmüll
fuel: tanken, volltanken, auto tanken, tankstelle*, benzin, diesel
vignette: vignette*, autobahnvignette, maut, mautvignette
rentalcar: mietauto*, mietwagen*, leihwagen*, leihauto*, carsharing
invoice: rechnung*, *rechnung, zahlung fällig
contractend: kündigung*, kündigen, *kündigung, abo kündigen, vertrag kündigen, vertragsende, abo läuft ab, vertrag läuft aus
voucher: gutschein*, *gutschein, gutschein einlösen, rabatt*
warranty: garantie*, *garantie, gewährleistung*
returns: rücksendung*, retoure*, zurückschicken, rückgabefrist, umtausch*
donation: spende, spenden, spendenaktion*, spendenlauf, sammelaktion
blood: blut spenden
colonoscopy: darmspiegelung*, koloskopie*, magenspiegelung*, gastroskopie*, darmkrebsvorsorge
deworming: entwurm*, wurmkur*, wurmtablette*
period: periode, menstruation*, regelblutung, zyklus
fertility: eisprung*, kinderwunsch*, fruchtbare tage, ivf
supportgroup: selbsthilfe*, anonyme alkoholiker, trauergruppe*
eyelashes: wimpern*, lashes, wimpernverlängerung, wimpernlifting
waxing: waxing*, sugaring, enthaarung*, haarentfernung*, epilieren
sunbed: solarium*, sonnenstudio*, sonnenbank
dirndl: dirndl*, tracht*, lederhose*
shoemaker: schuster, schuhmacher*, schuhe reparieren, neue sohlen
padel: padel*, squash*
sup: stand up paddling, stand up paddle*, stand up paddeln, sup, sup tour
wrestling: ringen, ringer*, ringkampf*, wrestling*
canyoning: canyoning*, schluchting*
bungee: bungee*, bungy*
quad: quad, quadtour*, quad fahren
segway: segway*, e scooter tour
krampus: krampus*, perchten*, tuifl*
mosque: moschee*, freitagsgebet*
confession: beichte*, beichtgespräch
ashcross: aschermittwoch*, aschenkreuz
fasting: fasten, fastenzeit*, heilfasten, fastenkur, intervallfasten, fastentag
gravestone: friedhof*, grab, grabpflege*, gräber*, gräbersegnung, grabstein*
bouncycastle: hüpfburg*, springburg*
modelmaking: modellbau*, modelleisenbahn*, modellflug*, modell bauen
drone: drohne*, drohne fliegen, drohnenflug*
diary: tagebuch*
kebab: döner*, dönerstag, kebab*, kebap*, dürüm*, falafel*, gyros*
update: softwareupdate*, software update*, firmware*, systemupdate*, updates
alarmsystem: alarmanlage*, einbruchschutz*
flood: hochwasser*, überschwemmung*
blasting: sprengung*, *sprengung, bombenentschärfung*
swim: *schwimmen
health: kardiolog*, herz ultraschall, belastungs ekg, ekg
dumbbell: zumba*, aerobic*, bauch beine po
lantern: martinsumzug*, martinssingen
cow: alpabtrieb*, viehschau*
motorbike: motocross*, enduro*
briefcase: praktikum*, *praktikum, lehrstelle*, lehrbeginn, ausbildungsbeginn
blackboard: vorlesung*, *vorlesung, uni vorlesung, hörsaal*
graduation: bachelorarbeit*, masterarbeit*, diplomarbeit*
grandma: senioren*
fleamarket: *basar
ring: juwelier*, goldschmied*
ballot: volksbegehren*
cleaning: ausmisten, keller ausmisten, entrümpel*
presentation: infoabend*, informationsabend*
palmsunday: palmsonntag*, palmbuschen*, palmkätzchen, palmweihe
goodfriday: karfreitag*, kreuzweg*
corpuschristi: fronleichnam*
maypole: maibaum*
womensday: weltfrauentag*, frauentag*, internationaler frauentag
aprilfools: aprilscherz*, 1 april, erster april
poppy: volkstrauertag*, heldengedenktag
candle: totensonntag*, ewigkeitssonntag
harvest: erntedank*, erntefest*
lucia: luciafest*, lucia, luzia, luciatag
barbara: barbaratag*, barbarazweig*
goose: martinigansl*, martinsgans*, ganslessen, gansessen, gans, gänse*, martini
starofdavid: pessach*, purim*, rosch ha schana, rosch haschana, jom kippur, sukkot, laubhüttenfest, schawuot, sabbat, schabbat, bar mizwa, bat mizwa
lotus: vesakh*, vesak*, buddha*
diya: diwali*, lichterfest
colorpowder: holi, holi fest
redlantern: chinesisches neujahr, chinesisches neujahrsfest, mondneujahr, frühlingsfest china
kinara: kwanzaa
dove: pfingst*
church: buß und bettag*, bettag, eidgenössischer bettag, reformationstag*, mariä geburt, mariä lichtmess, lichtmess, josefitag, josefstag, josefi, weißer sonntag, herz jesu*, christkönig*, patrozinium*, leopolditag, leopoldi, rupertitag, epiphanie, namenstag*
crescent: aschura*, mevlid*, mawlid*, lailat al qadr
tulip: nouruz*, newroz*, nowruz*
mask: schmutziger donnerstag, gumpiger donnerstag, weiberfastnacht*, altweiber*, unsinniger donnerstag
fire: johannistag*, johannisnacht, sechseläuten
firetruck: florianitag*, floriani
deer: hubertustag*, hubertusmesse
target: knabenschiessen
ferriswheel: kirchweih*, chilbi*, kerwe, kerb, jahrmarkt*
playground: kindertag*, weltkindertag*, tag des kindes
globe: tag der umwelt, umwelttag*, earth day
flag: tag der fahne, bundesfeiertag, landesfeiertag*
champagne: berchtoldstag, bärzelistag
snowflake: eisheilige*
rain: siebenschläfer*
shopping: cyber monday, singles day
flag-ch: näfelser fahrt, genfersee, lausanne, winterthur
flag-us: juneteenth, martin luther king day, presidents day, chicago, miami, boston, hawaii, orlando
flag-de: frankfurt, stuttgart, leipzig, dresden, nürnberg, heidelberg, bremen, düsseldorf, hannover, freiburg, augsburg, regensburg, rothenburg, ulm, trier, lübeck, rostock
flag-at: klagenfurt, villach, wörthersee
flag-fr: marseille, straßburg, lyon, bordeaux, colmar, cannes
flag-it: verona, neapel, turin, bologna, triest, meran, bozen, siena, rimini, lignano, bibione, comer see, amalfi, capri
flag-es: sevilla, granada, malaga, gran canaria
flag-gb: liverpool, manchester, oxford, cambridge
flag-be: brügge, gent
castle: neuschwanstein, schönbrunn, versailles
city: städtetrip*, städteurlaub, bratislava, pressburg, ljubljana, laibach, belgrad, sarajevo, sofia, abu dhabi, hongkong, seoul, mumbai, delhi, vaduz, monaco, tel aviv, johannesburg, melbourne, vancouver, montreal, taipeh, hanoi
city-paris: paris, eiffelturm, louvre
city-london: london, big ben
city-rome: rom, kolosseum, vatikan
city-pisa: pisa, schiefer turm
city-venice: venedig, gondelfahrt venedig, gondola
city-florence: florenz
city-milan: mailand
city-berlin: berlin, brandenburger tor
city-munich: münchen
city-cologne: köln, kölner dom
city-hamburg: hamburg, elbphilharmonie, reeperbahn
city-vienna: wien, stephansdom
city-salzburg: salzburg
city-graz: graz
city-innsbruck: innsbruck, goldenes dachl
city-hallstatt: hallstatt
city-lucerne: luzern
city-zermatt: zermatt, matterhorn
city-geneva: genf
city-amsterdam: amsterdam
city-brussels: brüssel, atomium
city-copenhagen: kopenhagen
city-reykjavik: reykjavik
city-lisbon: lissabon
city-barcelona: barcelona, sagrada familia
city-prague: prag, karlsbrücke
city-budapest: budapest
city-athens: athen, akropolis
city-santorini: santorin, santorini, mykonos
city-istanbul: istanbul
city-moscow: moskau, st petersburg
city-newyork: new york, nyc, manhattan, freiheitsstatue
city-sanfrancisco: san francisco, golden gate
city-lasvegas: las vegas
city-washington: washington
city-seattle: seattle
city-rio: rio de janeiro, rio
city-mexico: mexiko*, mexico city, chichen itza, cancun
city-dubai: dubai
city-cairo: kairo, ägypten*, pyramiden, hurghada, luxor
city-marrakesh: marrakesch, marokko*
city-capetown: kapstadt, südafrika*
city-jerusalem: jerusalem
city-mecca: mekka, hadsch, umrah
city-agra: agra, taj mahal
city-beijing: peking
city-shanghai: shanghai
city-kualalumpur: kuala lumpur, malaysia*
city-singapore: singapur
city-sydney: sydney, australien*, neuseeland*
city-tokyo: tokio, tokyo
city-kyoto: kyoto, osaka
city-bangkok: bangkok
island: bali, malediven, malta, zypern, mauritius
volcano: teneriffa
`,
  weak: `
update: update
water: trinken
bed: ausschlafen
school: *betreuung
parcel: lieferung*, *lieferung, zustellung, liefertermin*
ball: vs, spiel gegen
house: besuch*, *besuch, treffen, haus, zuhause, daheim, hausverwaltung, eigentümer*, miteigentümer*
mom: mama, mami, mutter, mutti
dad: papa, papi, vater, dad
grandma: oma, omi, großmutter, uroma, omas
grandpa: opa, opi, großvater, uropa, opas
family: eltern, kinder, großeltern, geschwister, cousin*, cousine*, tante, onkel
gear: arbeit*, schicht, *schicht, dienst, *dienst, bereitschaft*, arbeiten, job
trip: reise, *reise
palm: urlaub*, *urlaub, betriebsurlaub
doctor: kontrolle, nachkontrolle, kontrolltermin
church: kirche*, messe, gottesdienst*, christi himmelfahrt, himmelfahrt, mariä himmelfahrt, fronleichnam, mariä empfängnis, reformationstag, wallfahrt*, *messe, pfarr*, buß und bettag
shopping: holen, abholen, kaufen, besorgen, abholung
calendar: termin, termine, kalender, datum
baby: baby, babys
paw: tier*
film: serie
school: unterricht, *unterricht, *stunde, klasse, klassen*, hort, betreuung
sofa: ausruhen, entspannen, faulenzen, freizeit
plug: led*
`,
};

return { default: main };
})();
modules['src/words/en.js'] = (() => {
/* English words. Same format as de.js: "word" = whole word, "word*" = beginning, "*word" = end, "*word*" = anywhere. */
const main = {
  strong: `
lotus: buddha s birthday
cake: birthday*, bday, b day
candle: funeral*, memorial service, wake, cremation, day of the dead, all souls day
ring: wedding, wedding reception, engagement party, bachelor party, stag do, marriage*
anniversary: anniversary*, wedding anniversary, jubilee
baby: baby shower*, due date, childbirth, gender reveal
baptism: baptism*, christening*
church: first communion, confirmation ceremony
`,
  normal: `
bin: garbage*, trash*, rubbish*, bin day, bins, bulky waste
bin-paper: paper bin, waste paper, paper recycling, blue bin, cardboard
bin-plastic: plastic, plastics, yellow bin, plastic recycling, packaging
bin-organic: organic waste, compost*, food waste, green bin, garden waste, yard waste, brown bin
bin-waste: general waste, residual waste, black bin, grey bin
bin-glass: glass recycling, bottle bank, glass bin
recycling: recycling*, recycle
health: sick, sick day, sick leave, health check*, checkup, check up, rehab
hospital: hospital*, surgery, clinic, emergency room
doctor: doctor*, doctor s appointment, gp, physician*, pediatrician*, paediatrician*, medical*, gynecologist*, gynaecologist*, urologist, neurologist
physio: physiotherapy*, physical therapy, osteopath*, chiropractor*, occupational therapy, speech therapy
tooth: dentist*, dental*, orthodontist*, braces, root canal
toothbrush: brush teeth, dental hygienist, toothbrush*
pill: pharmacy*, medication*, medicine*, prescription*, pills
syringe: vaccin*, flu shot, injection*, flu jab, booster shot
blood: blood*, blood donation, blood test*, donate blood
lungs: lung*, pulmonolog*, spirometry
skin: dermatolog*, skin check*, mole check
therapy: therapy*, therapist*, counseling*, counselling*, psychologist*, psychiatrist*
eye: eye*, eye exam, eye test, optometrist*, ophthalmolog*
glasses: optician*, glasses, new glasses, contact lenses
ear: hearing test*, hearing aid*, ent, ear*
brain: brain*, mri, memory training
bone: x ray*, xray*, bone*, orthopedic*, orthopaedic*
bandage: first aid*, wound care, bandage*
crutch: crutches, cast removal, plaster cast, knee surgery
wheelchair: wheelchair*, nursing home, care home, retirement home
foot: podiatrist*, pedicure*, foot care, foot massage
inhaler: asthma*, allergy*, allergies, inhaler*
facemask: covid*, corona test, face mask*, pcr test
weight: diet*, weigh in, weight loss, nutritionist*
soap: hand washing, soap*, hygiene*
lipstick: makeup*, beautician*, cosmetic*, beauty salon, make up class
hairdryer: blow dry*, hair color*, hair colour*, highlights
massage: massage*, wellness*, spa, spa day
pregnancy: pregnan*, midwife*, ultrasound*, antenatal*, prenatal*, maternity*
babybottle: breastfeeding*, baby bottle, childminder*, babysitter*, babysitting, nanny
teddy: kindergarten*, daycare*, day care, playgroup*, preschool*, nursery, toddler group
scissors: haircut*, hairdresser*, hair salon, barber*, hair appointment
nails: nail salon, manicure*, nail appointment, nails
tattoo: tattoo*, piercing*
yoga: yoga*, pilates*, meditation*, stretching, tai chi
sauna: sauna*, steam room
paw: vet, vet*, veterinar*, pet, pets, animal clinic
dog: dog, dogs, dog*, puppy*, walk the dog, dog training
cat: cat, cats, kitten*, cat sitter
horse: horse*, riding lesson*, horse riding, pony*, equestrian*
cow: cow, cows, farm*, cattle*
pig: pig, pigs, piglet*, hog roast
sheep: sheep*, lamb*, sheep shearing
chicken: hen, hens, rooster, chicken coop
duck: duck, ducks, rubber duck*
rabbit: rabbit*, bunny*, bunnies
hamster: hamster*, guinea pig*
bird: bird, birds, budgie*, canary
owl: owl, owls, night owls
penguin: penguin*
lion: lion, lions, safari*
monkey: monkey*, ape
giraffe: giraffe*
bear: bear, bears
fox: fox, foxes
hedgehog: hedgehog*
turtle: turtle*, tortoise*
snake: snake*, reptile*
frog: frog, frogs, toad*
butterfly: butterfly*, butterflies, caterpillar*
ladybug: ladybug*, ladybird*, beetle*
dolphin: dolphin*
whale: whale*, whale watching
shark: shark*
octopus: octopus*, squid*
crab: crab, crabs, crabbing
deer: deer, wildlife park, hunting*
dinosaur: dinosaur*, natural history museum, fossil*
unicorn: unicorn*
parrot: parrot*
mouse: mouse, mice
squirrel: squirrel*
spider: spider*
snail: snail*
aquarium: aquarium*, water change, fish tank, feed the fish
birdhouse: birdhouse*, feed the birds, bird feeder, nest box
petfood: pet food, dog food, cat food, feed the cat, feed the dog
elephant: zoo*, elephant*
fish: fish, fish dinner, seafood*
bee: bee, bees, beekeep*, wasp*
trampoline: trampoline*
baseball: baseball*, softball*
ball: handball*, dodgeball*, ball game*
swim: swim, swim*, swimming lesson*, swim meet
pool: pool, pool party, swimming pool, water park, lido
bike: bike, bike*, bicycle*, cycling*, bike ride, mountain biking
run: run, running, jog*, marathon*, half marathon, parkrun, sports day, training, practice, track and field, athletics, gymnastics*, tournament*, triathlon*
skate: ice skating*, ice rink, figure skating
ski: ski, ski*, skiing, ski trip, cross country skiing
snowboard: snowboard*
soccer: soccer*, football match, world cup, premier league, champions league, football practice
basketball: basketball*, nba
tennis: tennis*, wimbledon
dumbbell: gym, fitness*, workout*, weight training, crossfit, personal trainer
golf: golf, golf*, mini golf, minigolf
karate: karate*, judo*, taekwondo*, martial arts, self defense, self defence, aikido, jiu jitsu
ballet: ballet*, dance*, dancing, dance class, dance recital
horseshoe: farrier*, horseshoe*, horse show
climbing: climbing*, bouldering*, rock climbing
football: american football, super bowl, superbowl, rugby*, nfl
hockey: hockey*, ice hockey, nhl
bowling: bowling*
fishing: fishing*, angling
sled: sledding*, sled, tobogganing, toboggan*, sledging
trophy: championship*, trophy*, award*, awards ceremony, competition*, finals, prize giving
target: darts*, shooting range, target*
skateboard: skateboard*, skate park, skatepark
volleyball: volleyball*, beach volleyball
tabletennis: table tennis, ping pong, pingpong
badminton: badminton*
boxing: boxing*, boxing match, kickboxing*
archery: archery*
surfing: surf*, surf lesson, windsurf*
diving: diving*, scuba*, snorkel*, dive course
curling: curling*
rollerskate: roller skat*, rollerskat*, inline skating, roller disco
cricket: cricket*
billiards: billiards*, snooker*, pool billiards
medal: medal*, olympic*, honours, honors
whistle: referee*, umpire*, whistle
stopwatch: time trial, stopwatch, countdown
finishflag: finish line, race day, race, soapbox race
racecar: formula 1, formula one, grand prix, nascar, go kart*, karting, motorsport*
parachute: skydiv*, parachut*, paraglid*
hikingboot: hike, hiking*, hikes, trekking, mountain hike
lifebuoy: lifeguard*, lifesaving*, water rescue
fencing: fencing*
cardsgame: card game*, poker*, bridge club, cards night
trip: day trip*, field trip*, excursion*, outing*, road trip*, school trip*
plane: flight*, airport*, fly to, plane, departure flight
train: train, train ride, train station, railway*, amtrak
bus: bus, bus trip, coach trip, school bus
ship: cruise*, ferry*, ship, boat tour
tent: camping*, campsite*, campground*, tent
mountain: mountains, mountain, mountain*, summit hike, alps
beach: beach*, seaside, ocean
bed: hotel*, airbnb, hostel*, check in, check out, bed and breakfast, mattress*
passport: passport*, visa, visa appointment
motorbike: motorbike*, motorcycle*, moped*
charger: charging station, electric car, ev charging, wallbox*
tire: tire*, tyre*, winter tires, winter tyres
globe: world trip, globe*
suitcase: packing, pack bags, suitcase*, luggage*
tram: tram*, streetcar*
subway: subway*, underground, metro
taxi: taxi*, cab, uber
ambulance: ambulance*, paramedic*, red cross
police: police*
firetruck: fire department, fire brigade, firefighter*, fire truck, fire engine
tractor: tractor*, agricultur*
excavator: excavator*, digger*, excavation
crane: construction site, crane, topping out ceremony, construction*
helicopter: helicopter*
hotairballoon: hot air balloon*, balloon ride
cablecar: cable car*, gondola*, chairlift
scooter: scooter*, vespa*
camper: camper van*, campervan*, motorhome*, rv trip, caravan*
sailboat: sailing*, sail*, yacht*, regatta*
canoe: canoe*, kayak*, rowing*, rafting*
map: treasure hunt*, scavenger hunt*, road map, map
compass: orienteering*, compass, geocaching*
signpost: crossroads, signpost*, walking tour
lighthouse: lighthouse*
castle: castle*, palace*, renaissance fair*, medieval*
city: city*, city trip, city break, sightseeing*, downtown
factory: factory*, plant tour
island: island*, caribbean, hawaii*
volcano: volcano*
trafficlight: driving lesson*, driving test*, driver s license, driving licence, driving school, dmv
roadworks: roadworks, road works, road closed, road closure, detour
parking: parking*, car park
car: car, car*, car repair, car maintenance, car service, oil change, mot test, car wash, test drive
cleaning: clean*, spring cleaning, house cleaning, cleaner, tidy up, housekeeping
laundry: laundry*, washing machine, washing, dry cleaning
tools: handyman*, furniture assembly, workshop tools, tools, carpenter*, joiner, diy, ikea*
paint: painter, paint, paint walls, painting the house, decorating
plug: electrician*, power outage, electricity*
tap: plumber*, plumbing*, water leak, faucet*
chimney: chimney*, chimney sweep
truck: moving, moving day, move house, movers, removal van, truck
key: key*, key handover, locksmith*, move in
mower: mow*, lawn*, mow the lawn
watering: water plants, watering*, water the plants, irrigation*
radiator: heating*, boiler*, radiator*, furnace*
parcel: parcel*, package*, courier
mail: mail, post office, letter*, postal*
sofa: couch, sofa*, furniture*
lamp: lamp*, light bulb*, lighting
idea: idea*, brainstorm*
window: window*, window cleaning, window cleaner, blinds
door: door, front door
bathtub: bathroom*, bathtub*, bath time
shower: shower*
toilet: toilet*
fridge: fridge*, freezer*, refrigerator*
oven: oven*, stove*
toaster: toaster, toast
dishes: dishes, dishwasher*, washing up
vacuum: vacuum*, hoover*
robotvacuum: robot vacuum*, roomba*, roborock
ironing: ironing*, iron shirts
broom: sweep*, broom*
ladder: ladder*, gutter*, roof*, attic
hammer: hammer*, renovat*, remodel*, carpentry
saw: sawing, saw wood, woodwork*, sawmill
drill: drill*, drilling, put up shelves
bricks: bricklay*, brick*, house building, tiler*, masonry
shovel: digging, groundbreaking*, shovel*
wheelbarrow: wheelbarrow*, yard work, landscaping*
plant: repot*, houseplant*, plants, garden center, garden centre, plant sale
cactus: cactus*, cacti, succulent*
planting: plant tree*, tree planting, arbor day, tree surgeon, trim hedge*, hedge*, orchard*
solar: solar*, solar panels, photovoltaic*
battery: battery*, batteries, change batteries
windmill: windmill*, wind turbine*, wind farm
oil: heating oil, oil delivery, oil tank, oil
gas: gas bottle*, propane*, gas engineer, gas
firewood: firewood*, chop wood, wood pellets
fireplace: fireplace*, wood stove
thermometer: fever*, temperature*, heatwave, heat wave
meter: meter reading*, read meter*, smart meter
smokealarm: smoke alarm*, smoke detector*, fire drill*, fire alarm*
router: internet*, wifi*, broadband*, router*
printer: printer*, print*, 3d print*, toner
garage: garage*, garage door
pizza: pizza*, pizzeria
grill: bbq*, barbecue*, grill*, cookout*, braai
icecream: ice cream*, gelato
wine: wine*, wine tasting, vineyard*, winery
burger: burger*, mcdonald*, hamburger*
cocktail: cocktail*, happy hour, drinks with, drinks
breakfast: breakfast*, brunch*
cookie: cookie*, biscuit*, cookie exchange, bake cookies
beer: beer*, pub*, brewery*, oktoberfest*, beer garden, pub quiz
coffee: coffee*, coffee with, cafe
cook: cook, cooking*, cooking class, baking*, meal prep
plate: dinner*, lunch*, restaurant*, table booked, table reservation, supper, eat out, potluck
apple: apple*, apple picking, fruit*
banana: banana*
strawberry: strawberr*, berry picking
cherry: cherry*, cherries, cherry blossom*
grapes: grape*, grape harvest
lemon: lemon, lemons, lemonade, lemonade stand
orange: oranges, orange juice, tangerine*
pear: pear, pears
pineapple: pineapple*
watermelon: watermelon*, melon*
avocado: avocado*, guacamole
tomato: tomato*
carrot: carrot*, vegetable*
corn: corn, corn maze, sweetcorn
mushroom: mushroom*
salad: salad*, vegan*, vegetarian*
bread: bread*, bakery*, sourdough*
croissant: croissant*, pastries
pretzel: pretzel*
sandwich: sandwich*, packed lunch
hotdog: hotdog*, hot dog*, sausage*
fries: fries, french fries, fish and chips, fast food
taco: taco*, mexican food, burrito*, cinco de mayo
sushi: sushi*
noodles: noodle*, ramen*, chinese food, pasta*, spaghetti*, takeout
soup: soup*, stew
steak: steak*, steakhouse
drumstick: fried chicken, chicken wings, roast chicken, chicken
meat: meat*, butcher*
cheese: cheese*, raclette*
milk: milk*
tea: tea, tea party, afternoon tea, high tea
juice: juice*, smoothie*
water: water, drink water, water delivery
champagne: champagne*, prosecco*, toast to, reception drinks, new year s reception
whisky: whisky*, whiskey*, gin tasting, bourbon*
donut: donut*, doughnut*
cupcake: cupcake*, muffin*, bake sale
pie: pie, pies, pie*, cake sale, pi day
chocolate: chocolate*
candy: candy*, sweets
lollipop: lollipop*
popcorn: popcorn*, movie night*
honey: honey*
jam: jam making, make jam, jam
pancakes: pancake*, shrove tuesday
waffle: waffle*
fondue: fondue*
shopping: shopping*, grocer*, groceries, supermarket*, market, farmers market, black friday, mall
money: bank, bank*, tax*, tax return, accountant*, insurance*, mortgage*, rent due, pay rent, crypto*, loan*
salary: salary*, payday, pay day, wage*, pay rise, payroll
piggybank: savings*, piggy bank, pocket money, allowance
fleamarket: flea market*, yard sale*, garage sale*, car boot sale, jumble sale, thrift*
christmas-market: christmas market*, christmas fair
music: music*, choir*, singing*, orchestra*, band practice, recital*, ensemble
guitar: guitar*, ukulele*, bass lesson
piano: piano*, keyboard lesson, organ lesson
drum: drum, drums, drum*, drum lesson
violin: violin*, cello*, fiddle, viola
trumpet: trumpet*, trombone*, brass band, saxophone*, clarinet*, flute*, recorder lesson
accordion: accordion*
vinyl: vinyl*, record store day, dj, dj set
radio: radio*, ham radio
speaker: rave*, sound check, soundcheck, loudspeaker*
microphone: karaoke*, concert*, gig, gigs, open mic*, live music, festival*
headphones: podcast*, audiobook*, headphones
tv: tv, television*, netflix*, series finale, eurovision*
gamepad: gaming*, video game*, playstation, xbox, nintendo*, lan party, esports
dice: board game*, game night*, games night, dungeons and dragons, d d, d and d
chess: chess*
puzzle: puzzle*, escape room*, quiz night, quiz*, trivia night
kite: kite*, fly a kite
bricksgame: lego*, legoland
blocks: playdate*, play date*, toys, toy, toy store
robot: robot, robots, robotics*
camera: photo*, photo shoot*, photographer*, picture day, photography*
museum: museum*, exhibition*, gallery*, exhibit*
theater: theater*, theatre*, musical, musicals, opera*, school play, broadway, drama club
comedy: comedy*, stand up comedy, comedian*, improv*, poetry slam
rehearsal: rehearsal*, dress rehearsal
magic: magic*, magician*
clown: clown*, puppet show
circus: circus*
film: movie*, cinema*, film*
ferriswheel: ferris wheel*, funfair*, county fair, state fair, fairground*, carnival rides
rollercoaster: theme park*, roller coaster*, rollercoaster*, amusement park*, disney*
carousel: carousel*, merry go round
playground: playground*, soft play
swing: swing, swings
sandcastle: sandcastle*, sandbox, sandpit
picnic: picnic*
comic: comic con*, comic*, manga*, cosplay*
knitting: knit*, crochet*, needlework
sewing: sewing*, tailor*, quilting*, alterations
pottery: pottery*, ceramics*
palette: art class*, painting class, drawing class, crafts, craft*, paint and sip
painting: paintings, hang pictures, art gallery, art show
discoball: disco*, clubbing*, night out, nightclub*
binoculars: birdwatch*, bird watching, birding, binoculars
balloon: balloon*, housewarming*, grand opening*, opening ceremony
gift: gift*, present, presents, secret santa*
ticket: ticket*, tickets on sale, presale
opendoor: open day*, open house*, taster day
book: book*, book club*, reading*, study*, studying, homework*, tutoring*, tutor
library: library*, return books
exam: exam*, test, tests, midterm*, finals week, assignment*, sat test, quiz at school
school: school*, back to school, first day of school, last day of school, parents evening, parent teacher*, pta
graduation: graduat*, commencement*, prom, prom night
backpack: backpack*, school supplies, gym bag
timetable: timetable*, schedule, shift plan, duty roster
grades: report card*, grade, grades, grading*
blackboard: teacher*, substitute teacher, chalkboard
certificate: certificate*, certification*, diploma*, job application
subject-math: math*, maths*, algebra*, calculus*
subject-language: language class*, language course*, english class, english test, spanish class, french class, german class, spelling bee, latin*, vocabulary*
subject-biology: biology*
subject-physics: physics*
subject-geography: geography*
subject-history: history*
flask: chemistry*, science fair, lab, laborator*, science class, experiment*
dna: genetic*, dna*
microscope: research*, microscope*
telescope: astronomy*, stargazing*, telescope*, meteor shower*, observatory*
planet: planetarium*, space*, eclipse*, lunar eclipse, solar eclipse
rocket: launch*, go live, kickoff, kick off, release*, product launch
calculator: accounting*, budget*, bookkeeping*, expense*, inventory
ruler: measurement*, survey appointment, geometry*, land survey
folder: paperwork*, filing, files
magnifier: inspection*, audit*, search*, investigat*
chart: quarterly*, sales report, report*, kpi*, stock market
piechart: statistic*, analytics*, survey*
handshake: interview*, job interview, negotiation*, contract*, client*, customer*, sign contract
team: team, team*, team building, offsite, company party, workshop*, all hands, annual general meeting, agm, assembly, committee*, staff*
idcard: id card*, badge*, membership card, identity card
server: server*, backup*, maintenance window
code: coding*, hackathon*, code review, sprint*, deploy*, programming*
laptop: computer*, laptop*, webinar*, home office, wfh, working from home, online course*, it support
smartphone: smartphone*, cell phone*, mobile phone*, iphone*, new phone
tablet: tablet*, ipad*
phone: call, phone call*, phone*, calls, zoom*, video call*, conference call*
megaphone: announcement*, marketing*, campaign*, advert*
newspaper: newspaper*, press conference*, press*, magazine*, journalist
presentation: presentation*, lecture*, seminar*, training course, conference talk, keynote*, workshop talk, congress
briefcase: business trip*, office*, business*, trade fair*
talk: meeting*, conference*, one on one, 1 on 1, 1 1, standup, stand up, discussion*, consultation*, appointment with, appraisal
checklist: to do*, todo*, checklist*, planning*, prepare*, preparation*, errands
note: reminder*, remind*, deadline*, note*, due, don t forget
clock: daylight saving*, clocks go back, clocks go forward, alarm*, clock change
repair: repair*, fix, maintenance*, servicing, mechanic
gear: machine*, engineering*, settings, automation*
welding: weld*, metalwork*
milling: milling*, cnc*, lathe*
jobcenter: job center*, job centre*, unemployment*, job fair*, employment office
volunteers: volunteer*, charity*, community service, fundraiser*, club meeting
fire: campfire*, bonfire*, guy fawkes*
scouts: scout*, scouts, scout camp, summer camp*, boy scouts, girl scouts
friends: friends*, friend, class reunion*, reunion*, hang out, catch up
ladiesnight: ladies night*, girls night*, hen party, hen do, bachelorette*
demo: protest*, rally*, strike*, demonstration*, march for
ballot: election*, vote*, voting*, polling*, referendum*
scales: lawyer*, court*, attorney*, solicitor*, notary*, jury duty, legal*, divorce*
testament: last will*, inheritance*, probate*, write will, estate planning
document: document*, form*, city hall, town hall, registration*, sign up, application deadline
privacy: privacy*, gdpr*, password*, cyber security
shield: security*, military*, army*
viewing: house viewing*, flat viewing*, viewing*, apartment*, real estate*, realtor*, estate agent*
sportshall: sports hall, gymnasium, pe class, indoor practice
heart: valentine*, date, date night*, romantic*
umbrella: umbrella*
mom: mother s day, mothers day
dad: father s day, fathers day
family: family*, family reunion, relatives
winter: winter*, snowman, first day of winter
snowflake: snow, snow*, frost, frosty
snowshovel: shovel snow, snow removal, clear snow, snow shovel*
leaf: autumn*, fall break, rake leaves, first day of fall
flower: flower*, florist*, garden*, gardening
sunflower: sunflower*, harvest festival
tulip: tulip*, spring break, first day of spring, springtime
rose: rose, roses, bouquet*
acorn: acorn*, chestnut*, forest*, woods
sun: summer*, bank holiday*, public holiday*, day off, sunny, no school, first day of summer
palm: summer vacation*, summer holiday*
sunglasses: sunglasses*, sunscreen*
swimsuit: swimsuit*, swimwear, bikini*, swimming trunks
flipflops: flip flop*, flipflops
mittens: mittens, gloves, winter clothes
rain: rain, rain*, rainy
thunderstorm: thunder*, storm warning, thunderstorm*
rainbow: rainbow*, pride*, pride parade
wind: wind, windy, storm*, hurricane*, tornado*
cloudy: weather*, cloudy, cloud*
sunrise: sunrise*, sunset*, early shift, solstice*
moon: sleepover*, full moon, night shift*, new moon, bedtime*, slumber party, sleep*
tree: christmas*, xmas, boxing day, christmas eve, christmas party, christmas tree
wreath: advent, advent*, wreath*
santa: santa*, st nicholas*, father christmas
candycane: candy cane*
gingerbread: gingerbread*
sleigh: sleigh*, sleigh ride*
reindeer: reindeer*
bells: bells, bell*, carol singing, carols
stocking: stocking*, advent calendar*
snowglobe: snow globe*, winter wonderland
ornament: ornament*, decorate tree, decorate the tree, trim the tree
dove: peace*, pentecost*, whit monday, dove, doves
angel: angel*, nativity play, nativity*
egg: easter*, good friday, egg*, maundy thursday
easterbasket: easter basket*, egg hunt*, easter egg hunt
lantern: lantern*, st martin s day
pumpkin: halloween*, pumpkin*, trick or treat*
ghost: ghost*, haunted*
witch: witch*, walpurgis*
bat: bats, bat night, vampire*, batman*
mask: carnival*, mardi gras, costume*, masquerade*, fancy dress
firework: new year*, new years eve, new year s eve, fireworks*, fourth of july, 4th of july, diwali
crown: epiphany*, three kings*, coronation*
flag: national day*, independence day, labor day, labour day, flag day
clover: st patrick*, lottery*, raffle*, lucky*
turkey: thanksgiving*, turkey dinner, friendsgiving
menorah: hanukkah*, chanukah*, menorah
crescent: ramadan*, eid*, iftar*
party: party*, *party, celebration*, celebrate, ball, farewell*, gala*
flag-at: austria*
flag-de: germany*
flag-ch: switzerland*, zurich, basel, bern
flag-it: italy*, tuscany, sicily, sardinia
flag-fr: france*, provence, bastille day
flag-es: spain*, madrid, ibiza
flag-pt: portugal*, porto, algarve
flag-nl: netherlands*, holland*
flag-be: belgium*
flag-lu: luxembourg*
flag-ie: ireland*, dublin
flag-gb: england*, united kingdom, great britain, uk trip, uk
flag-sct: scotland*, edinburgh, glasgow, burns night
flag-dk: denmark*
flag-se: sweden*, stockholm, midsummer
flag-no: norway*, oslo
flag-fi: finland*, helsinki, lapland
flag-is: iceland*
flag-ee: estonia*, tallinn
flag-lv: latvia*, riga
flag-lt: lithuania*, vilnius
flag-pl: poland*, warsaw, krakow
flag-cz: czech*
flag-hu: hungary*
flag-ro: romania*, bucharest
flag-bg: bulgaria*, sofia trip
flag-gr: greece*, crete, corfu
flag-hr: croatia*, zagreb, dubrovnik
flag-ua: ukraine*, kyiv
flag-tr: turkey trip, antalya, türkiye
flag-eu: europe*, european union, europe day
flag-us: usa, new york, america*, california, florida, los angeles, united states
flag-ca: canada*, toronto
flag-br: brazil*
flag-ar: argentina*, buenos aires
flag-jp: japan*
flag-cn: china, china trip
flag-in: india, india trip
flag-th: thailand*, phuket
flag-jm: jamaica*, reggae*
raisedbed: raised bed*, vegetable bed*, garden bed*
weeds: weeding, weeds, pull weeds
pruning: prune, pruning*, prune trees, prune roses, trim tree*, tree trimming
descale: descal*, descale coffee machine, descale kettle
filter: filter, filters, change filter*, filter change*, replace filter*, air filter*, water filter*
curtains: curtains, hang curtains
carpet: carpet*, rug, rugs, carpet cleaning
clothesdonation: clothes donation*, donate clothes, clothing drive*, old clothes
hazardous: hazardous waste*, household chemicals, toxic waste
fuel: refuel*, fuel, gas station, petrol*, fill up the car, get gas
vignette: vignette*, toll, toll sticker, road toll
rentalcar: rental car*, car rental*, rent a car, hire car*, car hire
invoice: invoice*, bill, bills, *bills, electricity bill, phone bill, pay bill*
contractend: cancel subscription*, cancel contract, cancel membership, contract ends, contract end, subscription ends, notice period
voucher: voucher*, gift card*, coupon*, gift voucher*
warranty: warranty*, warranty expires, guarantee*
returns: return package, return parcel, return order, returns, return deadline, send back
donation: donation*, donate, fundraising*
blood: donating blood
colonoscopy: colonoscop*, endoscop*, gastroscop*
deworming: deworm*, worming, flea and worm treatment
period: period, menstrua*, period starts, period due
fertility: ovulation*, fertility*, fertile window, ivf
supportgroup: support group*, alcoholics anonymous, grief group
eyelashes: eyelash*, lashes, lash lift, lash extensions, lash appointment
waxing: waxing*, sugaring, hair removal, bikini wax
sunbed: tanning*, sunbed*, solarium*, spray tan
dirndl: dirndl*, lederhosen, folk costume
shoemaker: shoemaker*, cobbler*, shoe repair*
padel: padel*, squash
sup: stand up paddl*, paddleboard*, paddle board*, sup
wrestling: wrestl*
canyoning: canyoning*, canyoneering
bungee: bungee*, bungy*
quad: quad bike*, quad biking, atv, quad tour
segway: segway*
krampus: krampus*
mosque: mosque*, friday prayer*, jumuah
confession: confession, go to confession
ashcross: ash wednesday
fasting: fasting*, fast day, intermittent fasting
gravestone: cemetery*, graveyard*, grave, visit grave, headstone*
bouncycastle: bouncy castle*, bounce house*, inflatable castle
modelmaking: model building, model railway, model train*, model kit*, scale model*
drone: drone, drones, drone flight*, fly drone, fly the drone
diary: diary, journaling, write journal
kebab: kebab*, doner*, gyros, shawarma*, falafel*
update: software update*, system update*, firmware*, updates
alarmsystem: alarm system*, burglar alarm*, security system*
flood: flood*, flooding
blasting: blasting, demolition*, controlled explosion
health: cardiolog*, ecg, ekg
dumbbell: zumba*, aerobics
motorbike: motocross*, enduro*
briefcase: internship*, apprenticeship*
blackboard: university lecture
graduation: bachelor thesis, master thesis, thesis*
grandma: senior citizens*, seniors
ring: jeweler*, jeweller*
cleaning: declutter*, clear out*
presentation: info evening*, information evening*
palmsunday: palm sunday
goodfriday: good friday*, stations of the cross
corpuschristi: corpus christi
maypole: maypole*, may day
womensday: women s day, womens day, international women s day
aprilfools: april fool*, april 1st, 1st of april
poppy: remembrance*, veterans day, memorial day, armistice day, anzac day, poppy day
candle: all saints day, all saints
harvest: harvest festival*, harvest*
lucia: st lucia*, saint lucy*, lucia day
goose: goose*, geese
starofdavid: passover*, purim, rosh hashanah, yom kippur, sukkot, shavuot, shabbat, seder, bar mitzvah*, bat mitzvah*
lotus: vesak*, buddha*
diya: diwali*, deepavali*
colorpowder: holi, holi festival
redlantern: chinese new year, lunar new year, mid autumn festival
kinara: kwanzaa
crown: king s day, kings day, three kings
church: candlemas*, reformation day, all souls
crescent: ashura*, mawlid*, laylat al qadr
tulip: nowruz*
fasting: lent
fire: st john s eve
playground: children s day
globe: earth day, environment day
shopping: cyber monday, singles day
robot: star wars day, may the 4th
flag-us: juneteenth, martin luther king*, mlk day, presidents day, columbus day, chicago, miami, boston, hawaii, orlando
flag-gb: liverpool, manchester, oxford, cambridge
flag-de: frankfurt, dresden, stuttgart, nuremberg, heidelberg
flag-it: verona, naples, turin, bologna, amalfi
flag-fr: marseille, strasbourg, lyon, bordeaux
flag-es: seville, granada, malaga
flag-be: bruges, ghent
castle: neuschwanstein, versailles
city: city trip*, city break*, bratislava, ljubljana, belgrade, sarajevo, sofia, abu dhabi, hong kong, seoul, mumbai, delhi, vaduz, monaco, tel aviv, melbourne, vancouver, montreal
city-paris: paris, eiffel tower
city-london: london*, big ben
city-rome: rome, colosseum, vatican
city-pisa: pisa, leaning tower
city-venice: venice
city-florence: florence
city-milan: milan
city-berlin: berlin
city-munich: munich
city-cologne: cologne
city-hamburg: hamburg
city-vienna: vienna
city-salzburg: salzburg
city-graz: graz
city-innsbruck: innsbruck
city-hallstatt: hallstatt
city-lucerne: lucerne
city-zermatt: zermatt, matterhorn
city-geneva: geneva
city-amsterdam: amsterdam
city-brussels: brussels
city-copenhagen: copenhagen
city-reykjavik: reykjavik
city-lisbon: lisbon
city-barcelona: barcelona
city-prague: prague
city-budapest: budapest
city-athens: athens, acropolis
city-santorini: santorini, mykonos
city-istanbul: istanbul
city-moscow: moscow, st petersburg
city-newyork: new york*, nyc, manhattan, statue of liberty
city-sanfrancisco: san francisco, golden gate
city-lasvegas: las vegas, vegas
city-washington: washington
city-seattle: seattle
city-rio: rio de janeiro, rio
city-mexico: mexico*, cancun
city-dubai: dubai
city-cairo: cairo, egypt*, pyramids
city-marrakesh: marrakesh, marrakech, morocco*
city-capetown: cape town, south africa*
city-jerusalem: jerusalem
city-mecca: mecca, hajj, umrah
city-agra: agra, taj mahal
city-beijing: beijing, great wall
city-shanghai: shanghai
city-kualalumpur: kuala lumpur, malaysia*
city-singapore: singapore
city-sydney: sydney, australia*, new zealand*
city-tokyo: tokyo
city-kyoto: kyoto, osaka
city-bangkok: bangkok
island: bali, maldives, malta, cyprus, mauritius
barbara: st barbara*, saint barbara*
soccer: soccer practice, soccer training
basketball: basketball practice
volleyball: volleyball practice
baseball: baseball practice
tennis: tennis practice, tennis training
swim: swim practice
hockey: hockey practice
music: choir practice
piano: piano practice
guitar: guitar practice
violin: violin practice
drum: drum practice
`,
  weak: `
update: update
bed: sleep in, lie in
parcel: delivery*, deliveries
house: visit*, home, visitors, guests, house, homeowners association, landlord*
mom: mom, mum, mother, mommy, mummy
dad: dad, father, daddy
grandma: grandma, grandmother, granny, nana
grandpa: grandpa, grandfather, granddad, grandad
family: parents, kids, children, grandparents, cousin*, aunt, uncle, siblings
gear: work, shift, job, on call, working
trip: trip, trips
palm: vacation*, holiday, holidays, travel*, pto, annual leave
doctor: check, follow up
church: church*, mass, sunday service, ascension day, pilgrimage*, worship, bible study
shopping: buy, pick up, collect
calendar: appointment, event, calendar, save the date
baby: baby, babies
paw: animal*
presentation: course, courses, class
school: lesson, lessons, after school care, semester
sofa: relax*, chill, rest day
`,
};

return { default: main };
})();
modules['src/words/emoji.js'] = (() => {
/* Emoji in a title decide first. National flags are not listed, they are read from their two letters. */
const main = {
  cake: '🎂', party: '🥳🎉', candle: '🖤⚰', ring: '💍💒', heart: '❤💕💖💘', baby: '👶', tree: '🎄', santa: '🎅🤶', egg: '🥚🐣', pumpkin: '🎃', firework: '🎆🎇',
  gift: '🎁', balloon: '🎈', graduation: '🎓', tooth: '🦷', hospital: '🏥', doctor: '👨‍⚕👩‍⚕🩺', pill: '💊', syringe: '💉', scissors: '💇✂', nails: '💅', massage: '💆', yoga: '🧘',
  plane: '✈🛫🛬', train: '🚆🚂🚄', bus: '🚌', car: '🚗🚙', ship: '🚢⛴', beach: '🏖🏝', palm: '🌴', tent: '⛺🏕', mountain: '⛰🏔', bed: '🛏🏨', suitcase: '🧳',
  soccer: '⚽', basketball: '🏀', football: '🏈🏉', baseball: '⚾', tennis: '🎾', volleyball: '🏐', dumbbell: '🏋', run: '🏃', swim: '🏊', bike: '🚴🚲', ski: '⛷🎿', snowboard: '🏂', skate: '⛸',
  sled: '🛷', golf: '⛳', climbing: '🧗', hikingboot: '🥾', trophy: '🏆', bowling: '🎳', fishing: '🎣', horse: '🐴🐎🏇', dog: '🐶🐕', cat: '🐱🐈', paw: '🐾',
  pizza: '🍕', burger: '🍔', grill: '🍖', icecream: '🍦🍨', beer: '🍺🍻', wine: '🍷', champagne: '🍾🥂', cocktail: '🍹🍸', coffee: '☕', plate: '🍽', cookie: '🍪', cook: '👨‍🍳👩‍🍳🍳', sushi: '🍣',
  music: '🎵🎶', microphone: '🎤', guitar: '🎸', piano: '🎹', drum: '🥁', violin: '🎻', trumpet: '🎺', theater: '🎭', film: '🎬🎥', gamepad: '🎮', dice: '🎲', circus: '🎪', ferriswheel: '🎡',
  rollercoaster: '🎢', palette: '🎨', camera: '📷📸', ticket: '🎫🎟', book: '📚📖', exam: '📝', school: '🏫', laptop: '💻', phone: '📞☎', smartphone: '📱', talk: '💬', money: '💰💶💵', shopping: '🛒🛍',
  bin: '🗑', recycling: '♻', cleaning: '🧹🧽', laundry: '🧺', tools: '🛠🔨', repair: '🔧', key: '🔑', parcel: '📦', mail: '✉📬', truck: '🚚', house: '🏠🏡', garage: '🅿',
  sun: '☀🌞', rain: '🌧', snowflake: '❄', winter: '⛄☃', rainbow: '🌈', moon: '🌙🌕', thunderstorm: '⛈', flower: '🌸🌼💐', tulip: '🌷', rose: '🌹', sunflower: '🌻', leaf: '🍂🍁', clover: '🍀',
  church: '⛪', rocket: '🚀', fire: '🔥', umbrella: '☔☂', police: '🚓', firetruck: '🚒', ambulance: '🚑', ballot: '🗳', scales: '⚖', idea: '💡', clock: '⏰',
  gravestone: '🪦', fuel: '⛽', mosque: '🕌', kebab: '🥙', krampus: '👹', wrestling: '🤼', invoice: '🧾', blasting: '🧨💣',
  'city-newyork': '🗽', 'city-tokyo': '🗼', 'city-sanfrancisco': '🌉', 'city-mecca': '🕋', 'city-kyoto': '⛩', starofdavid: '✡🕍', lotus: '🪷', diya: '🪔', redlantern: '🏮', goose: '🪿',
};

return { default: main };
})();
modules['src/match.js'] = (() => {
const { ICON_NAMES } = modules['src/svg.js'];
const { default: de } = modules['src/words/de.js'];
const { default: en } = modules['src/words/en.js'];
const { default: EMOJI } = modules['src/words/emoji.js'];

const WORDS = { de, en };
const LEVELS = ['strong', 'normal', 'weak'];
const known = new Set(ICON_NAMES);
const UMLAUTS = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' };

/** " maedelsabend bei anna ": lower case, no accents, single spaces, one space at both ends. */
const normalize = text => ` ${String(text ?? '').normalize('NFC').toLowerCase().replace(/[äöüß]/g, c => UMLAUTS[c])
  .normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;

/* "word" -> " word ", "word*" -> " word", "*word" -> "word ", "*word*" -> "word" */
const parseTerm = (icon, term) => {
  const bare = normalize(term).trim();
  if (!bare) throw new TypeError(`Empty word for icon "${icon}"`);
  return { icon, find: `${term.startsWith('*') ? '' : ' '}${bare}${term.endsWith('*') ? '' : ' '}`, length: bare.length };
};
const parseList = text => text.trim().split('\n').flatMap(line => {
  const colon = line.indexOf(':'), icon = line.slice(0, colon);
  return line.slice(colon + 1).split(',').map(term => parseTerm(icon, term.trim()));
});

const parsed = new Map();
const levelsOf = language => {
  if (!Object.hasOwn(WORDS, language)) throw new RangeError(`Unknown language "${language}", available: ${Object.keys(WORDS).join(', ')}`);
  if (!parsed.has(language)) parsed.set(language, LEVELS.map(level => parseList(WORDS[language][level])));
  return parsed.get(language);
};

/* The longest word wins, then the one that comes first in the title. */
const best = (text, terms) => {
  let winner = null;
  for (const { icon, find, length } of terms) {
    if (winner && length < winner.length) continue;
    const at = text.indexOf(find);
    if (at >= 0 && (!winner || length > winner.length || at < winner.at)) winner = { icon, length, at };
  }
  return winner?.icon;
};

const emojiIcons = new Map(Object.entries(EMOJI).flatMap(([icon, list]) => [...new Intl.Segmenter().segment(list)].map(s => [s.segment, icon])));
const flagIcon = pair => `flag-${[...pair].map(c => String.fromCharCode(c.codePointAt(0) - 0x1F1E6 + 97)).join('')}`;
const byEmoji = title => {
  if (!/[^\u0000-\u024F]/.test(title)) return undefined;
  for (const { segment } of new Intl.Segmenter().segment(title)) {
    if (/^[\u{1F1E6}-\u{1F1FF}]{2}$/u.test(segment) && known.has(flagIcon(segment))) return flagIcon(segment);
    const icon = emojiIcons.get(segment.replace(/[\uFE0F\u{1F3FB}-\u{1F3FF}]/gu, ''));
    if (icon) return icon;
  }
  return undefined;
};

/* Own words of the caller: { icon: 'word' | RegExp | [ ... ] } */
const byRules = (title, text, rules) => {
  const terms = [];
  for (const [icon, value] of Object.entries(rules)) {
    if (!known.has(icon)) throw new RangeError(`Unknown icon "${icon}" in rules`);
    for (const rule of [value].flat()) {
      if (!(rule instanceof RegExp)) terms.push(parseTerm(icon, String(rule)));
      else if (title.search(rule) >= 0) return icon;
    }
  }
  return best(text, terms);
};

/* "City trip to Rome": the place says more than the word for travelling, and a city more than its country. */
const TRAVEL = new Set(['city', 'palm', 'trip', 'signpost', 'suitcase']);
const morePrecise = (icon, text, terms) => {
  const place = prefix => best(text, terms.filter(t => t.icon.startsWith(prefix)));
  if (TRAVEL.has(icon)) return place('city-') ?? place('flag-') ?? icon;
  return icon?.startsWith('flag-') ? place('city-') ?? icon : icon;
};

/** Name of the icon that fits the title, or fallback. Own rules come first, then emoji, then the word lists. */
function matchIcon(title, { languages = ['de', 'en'], rules, fallback = 'calendar' } = {}) {
  const raw = String(title ?? ''), text = normalize(raw);
  const own = rules && byRules(raw, text, rules);
  if (own) return own;
  const lists = languages.map(levelsOf);
  const emoji = byEmoji(raw);
  if (emoji) return emoji;
  for (let level = 0; level < LEVELS.length; level++) {
    const terms = lists.flatMap(list => list[level]);
    const icon = morePrecise(best(text, terms), text, terms);
    if (icon) return icon;
  }
  return fallback;
}

return { normalize, matchIcon };
})();
modules['src/index.js'] = (() => {
const { iconSvg } = modules['src/svg.js'];
const { matchIcon } = modules['src/match.js'];






/** Title of an event -> SVG text. Takes the options of matchIcon and iconSvg together. */
function eventIcon(title, options = {}) {
  const name = matchIcon(title, options);
  return name ? iconSvg(name, options) : '';
}

return { ICON_NAMES: modules['src/svg.js'].ICON_NAMES, iconSvg: modules['src/svg.js'].iconSvg, CSS: modules['src/styles.js'].CSS, GROUPS: modules['src/icons/index.js'].GROUPS, matchIcon: modules['src/match.js'].matchIcon, eventIcon };
})();
const lib = modules['src/index.js'];
globalThis.calendarEventIcons = lib;
globalThis.dispatchEvent?.(new Event('calendar-event-icons'));
})();

return globalThis.calendarEventIcons;
})({});
/* Everything about events and days that needs no page: plain functions, see test/events.test.js. */
const DAY_MS = 86400000;
const WEEKDAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

const midnight = (date, offset = 0) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset);

/* Answer of Home Assistant -> what the card needs. Days without a time come as { date: '2027-01-31' }, the end is the day after. */
const parseEvent = (raw, calendar) => {
  const at = value => (value.date ? new Date(`${value.date}T00:00:00`) : new Date(value.dateTime));
  return { calendar, title: (raw.summary || '').trim(), start: at(raw.start), end: at(raw.end), allDay: Boolean(raw.start.date),
    location: raw.location || '', description: raw.description || '' };
};

const eventsOn = (events, day) => {
  const next = midnight(day, 1);
  return events.filter(e => e.start < next && (e.end > day || e.start >= day))
    .sort((a, b) => (b.allDay - a.allDay) || (a.start - b.start) || a.title.localeCompare(b.title));
};

const isPast = (event, now) => event.end <= now && event.start < now;
const isRunning = (event, now) => !event.allDay && event.start <= now && event.end > now;

/* The next event with a time that begins within the given span. */
const nextEvent = (events, now, within) => events
  .filter(e => !e.allDay && e.start > now && e.start - now < within)
  .sort((a, b) => a.start - b.start)[0];

/* 0 = Sunday. "language" asks the browser which day the week begins with. */
const firstWeekday = (setting, language) => {
  const named = WEEKDAYS.indexOf(setting);
  if (named >= 0) return named;
  try {
    const locale = new Intl.Locale(language);
    return (locale.getWeekInfo?.() ?? locale.weekInfo).firstDay % 7;
  } catch {
    return 1;
  }
};

/* First day shown: today, or the first day of this week; page = how many times the arrows were used. */
const firstDay = (now, { days, start, page, weekday }) => {
  const back = start === 'week' ? (now.getDay() - weekday + 7) % 7 : 0;
  return midnight(now, page * days - back);
};

const TEXTS = {
  en: {
    today: 'Today', tomorrow: 'Tomorrow', allDay: 'All day', until: 'until {time}', free: 'Nothing planned', next: 'Next', inMinutes: 'in {m} min', inHours: 'in {h} h {m} min',
    earlier: 'Earlier days', later: 'Later days', calendar: 'Calendar', place: 'Place', close: 'Close', failed: 'Not loaded: {names}', untitled: 'No title', empty: 'No events in these days',
    entities: 'Calendars', title: 'Title', view: 'View', week: 'Columns', list: 'List', days: 'Number of days', start: 'First day', startToday: 'Today', startWeek: 'First day of the week',
    show_next: 'Show the next event with a countdown', show_legend: 'Show the calendar names', show_navigation: 'Show the arrows', animated: 'Moving icons', rules: 'Own words for icons',
    rulesHelp: 'One line per icon, such as "dog: [rex, puppy school]". The names of the icons are on the preview page of calendar-event-icons.',
    noEntities: 'Please choose at least one calendar', yamlOnly: 'Calendars with their own name or colour can only be edited in YAML',
  },
  de: {
    today: 'Heute', tomorrow: 'Morgen', allDay: 'Ganztägig', until: 'bis {time}', free: 'Nichts geplant', next: 'Als Nächstes', inMinutes: 'in {m} Min.', inHours: 'in {h} Std. {m} Min.',
    earlier: 'Frühere Tage', later: 'Spätere Tage', calendar: 'Kalender', place: 'Ort', close: 'Schließen', failed: 'Nicht geladen: {names}', untitled: 'Ohne Titel', empty: 'Keine Termine in diesen Tagen',
    entities: 'Kalender', title: 'Titel', view: 'Ansicht', week: 'Spalten', list: 'Liste', days: 'Anzahl Tage', start: 'Erster Tag', startToday: 'Heute', startWeek: 'Wochenanfang',
    show_next: 'Nächsten Termin mit Countdown anzeigen', show_legend: 'Namen der Kalender anzeigen', show_navigation: 'Pfeile anzeigen', animated: 'Bewegte Icons', rules: 'Eigene Wörter für Icons',
    rulesHelp: 'Pro Icon eine Zeile, zum Beispiel "dog: [rex, welpenschule]". Die Namen der Icons stehen auf der Vorschauseite von calendar-event-icons.',
    noEntities: 'Bitte mindestens einen Kalender auswählen', yamlOnly: 'Kalender mit eigenem Namen oder eigener Farbe lassen sich nur in YAML bearbeiten',
  },
};
const TEXT_KEYS = Object.fromEntries(Object.entries(TEXTS).map(([language, texts]) => [language, Object.keys(texts)]));

/* translator('de-AT')('until', { time: '9:00' }) */
const translator = language => {
  const texts = TEXTS[String(language || 'en').slice(0, 2).toLowerCase()] || TEXTS.en;
  return (key, values = {}) => texts[key].replace(/\{(\w+)\}/g, (_, name) => values[name]);
};

const COLORS = ['#4fc3f7', '#ffb74d', '#81c784', '#f06292', '#ba68c8', '#fff176', '#4db6ac', '#ff8a65'];
const MAX_DAYS = 31;
const VIEWS = ['week', 'list'];
const STARTS = ['today', 'week'];
const DEFAULTS = { view: 'week', days: 7, start: 'today', show_next: true, show_legend: true, show_navigation: true, animated: true };

const oneOf = (config, key, allowed) => {
  if (!allowed.includes(config[key])) throw new Error(`"${key}" must be one of: ${allowed.join(', ')}`);
};

/* Checks the settings and fills in what is missing. Error messages are shown by Home Assistant in place of the card. */
const readConfig = raw => {
  if (!Array.isArray(raw?.entities) || !raw.entities.length) throw new Error('"entities" is missing: list at least one calendar');
  const config = { ...DEFAULTS, ...raw };
  oneOf(config, 'view', VIEWS);
  oneOf(config, 'start', STARTS);
  if (!Number.isInteger(config.days) || config.days < 1 || config.days > MAX_DAYS) throw new Error(`"days" must be a whole number from 1 to ${MAX_DAYS}`);
  const calendars = raw.entities.map((item, i) => {
    const calendar = typeof item === 'string' ? { entity: item } : { ...item };
    if (!/^calendar\.\w+$/.test(calendar.entity || '')) throw new Error(`"${calendar.entity ?? item}" is not a calendar`);
    return { ...calendar, color: calendar.color || COLORS[i % COLORS.length] };
  });
  return { ...config, calendars, rules: config.rules || undefined };
};

/* Settings by click. Calendars with their own name or colour are objects, the form only knows a list of entities. */
const configForm = t => ({
  schema: [
    { name: 'entities', required: true, selector: { entity: { multiple: true, filter: { domain: 'calendar' } } } },
    { name: 'title', selector: { text: {} } },
    { type: 'grid', name: '', schema: [
      { name: 'view', selector: { select: { mode: 'dropdown', options: [{ value: 'week', label: t('week') }, { value: 'list', label: t('list') }] } } },
      { name: 'days', selector: { number: { min: 1, max: MAX_DAYS, mode: 'box' } } },
      { name: 'start', selector: { select: { mode: 'dropdown', options: [{ value: 'today', label: t('startToday') }, { value: 'week', label: t('startWeek') }] } } },
      ...['show_next', 'show_legend', 'show_navigation', 'animated'].map(name => ({ name, selector: { boolean: {} } })),
    ] },
    { name: 'rules', selector: { object: {} } },
  ],
  computeLabel: field => (field.name ? t(field.name) : undefined),
  computeHelper: field => (field.name === 'rules' ? t('rulesHelp') : undefined),
  assertConfig: config => {
    if ((config.entities || []).some(e => typeof e !== 'string')) throw new Error(t('yamlOnly'));
  },
});

const STYLES = `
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


const TYPE = 'calendar-event-icons-card';
const REFRESH_MS = 5 * 60000;
const TICK_MS = 30000;
const BACK_TO_TODAY_MS = 3 * 60000;
const NEXT_WITHIN_MS = 12 * 3600000;

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const colored = calendar => `style="--c: ${esc(String(calendar.color).replace(/[;{}]/g, ''))}"`;

class CalendarEventIconsCard extends HTMLElement {
  static getConfigForm() {
    return configForm(translator(document.querySelector('home-assistant')?.hass?.locale?.language || navigator.language));
  }

  static getStubConfig(hass) {
    return { entities: Object.keys(hass.states).filter(id => id.startsWith('calendar.')).slice(0, 3) };
  }

  setConfig(raw) {
    const config = readConfig(raw);
    icons.matchIcon('', { rules: config.rules });   // unknown icon names are reported right away
    this._config = config;
    this._page = 0;
    this._events = null;
    this._failed = [];
    if (!this.shadowRoot) this._build();
    this._shown = null;
    if (this._hass) this._load();
  }

  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    if (!this._config) return;
    const changed = !old || this._config.calendars.some(({ entity }) => old.states[entity]?.last_updated !== hass.states[entity]?.last_updated);
    if (changed) this._load();
    else if (old.locale !== hass.locale || old.themes !== hass.themes) this._render();
  }

  connectedCallback() {
    clearInterval(this._timer);
    this._timer = setInterval(() => this._tick(), TICK_MS);
    if (this._loadedAt) this._tick();
  }

  disconnectedCallback() {
    clearInterval(this._timer);
    clearTimeout(this._back);
  }

  getCardSize() { return this._config?.view === 'list' ? 6 : 7; }

  getGridOptions() { return { columns: this._config?.view === 'list' ? 12 : 'full', rows: 'auto', min_columns: 3 }; }

  _build() {
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${icons.CSS}${STYLES}</style><ha-card><div class="top"></div><div class="upcoming"></div><div class="days"></div><p class="error" role="status"></p><dialog></dialog></ha-card>`;
    root.querySelector('ha-card').addEventListener('click', e => this._click(e));
  }

  get _language() { return this._hass?.locale?.language || navigator.language; }

  _date(date, options) { return date.toLocaleDateString(this._language, options); }

  get _clock() {
    const format = this._hass?.locale?.time_format;
    const hour12 = { 12: true, 24: false }[format];
    return new Intl.DateTimeFormat(format === 'system' ? undefined : this._language, { hour: 'numeric', minute: '2-digit', ...(hour12 === undefined ? {} : { hour12 }) });
  }

  _time(date) { return this._clock.format(date); }

  /* "9:00 - 10:00 AM"; over midnight the language would add both dates, so each time stands alone there. */
  _span({ start, end }) {
    if (end <= start) return this._time(start);
    return midnight(start).getTime() === midnight(end).getTime() ? this._clock.formatRange(start, end) : `${this._time(start)} – ${this._time(end)}`;
  }

  _first() {
    const { days, start } = this._config;
    return firstDay(new Date(), { days, start, page: this._page, weekday: firstWeekday(this._hass.locale?.first_weekday, this._language) });
  }

  _tick() {
    if (!this._hass || !this._config) return;
    const stale = Date.now() - this._loadedAt > REFRESH_MS || this._loadedDay !== midnight(new Date()).getTime();
    if (stale) this._load();
    else this._render();
  }

  /* An answer that was overtaken by a newer request is dropped. */
  async _load() {
    const run = this._run = (this._run || 0) + 1;
    const { calendars, days } = this._config;
    const from = this._first();
    const query = `?start=${encodeURIComponent(from.toISOString())}&end=${encodeURIComponent(midnight(from, days).toISOString())}`;
    this._loadedAt = Date.now();
    this._loadedDay = midnight(new Date()).getTime();
    const answers = await Promise.allSettled(calendars.map(c => this._hass.callApi('GET', `calendars/${c.entity}${query}`)));
    if (run !== this._run) return;
    this._failed = calendars.filter((_, i) => answers[i].status === 'rejected');
    this._events = answers.flatMap((a, i) => (a.status === 'fulfilled' ? a.value.map(raw => parseEvent(raw, calendars[i])) : []));
    this._render();
  }

  _render() {
    if (!this._events) return;
    const t = translator(this._language), now = new Date(), first = this._first();
    const { days, view } = this._config;
    const part = name => this.shadowRoot.querySelector(name);
    this._lists = Array.from({ length: days }, (_, i) => midnight(first, i)).map(day => ({ day, events: eventsOn(this._events, day) }));
    const shown = this._lists.map((entry, i) => this._day(entry, i, now, t)).join('') || `<p class="free">${t('empty')}</p>`;
    const html = [this._top(first, t), this._upcoming(now, t), shown];
    part('ha-card').classList.toggle('light', this._hass.themes?.darkMode === false);
    part('ha-card').lang = this._language;
    part('.error').textContent = this._failed.length ? t('failed', { names: this._failed.map(c => this._name(c)).join(', ') }) : '';
    if (html.join('') === this._shown) return;   // nothing new: the movements go on without a jump
    this._shown = html.join('');
    part('.days').className = `days ${view === 'list' ? 'list' : 'columns'}`;
    part('.days').style.setProperty('--columns', Math.min(days, 7));
    ['.top', '.upcoming', '.days'].forEach((name, i) => { part(name).innerHTML = html[i]; });
  }

  _name(calendar) { return calendar.name || this._hass.states[calendar.entity]?.attributes.friendly_name || calendar.entity; }

  _icon(event) {
    const { rules, animated } = this._config;
    return icons.iconSvg(icons.matchIcon(event.title, { rules }), { css: false, animated });
  }

  _top(first, t) {
    const { title, days, calendars, show_navigation: arrows, show_legend: legend } = this._config;
    const last = midnight(first, days - 1);
    const month = date => this._date(date, { month: 'long' });
    const months = month(first) === month(last) ? month(first) : `${month(first)} / ${month(last)}`;
    return `<h2>${title ? esc(title) : `${esc(months)} <small>${last.getFullYear()}</small>`}</h2>
      ${arrows ? `<div class="nav"><button data-go="-1" aria-label="${t('earlier')}">‹</button><button data-go="0">${t('today')}</button><button data-go="1" aria-label="${t('later')}">›</button></div>` : ''}
      ${legend ? `<div class="legend">${calendars.map(c => `<span ${colored(c)}><i></i>${esc(this._name(c))}</span>`).join('')}</div>` : ''}`;
  }

  _upcoming(now, t) {
    const event = this._config.show_next && this._page === 0 && nextEvent(this._events, now, NEXT_WITHIN_MS);
    if (!event) return '';
    const minutes = Math.max(1, Math.round((event.start - now) / 60000));
    const until = minutes < 60 ? t('inMinutes', { m: minutes }) : t('inHours', { h: Math.floor(minutes / 60), m: minutes % 60 });
    return `<div class="next" ${colored(event.calendar)}>${this._icon(event)}<div>${t('next')}<br><b>${esc(event.title || t('untitled'))}</b> · ${esc(this._time(event.start))}</div><b>${until}</b></div>`;
  }

  /* The list leaves out days without events, the columns keep them. */
  _day({ day, events }, index, now, t) {
    if (!events.length && this._config.view === 'list') return '';
    const distance = Math.round((day - midnight(now)) / DAY_MS);
    const weekday = esc(this._date(day, { weekday: 'long' }));
    const special = { 0: t('today'), 1: t('tomorrow') }[distance];
    const names = ['day', distance === 0 && 'today', [0, 6].includes(day.getDay()) && 'weekend'].filter(Boolean).join(' ');
    return `<section class="${names}"><div class="date"><b>${day.getDate()}</b><span>${special ? `${special}<small>${weekday}</small>` : weekday}</span></div>
      <div>${events.map((e, i) => this._event(e, day, `${index}.${i}`, now, t)).join('') || `<p class="free">${t('free')}</p>`}</div></section>`;
  }

  _when(event, day, t) {
    if (event.allDay) return t('allDay');
    const next = midnight(day, 1);
    if (event.start < day) return event.end >= next ? t('allDay') : t('until', { time: this._time(event.end) });
    return this._span(event);
  }

  _event(event, day, id, now, t) {
    const running = isRunning(event, now) && midnight(now).getTime() === day.getTime();
    const names = ['event', running && 'running', isPast(event, now) && 'past'].filter(Boolean).join(' ');
    const done = running ? Math.round((now - event.start) / (event.end - event.start) * 100) : 0;
    return `<button class="${names}" data-event="${id}" ${colored(event.calendar)}><div class="row">${this._icon(event)}<span class="time">${esc(this._when(event, day, t))}</span></div>
      <div class="name">${esc(event.title || t('untitled'))}</div>${running ? `<div class="bar"><i style="width: ${done}%"></i></div>` : ''}</button>`;
  }

  _click(e) {
    const dialog = this.shadowRoot.querySelector('dialog');
    if (e.target === dialog || e.target.closest('.close')) { dialog.close(); return; }
    const go = e.target.closest('[data-go]'), tile = e.target.closest('[data-event]');
    if (go) this._go(Number(go.dataset.go));
    if (tile) {
      const [day, event] = tile.dataset.event.split('.').map(Number);
      this._open(dialog, this._lists[day].events[event]);
    }
  }

  _go(step) {
    this._page = step === 0 ? 0 : this._page + step;
    clearTimeout(this._back);
    if (this._page !== 0) this._back = setTimeout(() => this._go(0), BACK_TO_TODAY_MS);
    this._load();
  }

  _open(dialog, event) {
    const t = translator(this._language);
    const full = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    const last = event.allDay ? midnight(event.end, -1) : event.end;
    const range = midnight(last) > midnight(event.start) ? ` – ${this._date(last, full)}` : '';
    const time = event.allDay ? t('allDay') : this._span(event);
    dialog.style.setProperty('--c', event.calendar.color);
    dialog.innerHTML = `<div class="row">${this._icon(event)}<h3>${esc(event.title || t('untitled'))}</h3></div><p>${esc(this._date(event.start, full) + range)}<br>${esc(time)}</p>
      <p>${t('calendar')}: ${esc(this._name(event.calendar))}</p>${event.location ? `<p>${t('place')}: ${esc(event.location)}</p>` : ''}${event.description ? `<p>${esc(event.description)}</p>` : ''}
      <button class="close">${t('close')}</button>`;
    dialog.showModal();
  }
}

if (!customElements.get(TYPE)) customElements.define(TYPE, CalendarEventIconsCard);
window.customCards = window.customCards || [];
if (!window.customCards.some(card => card.type === TYPE)) {
  window.customCards.push({
    type: TYPE, name: 'Calendar Event Icons Card', preview: true, documentationURL: 'https://github.com/smallbits-studio/calendar-event-icons-card',
    description: 'Calendar with a moving icon for every event, picked from its title. / Kalender mit passendem, bewegtem Icon für jeden Termin.',
    getEntitySuggestion: (_hass, entityId) => (entityId.startsWith('calendar.') ? { config: { type: `custom:${TYPE}`, entities: [entityId] } } : null),
  });
}

})();
