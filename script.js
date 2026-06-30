const roundNames = {
  0: '1/16 финала',
  1: '1/8 финала',
  2: '1/4 финала',
  3: '1/2 финала',
  4: 'Финал',
  5: 'Матч за 3-е место',
};

const SUPABASE_CONFIG = {
  url: 'https://hvifeglxintrswdrfpie.supabase.co',
  anonKey:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh2aWZlZ2x4aW50cnN3ZHJmcGllIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI4MDg0MjgsImV4cCI6MjA5ODM4NDQyOH0.01K6EW7fNNmMVdPCX66cfRs-uC8TMT_Td-mY0Liv2qU',
  stateId: 'main',
};

const T = {
  germany: { name: 'Германия', flag: '🇩🇪' },
  paraguay: { name: 'Парагвай', flag: '🇵🇾' },
  france: { name: 'Франция', flag: '🇫🇷' },
  sweden: { name: 'Швеция', flag: '🇸🇪' },
  southAfrica: { name: 'ЮАР', flag: '🇿🇦' },
  canada: { name: 'Канада', flag: '🇨🇦' },
  netherlands: { name: 'Нидерланды', flag: '🇳🇱' },
  morocco: { name: 'Марокко', flag: '🇲🇦' },
  portugal: { name: 'Португалия', flag: '🇵🇹' },
  croatia: { name: 'Хорватия', flag: '🇭🇷' },
  spain: { name: 'Испания', flag: '🇪🇸' },
  austria: { name: 'Австрия', flag: '🇦🇹' },
  usa: { name: 'США', flag: '🇺🇸' },
  bosnia: { name: 'Босния и Герцеговина', flag: '🇧🇦' },
  belgium: { name: 'Бельгия', flag: '🇧🇪' },
  senegal: { name: 'Сенегал', flag: '🇸🇳' },
  brazil: { name: 'Бразилия', flag: '🇧🇷' },
  japan: { name: 'Япония', flag: '🇯🇵' },
  ivory: { name: 'Кот-д’Ивуар', flag: '🇨🇮' },
  norway: { name: 'Норвегия', flag: '🇳🇴' },
  mexico: { name: 'Мексика', flag: '🇲🇽' },
  ecuador: { name: 'Эквадор', flag: '🇪🇨' },
  england: { name: 'Англия', flag: '󠁧󠁢󠁥&#x1f3f4;&#xe0067;&#xe0062;&#xe0065;&#xe006e;&#xe0067;&#xe007f;' },
  drCongo: { name: 'ДР Конго', flag: '🇨🇩' },
  argentina: { name: 'Аргентина', flag: '🇦🇷' },
  capeVerde: { name: 'Кабо-Верде', flag: '🇨🇻' },
  australia: { name: 'Австралия', flag: '🇦🇺' },
  egypt: { name: 'Египет', flag: '🇪🇬' },
  switzerland: { name: 'Швейцария', flag: '🇨🇭' },
  algeria: { name: 'Алжир', flag: '🇩🇿' },
  colombia: { name: 'Колумбия', flag: '🇨🇴' },
  ghana: { name: 'Гана', flag: '🇬🇭' },
};

