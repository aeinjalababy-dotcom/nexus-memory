/* ═══════════════════════════════════════════
   NEXUS MEMORY — game.js
   Core game logic, rendering, state management
═══════════════════════════════════════════ */

/* ── GAME STATE ── */
let G = {
  cards:      [],
  flipped:    [],
  matched:    [],
  moves:      0,
  score:      0,
  chain:      0,
  bestChain:  0,
  catId:      'cosmos',
  diff:       'medium',
  timer:      null,
  timeLeft:   0,
  totalTime:  0,
  locked:     false,
  bestScores: {},
  started:    false,
};

/* ── UTILS ── */
const $  = id => document.getElementById(id);
const qs = sel => document.querySelector(sel);
const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);

function rarityPoints(r) {
  return { common: 0, rare: 5, epic: 15, legendary: 30 }[r] || 0;
}

/* ════════════════════════════════════════════
   STARFIELD
════════════════════════════════════════════ */
(function buildStars() {
  const sf = $('starfield');
  for (let i = 0; i < 120; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const sz = Math.random() * 2 + 0.4;
    s.style.cssText = [
      `left:${Math.random() * 100}%`,
      `top:${Math.random() * 100}%`,
      `width:${sz}px`,
      `height:${sz}px`,
      `animation-duration:${(Math.random() * 4 + 2).toFixed(1)}s`,
      `animation-delay:${(Math.random() * 4).toFixed(1)}s`,
    ].join(';');
    sf.appendChild(s);
  }
})();

/* ════════════════════════════════════════════
   CATEGORY RIBBON
════════════════════════════════════════════ */
function buildRibbon() {
  $('catRibbon').innerHTML = CATEGORIES.map(c => `
    <button class="cat-btn${c.id === G.catId ? ' active' : ''}"
      data-cat="${c.id}">
      <span class="cat-icon">${c.icon}</span>${c.name}
    </button>`).join('');

  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      G.catId = btn.dataset.cat;
      buildRibbon();
      if (G.started) initGame();
    });
  });
}

/* ════════════════════════════════════════════
   START OVERLAY
════════════════════════════════════════════ */
function buildStartOverlay() {
  $('startCatGrid').innerHTML = CATEGORIES.map(c => `
    <div class="cat-card${c.id === G.catId ? ' sel' : ''}" data-cat="${c.id}">
      <div class="cat-card-icon">${c.icon}</div>
      <div>
        <div class="cat-card-name">${c.name}</div>
        <div class="cat-card-count">${c.cards.length} cards</div>
      </div>
    </div>`).join('');

  document.querySelectorAll('#startCatGrid .cat-card').forEach(card => {
    card.addEventListener('click', () => {
      G.catId = card.dataset.cat;
      document.querySelectorAll('#startCatGrid .cat-card').forEach(c =>
        c.classList.toggle('sel', c.dataset.cat === G.catId));
      buildRibbon();
    });
  });

  document.querySelectorAll('[data-sd]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.sd === G.diff);
    btn.addEventListener('click', () => {
      G.diff = btn.dataset.sd;
      document.querySelectorAll('[data-sd]').forEach(b =>
        b.classList.toggle('active', b.dataset.sd === G.diff));
      syncDiffBar();
    });
  });
}

function showStart() {
  $('winOverlay').classList.add('hidden');
  $('startOverlay').classList.remove('hidden');
  buildStartOverlay();
  clearInterval(G.timer);
}

/* ════════════════════════════════════════════
   DIFFICULTY BAR (in-game)
════════════════════════════════════════════ */
function syncDiffBar() {
  document.querySelectorAll('[data-d]').forEach(btn =>
    btn.classList.toggle('active', btn.dataset.d === G.diff));
}

function buildDiffBar() {
  document.querySelectorAll('[data-d]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.d === G.diff);
    btn.addEventListener('click', () => {
      G.diff = btn.dataset.d;
      syncDiffBar();
      if (G.started) initGame();
    });
  });
}

/* ════════════════════════════════════════════
   GAME INIT
════════════════════════════════════════════ */
function initGame() {
  clearInterval(G.timer);

  const d       = DIFF[G.diff];
  const needed  = (d.cols * d.rows) / 2;
  const cat     = CATEGORIES.find(c => c.id === G.catId);

  /* Build card pool — shuffle cat cards, duplicate pairs */
  let pool = shuffle(cat.cards);
  while (pool.length < needed) {
    pool = [...pool, ...shuffle(cat.cards.filter(c => !pool.includes(c)))];
  }
  pool = pool.slice(0, needed);

  const pairs = pool.flatMap((c, i) => [
    { ...c, uid: i + 'a' },
    { ...c, uid: i + 'b' },
  ]);

  G.cards     = shuffle(pairs);
  G.flipped   = [];
  G.matched   = [];
  G.moves     = 0;
  G.score     = 0;
  G.chain     = 0;
  G.bestChain = 0;
  G.locked    = false;
  G.timeLeft  = d.time;
  G.totalTime = d.time;

  buildRibbon();
  renderGrid(d.cols, d.rows);
  updateHUD();
  updateChain();
  updateTimer();
  startTimer();
  $('matchFill').style.width = '0%';
}

