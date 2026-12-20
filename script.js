// NGÂN HÀNG ÔN THI AN TOÀN & BẢO MẬT THÔNG TIN - EPU
// Giao diện tối giản 100% Trắc nghiệm: Tách biệt Lý thuyết thuần & Tính toán (kèm mẹo nhanh)

const STORAGE_PROGRESS_KEY = 'epu_attt_progress_v2';
const PHASE_SIZE = 50;

// Dùng cùng thứ tự với bản Word A6, giữ nguyên ID để bảo toàn tiến độ.
function calcSortKey(question) {
  const letters = { 'ă': 'a1', 'â': 'a2', 'đ': 'd1', 'ê': 'e1', 'ô': 'o1', 'ơ': 'o2', 'ư': 'u1' };
  return question.toLowerCase().normalize('NFD')
    .replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC')
    .replace(/[^\p{L}\p{N}]/gu, '')
    .replace(/[ăâđêôơư]/g, ch => letters[ch]);
}

const calcQuestions = QUESTIONS_DATABASE.filter(q => q.is_calc)
  .map(q => ({ q, key: calcSortKey(q.question) }))
  .sort((a, b) => a.key === b.key ? a.q.num - b.q.num : a.key < b.key ? -1 : 1)
  .map(entry => entry.q);
const calcNumbers = new Map(calcQuestions.map((q, i) => [q.id, i + 1]));

// State
let currentTab = 'theory'; // 'theory' | 'calc' | 'exam' | 'ref'
let currentPhase = 0; // 0-based phase index or 'all'
let quizFilter = 'all'; // 'all' | 'wrong' | 'unanswered'
let quizSourceFilter = 'all';
let quizCalcTypeFilter = 'all';
let quizCalcMemFilter = 'all'; // 'all' | 'memorable' | 'tricky'
let quizShuffleOrder = null;
let instantMode = true;
let currentQuestionList = [];
let currentIndex = 0;
let userAnswers = {}; // { [qId]: { selectedOption, isSubmitted, isCorrect } }
let isHintVisible = false;

// Exam State
let examItems = [];
let examSelections = [];
let examSubmitted = false;
let examReviewFilter = 'all'; // 'all' | 'wrong'

// Search State
let searchMatches = [];
let searchDisplayLimit = 60;

// DOM Elements
const tabBtns = document.querySelectorAll('.pill-tab');
const viewQuiz = document.getElementById('view-quiz');
const viewExam = document.getElementById('view-exam');
const viewRef = document.getElementById('view-ref');
const headerSubtitle = document.getElementById('header-subtitle');
const themeToggleBtn = document.getElementById('theme-toggle-btn');

// Quiz DOM
const quizModePills = document.querySelectorAll('#quiz-mode-pills .chip');
const phaseBarEl = document.getElementById('phase-bar');
const phasePillsEl = document.getElementById('phase-pills');
const calcTypeFilterEl = document.getElementById('calc-type-filter');
const calcMemorizeBarEl = document.getElementById('calc-memorize-bar');
const calcMemPills = document.querySelectorAll('#calc-mem-pills .chip');
const qMemBadge = document.getElementById('q-mem-badge');
const sourceFilterEl = document.getElementById('source-filter');
const shuffleQuizBtn = document.getElementById('shuffle-quiz-btn');
const instantModeToggle = document.getElementById('instant-mode-toggle');
const quizThinProgressFill = document.getElementById('quiz-thin-progress-fill');
const qCurrentBadge = document.getElementById('q-current-badge');
const qSourceBadge = document.getElementById('q-source-badge');
const qCalcBadge = document.getElementById('q-calc-badge');
const calcTypeBox = document.getElementById('calc-type-box');
const calcTypeTitle = document.getElementById('calc-type-title');
const calcTypeFormula = document.getElementById('calc-type-formula');
const toggleAlphaTableBtn = document.getElementById('toggle-alpha-table-btn');
const alphaTableStrip = document.getElementById('alpha-table-strip');
const openCasioInlineBtn = document.getElementById('open-casio-inline-btn');
const qTitle = document.getElementById('q-title');
const optionsList = document.getElementById('options-list');
const hintToggleBtn = document.getElementById('hint-toggle-btn');
const hintBox = document.getElementById('hint-box');
const hintContent = document.getElementById('hint-content');
const explanationCard = document.getElementById('explanation-card');
const explanationContent = document.getElementById('explanation-content');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const resetBtn = document.getElementById('reset-btn');
const statCorrect = document.getElementById('stat-correct');
const statWrong = document.getElementById('stat-wrong');
const statRate = document.getElementById('stat-rate');
const progressText = document.getElementById('progress-text');
const questionGrid = document.getElementById('question-grid');

// Exam DOM
const examSetup = document.getElementById('exam-setup');
const examPaper = document.getElementById('exam-paper');
const examCountSelect = document.getElementById('exam-count-select');
const examScopeSelect = document.getElementById('exam-scope-select');
const startExamBtn = document.getElementById('start-exam-btn');
const examBackBtn = document.getElementById('exam-back-btn');
const submitExamBtn = document.getElementById('submit-exam-btn');
const submitExamBottomBtn = document.getElementById('submit-exam-bottom-btn');
const examResultEl = document.getElementById('exam-result');
const examProgressLabel = document.getElementById('exam-progress-label');
const examReviewFilters = document.getElementById('exam-review-filters');
const examFilterAllBtn = document.getElementById('exam-filter-all');
const examFilterWrongBtn = document.getElementById('exam-filter-wrong');
const examQuestionsEl = document.getElementById('exam-questions');
const examBottomActions = document.getElementById('exam-bottom-actions');