const matches = [
  { id: 'm1', code: 'A1', round: 0, date: '29 июня, 23.30', teams: [T.germany, T.paraguay] },
  { id: 'm2', code: 'A2', round: 0, date: '1 июля, 0.00', teams: [T.france, T.sweden] },
  { id: 'm3', code: 'A3', round: 0, date: '28 июня, 22.00', teams: [T.southAfrica, T.canada] },
  { id: 'm4', code: 'A4', round: 0, date: '30 июня, 4.00', teams: [T.netherlands, T.morocco] },
  { id: 'm5', code: 'A5', round: 0, date: '3 июля, 2.00', teams: [T.portugal, T.croatia] },
  { id: 'm6', code: 'A6', round: 0, date: '2 июля, 22.00', teams: [T.spain, T.austria] },
  { id: 'm7', code: 'A7', round: 0, date: '2 июля, 3.00', teams: [T.usa, T.bosnia] },
  { id: 'm8', code: 'A8', round: 0, date: '1 июля, 23.00', teams: [T.belgium, T.senegal] },
  { id: 'm9', code: 'A9', round: 0, date: '29 июня, 20.00', teams: [T.brazil, T.japan] },
  { id: 'm10', code: 'A10', round: 0, date: '30 июня, 20.00', teams: [T.ivory, T.norway] },
  { id: 'm11', code: 'A11', round: 0, date: '1 июля, 4.00', teams: [T.mexico, T.ecuador] },
  { id: 'm12', code: 'A12', round: 0, date: '1 июля, 19.00', teams: [T.england, T.drCongo] },
  { id: 'm13', code: 'A13', round: 0, date: '4 июля, 1.00', teams: [T.argentina, T.capeVerde] },
  { id: 'm14', code: 'A14', round: 0, date: '3 июля, 21.00', teams: [T.australia, T.egypt] },
  { id: 'm15', code: 'A15', round: 0, date: '3 июля, 6.00', teams: [T.switzerland, T.algeria] },
  { id: 'm16', code: 'A16', round: 0, date: '4 июля, 4.30', teams: [T.colombia, T.ghana] },

  {
    id: 'm17',
    code: 'B1',
    round: 1,
    date: '5 июля, 0.00',
    sources: [
      { id: 'm1', type: 'winner' },
      { id: 'm2', type: 'winner' },
    ],
  },
  {
    id: 'm18',
    code: 'B2',
    round: 1,
    date: '4 июля, 20.00',
    sources: [
      { id: 'm3', type: 'winner' },
      { id: 'm4', type: 'winner' },
    ],
  },
  {
    id: 'm19',
    code: 'B3',
    round: 1,
    date: '6 июля, 22.00',
    sources: [
      { id: 'm5', type: 'winner' },
      { id: 'm6', type: 'winner' },
    ],
  },
  {
    id: 'm20',
    code: 'B4',
    round: 1,
    date: '7 июля, 3.00',
    sources: [
      { id: 'm7', type: 'winner' },
      { id: 'm8', type: 'winner' },
    ],
  },

  {
    id: 'm21',
    code: 'B5',
    round: 1,
    date: '5 июля, 23.00',
    sources: [
      { id: 'm9', type: 'winner' },
      { id: 'm10', type: 'winner' },
    ],
  },
  {
    id: 'm22',
    code: 'B6',
    round: 1,
    date: '6 июля, 3.00',
    sources: [
      { id: 'm11', type: 'winner' },
      { id: 'm12', type: 'winner' },
    ],
  },
  {
    id: 'm23',
    code: 'B7',
    round: 1,
    date: '7 июля, 19.00',
    sources: [
      { id: 'm13', type: 'winner' },
      { id: 'm14', type: 'winner' },
    ],
  },
  {
    id: 'm24',
    code: 'B8',
    round: 1,
    date: '7 июля, 23.00',
    sources: [
      { id: 'm15', type: 'winner' },
      { id: 'm16', type: 'winner' },
    ],
  },

  {
    id: 'm25',
    code: 'C1',
    round: 2,
    date: '9 июля, 23.00',
    sources: [
      { id: 'm17', type: 'winner' },
      { id: 'm18', type: 'winner' },
    ],
  },
  {
    id: 'm26',
    code: 'C2',
    round: 2,
    date: '10 июля, 22.00',
    sources: [
      { id: 'm19', type: 'winner' },
      { id: 'm20', type: 'winner' },
    ],
  },
  {
    id: 'm27',
    code: 'C3',
    round: 2,
    date: '12 июля, 0.00',
    sources: [
      { id: 'm21', type: 'winner' },
      { id: 'm22', type: 'winner' },
    ],
  },
  {
    id: 'm28',
    code: 'C4',
    round: 2,
    date: '12 июля, 4.00',
    sources: [
      { id: 'm23', type: 'winner' },
      { id: 'm24', type: 'winner' },
    ],
  },

  {
    id: 'm29',
    code: 'D1',
    round: 3,
    date: '14 июля, 22.00',
    sources: [
      { id: 'm25', type: 'winner' },
      { id: 'm26', type: 'winner' },
    ],
  },
  {
    id: 'm30',
    code: 'D2',
    round: 3,
    date: '15 июля, 22.00',
    sources: [
      { id: 'm27', type: 'winner' },
      { id: 'm28', type: 'winner' },
    ],
  },

  {
    id: 'm31',
    code: 'F',
    round: 4,
    date: '19 июля, 22.00',
    sources: [
      { id: 'm29', type: 'winner' },
      { id: 'm30', type: 'winner' },
    ],
  },
  {
    id: 'm32',
    code: '3P',
    round: 5,
    date: '19 июля, 0.00',
    thirdPlace: true,
    sources: [
      { id: 'm29', type: 'loser' },
      { id: 'm30', type: 'loser' },
    ],
  },
];