/* ════════════════════════════════════════════
   GRID RENDER
════════════════════════════════════════════ */
function renderGrid(cols, rows) {
  const grid = $('gameGrid');
  const vw   = Math.min(window.innerWidth - 120, 780);
  const vh   = window.innerHeight - 230;
  const cw   = Math.min(
    Math.floor((vw - cols * 10) / cols),
    Math.floor((vh - rows * 10) / rows)
  );
  const sz   = Math.max(46, Math.min(cw, 92));

  grid.style.gridTemplateColumns = `repeat(${cols}, ${sz}px)`;

  grid.innerHTML = G.cards.map((c, i) => `
    <div class="card" id="card-${i}" data-idx="${i}"
         style="width:${sz}px; height:${sz}px">
      <div class="card-face card-back">
        <div class="glyph">⬡</div>
      </div>
      <div class="card-face card-front rarity-${c.r}">
        <div style="font-size:${Math.round(sz * 0.36)}px; line-height:1">${c.e}</div>
        ${sz > 58 ? `<div class="card-label">${c.l}</div>` : ''}
      </div>
    </div>`).join('');

  /* Attach click listeners */
  grid.querySelectorAll('.card').forEach(el => {
    el.addEventListener('click', () => flip(parseInt(el.dataset.idx)));
  });
}

/* ════════════════════════════════════════════
   CARD FLIP
════════════════════════════════════════════ */
function flip(i) {
  if (G.locked)            return;
  if (G.flipped.includes(i)) return;
  if (G.matched.includes(i)) return;

  Audio.flip();
  $('card-' + i).classList.add('flipped');
  G.flipped.push(i);

  if (G.flipped.length === 2) {
    G.moves++;
    G.locked = true;
    $('hudMoves').textContent = G.moves;
    checkMatch();
  }
}

/* ════════════════════════════════════════════
   MATCH CHECK
════════════════════════════════════════════ */
function checkMatch() {
  const [a, b] = G.flipped;
  const ca = G.cards[a];
  const cb = G.cards[b];

  if (ca.e === cb.e) {
    /* ─ MATCH ─ */
    G.chain++;
    G.bestChain = Math.max(G.bestChain, G.chain);

    const mult   = Math.min(G.chain, 5);
    const base   = 10 + rarityPoints(ca.r);
    const points = base * mult;
    G.score += points;

    G.matched.push(a, b);

    setTimeout(() => {
      $('card-' + a).classList.add('matched');
      $('card-' + b).classList.add('matched');

      spawnMatchFX(a, ca.e);
      if (G.chain > 1) spawnMultPop('+' + points + ' ×' + mult);

      Audio.match();
      if (G.chain > 1) Audio.chainUp(G.chain);

      G.flipped = [];
      G.locked  = false;

      updateHUD();
      updateChain();
      updateMatchProgress();

      if (G.matched.length === G.cards.length) {
        setTimeout(winGame, 600);
      }
    }, 400);

  } else {
    /* ─ MISS ─ */
    G.chain = 0;
    updateChain();
    Audio.miss();

    setTimeout(() => {
      $('card-' + a).classList.remove('flipped');
      $('card-' + b).classList.remove('flipped');
      G.flipped = [];
      G.locked  = false;
    }, 800);
  }
}

/* ════════════════════════════════════════════
   HUD
════════════════════════════════════════════ */
function updateHUD() {
  const sv = $('hudScore');
  sv.textContent = G.score;
  sv.classList.remove('pop');
  void sv.offsetWidth;   // reflow to restart animation
  sv.classList.add('pop');

  $('hudMoves').textContent   = G.moves;
  $('hudMatches').textContent = (G.matched.length / 2) + '/' + (G.cards.length / 2);

  const key  = G.catId + G.diff;
  const best = G.bestScores[key] || 0;
  if (G.score > best) G.bestScores[key] = G.score;
  $('hudBest').textContent = G.bestScores[key] || '—';
}