// Ref DOM
const refTabSearch = document.getElementById('ref-tab-search');
const refTabFormulas = document.getElementById('ref-tab-formulas');
const refSearchPane = document.getElementById('ref-search-pane');
const refFormulasPane = document.getElementById('ref-formulas-pane');
const searchInput = document.getElementById('search-input');
const searchSourceFilter = document.getElementById('search-source-filter');
const searchCalcOnly = document.getElementById('search-calc-only');
const searchCountEl = document.getElementById('search-count');
const searchResultsEl = document.getElementById('search-results');
const searchMoreBtn = document.getElementById('search-more-btn');

// Helpers
function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function normalizeQuizOptionsDeterministically() {
  QUESTIONS_DATABASE.forEach(q => {
    const tagged = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correct }));
    let seed = hashString(q.id);
    for (let i = tagged.length - 1; i > 0; i--) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
    }
    q.options = tagged.map(t => t.text);
    q.correct = tagged.findIndex(t => t.isCorrect);
  });
}

function stripAccents(str) {
  return String(str || '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function fisherYatesShuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveStorage(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {}
}

// Init
function populateCalcTypeFilter() {
  if (!calcTypeFilterEl || typeof CALC_CATEGORIES === 'undefined') return;
  Object.keys(CALC_CATEGORIES).forEach(key => {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = CALC_CATEGORIES[key].title;
    calcTypeFilterEl.appendChild(opt);
  });
}

function populateAlphaTableStrip() {
  if (!alphaTableStrip) return;
  alphaTableStrip.innerHTML = '';
  for (let i = 0; i < 26; i++) {
    const span = document.createElement('span');
    span.className = 'alpha-cell';
    span.textContent = `${String.fromCharCode(65 + i)}=${i}`;
    alphaTableStrip.appendChild(span);
  }
}

function init() {
  normalizeQuizOptionsDeterministically();
  userAnswers = loadStorage(STORAGE_PROGRESS_KEY, {});
  populateCalcTypeFilter();
  populateAlphaTableStrip();

  setupTheme();
  setupEventListeners();
  updateBadges();
  switchTab('theory');
  renderFormulas();
}

function updateBadges() {
  const totalCount = QUESTIONS_DATABASE.length;
  const theoryList = QUESTIONS_DATABASE.filter(q => !q.is_calc);
  const calcList = QUESTIONS_DATABASE.filter(q => q.is_calc);

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setTxt('badge-theory', String(theoryList.length));
  setTxt('badge-calc', String(calcList.length));

  const memCount = calcList.filter(q => q.calc_memorable).length;
  setTxt('cnt-cmem-all', `(${calcList.length})`);
  setTxt('cnt-cmem-mem', `(${memCount})`);
  setTxt('cnt-cmem-tricky', `(${calcList.length - memCount})`);

  const scopePool = getPhaseSlice(getTabBasePool());
  const wrongCount = scopePool.filter(q => userAnswers[q.id] && userAnswers[q.id].isSubmitted && !userAnswers[q.id].isCorrect).length;
  const answeredCount = scopePool.filter(q => userAnswers[q.id] && userAnswers[q.id].isSubmitted).length;

  setTxt('cnt-q-all', `(${scopePool.length})`);
  setTxt('cnt-q-wrong', `(${wrongCount})`);
  setTxt('cnt-q-unanswered', `(${Math.max(0, scopePool.length - answeredCount)})`);

  if (headerSubtitle) {
    headerSubtitle.textContent = `EPU • ${totalCount} trắc nghiệm (${theoryList.length} lý thuyết • ${calcList.length} tính toán)`;
  }

  renderPhaseBar();
}

function getTabBasePool() {
  let pool = currentTab === 'calc'
    ? calcQuestions
    : QUESTIONS_DATABASE.filter(q => !q.is_calc);

  if (currentTab === 'calc' && quizCalcTypeFilter !== 'all') {
    pool = pool.filter(q => q.calc_type === quizCalcTypeFilter);
  }
  if (currentTab === 'calc' && quizCalcMemFilter === 'memorable') {
    pool = pool.filter(q => q.calc_memorable === true);
  } else if (currentTab === 'calc' && quizCalcMemFilter === 'tricky') {
    pool = pool.filter(q => !q.calc_memorable);
  }
  if (quizSourceFilter !== 'all') {
    pool = pool.filter(q => q.source === quizSourceFilter);
  }
  return pool;
}

function getPhaseSlice(pool) {
  if (!pool.length || pool.length <= PHASE_SIZE || currentPhase === 'all') {
    return pool;
  }
  const numPhases = Math.ceil(pool.length / PHASE_SIZE);
  if (typeof currentPhase !== 'number' || currentPhase < 0 || currentPhase >= numPhases) {
    currentPhase = 0;
  }
  return pool.slice(currentPhase * PHASE_SIZE, (currentPhase + 1) * PHASE_SIZE);
}

function renderPhaseBar() {
  if (!phaseBarEl || !phasePillsEl) return;
  const pool = getTabBasePool();
  if (pool.length <= PHASE_SIZE) {
    phaseBarEl.style.display = 'none';
    return;
  }

  phaseBarEl.style.display = 'flex';
  phasePillsEl.innerHTML = '';
  const numPhases = Math.ceil(pool.length / PHASE_SIZE);
  if (currentPhase !== 'all' && (typeof currentPhase !== 'number' || currentPhase < 0 || currentPhase >= numPhases)) {
    currentPhase = 0;
  }

  for (let i = 0; i < numPhases; i++) {
    const start = i * PHASE_SIZE + 1;
    const end = Math.min((i + 1) * PHASE_SIZE, pool.length);
    const slice = pool.slice(i * PHASE_SIZE, end);
    const doneCount = slice.filter(q => userAnswers[q.id] && userAnswers[q.id].isSubmitted).length;
    const isDone = slice.length > 0 && doneCount === slice.length;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip phase-chip';
    if (currentPhase === i) btn.classList.add('active');
    if (isDone) btn.classList.add('is-done');

    const labelSpan = document.createElement('span');
    labelSpan.textContent = `Phase ${i + 1} (${start}–${end})`;
    const progSpan = document.createElement('span');
    progSpan.className = 'phase-progress';
    progSpan.textContent = `${isDone ? '✓ ' : ''}${doneCount}/${slice.length}`;

    btn.appendChild(labelSpan);
    btn.appendChild(progSpan);
    btn.addEventListener('click', () => {
      currentPhase = i;
      quizShuffleOrder = null;
      currentIndex = 0;
      isHintVisible = false;
      updateBadges();
      buildQuizList();
      renderQuestion();
      renderGrid();
      updateStats();
    });
    phasePillsEl.appendChild(btn);
  }

  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = 'chip phase-chip' + (currentPhase === 'all' ? ' active' : '');
  allBtn.textContent = `Tất cả (${pool.length})`;
  allBtn.addEventListener('click', () => {
    currentPhase = 'all';
    quizShuffleOrder = null;
    currentIndex = 0;
    isHintVisible = false;
    updateBadges();
    buildQuizList();
    renderQuestion();
    renderGrid();
    updateStats();
  });
  phasePillsEl.appendChild(allBtn);
}

function switchTab(tabId) {
  currentTab = tabId;
  tabBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tabId));

  const isQuizTab = tabId === 'theory' || tabId === 'calc';
  viewQuiz.style.display = isQuizTab ? 'flex' : 'none';
  viewExam.style.display = tabId === 'exam' ? 'flex' : 'none';
  viewRef.style.display = tabId === 'ref' ? 'flex' : 'none';
  document.getElementById('view-teacher').style.display = tabId === 'teacher' ? 'flex' : 'none';
  if (tabId === 'teacher') openTeacherReview();

  if (isQuizTab) {
    if (calcTypeFilterEl) {
      calcTypeFilterEl.style.display = tabId === 'calc' ? 'inline-block' : 'none';
    }
    if (calcMemorizeBarEl) {
      calcMemorizeBarEl.style.display = tabId === 'calc' ? 'flex' : 'none';
    }
    currentPhase = 0;
    currentIndex = 0;
    isHintVisible = false;
    quizShuffleOrder = null;
    updateBadges();
    buildQuizList();
    renderQuestion();
    renderGrid();
    updateStats();
  } else if (tabId === 'ref') {
    runSearch();
  }
}