const matchById = new Map(matches.map((match) => [match.id, match]));
const winners = {};
const scores = {};
const penalties = {};
let activeFilter = 'all';
let resizeFrame = 0;
let currentUser = null;
let supabaseClient = null;
let saveFrame = 0;
let saveTimer = 0;
let isLoadingRemoteState = false;

const dom = {
  stage: document.getElementById('stage'),
  board: document.getElementById('board'),
  matchLayer: document.getElementById('matchLayer'),
  connectorLayer: document.getElementById('connectorLayer'),
  scheduleFilters: document.getElementById('scheduleFilters'),
  scheduleList: document.getElementById('scheduleList'),
  authForm: document.getElementById('authForm'),
  authEmail: document.getElementById('authEmail'),
  authPassword: document.getElementById('authPassword'),
  authStatus: document.getElementById('authStatus'),
  authOpenBtn: document.getElementById('authOpenBtn'),
  authModal: document.getElementById('authModal'),
  loginBtn: document.getElementById('loginBtn'),
  logoutBtn: document.getElementById('logoutBtn'),
  resetBtn: document.getElementById('resetBtn'),
};

const roundLabels = [
  { column: 1, label: '1/16 финала', center: true },
  { column: 2, row: 2, label: '1/8 финала', center: true },
  { column: 3, row: 4, label: '1/4 финала', center: true },
  { column: 4, row: 8, label: '1/2 финала', center: true },
  { column: 5, row: 8, label: '1/2 финала', center: true },
  { column: 6, row: 4, label: '1/4 финала', center: true },
  { column: 7, row: 2, label: '1/8 финала', center: true },
  { column: 8, label: '1/16 финала', center: true },
  { column: 4, row: 3, span: 2, label: 'Финал', center: true },
  { column: 4, row: 13, span: 2, label: 'Матч за 3-е место', center: true },
];

const matchGrid = {
  m1: [1, 2],
  m2: [1, 4],
  m3: [1, 6],
  m4: [1, 8],
  m5: [1, 10],
  m6: [1, 12],
  m7: [1, 14],
  m8: [1, 16],
  m17: [2, 3],
  m18: [2, 7],
  m19: [2, 11],
  m20: [2, 15],
  m25: [3, 5],
  m26: [3, 13],
  m29: [4, 9],
  m31: [4, 4, 2],
  m32: [4, 14, 2],
  m30: [5, 9],
  m27: [6, 5],
  m28: [6, 13],
  m21: [7, 3],
  m22: [7, 7],
  m23: [7, 11],
  m24: [7, 15],
  m9: [8, 2],
  m10: [8, 4],
  m11: [8, 6],
  m12: [8, 8],
  m13: [8, 10],
  m14: [8, 12],
  m15: [8, 14],
  m16: [8, 16],
};

function sameTeam(a, b) {
  return Boolean(a && b && a.name === b.name);
}

function getMatchById(id) {
  return matchById.get(id);
}