/* ════════════════════════════════════════════
   CHAIN ORB
════════════════════════════════════════════ */
function updateChain() {
  const orb  = $('chainOrb');
  const fill = $('chainFill');

  $('chainNum').textContent = G.chain;
  orb.className = 'chain-orb';

  if      (G.chain >= 5) orb.classList.add('c3');
  else if (G.chain >= 3) orb.classList.add('c2');
  else if (G.chain >= 1) orb.classList.add('c1');

  fill.style.height = Math.min(G.chain * 16, 100) + '%';
}

/* ════════════════════════════════════════════
   MATCH PROGRESS
════════════════════════════════════════════ */
function updateMatchProgress() {
  const pct = (G.matched.length / G.cards.length) * 100;
  $('matchFill').style.width = pct + '%';
}

/* ════════════════════════════════════════════
   TIMER
════════════════════════════════════════════ */
function startTimer() {
  clearInterval(G.timer);
  G.timer = setInterval(() => {
    G.timeLeft--;
    updateTimer();
    if (G.timeLeft === 20) Audio.timeWarning();
    if (G.timeLeft <= 0) {
      clearInterval(G.timer);
      timeUp();
    }
  }, 1000);
}

function updateTimer() {
  const arc  = $('timerArc');
  const num  = $('timerNum');
  const pct  = G.timeLeft / G.totalTime;
  const circ = 163.4;

  arc.style.strokeDashoffset = (circ * (1 - pct)).toFixed(2);

  const warn = G.timeLeft <= 20;
  arc.style.stroke = warn ? 'var(--red)' : 'var(--cyan)';
  num.style.color  = warn ? 'var(--red)' : 'var(--text)';
  num.textContent  = G.timeLeft;
}

function timeUp() {
  showWin(true);
}

/* ════════════════════════════════════════════
   WIN
════════════════════════════════════════════ */
function winGame() {
  clearInterval(G.timer);
  Audio.win();
  showWin(false);
}

function calcReward(score) {
  let r = REWARDS[0];
  for (const rw of REWARDS) if (score >= rw.min) r = rw;
  return r;
}

function showWin(timeout) {
  const elapsed = G.totalTime - G.timeLeft;
  const reward  = calcReward(G.score);

  $('wScore').textContent  = G.score;
  $('wMoves').textContent  = G.moves;
  $('wTime').textContent   = elapsed + 's';
  $('wChain').textContent  = G.bestChain + '×';

  $('winTitle').textContent = timeout ? 'TIME EXPIRED' : 'NEXUS CLEARED';
  $('winSub').textContent   = timeout
    ? 'Session incomplete — ' + (G.matched.length / 2) + ' pairs found'
    : 'Memory sequence complete';

  $('rewardIcon').textContent = reward.icon;
  $('rewardName').textContent = reward.name;
  $('rewardDesc').textContent = reward.desc;

  $('winOverlay').classList.remove('hidden');
}

function restartGame() {
  $('winOverlay').classList.add('hidden');
  initGame();
}

/* ════════════════════════════════════════════
   VISUAL FX
════════════════════════════════════════════ */
function spawnMatchFX(idx, emoji) {
  const el = $('card-' + idx);
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const cx   = rect.left + rect.width  / 2;
  const cy   = rect.top  + rect.height / 2;

  /* Emoji float */
  const fx = document.createElement('div');
  fx.className = 'match-fx';
  fx.textContent = emoji;
  fx.style.left = (cx - 16) + 'px';
  fx.style.top  = (cy - 16) + 'px';
  document.body.appendChild(fx);
  setTimeout(() => fx.remove(), 1000);

  /* Ring expand */
  const ring = document.createElement('div');
  ring.className = 'ring-pop';
  ring.style.left   = rect.left + 'px';
  ring.style.top    = rect.top  + 'px';
  ring.style.width  = rect.width  + 'px';
  ring.style.height = rect.height + 'px';
  document.body.appendChild(ring);
  setTimeout(() => ring.remove(), 700);
}

function spawnMultPop(txt) {
  const old = document.querySelector('.mult-pop');
  if (old) old.remove();

  const el = document.createElement('div');
  el.className   = 'mult-pop';
  el.textContent = txt;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

/* ════════════════════════════════════════════
   BOOTSTRAP
════════════════════════════════════════════ */
(function init() {
  buildRibbon();
  buildDiffBar();
  buildStartOverlay();

  $('beginBtn').addEventListener('click', () => {
    $('startOverlay').classList.add('hidden');
    G.started = true;
    initGame();
  });

  $('playAgainBtn').addEventListener('click', restartGame);
  $('changeCatBtn').addEventListener('click', showStart);

  window.addEventListener('resize', () => {
    if (G.started && G.cards.length) {
      const d = DIFF[G.diff];
      renderGrid(d.cols, d.rows);
    }
  });
})();