// =========================================================
// TAB 1 & 2: LÝ THUYẾT THUẦN / TÍNH TOÁN & MẸO
// =========================================================
function buildQuizList() {
  let list = getPhaseSlice(getTabBasePool()).slice();

  if (quizFilter === 'wrong') {
    list = list.filter(q => userAnswers[q.id] && userAnswers[q.id].isSubmitted && !userAnswers[q.id].isCorrect);
  } else if (quizFilter === 'unanswered') {
    list = list.filter(q => !userAnswers[q.id] || !userAnswers[q.id].isSubmitted);
  }

  if (quizShuffleOrder) {
    const pos = new Map(quizShuffleOrder.map((id, idx) => [id, idx]));
    list.sort((a, b) => (pos.get(a.id) ?? 99999) - (pos.get(b.id) ?? 99999));
  }

  currentQuestionList = list;
  if (currentIndex >= currentQuestionList.length) {
    currentIndex = 0;
  }
}

function renderQuestion() {
  if (!currentQuestionList.length) {
    qCurrentBadge.textContent = '0 / 0';
    qSourceBadge.textContent = 'Trống';
    qCalcBadge.style.display = 'none';
    if (qMemBadge) qMemBadge.style.display = 'none';
    calcTypeBox.style.display = 'none';
    hintToggleBtn.style.display = 'none';
    hintBox.style.display = 'none';
    explanationCard.style.display = 'none';
    qTitle.textContent = quizFilter === 'wrong'
      ? 'Tuyệt vời! Bạn chưa có câu nào làm sai trong bộ lọc này.'
      : 'Không có câu hỏi nào phù hợp với bộ lọc hiện tại.';
    optionsList.innerHTML = '';
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    submitBtn.style.display = 'none';
    quizThinProgressFill.style.width = '0%';
    return;
  }

  const q = currentQuestionList[currentIndex];
  const qState = userAnswers[q.id] || { selectedOption: null, isSubmitted: false };

  qCurrentBadge.textContent = currentTab === 'calc'
    ? `Câu ${calcNumbers.get(q.id)} / ${calcQuestions.length}`
    : `Câu ${currentIndex + 1} / ${currentQuestionList.length}`;
  qSourceBadge.textContent = q.source;

  if (q.is_calc && q.calc_type && CALC_CATEGORIES[q.calc_type]) {
    const cat = CALC_CATEGORIES[q.calc_type];
    qCalcBadge.style.display = 'inline-block';
    calcTypeBox.style.display = 'flex';
    calcTypeTitle.textContent = cat.title;
    calcTypeFormula.textContent = cat.formula;
    if (qMemBadge) {
      qMemBadge.style.display = 'inline-block';
      qMemBadge.className = 'meta-tag ' + (q.calc_memorable ? 'mem-clean' : 'mem-tricky');
      qMemBadge.textContent = q.calc_memorable
        ? '🧠 Học thuộc nhanh'
        : `⚠️ ${q.calc_memorable_note || 'Có nhiễu / Trùng ĐA'}`;
    }
  } else {
    qCalcBadge.style.display = 'none';
    if (qMemBadge) qMemBadge.style.display = 'none';
    calcTypeBox.style.display = 'none';
  }

  qTitle.textContent = q.question;

  // Options
  optionsList.innerHTML = '';
  const optLabels = ['A', 'B', 'C', 'D'];

  q.options.forEach((optText, idx) => {
    const item = document.createElement('div');
    item.className = 'option-item';

    if (qState.isSubmitted) {
      item.classList.add('locked');
      if (idx === q.correct) item.classList.add('correct');
      else if (idx === qState.selectedOption) item.classList.add('wrong');
    } else if (idx === qState.selectedOption) {
      item.classList.add('selected');
    }

    const keyDiv = document.createElement('div');
    keyDiv.className = 'option-key';
    keyDiv.textContent = optLabels[idx] || String(idx + 1);

    const textDiv = document.createElement('div');
    textDiv.className = 'option-text';
    textDiv.textContent = optText;

    item.appendChild(keyDiv);
    item.appendChild(textDiv);

    item.addEventListener('click', () => {
      if (!qState.isSubmitted) {
        selectOption(idx);
      }
    });
    optionsList.appendChild(item);
  });

  // Hint & Per-Question Fast Casio Solution
  const cat = q.calc_type && CALC_CATEGORIES[q.calc_type] ? CALC_CATEGORIES[q.calc_type] : null;
  if (q.is_calc && (q.casio_solution || q.calc_hint || cat)) {
    hintToggleBtn.style.display = 'inline-block';
    hintContent.innerHTML = '';
    if (q.casio_solution) {
      const titleDiv = document.createElement('div');
      titleDiv.style.fontWeight = '700';
      titleDiv.textContent = '🧮 Lời giải ấn máy nhanh (Casio fx-580VN X):';
      hintContent.appendChild(titleDiv);
      const solBox = document.createElement('div');
      solBox.className = 'casio-solution-box';
      solBox.textContent = q.casio_solution;
      hintContent.appendChild(solBox);
    } else if (q.calc_hint) {
      const strong = document.createElement('strong');
      strong.textContent = '💡 Gợi ý nhanh: ';
      hintContent.appendChild(strong);
      hintContent.appendChild(document.createTextNode(q.calc_hint));
    }
    if (cat && cat.trick) {
      const tipLine = document.createElement('div');
      tipLine.style.marginTop = '6px';
      tipLine.style.fontSize = '0.83rem';
      tipLine.style.whiteSpace = 'pre-line';
      tipLine.textContent = cat.trick;
      hintContent.appendChild(tipLine);
    }
    hintBox.style.display = isHintVisible ? 'block' : 'none';
    hintToggleBtn.textContent = isHintVisible ? 'Ẩn lời giải [H]' : '⚡ Cách bấm máy bài này [H]';
  } else {
    hintToggleBtn.style.display = 'none';
    hintBox.style.display = 'none';
  }

  // Explanation & Submit button visibility
  if (qState.isSubmitted) {
    explanationCard.style.display = 'block';
    explanationContent.innerHTML = '';
    const ok = qState.selectedOption === q.correct;
    const status = document.createElement('div');
    status.style.fontWeight = '700';
    status.style.marginBottom = '4px';
    status.style.color = ok ? 'var(--ok)' : 'var(--bad)';
    status.textContent = ok ? '✔ Chính xác!' : `✘ Chưa đúng — Đáp án đúng là ${optLabels[q.correct]}.`;
    explanationContent.appendChild(status);

    const expText = document.createElement('div');
    expText.textContent = q.explanation || '';
    explanationContent.appendChild(expText);

    if (q.is_calc && q.casio_solution) {
      const solTitle = document.createElement('div');
      solTitle.style.fontWeight = '700';
      solTitle.style.marginTop = '8px';
      solTitle.style.fontSize = '0.86rem';
      solTitle.textContent = '🧮 Cách bấm Casio nhanh cho bài này:';
      explanationContent.appendChild(solTitle);
      const solBox = document.createElement('div');
      solBox.className = 'casio-solution-box';
      solBox.textContent = q.casio_solution;
      explanationContent.appendChild(solBox);
    }

    submitBtn.style.display = 'none';
  } else {
    explanationCard.style.display = 'none';
    if (!instantMode) {
      submitBtn.style.display = 'inline-flex';
      submitBtn.disabled = qState.selectedOption === null;
    } else {
      submitBtn.style.display = 'none';
    }
  }

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === currentQuestionList.length - 1;
  updateGridActive();
}