function getMatchTeams(match) {
  if (match.teams) return match.teams;
  return match.sources.map((source) => teamFromSource(source));
}

function teamFromSource(source) {
  const sourceMatch = getMatchById(source.id);
  if (!sourceMatch) return null;

  const sourceTeams = getMatchTeams(sourceMatch);
  const selectedWinner = winners[source.id];

  if (source.type === 'winner') return selectedWinner || null;

  if (!selectedWinner || sourceTeams.some((team) => !team)) return null;
  return sourceTeams.find((team) => !sameTeam(team, selectedWinner)) || null;
}

function getScoreValues(matchId) {
  return [scores[`${matchId}-0`] ?? '', scores[`${matchId}-1`] ?? ''];
}

function getPenaltyValues(matchId) {
  return [penalties[`${matchId}-0`] ?? '', penalties[`${matchId}-1`] ?? ''];
}

function hasDraw(matchId) {
  const [a, b] = getScoreValues(matchId);
  return a !== '' && b !== '' && Number(a) === Number(b);
}

function isShootoutComplete(matchId) {
  if (!hasDraw(matchId)) return false;
  const [pa, pb] = getPenaltyValues(matchId);
  return pa !== '' && pb !== '' && Number(pa) !== Number(pb);
}

function setWinner(matchId, team) {
  if (team) winners[matchId] = team;
  else delete winners[matchId];
  validateSelections();
}

function autoSelectWinner(matchId) {
  const match = getMatchById(matchId);
  const teams = getMatchTeams(match);
  if (!teams[0] || !teams[1]) return;

  const [scoreA, scoreB] = getScoreValues(matchId);

  if (scoreA === '' || scoreB === '') return;

  if (Number(scoreA) > Number(scoreB)) {
    delete penalties[`${matchId}-0`];
    delete penalties[`${matchId}-1`];
    setWinner(matchId, teams[0]);
    return;
  }

  if (Number(scoreB) > Number(scoreA)) {
    delete penalties[`${matchId}-0`];
    delete penalties[`${matchId}-1`];
    setWinner(matchId, teams[1]);
    return;
  }

  const [penA, penB] = getPenaltyValues(matchId);

  if (penA !== '' && penB !== '' && Number(penA) > Number(penB)) {
    setWinner(matchId, teams[0]);
    return;
  }

  if (penA !== '' && penB !== '' && Number(penB) > Number(penA)) {
    setWinner(matchId, teams[1]);
    return;
  }

  if (winners[matchId] && !teams.some((team) => sameTeam(team, winners[matchId]))) {
    delete winners[matchId];
  }
}

function validateSelections() {
  let changed = true;

  while (changed) {
    changed = false;
    for (const match of matches) {
      const winner = winners[match.id];
      if (!winner) continue;
      const teams = getMatchTeams(match);
      if (!teams.some((team) => sameTeam(team, winner))) {
        delete winners[match.id];
        changed = true;
      }
    }
  }
}

function canEdit() {
  return Boolean(currentUser);
}

function isSupabaseConfigured() {
  return (
    SUPABASE_CONFIG.url.startsWith('https://') &&
    !SUPABASE_CONFIG.url.includes('YOUR_PROJECT_REF') &&
    SUPABASE_CONFIG.anonKey &&
    SUPABASE_CONFIG.anonKey !== 'YOUR_SUPABASE_ANON_KEY'
  );
}

function setAuthStatus(message, tone = '') {
  dom.authStatus.textContent = message;
  dom.authStatus.className = `auth-status ${tone}`.trim();
}

function updateAuthUI() {
  const editable = canEdit();

  dom.authEmail.disabled = editable;
  dom.authPassword.disabled = editable;
  dom.loginBtn.hidden = editable;
  dom.logoutBtn.hidden = !editable;
  dom.resetBtn.disabled = !editable;
  dom.authOpenBtn.classList.toggle('authenticated', editable);
  dom.authOpenBtn.setAttribute('aria-label', editable ? 'Аккаунт' : 'Войти');

  if (editable) {
    setAuthStatus(`Редактирование: ${currentUser.email}`, 'ok');
  } else if (!isSupabaseConfigured()) {
    setAuthStatus('Supabase не настроен', 'warn');
  } else {
    setAuthStatus('Только просмотр');
  }
}

