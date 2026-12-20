// BULLET MINI GAME - Phản xạ tốc độ An toàn thông tin
(() => {
  'use strict';

  const BULLET_STORAGE_KEY = 'epu_attt_bullet_v1';
  const PROGRESS_STORAGE_KEY = 'epu_attt_progress_v2';
  const KEY_LABELS = ['A', 'B', 'C', 'D'];
  const SHIELD_TARGET = 4;
  const SHIELD_SPEED_SEC = 3.0;
  const FEVER_STREAK = 5;
  const FREEZE_DURATION = 5.0;
  const POWERUP_STREAK_STEP = 6;

  const MODES = {
    bullet60: {
      id: 'bullet60',
      label: 'Bullet 60s',
      totalTime: 60,
      qTime: 8,
      fastBonusThreshold: 2.5,
      fastTimeBonus: 1.5,
      wrongPenalty: 3,
      goldenTimeBonus: 3,
      scoreMult: 1.0,
      lives: null,
      ranks: [6500, 4500, 2800, 1400]
    },
    bullet30: {
      id: 'bullet30',
      label: 'Siêu tốc 30s',
      totalTime: 30,
      qTime: 6,
      fastBonusThreshold: 2.0,
      fastTimeBonus: 1.0,
      wrongPenalty: 3,
      goldenTimeBonus: 2,
      scoreMult: 1.25,
      lives: null,
      ranks: [4000, 2800, 1800, 900]
    },
    survival: {
      id: 'survival',
      label: 'Sinh tồn',
      totalTime: null,
      qTimeBase: 7,
      qTimeMin: 3.5,
      qTimeStep: 0.2,
      scoreMult: 1.0,
      lives: 3,
      ranks: [5500, 3800, 2400, 1200]
    }
  };

  function defaultRecord() {
    return { bestScore: 0, bestStreak: 0, fastestMs: null, gamesPlayed: 0 };
  }

  function loadBulletData() {
    try {
      const raw = localStorage.getItem(BULLET_STORAGE_KEY);
      if (!raw) throw new Error('empty');
      const parsed = JSON.parse(raw);
      return {
        soundEnabled: parsed.soundEnabled !== false,
        records: {
          bullet60: { ...defaultRecord(), ...(parsed.records?.bullet60 || {}) },
          bullet30: { ...defaultRecord(), ...(parsed.records?.bullet30 || {}) },
          survival: { ...defaultRecord(), ...(parsed.records?.survival || {}) }
        }
      };
    } catch {
      return {
        soundEnabled: true,
        records: {
          bullet60: defaultRecord(),
          bullet30: defaultRecord(),
          survival: defaultRecord()
        }
      };
    }
  }

  function saveBulletData() {
    try {
      localStorage.setItem(BULLET_STORAGE_KEY, JSON.stringify(store));
    } catch {}
  }

  function loadUserProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function getMultiplier(streak) {
    if (streak >= 12) return 3.0;
    if (streak >= 8) return 2.5;
    if (streak >= 5) return 2.0;
    if (streak >= 3) return 1.5;
    return 1.0;
  }

  function formatSec(sec) {
    return `${Math.max(0, sec).toFixed(1)}s`;
  }

  function formatMs(ms) {
    if (ms === null || ms === undefined || !Number.isFinite(ms)) return '--';
    return `${(ms / 1000).toFixed(2)}s`;
  }

  // ===== Web Audio Synth =====
  let audioCtx = null;

  function ensureAudio() {
    if (!store.soundEnabled) return null;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch {
      return null;
    }
  }

  function playTone(freq, duration, type = 'sine', volume = 0.08, delay = 0, endFreq = null) {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {}
  }

  const Sound = {
    correct(streak) {
      const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
      const idx = Math.min(scale.length - 1, Math.max(0, streak - 1));
      const f = scale[idx];
      playTone(f, 0.13, 'triangle', 0.09, 0);
      if (streak >= FEVER_STREAK) {
        playTone(f * 1.25, 0.16, 'sine', 0.06, 0.055);
      }
    },
    wrong() {
      playTone(210, 0.14, 'sawtooth', 0.06, 0, 165);
      playTone(150, 0.2, 'triangle', 0.07, 0.1, 115);
    },
    shield() {
      playTone(440, 0.14, 'sine', 0.08, 0, 660);
      playTone(880, 0.18, 'triangle', 0.06, 0.07);
    },
    golden() {
      playTone(784, 0.1, 'sine', 0.07, 0);
      playTone(987.77, 0.1, 'sine', 0.07, 0.06);
      playTone(1174.66, 0.18, 'triangle', 0.08, 0.12);
    },
    powerup() {
      playTone(420, 0.16, 'sine', 0.08, 0, 960);
    },
    tick() {
      playTone(920, 0.04, 'square', 0.025, 0);
    },
    finish(isRecord) {
      if (isRecord) {
        [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
          playTone(n, 0.22, 'triangle', 0.08, i * 0.09);
        });
      } else {
        playTone(523.25, 0.16, 'triangle', 0.07, 0);
        playTone(659.25, 0.24, 'triangle', 0.07, 0.12);
      }
    }
  };

  // ===== State =====
  let store = loadBulletData();
  let selectedMode = 'bullet60';
  let selectedScope = 'theory';
  let screen = 'lobby'; // 'lobby' | 'play' | 'result'

  let game = null;
  let rafId = null;
  let lastFrameAt = 0;
  let nextTimeoutId = null;
  let toastTimeoutId = null;
  let deltaTimeoutId = null;
  let initialized = false;

  const el = {};

  function bindDom() {
    const ids = [
      'view-bullet', 'bullet-lobby', 'bullet-play', 'bullet-result',
      'bullet-mode-grid', 'bullet-scope-pills',
      'bullet-cnt-theory', 'bullet-cnt-all', 'bullet-cnt-wrong',
      'bullet-rec-score', 'bullet-rec-streak', 'bullet-rec-fastest', 'bullet-rec-games',
      'bullet-start-btn', 'bullet-sound-btn',
      'bullet-timer-wrap', 'bullet-timer-val', 'bullet-time-delta',
      'bullet-lives-wrap', 'bullet-lives-val', 'bullet-life-delta',
      'bullet-score-val', 'bullet-combo-badge', 'bullet-shield-badge',
      'bullet-sound-btn-play', 'bullet-quit-btn',
      'bullet-q-timer-bar', 'bullet-q-time-text', 'bullet-q-potential',
      'bullet-stage', 'bullet-float-layer', 'bullet-toast',
      'bullet-q-count', 'bullet-badge-golden', 'bullet-badge-fever',
      'bullet-badge-freeze', 'bullet-badge-double',
      'bullet-q-text', 'bullet-options',
      'bullet-pu-5050', 'bullet-pu-5050-cnt',
      'bullet-pu-freeze', 'bullet-pu-freeze-cnt',
      'bullet-pu-double', 'bullet-pu-double-cnt',
      'bullet-rank-badge', 'bullet-rank-title', 'bullet-record-flag',
      'bullet-result-mode-label', 'bullet-res-score', 'bullet-res-acc',
      'bullet-res-streak', 'bullet-res-avg', 'bullet-res-fastest', 'bullet-res-golden',
      'bullet-achievements', 'bullet-replay-btn', 'bullet-change-mode-btn',
      'bullet-wrong-review', 'bullet-wrong-title', 'bullet-wrong-list'
    ];
    ids.forEach(id => {
      el[id] = document.getElementById(id);
    });
  }

  function isBulletVisible() {
    if (typeof window.getCurrentTab === 'function') {
      return window.getCurrentTab() === 'bullet';
    }
    return Boolean(el['view-bullet'] && el['view-bullet'].style.display !== 'none');
  }

  function getDatabase() {
    return typeof QUESTIONS_DATABASE !== 'undefined' && Array.isArray(QUESTIONS_DATABASE)
      ? QUESTIONS_DATABASE
      : [];
  }

  function getScopePools() {
    const db = getDatabase();
    const progress = loadUserProgress();
    const theory = db.filter(q => !q.is_calc);
    const wrong = db.filter(q => progress[q.id] && progress[q.id].isSubmitted && !progress[q.id].isCorrect);
    return { theory, all: db, wrong };
  }

  function buildDeck() {
    const pools = getScopePools();
    let source = [];
    if (selectedScope === 'theory') {
      source = pools.theory.slice();
    } else if (selectedScope === 'wrong') {
      source = shuffle(pools.wrong);
      if (source.length < 10) {
        const chosenIds = new Set(source.map(q => q.id));
        const extra = shuffle(pools.theory.filter(q => !chosenIds.has(q.id)));
        source = source.concat(extra.slice(0, Math.max(0, 20 - source.length)));
      }
    } else {
      source = pools.all.slice();
    }
    if (!source.length) source = pools.all.slice();
    return shuffle(source).map(cloneShuffledQuestion);
  }

  function cloneShuffledQuestion(q) {
    const tagged = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correct }));
    const mixed = shuffle(tagged);
    return {
      id: q.id,
      question: q.question,
      options: mixed.map(x => x.text),
      correct: mixed.findIndex(x => x.isCorrect)
    };
  }

  function stopAllTimers() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (nextTimeoutId !== null) {
      clearTimeout(nextTimeoutId);
      nextTimeoutId = null;
    }
    if (toastTimeoutId !== null) {
      clearTimeout(toastTimeoutId);
      toastTimeoutId = null;
    }
    if (deltaTimeoutId !== null) {
      clearTimeout(deltaTimeoutId);
      deltaTimeoutId = null;
    }
  }

  function showScreen(name) {
    screen = name;
    el['bullet-lobby'].style.display = name === 'lobby' ? 'flex' : 'none';
    el['bullet-play'].style.display = name === 'play' ? 'flex' : 'none';
    el['bullet-result'].style.display = name === 'result' ? 'flex' : 'none';
  }

  function updateSoundButtons() {
    const on = store.soundEnabled;
    if (el['bullet-sound-btn']) {
      el['bullet-sound-btn'].textContent = on ? '🔊 Âm thanh: Bật' : '🔇 Âm thanh: Tắt';
      el['bullet-sound-btn'].setAttribute('aria-pressed', String(on));
    }
    if (el['bullet-sound-btn-play']) {
      el['bullet-sound-btn-play'].textContent = on ? '🔊' : '🔇';
      el['bullet-sound-btn-play'].setAttribute('aria-pressed', String(on));
    }
  }

  function renderLobby() {
    const pools = getScopePools();
    el['bullet-cnt-theory'].textContent = `(${pools.theory.length})`;
    el['bullet-cnt-all'].textContent = `(${pools.all.length})`;
    el['bullet-cnt-wrong'].textContent = `(${pools.wrong.length})`;

    el['bullet-mode-grid'].querySelectorAll('.bullet-mode-card').forEach(btn => {
      const active = btn.dataset.bmode === selectedMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    el['bullet-scope-pills'].querySelectorAll('.chip').forEach(chip => {
      chip.classList.toggle('active', chip.dataset.bscope === selectedScope);
    });

    const rec = store.records[selectedMode] || defaultRecord();
    el['bullet-rec-score'].textContent = rec.bestScore.toLocaleString('vi-VN');
    el['bullet-rec-streak'].textContent = String(rec.bestStreak);
    el['bullet-rec-fastest'].textContent = formatMs(rec.fastestMs);
    el['bullet-rec-games'].textContent = String(rec.gamesPlayed);
    updateSoundButtons();
  }

  // ===== Gameplay Helpers =====
  function getQuestionTimeLimit(mode, answeredCount) {
    if (mode.id === 'survival') {
      return Math.max(mode.qTimeMin, mode.qTimeBase - answeredCount * mode.qTimeStep);
    }
    return mode.qTime;
  }

  function showToast(msg) {
    clearTimeout(toastTimeoutId);
    el['bullet-toast'].textContent = msg;
    el['bullet-toast'].hidden = false;
    toastTimeoutId = setTimeout(() => {
      el['bullet-toast'].hidden = true;
    }, 1600);
  }

  function spawnFloat(text, variant = 'ok') {
    const node = document.createElement('div');
    node.className = `bullet-float-pop ${variant}`;
    node.textContent = text;
    el['bullet-float-layer'].appendChild(node);
    setTimeout(() => node.remove(), 950);
  }

  function showDelta(targetEl, text, positive) {
    if (!targetEl) return;
    targetEl.className = 'bullet-delta';
    void targetEl.offsetWidth;
    targetEl.textContent = text;
    targetEl.classList.add(positive ? 'show-pos' : 'show-neg');
    clearTimeout(deltaTimeoutId);
    deltaTimeoutId = setTimeout(() => {
      targetEl.className = 'bullet-delta';
      targetEl.textContent = '';
    }, 900);
  }

  function bumpScore() {
    const node = el['bullet-score-val'];
    node.classList.remove('is-bump');
    void node.offsetWidth;
    node.classList.add('is-bump');
  }

  function shakeStage() {
    const stage = el['bullet-stage'];
    stage.classList.remove('is-shake');
    void stage.offsetWidth;
    stage.classList.add('is-shake');
  }

  function renderHud() {
    if (!game) return;
    const mode = game.mode;
    const isTimed = mode.totalTime !== null;

    el['bullet-timer-wrap'].style.display = isTimed ? 'flex' : 'none';
    el['bullet-lives-wrap'].style.display = isTimed ? 'none' : 'flex';

    if (isTimed) {
      el['bullet-timer-val'].textContent = formatSec(game.globalTimeLeft);
      el['bullet-timer-wrap'].classList.toggle('is-urgent', game.globalTimeLeft <= 10 && game.freezeLeft <= 0);
      el['bullet-timer-wrap'].classList.toggle('is-frozen', game.freezeLeft > 0);
    } else {
      const hearts = '❤️'.repeat(Math.max(0, game.lives)) + '🖤'.repeat(Math.max(0, mode.lives - game.lives));
      el['bullet-lives-val'].textContent = hearts;
    }

    el['bullet-score-val'].textContent = game.score.toLocaleString('vi-VN');

    const mult = getMultiplier(game.streak);
    const fever = game.streak >= FEVER_STREAK;
    const comboEl = el['bullet-combo-badge'];
    comboEl.className = 'bullet-combo-badge';
    if (fever) {
      comboEl.classList.add('lvl-fever');
      comboEl.textContent = `x${mult} 🔥 ${game.streak}`;
    } else if (game.streak >= 3) {
      comboEl.classList.add('lvl-mid');
      comboEl.textContent = `x${mult} · ${game.streak}`;
    } else {
      comboEl.textContent = game.streak > 0 ? `x${mult} · ${game.streak}` : 'x1';
    }

    const shieldEl = el['bullet-shield-badge'];
    shieldEl.classList.toggle('has-shield', game.hasShield);
    shieldEl.textContent = game.hasShield ? '🛡️ Sẵn sàng' : `🛡️ ${game.fastStreak}/${SHIELD_TARGET}`;

    el['bullet-badge-golden'].hidden = !game.isGolden;
    el['bullet-badge-fever'].hidden = !fever;
    el['bullet-badge-freeze'].hidden = game.freezeLeft <= 0;
    el['bullet-badge-double'].hidden = !game.doubleActive;

    el['bullet-stage'].classList.toggle('is-golden', game.isGolden);
    el['bullet-stage'].classList.toggle('is-fever', fever && !game.isGolden);
    el['bullet-stage'].classList.toggle('is-frozen', game.freezeLeft > 0);

    // Power-up buttons
    el['bullet-pu-5050-cnt'].textContent = String(game.powerups.fifty);
    el['bullet-pu-freeze-cnt'].textContent = String(game.powerups.freeze);
    el['bullet-pu-double-cnt'].textContent = String(game.powerups.double);

    const locked = game.isTransitioning;
    el['bullet-pu-5050'].disabled = locked || game.powerups.fifty <= 0 || game.usedFiftyOnQ;
    el['bullet-pu-freeze'].disabled = locked || game.powerups.freeze <= 0;
    el['bullet-pu-double'].disabled = locked || game.powerups.double <= 0 || game.doubleActive;
    el['bullet-pu-double'].classList.toggle('is-active', game.doubleActive);
  }

  function renderSpeedBar() {
    if (!game) return;
    const ratio = game.qTimeLimit > 0 ? Math.max(0, Math.min(1, game.qTimeLeft / game.qTimeLimit)) : 0;
    const fill = el['bullet-q-timer-bar'];
    fill.style.transform = `scaleX(${ratio})`;
    fill.classList.toggle('is-frozen', game.freezeLeft > 0);
    fill.classList.toggle('is-warn', game.freezeLeft <= 0 && ratio <= 0.5 && ratio > 0.25);
    fill.classList.toggle('is-danger', game.freezeLeft <= 0 && ratio <= 0.25);

    const speedBonus = Math.round(150 * ratio);
    if (game.freezeLeft > 0) {
      el['bullet-q-time-text'].textContent = `❄️ ${game.freezeLeft.toFixed(1)}s`;
    } else {
      el['bullet-q-time-text'].textContent = formatSec(game.qTimeLeft);
    }
    const mult = getMultiplier(game.streak + 1) * game.mode.scoreMult * (game.doubleActive ? 2 : 1) * (game.isGolden ? 2 : 1);
    el['bullet-q-potential'].textContent = `~+${Math.round((100 + speedBonus) * mult)}đ`;
  }

  function loadNextQuestion() {
    if (!game || game.ended) return;
    if (game.deckIndex >= game.deck.length) {
      game.deck = buildDeck();
      game.deckIndex = 0;
    }

    const q = game.deck[game.deckIndex++];
    game.currentQ = q;
    game.qNumber += 1;
    game.isTransitioning = false;
    game.usedFiftyOnQ = false;
    game.doubleActive = false;
    game.eliminatedSet = new Set();

    game.isGolden = game.qNumber === game.nextGoldenAt;
    if (game.isGolden) {
      game.nextGoldenAt = game.qNumber + randInt(6, 9);
      Sound.golden();
      showToast('✨ CÂU HỎI VÀNG! Đúng được x2 điểm & thưởng giờ/mạng!');
    }

    game.qTimeLimit = getQuestionTimeLimit(game.mode, game.totalAnswered);
    game.qTimeLeft = game.qTimeLimit;
    game.qElapsedSec = 0;

    el['bullet-q-count'].textContent = `Câu ${game.qNumber}`;
    el['bullet-q-text'].textContent = q.question;

    el['bullet-options'].replaceChildren();
    q.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-item';
      btn.dataset.idx = String(idx);

      const key = document.createElement('span');
      key.className = 'option-key';
      key.textContent = KEY_LABELS[idx] || String(idx + 1);

      const txt = document.createElement('span');
      txt.className = 'option-text';
      txt.textContent = optText;

      btn.append(key, txt);
      btn.addEventListener('click', () => handleAnswer(idx));
      el['bullet-options'].appendChild(btn);
    });

    renderHud();
    renderSpeedBar();
  }

  function startGame() {
    stopAllTimers();
    ensureAudio();

    const mode = MODES[selectedMode] || MODES.bullet60;
    const deck = buildDeck();
    if (!deck.length) {
      showToast('Không tìm thấy câu hỏi để bắt đầu!');
      return;
    }

    game = {
      mode,
      deck,
      deckIndex: 0,
      currentQ: null,
      qNumber: 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      fastStreak: 0,
      hasShield: false,
      shieldSavedCount: 0,
      enteredFever: false,
      totalAnswered: 0,
      correctCount: 0,
      goldenHits: 0,
      responseTimesMs: [],
      fastestMs: null,
      wrongLog: [],
      globalTimeLeft: mode.totalTime,
      lastTickSec: mode.totalTime !== null ? Math.ceil(mode.totalTime) : null,
      lives: mode.lives,
      qTimeLimit: mode.qTime || mode.qTimeBase,
      qTimeLeft: mode.qTime || mode.qTimeBase,
      qElapsedSec: 0,
      freezeLeft: 0,
      isGolden: false,
      nextGoldenAt: randInt(5, 8),
      doubleActive: false,
      usedFiftyOnQ: false,
      eliminatedSet: new Set(),
      powerups: { fifty: 1, freeze: 1, double: 1 },
      isTransitioning: false,
      ended: false
    };

    el['bullet-float-layer'].replaceChildren();
    el['bullet-toast'].hidden = true;
    showScreen('play');
    loadNextQuestion();

    lastFrameAt = performance.now();
    rafId = requestAnimationFrame(gameLoop);
  }

  function gameLoop(now) {
    if (!game || game.ended) return;
    const dt = Math.min(0.1, Math.max(0, (now - lastFrameAt) / 1000));
    lastFrameAt = now;

    if (!game.isTransitioning) {
      if (game.freezeLeft > 0) {
        game.freezeLeft = Math.max(0, game.freezeLeft - dt);
        if (game.freezeLeft === 0) {
          renderHud();
        }
      } else {
        // Global timer
        if (game.mode.totalTime !== null) {
          game.globalTimeLeft = Math.max(0, game.globalTimeLeft - dt);
          const ceilSec = Math.ceil(game.globalTimeLeft);
          if (ceilSec <= 10 && ceilSec > 0 && ceilSec !== game.lastTickSec) {
            game.lastTickSec = ceilSec;
            Sound.tick();
          }
          if (game.globalTimeLeft <= 0) {
            el['bullet-timer-val'].textContent = '0.0s';
            finishGame();
            return;
          }
        }
        // Per-question timer
        game.qElapsedSec += dt;
        game.qTimeLeft = Math.max(0, game.qTimeLeft - dt);
        if (game.qTimeLeft <= 0) {
          handleAnswer(-1); // Timeout
        }
      }
    }

    if (game && !game.ended) {
      if (game.mode.totalTime !== null) {
        el['bullet-timer-val'].textContent = formatSec(game.globalTimeLeft);
        el['bullet-timer-wrap'].classList.toggle('is-urgent', game.globalTimeLeft <= 10 && game.freezeLeft <= 0);
        el['bullet-timer-wrap'].classList.toggle('is-frozen', game.freezeLeft > 0);
      }
      renderSpeedBar();
      rafId = requestAnimationFrame(gameLoop);
    }
  }

  function handleAnswer(selectedIdx) {
    if (!game || game.ended || game.isTransitioning) return;
    if (selectedIdx >= 0 && game.eliminatedSet.has(selectedIdx)) return;

    game.isTransitioning = true;
    const q = game.currentQ;
    const isTimeout = selectedIdx < 0;
    const isCorrect = !isTimeout && selectedIdx === q.correct;
    const elapsedSec = game.qElapsedSec;
    const elapsedMs = Math.round(elapsedSec * 1000);

    const optBtns = el['bullet-options'].querySelectorAll('.option-item');
    optBtns.forEach((btn, idx) => {
      btn.classList.add('locked');
      btn.disabled = true;
      if (idx === q.correct) btn.classList.add('correct');
      else if (idx === selectedIdx) btn.classList.add('wrong');
    });

    game.totalAnswered += 1;

    if (isCorrect) {
      game.correctCount += 1;
      game.streak += 1;
      if (game.streak > game.bestStreak) game.bestStreak = game.streak;
      const fever = game.streak >= FEVER_STREAK;
      if (fever && !game.enteredFever) {
        game.enteredFever = true;
        showToast('🔥 BẠN ĐÃ VÀO FEVER MODE! (+0.5s mỗi câu nhanh)');
      }

      game.responseTimesMs.push(elapsedMs);
      if (game.fastestMs === null || elapsedMs < game.fastestMs) {
        game.fastestMs = elapsedMs;
      }

      const speedRatio = Math.max(0, 1 - elapsedSec / game.qTimeLimit);
      const speedBonus = Math.round(150 * speedRatio);
      const comboMult = getMultiplier(game.streak);
      const points = Math.round(
        (100 + speedBonus) *
        comboMult *
        game.mode.scoreMult *
        (game.doubleActive ? 2 : 1) *
        (game.isGolden ? 2 : 1)
      );
      game.score += points;
      bumpScore();

      // Time or life rewards
      let addedTime = 0;
      if (game.mode.totalTime !== null) {
        if (elapsedSec < game.mode.fastBonusThreshold) {
          addedTime += game.mode.fastTimeBonus;
          if (fever) addedTime += 0.5;
        }
        if (game.isGolden && elapsedSec < 4.0) {
          addedTime += game.mode.goldenTimeBonus;
        }
        if (addedTime > 0) {
          game.globalTimeLeft += addedTime;
          showDelta(el['bullet-time-delta'], `+${addedTime.toFixed(1).replace(/\.0$/, '')}s`, true);
        }
      } else if (game.isGolden && elapsedSec < 4.0 && game.lives < game.mode.lives) {
        game.lives += 1;
        showDelta(el['bullet-life-delta'], '+1 ❤️', true);
      }

      if (game.isGolden) game.goldenHits += 1;

      // Speed label popup
      const tag = elapsedSec < 1.2 ? ' ⚡ THẦN TỐC!' : elapsedSec < 2.5 ? ' 🚀 NHANH!' : '';
      spawnFloat(`+${points}${tag}`, game.isGolden ? 'gold' : 'ok');
      Sound.correct(game.streak);

      // Auto Shield charge
      if (!game.hasShield) {
        if (elapsedSec < SHIELD_SPEED_SEC) {
          game.fastStreak += 1;
          if (game.fastStreak >= SHIELD_TARGET) {
            game.hasShield = true;
            game.fastStreak = 0;
            showToast('🛡️ Nhận Khiên Bảo Vệ! (Đỡ 1 lần sai/hết giờ)');
          }
        } else {
          game.fastStreak = 0;
        }
      }

      // Bonus power-up every 6 streak
      if (game.streak > 0 && game.streak % POWERUP_STREAK_STEP === 0) {
        const keys = ['fifty', 'freeze', 'double'];
        const labels = { fifty: '50/50', freeze: '❄️ Đóng băng', double: '⚡ X2 Điểm' };
        const pick = keys[Math.floor(Math.random() * keys.length)];
        game.powerups[pick] += 1;
        showToast(`🎁 Chuỗi ${game.streak}! Thưởng +1 ${labels[pick]}`);
      }

      renderHud();
      nextTimeoutId = setTimeout(loadNextQuestion, 240);
    } else {
      // Wrong or timeout
      game.wrongLog.push({
        question: q.question,
        picked: isTimeout ? 'Hết thời gian câu hỏi' : q.options[selectedIdx],
        correct: q.options[q.correct]
      });
      game.fastStreak = 0;
      shakeStage();

      if (game.hasShield) {
        game.hasShield = false;
        game.shieldSavedCount += 1;
        spawnFloat('🛡️ Khiên đã đỡ đòn!', 'shield');
        Sound.shield();
        renderHud();
        nextTimeoutId = setTimeout(loadNextQuestion, 700);
      } else {
        game.streak = 0;
        Sound.wrong();
        if (game.mode.totalTime !== null) {
          game.globalTimeLeft = Math.max(0, game.globalTimeLeft - game.mode.wrongPenalty);
          showDelta(el['bullet-time-delta'], `-${game.mode.wrongPenalty}s`, false);
          spawnFloat(isTimeout ? 'Hết giờ câu!' : `-${game.mode.wrongPenalty}s`, 'bad');
          renderHud();
          if (game.globalTimeLeft <= 0) {
            nextTimeoutId = setTimeout(finishGame, 550);
          } else {
            nextTimeoutId = setTimeout(loadNextQuestion, 750);
          }
        } else {
          game.lives = Math.max(0, game.lives - 1);
          showDelta(el['bullet-life-delta'], '-1 ❤️', false);
          spawnFloat(isTimeout ? 'Hết giờ! -1 ❤️' : 'Sai! -1 ❤️', 'bad');
          renderHud();
          if (game.lives <= 0) {
            nextTimeoutId = setTimeout(finishGame, 550);
          } else {
            nextTimeoutId = setTimeout(loadNextQuestion, 750);
          }
        }
      }
    }
  }

  // ===== Power-ups =====
  function useFiftyFifty() {
    if (!game || game.ended || game.isTransitioning || game.powerups.fifty <= 0 || game.usedFiftyOnQ) return;
    const wrongIndices = game.currentQ.options
      .map((_, i) => i)
      .filter(i => i !== game.currentQ.correct && !game.eliminatedSet.has(i));
    const toRemove = shuffle(wrongIndices).slice(0, 2);
    if (!toRemove.length) return;

    game.powerups.fifty -= 1;
    game.usedFiftyOnQ = true;
    const optBtns = el['bullet-options'].querySelectorAll('.option-item');
    toRemove.forEach(idx => {
      game.eliminatedSet.add(idx);
      if (optBtns[idx]) {
        optBtns[idx].classList.add('is-eliminated');
        optBtns[idx].disabled = true;
      }
    });
    Sound.powerup();
    showToast('Đã loại bỏ 2 phương án sai!');
    renderHud();
  }

  function useFreeze() {
    if (!game || game.ended || game.isTransitioning || game.powerups.freeze <= 0) return;
    game.powerups.freeze -= 1;
    game.freezeLeft += FREEZE_DURATION;
    Sound.powerup();
    showToast(`❄️ Đóng băng thời gian ${FREEZE_DURATION}s!`);
    renderHud();
    renderSpeedBar();
  }

  function useDouble() {
    if (!game || game.ended || game.isTransitioning || game.powerups.double <= 0 || game.doubleActive) return;
    game.powerups.double -= 1;
    game.doubleActive = true;
    Sound.powerup();
    showToast('⚡ Đã kích hoạt X2 Điểm cho câu này!');
    renderHud();
    renderSpeedBar();
  }

  // ===== Finish & Results =====
  function computeRank(mode, score) {
    const [sp, s, a, b] = mode.ranks;
    if (score >= sp) return { code: 'S+', cls: 'rank-sp', title: 'Thần Tốc ATTT' };
    if (score >= s) return { code: 'S', cls: 'rank-s', title: 'Bậc Thầy Phản Xạ' };
    if (score >= a) return { code: 'A', cls: 'rank-a', title: 'Chuyên Gia Mật Mã' };
    if (score >= b) return { code: 'B', cls: 'rank-b', title: 'Chiến Binh An Toàn' };
    return { code: 'C', cls: 'rank-c', title: 'Tân Binh Tốc Độ' };
  }

  function finishGame() {
    if (!game || game.ended) return;
    game.ended = true;
    stopAllTimers();

    const modeId = game.mode.id;
    const rec = store.records[modeId] || defaultRecord();
    const isNewRecord = game.score > rec.bestScore && game.score > 0;

    rec.gamesPlayed += 1;
    if (game.score > rec.bestScore) rec.bestScore = game.score;
    if (game.bestStreak > rec.bestStreak) rec.bestStreak = game.bestStreak;
    if (game.fastestMs !== null && (rec.fastestMs === null || game.fastestMs < rec.fastestMs)) {
      rec.fastestMs = game.fastestMs;
    }
    store.records[modeId] = rec;
    saveBulletData();

    Sound.finish(isNewRecord);

    const rank = computeRank(game.mode, game.score);
    el['bullet-rank-badge'].className = `bullet-rank-badge ${rank.cls}`;
    el['bullet-rank-badge'].textContent = rank.code;
    el['bullet-rank-title'].textContent = rank.title;
    el['bullet-record-flag'].hidden = !isNewRecord;
    el['bullet-result-mode-label'].textContent = game.mode.label;

    const acc = game.totalAnswered > 0 ? Math.round((game.correctCount / game.totalAnswered) * 100) : 0;
    const avgMs = game.responseTimesMs.length > 0
      ? Math.round(game.responseTimesMs.reduce((s, x) => s + x, 0) / game.responseTimesMs.length)
      : null;

    el['bullet-res-score'].textContent = game.score.toLocaleString('vi-VN');
    el['bullet-res-acc'].textContent = `${game.correctCount}/${game.totalAnswered} (${acc}%)`;
    el['bullet-res-streak'].textContent = String(game.bestStreak);
    el['bullet-res-avg'].textContent = formatMs(avgMs);
    el['bullet-res-fastest'].textContent = formatMs(game.fastestMs);
    el['bullet-res-golden'].textContent = String(game.goldenHits);

    // Mini badges
    const badges = [];
    if (isNewRecord) badges.push('👑 Phá Kỷ Lục');
    if (game.fastestMs !== null && game.fastestMs < 1200) badges.push('⚡ Chớp Nhoáng (<1.2s)');
    if (game.totalAnswered >= 8 && game.wrongLog.length === 0) badges.push('🎯 Bách Phát Bách Trúng');
    if (game.enteredFever) badges.push('🔥 Chế Độ Bùng Cháy');
    if (game.shieldSavedCount > 0) badges.push('🛡️ Phá Khiên Sống Sót');
    if (game.goldenHits > 0) badges.push('✨ Săn Câu Vàng');
    if (game.bestStreak >= 10) badges.push('💪 Chuỗi 10+');

    el['bullet-achievements'].replaceChildren();
    badges.forEach(text => {
      const chip = document.createElement('span');
      chip.className = 'bullet-ach-chip';
      chip.textContent = text;
      el['bullet-achievements'].appendChild(chip);
    });

    // Wrong review
    const hasWrong = game.wrongLog.length > 0;
    el['bullet-wrong-review'].hidden = !hasWrong;
    el['bullet-wrong-list'].replaceChildren();
    if (hasWrong) {
      el['bullet-wrong-title'].textContent = `Xem lại ${game.wrongLog.length} câu sai trong ván`;
      game.wrongLog.forEach(item => {
        const card = document.createElement('div');
        card.className = 'bullet-wrong-item';

        const qEl = document.createElement('div');
        qEl.className = 'bullet-wrong-q';
        qEl.textContent = item.question;

        const pEl = document.createElement('div');
        pEl.className = 'bullet-wrong-picked';
        pEl.textContent = `Bạn chọn: ${item.picked}`;

        const cEl = document.createElement('div');
        cEl.className = 'bullet-wrong-correct';
        cEl.textContent = `Đáp án đúng: ${item.correct}`;

        card.append(qEl, pEl, cEl);
        el['bullet-wrong-list'].appendChild(card);
      });
    }

    showScreen('result');
  }

  function quitToLobby() {
    stopAllTimers();
    game = null;
    renderLobby();
    showScreen('lobby');
  }

  function toggleSound() {
    store.soundEnabled = !store.soundEnabled;
    saveBulletData();
    updateSoundButtons();
    if (store.soundEnabled) Sound.powerup();
  }

  function setupListeners() {
    el['bullet-mode-grid'].addEventListener('click', e => {
      const card = e.target.closest('.bullet-mode-card');
      if (!card) return;
      selectedMode = card.dataset.bmode;
      renderLobby();
    });

    el['bullet-scope-pills'].addEventListener('click', e => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      selectedScope = chip.dataset.bscope;
      renderLobby();
    });

    el['bullet-start-btn'].addEventListener('click', startGame);
    el['bullet-replay-btn'].addEventListener('click', startGame);
    el['bullet-change-mode-btn'].addEventListener('click', quitToLobby);
    el['bullet-quit-btn'].addEventListener('click', quitToLobby);
    el['bullet-sound-btn'].addEventListener('click', toggleSound);
    el['bullet-sound-btn-play'].addEventListener('click', toggleSound);

    el['bullet-pu-5050'].addEventListener('click', useFiftyFifty);
    el['bullet-pu-freeze'].addEventListener('click', useFreeze);
    el['bullet-pu-double'].addEventListener('click', useDouble);

    window.addEventListener('keydown', e => {
      if (!isBulletVisible()) return;
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.isComposing || window.isCasioFocused?.()) return;
      if (e.target.closest('input, textarea, select, [contenteditable]')) return;

      const key = e.key.toLowerCase();

      if (screen === 'lobby' || screen === 'result') {
        if ((key === ' ' || key === 'enter') && !e.repeat) {
          if (e.target.matches('button:focus-visible') && key === 'enter') return;
          e.preventDefault();
          startGame();
        }
        return;
      }

      if (screen === 'play' && game && !game.ended) {
        if (key === 'escape') {
          e.preventDefault();
          quitToLobby();
          return;
        }
        const digit = /^[1-4]$/.test(key) ? Number(key) - 1 : 'abcd'.indexOf(key);
        if (digit >= 0 && key.length === 1) {
          e.preventDefault();
          if (e.target.matches('button')) e.target.blur();
          handleAnswer(digit);
        } else if (key === 'q') {
          e.preventDefault();
          useFiftyFifty();
        } else if (key === 'w') {
          e.preventDefault();
          useFreeze();
        } else if (key === 'e') {
          e.preventDefault();
          useDouble();
        }
      }
    });
  }

  function initOnce() {
    if (initialized) return;
    bindDom();
    if (!el['view-bullet']) return;
    setupListeners();
    initialized = true;
  }

  window.BulletGame = {
    onEnterTab() {
      initOnce();
      if (!initialized) return;
      stopAllTimers();
      game = null;
      renderLobby();
      showScreen('lobby');
    },
    onLeaveTab() {
      stopAllTimers();
      game = null;
    }
  };
})();