function selectOption(optIndex) {
  if (!currentQuestionList.length) return;
  const q = currentQuestionList[currentIndex];
  const isCorrect = optIndex === q.correct;

  if (instantMode) {
    userAnswers[q.id] = { selectedOption: optIndex, isSubmitted: true, isCorrect };
    saveStorage(STORAGE_PROGRESS_KEY, userAnswers);
    updateBadges();
    renderQuestion();
    renderGrid();
    updateStats();
  } else {
    userAnswers[q.id] = { selectedOption: optIndex, isSubmitted: false, isCorrect: false };
    saveStorage(STORAGE_PROGRESS_KEY, userAnswers);
    renderQuestion();
  }
}

function submitCurrentQuestion() {
  if (!currentQuestionList.length) return;
  const q = currentQuestionList[currentIndex];
  const s = userAnswers[q.id];
  if (!s || s.selectedOption === null) return;
  if (!s.isSubmitted) {
    s.isSubmitted = true;
    s.isCorrect = s.selectedOption === q.correct;
    saveStorage(STORAGE_PROGRESS_KEY, userAnswers);
    updateBadges();
    renderQuestion();
    renderGrid();
    updateStats();
  } else {
    nextQuestion();
  }
}

function nextQuestion() {
  if (currentIndex < currentQuestionList.length - 1) {
    currentIndex++;
    isHintVisible = false;
    renderQuestion();
  }
}