function openAuthModal() {
  dom.authModal.hidden = false;
  if (!canEdit()) dom.authEmail.focus();
  else dom.logoutBtn.focus();
}

function closeAuthModal() {
  dom.authModal.hidden = true;
  dom.authOpenBtn.focus();
}

function clearState() {
  Object.keys(winners).forEach((key) => delete winners[key]);
  Object.keys(scores).forEach((key) => delete scores[key]);
  Object.keys(penalties).forEach((key) => delete penalties[key]);
}

function serializeState() {
  return {
    scores: { ...scores },
    penalties: { ...penalties },
    winners: Object.fromEntries(Object.entries(winners).map(([matchId, team]) => [matchId, team.name])),
  };
}

function applyState(state = {}) {
  isLoadingRemoteState = true;
  clearState();

  Object.assign(scores, state.scores || {});
  Object.assign(penalties, state.penalties || {});

  const winnerNames = state.winners || {};
  matches.forEach((match) => {
    const winnerName = winnerNames[match.id];
    if (!winnerName) return;

    const team = getMatchTeams(match).find((item) => item && item.name === winnerName);
    if (team) winners[match.id] = team;
  });

  validateSelections();
  renderBracket();
  isLoadingRemoteState = false;
}

async function loadRemoteState() {
  if (!supabaseClient) return;

  const { data, error } = await supabaseClient.from('bracket_state').select('state').eq('id', SUPABASE_CONFIG.stateId).maybeSingle();

  if (error) {
    setAuthStatus(`Ошибка загрузки: ${error.message}`, 'warn');
    return;
  }

  if (data?.state) applyState(data.state);
}

function scheduleSaveState() {
  if (!supabaseClient || !canEdit() || isLoadingRemoteState) return;

  clearTimeout(saveTimer);
  cancelAnimationFrame(saveFrame);

  saveFrame = requestAnimationFrame(() => {
    saveTimer = setTimeout(saveRemoteState, 350);
  });
}

async function saveRemoteState() {
  if (!supabaseClient || !canEdit()) return;

  setAuthStatus('Сохраняю...', 'warn');

  const { error } = await supabaseClient.from('bracket_state').upsert(
    {
      id: SUPABASE_CONFIG.stateId,
      state: serializeState(),
      updated_by: currentUser.id,
    },
    { onConflict: 'id' },
  );

  if (error) {
    setAuthStatus(`Ошибка сохранения: ${error.message}`, 'warn');
    return;
  }

  setAuthStatus(`Сохранено: ${currentUser.email}`, 'ok');
}

function scheduleBoardUpdate() {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(() => {
    drawConnectors();
  });
}

function getActiveField() {
  const field = document.activeElement;
  if (!field?.matches('.score, .shootout-score')) return null;

  const key = field.dataset.scoreKey || field.dataset.penaltyKey;
  const dataName = field.dataset.scoreKey ? 'scoreKey' : 'penaltyKey';
  return {
    selector: `[data-${dataName.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}="${key}"]`,
    cursor: field.selectionStart ?? field.value.length,
  };
}

function restoreActiveField(activeField) {
  if (!activeField) return;

  const field = document.querySelector(activeField.selector);
  if (!field) return;

  field.focus({ preventScroll: true });
  field.setSelectionRange(activeField.cursor, activeField.cursor);
}

function renderTeam(match, team, slot) {
  const selected = winners[match.id] && sameTeam(winners[match.id], team);
  const hasWinner = Boolean(winners[match.id]);
  const eliminated = team && hasWinner && !selected;
  const scoreKey = `${match.id}-${slot}`;
  const scoreValue = scores[scoreKey] ?? '';
  const penaltyKey = `${match.id}-${slot}`;
  const penaltyValue = penalties[penaltyKey] ?? '';
  const shootoutEnabled = hasDraw(match.id);
  const disabledAttr = canEdit() ? '' : 'disabled';

  if (!team) {
    return `
          <button class="team empty" type="button" disabled>
            <span class="flag">—</span>
            <span class="team-name">${placeholderText(match, slot)}</span>
            <input class="score" value="" disabled />
          </button>
        `;
  }

  return `
        <button class="team ${selected ? 'selected' : ''} ${eliminated ? 'eliminated' : ''}" type="button"
          data-match-id="${match.id}" data-team-name="${team.name}">
          <span class="flag">${team.flag}</span>
          <span class="team-name">${team.name}</span>
          <input class="score" type="text" value="${scoreValue}" maxlength="2" inputmode="numeric"
            ${disabledAttr} aria-label="Счёт ${team.name}" data-score-key="${scoreKey}" />
          <input class="shootout-score penalty-inline" type="text" value="${penaltyValue}" maxlength="2" inputmode="numeric"
            ${shootoutEnabled && canEdit() ? '' : 'disabled'} placeholder="п" aria-label="Пенальти ${team.name}"
            data-penalty-key="${penaltyKey}" />
        </button>
      `;
}

function placeholderText(match, slot) {
  if (match.thirdPlace) return `Проигравший ${slot + 1}-го полуфинала`;
  const source = match.sources?.[slot];
  if (!source) return 'Ожидает соперника';
  const sourceMatch = getMatchById(source.id);
  return source.type === 'winner' ? `Победитель ${sourceMatch.code}` : `Проигравший ${sourceMatch.code}`;
}

function renderRoundLabels(fragment) {
  roundLabels.forEach((round) => {
    const label = document.createElement('div');
    label.className = `round-label ${round.center ? 'center' : ''}`;
    label.style.gridColumn = round.span ? `${round.column} / span ${round.span}` : String(round.column);
    label.style.gridRow = String(round.row || 1);
    label.textContent = round.label;
    fragment.appendChild(label);
  });
}

function renderBracket({ preserveFocus = false } = {}) {
  validateSelections();

  const activeField = preserveFocus ? getActiveField() : null;
  const fragment = document.createDocumentFragment();
  renderRoundLabels(fragment);

  matches.forEach((match) => {
    const teams = getMatchTeams(match);
    const [column, row, span = 1] = matchGrid[match.id];
    const card = document.createElement('article');
    card.className = `match ${span > 1 ? 'center-match' : ''} ${hasDraw(match.id) ? 'has-shootout' : ''}`;
    card.id = `card-${match.id}`;
    card.dataset.matchId = match.id;
    card.style.gridColumn = span > 1 ? `${column} / span ${span}` : String(column);
    card.style.gridRow = `${row} / span 2`;

    card.innerHTML = `
          <div class="match-head">
            <span>${match.date}</span>
            <span class="match-code">${match.code}</span>
          </div>
          ${renderTeam(match, teams[0], 0)}
          ${renderTeam(match, teams[1], 1)}
        `;
    fragment.appendChild(card);
  });

  dom.matchLayer.replaceChildren(fragment);
  drawConnectors();
  renderSchedule();
  restoreActiveField(activeField);
}