function prevQuestion() {
  if (currentIndex > 0) {
    currentIndex--;
    isHintVisible = false;
    renderQuestion();
  }
}

function renderGrid() {
  questionGrid.innerHTML = '';
  currentQuestionList.forEach((q, idx) => {
    const btn = document.createElement('button');
    btn.className = 'grid-btn';
    btn.textContent = currentTab === 'calc' ? calcNumbers.get(q.id) : idx + 1;

    const s = userAnswers[q.id];
    if (s && s.isSubmitted) {
      btn.classList.add(s.isCorrect ? 'correct' : 'wrong');
    }
    if (idx === currentIndex) {
      btn.classList.add('active');
    }
    btn.addEventListener('click', () => {
      currentIndex = idx;
      isHintVisible = false;
      renderQuestion();
    });
    questionGrid.appendChild(btn);
  });
}

function updateGridActive() {
  const btns = questionGrid.querySelectorAll('.grid-btn');
  btns.forEach((btn, idx) => btn.classList.toggle('active', idx === currentIndex));
}

function updateStats() {
  let ok = 0;
  let bad = 0;
  let done = 0;
  currentQuestionList.forEach(q => {
    const s = userAnswers[q.id];
    if (s && s.isSubmitted) {
      done++;
      if (s.isCorrect) ok++;
      else bad++;
    }
  });
  const total = currentQuestionList.length;
  const acc = done > 0 ? Math.round((ok / done) * 100) : 0;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  statCorrect.textContent = ok;
  statWrong.textContent = bad;
  statRate.textContent = `${acc}%`;
  progressText.textContent = `Đã làm ${done} / ${total} câu (${pct}%)`;
  quizThinProgressFill.style.width = `${pct}%`;
}