function drawConnectors() {
  const fragment = document.createDocumentFragment();
  const layerRect = dom.matchLayer.getBoundingClientRect();
  const layerWidth = dom.matchLayer.scrollWidth;
  const layerHeight = dom.matchLayer.scrollHeight;

  dom.connectorLayer.setAttribute('width', layerWidth);
  dom.connectorLayer.setAttribute('height', layerHeight);
  dom.connectorLayer.style.width = `${layerWidth}px`;
  dom.connectorLayer.style.height = `${layerHeight}px`;

  matches.forEach((match) => {
    if (!match.sources || match.id === 'm31' || match.id === 'm32') return;

    const targetEl = document.getElementById(`card-${match.id}`);
    if (!targetEl) return;

    const targetRect = targetEl.getBoundingClientRect();
    const tx = targetRect.left - layerRect.left + dom.matchLayer.scrollLeft;
    const ty = targetRect.top - layerRect.top + dom.matchLayer.scrollTop;
    const tw = targetRect.width;
    const th = targetRect.height;

    match.sources.forEach((source) => {
      const sourceEl = document.getElementById(`card-${source.id}`);
      if (!sourceEl) return;

      const sourceRect = sourceEl.getBoundingClientRect();
      const sx = sourceRect.left - layerRect.left + dom.matchLayer.scrollLeft;
      const sy = sourceRect.top - layerRect.top + dom.matchLayer.scrollTop;
      const sw = sourceRect.width;
      const sh = sourceRect.height;

      const y1 = sy + sh / 2;
      const y2 = ty + th / 2;
      let x1, x2, midX;

      if (sx < tx) {
        x1 = sx + sw;
        x2 = tx;
        midX = x1 + Math.max(10, (x2 - x1) * 0.48);
      } else {
        x1 = sx;
        x2 = tx + tw;
        midX = x1 - Math.max(10, (x1 - x2) * 0.48);
      }

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', `M ${x1} ${y1} H ${midX} V ${y2} H ${x2}`);
      fragment.appendChild(path);
    });
  });

  dom.connectorLayer.replaceChildren(fragment);
}

function renderScheduleFilters() {
  const filters = [
    { key: 'all', label: 'Все' },
    { key: '0', label: '1/16' },
    { key: '1', label: '1/8' },
    { key: '2', label: '1/4' },
    { key: '3', label: '1/2' },
    { key: '4', label: 'Финал' },
    { key: '5', label: '3-е место' },
  ];

  dom.scheduleFilters.innerHTML = filters
    .map(
      (filter) => `
        <button class="filter-btn ${filter.key === activeFilter ? 'active' : ''}" data-filter="${filter.key}">
          ${filter.label}
        </button>
      `,
    )
    .join('');
}

function resultSummary(matchId) {
  if (!winners[matchId]) return 'Победитель не выбран';
  if (isShootoutComplete(matchId)) {
    const [p0, p1] = getPenaltyValues(matchId);
    return `Проходит: ${winners[matchId].name} · с.п. ${p0}:${p1}`;
  }
  return `Проходит: ${winners[matchId].name}`;
}

function renderSchedule() {
  renderScheduleFilters();

  const visible = activeFilter === 'all' ? matches : matches.filter((match) => String(match.round) === activeFilter);

  const groups = {};
  visible.forEach((match) => {
    const title = roundNames[match.round];
    if (!groups[title]) groups[title] = [];
    groups[title].push(match);
  });

  dom.scheduleList.innerHTML = Object.entries(groups)
    .map(
      ([title, items]) => `
        <div class="schedule-round">
          <div class="schedule-title">
            <span>${title}</span>
            <span>${items.length}</span>
          </div>
          ${items
            .map((match) => {
              const teams = getMatchTeams(match);
              const teamA = teams[0];
              const teamB = teams[1];
              return `
              <div class="schedule-item">
                <div class="time">${match.date}<br>${match.code}</div>
                <div class="pair">
                  <div class="pair-row">
                    <span class="pair-flag">${teamA ? teamA.flag : '—'}</span>
                    <span class="pair-name">${teamA ? teamA.name : placeholderText(match, 0)}</span>
                  </div>
                  <div class="pair-row">
                    <span class="pair-flag">${teamB ? teamB.flag : '—'}</span>
                    <span class="pair-name">${teamB ? teamB.name : placeholderText(match, 1)}</span>
                  </div>
                  <small>${resultSummary(match.id)}</small>
                  
                </div>
              </div>
            `;
            })
            .join('')}
        </div>
      `,
    )
    .join('');
}

async function initSupabase() {
  updateAuthUI();

  if (!isSupabaseConfigured()) {
    renderBracket();
    return;
  }

  if (!window.supabase?.createClient) {
    setAuthStatus('Supabase SDK не загружен', 'warn');
    renderBracket();
    return;
  }

  supabaseClient = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);

  const { data } = await supabaseClient.auth.getSession();
  currentUser = data.session?.user || null;
  updateAuthUI();

  await loadRemoteState();
  renderBracket();

  supabaseClient.auth.onAuthStateChange((_event, session) => {
    currentUser = session?.user || null;
    updateAuthUI();
    renderBracket();
  });
}

dom.authForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!supabaseClient) {
    setAuthStatus('Supabase не настроен', 'warn');
    return;
  }

  const email = dom.authEmail.value.trim();
  const password = dom.authPassword.value;

  if (!email || !password) {
    setAuthStatus('Введите email и пароль', 'warn');
    return;
  }

  dom.loginBtn.disabled = true;
  setAuthStatus('Вхожу...', 'warn');

  const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
  dom.loginBtn.disabled = false;

  if (error) {
    setAuthStatus(`Ошибка входа: ${error.message}`, 'warn');
    return;
  }

  dom.authPassword.value = '';
  closeAuthModal();
  await loadRemoteState();
});

dom.logoutBtn.addEventListener('click', async () => {
  if (!supabaseClient) return;
  await supabaseClient.auth.signOut();
  closeAuthModal();
});

dom.authOpenBtn.addEventListener('click', () => {
  openAuthModal();
});

dom.authModal.addEventListener('click', (event) => {
  if (event.target.closest('[data-auth-close]')) closeAuthModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !dom.authModal.hidden) closeAuthModal();
});

document.addEventListener('click', (event) => {
  const filter = event.target.closest('.filter-btn');
  if (filter) {
    activeFilter = filter.dataset.filter;
    renderSchedule();
    return;
  }

  const resetBtn = event.target.closest('#resetBtn');
  if (resetBtn) {
    if (!canEdit()) return;
    clearState();
    renderBracket();
    scheduleSaveState();
    return;
  }

  const teamBtn = event.target.closest('.team:not(.empty)');
  if (teamBtn) {
    if (!canEdit()) return;
    if (event.target.matches('.score, .shootout-score')) return;

    const matchId = teamBtn.dataset.matchId;
    const teamName = teamBtn.dataset.teamName;
    const match = getMatchById(matchId);
    const team = getMatchTeams(match).find((item) => item && item.name === teamName);
    if (!team) return;

    if (winners[matchId] && sameTeam(winners[matchId], team)) {
      setWinner(matchId, null);
    } else {
      setWinner(matchId, team);
    }
    renderBracket();
    scheduleSaveState();
  }
});

document.addEventListener('input', (event) => {
  if (!canEdit()) return;

  const scoreInput = event.target.closest('.score');
  if (scoreInput && scoreInput.dataset.scoreKey) {
    const key = scoreInput.dataset.scoreKey;
    scores[key] = scoreInput.value.replace(/[^\d]/g, '').slice(0, 2);
    scoreInput.value = scores[key];

    const matchId = key.split('-')[0];
    if (!hasDraw(matchId)) {
      delete penalties[`${matchId}-0`];
      delete penalties[`${matchId}-1`];
    }
    autoSelectWinner(matchId);
    renderBracket({ preserveFocus: true });
    scheduleSaveState();
    return;
  }

  const penaltyInput = event.target.closest('.shootout-score');
  if (penaltyInput && penaltyInput.dataset.penaltyKey) {
    const key = penaltyInput.dataset.penaltyKey;
    penalties[key] = penaltyInput.value.replace(/[^\d]/g, '').slice(0, 2);
    penaltyInput.value = penalties[key];

    const matchId = key.split('-')[0];
    autoSelectWinner(matchId);
    renderBracket({ preserveFocus: true });
    scheduleSaveState();
  }
});

window.addEventListener('resize', scheduleBoardUpdate);
dom.board.addEventListener('scroll', drawConnectors);

initSupabase();