// =========================================================
// TAB 3: THI THỬ
// =========================================================
function startExam() {
  const requestedCount = parseInt(examCountSelect.value, 10) || 40;
  const scope = examScopeSelect.value;

  let pool = QUESTIONS_DATABASE.slice();
  if (scope === 'theory') {
    pool = pool.filter(q => !q.is_calc);
  } else if (scope === 'calc') {
    pool = pool.filter(q => q.is_calc);
  } else if (scope === 'clean') {
    pool = pool.filter(q => q.source === 'Ôn tập Mật mã & ATTT' || q.source === 'Nhập môn ATTT (Chuẩn)');
  }

  const count = Math.min(requestedCount, pool.length);
  const picked = fisherYatesShuffle(pool).slice(0, count);

  examItems = picked.map(q => {
    const tagged = fisherYatesShuffle(q.options.map((text, idx) => ({ text, isCorrect: idx === q.correct })));
    return {
      base: q,
      options: tagged.map(t => t.text),
      correct: tagged.findIndex(t => t.isCorrect),
    };
  });
  examSelections = new Array(examItems.length).fill(-1);
  examSubmitted = false;
  examReviewFilter = 'all';

  examSetup.style.display = 'none';
  examPaper.style.display = 'flex';
  examResultEl.style.display = 'none';
  examReviewFilters.style.display = 'none';
  submitExamBtn.style.display = 'inline-flex';
  examBottomActions.style.display = 'flex';

  renderExamQuestions();
  updateExamProgressLabel();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateExamProgressLabel() {
  const answered = examSelections.filter(s => s >= 0).length;
  examProgressLabel.textContent = `Đã chọn: ${answered} / ${examItems.length}`;
}

function renderExamQuestions() {
  examQuestionsEl.innerHTML = '';
  const optLabels = ['A', 'B', 'C', 'D'];

  examItems.forEach((item, qIdx) => {
    const isOk = examSelections[qIdx] === item.correct;
    if (examSubmitted && examReviewFilter === 'wrong' && isOk) {
      return;
    }

    const card = document.createElement('div');
    card.className = 'card exam-q-card';

    const header = document.createElement('div');
    header.className = 'meta-left';
    const numSpan = document.createElement('span');
    numSpan.className = 'meta-index';
    numSpan.textContent = `Câu ${qIdx + 1}`;
    const srcSpan = document.createElement('span');
    srcSpan.className = 'meta-tag';
    srcSpan.textContent = item.base.source;
    header.appendChild(numSpan);
    header.appendChild(srcSpan);
    if (item.base.is_calc) {
      const cBadge = document.createElement('span');
      cBadge.className = 'meta-tag calc';
      cBadge.textContent = 'Tính toán';
      header.appendChild(cBadge);
    }
    card.appendChild(header);

    const qDiv = document.createElement('div');
    qDiv.className = 'question-text';
    qDiv.style.fontSize = '1.02rem';
    qDiv.textContent = item.base.question;
    card.appendChild(qDiv);

    const optsBox = document.createElement('div');
    optsBox.className = 'options-stack';
    const optionButtons = [];

    item.options.forEach((optText, oIdx) => {
      const optEl = document.createElement('div');
      optEl.className = 'option-item';

      if (examSubmitted) {
        optEl.classList.add('locked');
        if (oIdx === item.correct) optEl.classList.add('correct');
        else if (examSelections[qIdx] === oIdx) optEl.classList.add('wrong');
      } else if (examSelections[qIdx] === oIdx) {
        optEl.classList.add('selected');
      }

      const kDiv = document.createElement('div');
      kDiv.className = 'option-key';
      kDiv.textContent = optLabels[oIdx] || String(oIdx + 1);
      const tDiv = document.createElement('div');
      tDiv.className = 'option-text';
      tDiv.textContent = optText;
      optEl.appendChild(kDiv);
      optEl.appendChild(tDiv);

      if (!examSubmitted) {
        optEl.addEventListener('click', () => {
          examSelections[qIdx] = oIdx;
          optionButtons.forEach((btn, idx) => btn.classList.toggle('selected', idx === oIdx));
          updateExamProgressLabel();
        });
      }
      optionButtons.push(optEl);
      optsBox.appendChild(optEl);
    });
    card.appendChild(optsBox);

    if (examSubmitted) {
      const exp = document.createElement('div');
      exp.className = 'callout callout-explain';
      const status = document.createElement('div');
      status.style.fontWeight = '700';
      status.style.color = isOk ? 'var(--ok)' : 'var(--bad)';
      status.textContent = isOk
        ? '✔ Đúng'
        : `✘ Sai — Đáp án đúng: ${optLabels[item.correct]}. ${item.options[item.correct]}`;
      const body = document.createElement('div');
      body.textContent = item.base.explanation || '';
      exp.appendChild(status);
      exp.appendChild(body);
      card.appendChild(exp);
    }

    examQuestionsEl.appendChild(card);
  });

  if (examSubmitted && examReviewFilter === 'wrong' && !examQuestionsEl.children.length) {
    const empty = document.createElement('div');
    empty.className = 'card exam-q-card';
    empty.textContent = 'Xuất sắc! Bạn trả lời đúng tất cả các câu trong đề thi này.';
    examQuestionsEl.appendChild(empty);
  }
}

function submitExam() {
  if (examSubmitted || !examItems.length) return;
  const unanswered = examSelections.filter(s => s < 0).length;
  if (unanswered > 0 && !confirm(`Còn ${unanswered} câu chưa chọn đáp án. Bạn vẫn muốn nộp bài?`)) {
    return;
  }

  examSubmitted = true;
  let right = 0;
  examItems.forEach((item, idx) => {
    if (examSelections[idx] === item.correct) right++;
  });

  const score10 = ((right / examItems.length) * 10).toFixed(2);
  examResultEl.innerHTML = '';

  const scoreDiv = document.createElement('div');
  scoreDiv.className = 'exam-score';
  scoreDiv.textContent = `${score10} / 10`;

  const descDiv = document.createElement('p');
  descDiv.className = 'muted-text';
  descDiv.textContent = `Đúng ${right} / ${examItems.length} câu (${Math.round((right / examItems.length) * 100)}%).`;

  const actionsDiv = document.createElement('div');
  actionsDiv.className = 'toolbar-controls';

  const newBtn = document.createElement('button');
  newBtn.className = 'btn btn-primary btn-sm';
  newBtn.textContent = 'Làm đề mới';
  newBtn.addEventListener('click', startExam);

  const cfgBtn = document.createElement('button');
  cfgBtn.className = 'btn btn-ghost btn-sm';
  cfgBtn.textContent = 'Đổi cấu hình';
  cfgBtn.addEventListener('click', () => {
    examPaper.style.display = 'none';
    examSetup.style.display = 'flex';
  });

  actionsDiv.appendChild(newBtn);
  actionsDiv.appendChild(cfgBtn);
  examResultEl.appendChild(scoreDiv);
  examResultEl.appendChild(descDiv);
  examResultEl.appendChild(actionsDiv);
  examResultEl.style.display = 'flex';

  examReviewFilters.style.display = 'flex';
  examFilterAllBtn.classList.add('active');
  examFilterWrongBtn.classList.remove('active');
  submitExamBtn.style.display = 'none';
  examBottomActions.style.display = 'none';
  examProgressLabel.textContent = `Kết quả: ${right} / ${examItems.length} câu đúng`;

  renderExamQuestions();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =========================================================
// TAB 4: TRA CỨU & CÔNG THỨC
// =========================================================
function runSearch() {
  const query = stripAccents(searchInput.value.trim());
  const src = searchSourceFilter.value;
  const calcOnly = searchCalcOnly.checked;

  searchMatches = (calcOnly ? calcQuestions : QUESTIONS_DATABASE).filter(q => {
    if (src !== 'all' && q.source !== src) return false;
    if (!query) return true;
    const hay = stripAccents(`${q.question} ${q.options.join(' ')} ${q.explanation || ''}`);
    return hay.includes(query);
  });

  searchDisplayLimit = 60;
  renderSearchResults();
}

function renderSearchResults() {
  searchResultsEl.innerHTML = '';
  const total = searchMatches.length;
  searchCountEl.textContent = `Tìm thấy ${total} / ${QUESTIONS_DATABASE.length} câu`;

  const slice = searchMatches.slice(0, searchDisplayLimit);
  slice.forEach((q, idx) => {
    const card = document.createElement('div');
    card.className = 'search-item';

    const meta = document.createElement('div');
    meta.className = 'meta-left';
    const b1 = document.createElement('span');
    b1.className = 'meta-index';
    b1.textContent = `#${searchCalcOnly.checked ? calcNumbers.get(q.id) : idx + 1}`;
    const b2 = document.createElement('span');
    b2.className = 'meta-tag';
    b2.textContent = q.source;
    meta.appendChild(b1);
    meta.appendChild(b2);
    if (q.is_calc) {
      const b3 = document.createElement('span');
      b3.className = 'meta-tag calc';
      b3.textContent = 'Tính toán';
      meta.appendChild(b3);
    }
    card.appendChild(meta);

    const qEl = document.createElement('div');
    qEl.className = 'search-q';
    qEl.textContent = q.question;
    card.appendChild(qEl);

    q.options.forEach((o, oIdx) => {
      const row = document.createElement('div');
      const isOk = oIdx === q.correct;
      row.className = isOk ? 'search-opt-ok' : 'search-opt';
      row.textContent = (isOk ? '✔ ' : '• ') + o;
      card.appendChild(row);
    });

    searchResultsEl.appendChild(card);
  });

  if (total > searchDisplayLimit) {
    searchMoreBtn.style.display = 'inline-flex';
    searchMoreBtn.textContent = `Xem thêm (${total - searchDisplayLimit} câu)`;
  } else {
    searchMoreBtn.style.display = 'none';
  }
}

function renderFormulas() {
  refFormulasPane.innerHTML = '';
  Object.keys(CALC_CATEGORIES).forEach(catKey => {
    const cat = CALC_CATEGORIES[catKey];
    const card = document.createElement('div');
    card.className = 'card formula-card';

    const h3 = document.createElement('h3');
    h3.textContent = cat.title;

    const pre = document.createElement('div');
    pre.className = 'formula-pre';
    pre.textContent = cat.formula;

    const trick = document.createElement('div');
    trick.className = 'callout callout-hint';
    trick.textContent = cat.trick;

    const casio = document.createElement('div');
    casio.className = 'muted-text';
    casio.style.fontSize = '0.84rem';
    casio.textContent = `Casio: ${cat.shortcut_casio}`;

    card.appendChild(h3);
    card.appendChild(pre);
    card.appendChild(trick);
    card.appendChild(casio);
    refFormulasPane.appendChild(card);
  });
}

// =========================================================
// EVENTS & THEME
// =========================================================
function setupEventListeners() {
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Quiz filters
  quizModePills.forEach(pill => {
    pill.addEventListener('click', () => {
      quizModePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      quizFilter = pill.dataset.qfilter;
      quizShuffleOrder = null;
      currentIndex = 0;
      isHintVisible = false;
      buildQuizList();
      renderQuestion();
      renderGrid();
      updateStats();
    });
  });

  calcMemPills.forEach(btn => {
    btn.addEventListener('click', () => {
      quizCalcMemFilter = btn.dataset.cmem || 'all';
      calcMemPills.forEach(b => b.classList.toggle('active', b === btn));
      currentPhase = 0;
      quizShuffleOrder = null;
      currentIndex = 0;
      isHintVisible = false;
      updateBadges();
      buildQuizList();
      renderQuestion();
      renderGrid();
      updateStats();
    });
  });

  if (calcTypeFilterEl) {
    calcTypeFilterEl.addEventListener('change', () => {
      quizCalcTypeFilter = calcTypeFilterEl.value;
      currentPhase = 0;
      quizShuffleOrder = null;
      currentIndex = 0;
      isHintVisible = false;
      updateBadges();
      buildQuizList();
      renderQuestion();
      renderGrid();
      updateStats();
    });
  }

  if (toggleAlphaTableBtn && alphaTableStrip) {
    toggleAlphaTableBtn.addEventListener('click', () => {
      const open = alphaTableStrip.style.display !== 'none';
      alphaTableStrip.style.display = open ? 'none' : 'flex';
      toggleAlphaTableBtn.textContent = open ? '🔤 A=0..Z=25' : '🔤 Ẩn bảng chữ';
    });
  }

  if (openCasioInlineBtn) {
    openCasioInlineBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (window.toggleCasio580) window.toggleCasio580(true);
    });
  }

  sourceFilterEl.addEventListener('change', () => {
    quizSourceFilter = sourceFilterEl.value;
    currentPhase = 0;
    quizShuffleOrder = null;
    currentIndex = 0;
    isHintVisible = false;
    updateBadges();
    buildQuizList();
    renderQuestion();
    renderGrid();
    updateStats();
  });

  shuffleQuizBtn.addEventListener('click', () => {
    if (!currentQuestionList.length) return;
    quizShuffleOrder = fisherYatesShuffle(currentQuestionList).map(q => q.id);
    currentIndex = 0;
    isHintVisible = false;
    buildQuizList();
    renderQuestion();
    renderGrid();
  });

  instantModeToggle.addEventListener('change', () => {
    instantMode = instantModeToggle.checked;
    renderQuestion();
  });

  prevBtn.addEventListener('click', prevQuestion);
  nextBtn.addEventListener('click', nextQuestion);
  submitBtn.addEventListener('click', submitCurrentQuestion);

  hintToggleBtn.addEventListener('click', () => {
    isHintVisible = !isHintVisible;
    renderQuestion();
  });

  resetBtn.addEventListener('click', () => {
    if (!confirm('Xóa tiến độ làm bài của các câu trong bộ lọc hiện tại?')) return;
    currentQuestionList.forEach(q => {
      delete userAnswers[q.id];
    });
    saveStorage(STORAGE_PROGRESS_KEY, userAnswers);
    updateBadges();
    currentIndex = 0;
    isHintVisible = false;
    buildQuizList();
    renderQuestion();
    renderGrid();
    updateStats();
  });

  // Exam events
  startExamBtn.addEventListener('click', startExam);
  examBackBtn.addEventListener('click', () => {
    examPaper.style.display = 'none';
    examSetup.style.display = 'flex';
  });
  submitExamBtn.addEventListener('click', submitExam);
  submitExamBottomBtn.addEventListener('click', submitExam);
  examFilterAllBtn.addEventListener('click', () => {
    examReviewFilter = 'all';
    examFilterAllBtn.classList.add('active');
    examFilterWrongBtn.classList.remove('active');
    renderExamQuestions();
  });
  examFilterWrongBtn.addEventListener('click', () => {
    examReviewFilter = 'wrong';
    examFilterWrongBtn.classList.add('active');
    examFilterAllBtn.classList.remove('active');
    renderExamQuestions();
  });

  // Ref events
  refTabSearch.addEventListener('click', () => {
    refTabSearch.classList.add('active');
    refTabFormulas.classList.remove('active');
    refSearchPane.style.display = 'flex';
    refFormulasPane.style.display = 'none';
    runSearch();
  });

  refTabFormulas.addEventListener('click', () => {
    refTabFormulas.classList.add('active');
    refTabSearch.classList.remove('active');
    refSearchPane.style.display = 'none';
    refFormulasPane.style.display = 'grid';
  });

  searchInput.addEventListener('input', runSearch);
  searchSourceFilter.addEventListener('change', runSearch);
  searchCalcOnly.addEventListener('change', runSearch);
  searchMoreBtn.addEventListener('click', () => {
    searchDisplayLimit += 60;
    renderSearchResults();
  });

  // Keyboard shortcuts (only in Theory / Calc Quiz tabs)
  window.addEventListener('keydown', (e) => {
    if (window.isCasioFocused && window.isCasioFocused()) return;
    if (currentTab !== 'theory' && currentTab !== 'calc') return;
    const tag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
    if (['input', 'textarea', 'select'].includes(tag)) return;
    if (!currentQuestionList.length) return;

    const q = currentQuestionList[currentIndex];
    const notSubmitted = !userAnswers[q.id] || !userAnswers[q.id].isSubmitted;

    if (['1', 'Numpad1', 'Digit1'].includes(e.code) || e.key === '1') {
      e.preventDefault();
      if (notSubmitted) selectOption(0);
    } else if (['2', 'Numpad2', 'Digit2'].includes(e.code) || e.key === '2') {
      e.preventDefault();
      if (notSubmitted) selectOption(1);
    } else if (['3', 'Numpad3', 'Digit3'].includes(e.code) || e.key === '3') {
      e.preventDefault();
      if (notSubmitted) selectOption(2);
    } else if (['4', 'Numpad4', 'Digit4'].includes(e.code) || e.key === '4') {
      e.preventDefault();
      if (notSubmitted) selectOption(3);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      submitCurrentQuestion();
    } else if (e.key === 'h' || e.key === 'H' || e.key === 'g' || e.key === 'G') {
      e.preventDefault();
      if (hintToggleBtn.style.display !== 'none') {
        isHintVisible = !isHintVisible;
        renderQuestion();
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevQuestion();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextQuestion();
    }
  });
}

function setupTheme() {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeButton(saved);

  themeToggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeButton(next);
  });
}

function updateThemeButton(theme) {
  themeToggleBtn.textContent = theme === 'dark' ? '☀️ Sáng' : '🌙 Tối';
}

document.addEventListener('DOMContentLoaded', init);
