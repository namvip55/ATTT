// NGÂN HÀNG ÔN THI AN TOÀN & BẢO MẬT THÔNG TIN - EPU
// Giao diện tối giản 100% Trắc nghiệm: Tách biệt Lý thuyết thuần & Tính toán (kèm mẹo nhanh)

const STORAGE_PROGRESS_KEY = 'epu_attt_progress_v2';
const STORAGE_SHEET_KEY = 'epu_attt_calc_sheet_v1';
const PHASE_SIZE = 50;

// Dùng cùng thứ tự với bản Word A6, giữ nguyên ID để bảo toàn tiến độ.
function calcSortKey(question) {
  const letters = { 'ă': 'a1', 'â': 'a2', 'đ': 'd1', 'ê': 'e1', 'ô': 'o1', 'ơ': 'o2', 'ư': 'u1' };
  return question.toLowerCase().normalize('NFD')
    .replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC')
    .replace(/[^\p{L}\p{N}]/gu, '')
    .replace(/[ăâđêôơư]/g, ch => letters[ch]);
}

// Đồng bộ thứ tự và key nhận diện với bản Word A6 (ATTT 91 cau dau hieu dap an A6.docx).
const memoryHints = {
  q_305: 'giá trị d', q_91: 'số mũ',
  q_344: 'bản mã y', q_85: 'bản mã y',
  q_160: 'A mã', q_236: 'A mã', q_161: 'B kí', q_162: 'B mã',
  q_300: 'riêng', q_82: 'công khai',
  q_157: 'center', q_241: 'HJSYJW',
  q_336: 'd=17', q_337: 'e=17'
};
const memoryTitleMatches = {
  q_305: 'giá trị của d',
  q_91: 'Số mũ bí mật'
};
const memoryKeywords = {
  q_20: 'Công thức Hill', q_29: 'Điều kiện giải mã Hill',
  q_308: 'Kích thước khối RSA', q_283: 'Phép toán Hill', q_311: 'Vì sao RSA mạnh?',
  q_51: 'Một vòng AES', q_321: 'Dùng khóa bí mật', q_322: 'Tính khóa công khai',
  q_327: 'Vì sao chọn e?', q_330: 'Tốc độ RSA',
  q_177: 'FTP', q_48: 'DES · số vòng', q_167: 'DES · số vòng', q_52: 'DES và AES',
  q_50: 'AES · số vòng', q_24: 'Hill · x', q_331: 'RSA · giải mã'
};
const memoryGroups = ['Nhớ theo số', 'Cặp dễ nhầm', 'Mã chữ', 'Lý thuyết'];
const memoryCues = new Map();

const rawCalcQuestions = QUESTIONS_DATABASE.filter(q => q.is_calc);
const cueCounts = new Map();
for (const q of rawCalcQuestions) {
  // A=0…Z=25 chỉ là chú thích bảng chữ cái. Ghép hai cách hỏi SANFOUNDRY.
  const numbers = q.id === 'q_16' ? [] : (q.question.match(/\d+/g) || []).slice(0, 2);
  const key = numbers.join(' ');
  if (numbers.length) cueCounts.set(key, (cueCounts.get(key) || 0) + 1);
  memoryCues.set(q.id, { numbers, key });
}
for (const q of rawCalcQuestions) {
  const cue = memoryCues.get(q.id);
  const collides = cue.numbers.length > 0 && cueCounts.get(cue.key) > 1;
  // Câu 94 đặt khóa HELLO trước từ cần nhận diện là PROTO.
  const quoted = q.id === 'q_15' ? 'PROTO' : (q.question.match(/[“"]([^”"]+)[”"]/)?.[1] || '');
  cue.word = !cue.numbers.length ? quoted : '';
  cue.hint = collides ? (memoryHints[q.id] || quoted) : '';
  cue.titleMatch = cue.word || (cue.hint ? (memoryTitleMatches[q.id] || cue.hint) : '');
  cue.displayKey = cue.numbers.length
    ? (cue.hint ? `${cue.key} ${cue.hint}` : cue.key)
    : (cue.word || memoryKeywords[q.id] || '');
  cue.group = cue.numbers.length ? (collides ? 1 : 0) : (cue.word ? 2 : 3);
}

const cmpVi = (a, b) => a.localeCompare(b, 'vi', { sensitivity: 'base' });
const calcQuestions = rawCalcQuestions.sort((a, b) => {
  const x = memoryCues.get(a.id);
  const y = memoryCues.get(b.id);
  return y.numbers.length - x.numbers.length
    || Number(x.numbers[0] || 0) - Number(y.numbers[0] || 0)
    || Number(x.numbers[1] || 0) - Number(y.numbers[1] || 0)
    || cmpVi(x.word || x.hint || memoryKeywords[a.id] || '', y.word || y.hint || memoryKeywords[b.id] || '')
    || a.num - b.num;
});
const calcNumbers = new Map(calcQuestions.map((q, i) => [q.id, i + 1]));

const memoryPools = {
  all: calcQuestions,
  memorable: calcQuestions.filter(q => Boolean(q.calc_memorable)),
  tricky: calcQuestions.filter(q => !q.calc_memorable)
};

function isMemoryMode() {
  return currentTab === 'calc';
}

// State
let currentTab = 'theory'; // 'theory' | 'calc' | 'exam' | 'ref'
let currentPhase = 0; // 0-based phase index or 'all'
let quizFilter = 'all'; // 'all' | 'wrong' | 'unanswered'
let quizSourceFilter = 'all';
let quizCalcTypeFilter = 'all';
let quizCalcMemFilter = 'all'; // 'all' | 'memorable' | 'tricky'
let quizShuffleOrder = null;
let instantMode = false;
let gradedId = null;
let revealedId = null;
const drafts = new Map();
let currentQuestionList = [];
let currentIndex = 0;
let userAnswers = {}; // { [qId]: { selectedOption, isSubmitted, isCorrect } }
let isHintVisible = false;

const calcSheetAnswers = {
  q_302: 'CK(77,23) BM(77,17)',
  q_303: 'CK(247,7) BM(247,103)',
  q_154: '2^127; 5,4*10^18',
  q_300: '(51,13)',
  q_82: '(51,5)',
  q_162: '(5,51)'
};
const calcSheetWideIds = new Set(['q_302', 'q_303', 'q_154', 'q_85', 'q_82', 'q_305', 'q_91', 'q_16']);

function loadCalcSheetPref() {
  try {
    const saved = localStorage.getItem(STORAGE_SHEET_KEY);
    if (saved === '1') return true;
    if (saved === '0') return false;
  } catch {}
  return typeof window !== 'undefined' && window.innerWidth >= 1140;
}

let calcSheetOpen = loadCalcSheetPref();

// Exam State
let examItems = [];
let examSelections = [];
let examSubmitted = false;
let examIndex = 0;
let examOrder = []; // 'all' | 'wrong'

// Search State
let searchMatches = [];
let searchDisplayLimit = 60;

// DOM Elements
const tabBtns = document.querySelectorAll('.pill-tab');
const viewQuiz = document.getElementById('view-quiz');
const viewExam = document.getElementById('view-exam');
const viewRef = document.getElementById('view-ref');
const themeToggleBtn = document.getElementById('theme-toggle-btn');

// Quiz DOM
const quizModePills = document.querySelectorAll('#quiz-mode-pills .chip');
const phaseBarEl = document.getElementById('phase-bar');
const phasePillsEl = document.getElementById('phase-pills');
const calcTypeFilterEl = document.getElementById('calc-type-filter');
const calcMemorizeBarEl = document.getElementById('calc-memorize-bar');
const calcMemPills = document.querySelectorAll('#calc-mem-pills .chip');
const sourceFilterEl = document.getElementById('source-filter');
const shuffleQuizBtn = document.getElementById('shuffle-quiz-btn');
const instantModeToggle = document.getElementById('instant-mode-toggle');
const quizThinProgressFill = document.getElementById('quiz-thin-progress-fill');
const qCurrentBadge = document.getElementById('q-current-badge');
const answerFeedback = document.getElementById('answer-feedback');
const calcTypeBox = document.getElementById('calc-type-box');
const calcTypeTitle = document.getElementById('calc-type-title');
const calcTypeFormula = document.getElementById('calc-type-formula');
const toggleAlphaTableBtn = document.getElementById('toggle-alpha-table-btn');
const alphaTableStrip = document.getElementById('alpha-table-strip');
const openCasioInlineBtn = document.getElementById('open-casio-inline-btn');
const qTitle = document.getElementById('q-title');
const memoryStrip = document.getElementById('memory-strip');
const memoryPair = document.getElementById('memory-pair');
const memoryToggle = document.getElementById('memory-toggle');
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

const progressDialog = document.getElementById('progress-dialog');
const filtersBtn = document.getElementById('filters-btn');
const quizFilters = document.getElementById('quiz-filters');
const calcSheetBtn = document.getElementById('calc-sheet-btn');
const calcSheetEl = document.getElementById('calc-sheet');
const calcSheetColsEl = document.getElementById('calc-sheet-cols');
const calcSheetCloseBtn = document.getElementById('calc-sheet-close');

// Exam DOM
const examSetup = document.getElementById('exam-setup');
const examPaper = document.getElementById('exam-paper');
const examCountSelect = document.getElementById('exam-count-select');
const examScopeSelect = document.getElementById('exam-scope-select');
const startExamBtn = document.getElementById('start-exam-btn');
const examBackBtn = document.getElementById('exam-back-btn');
const submitExamBtn = document.getElementById('submit-exam-btn');
const examResultEl = document.getElementById('exam-result');
const examProgressLabel = document.getElementById('exam-progress-label');
const examReviewFilters = document.getElementById('exam-review-filters');
const examFilterAllBtn = document.getElementById('exam-filter-all');
const examFilterWrongBtn = document.getElementById('exam-filter-wrong');
const examQuestionsEl = document.getElementById('exam-questions');
const examBottomActions = document.getElementById('exam-bottom-actions');

const examPrev = document.getElementById('exam-prev');
const examNext = document.getElementById('exam-next');
const examJump = document.getElementById('exam-jump');
const examFill = document.getElementById('exam-fill');
const examMap = document.getElementById('exam-map');
const examMapGrid = document.getElementById('exam-map-grid');
const examMapCount = document.getElementById('exam-map-count');
const examMapToggle = document.getElementById('exam-map-toggle');
const examMapClose = document.getElementById('exam-map-close');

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
  const availableTypes = [...new Set(calcQuestions.map(q => q.calc_type).filter(Boolean))];
  calcTypeFilterEl.options[0].textContent = `Tất cả ${availableTypes.length} dạng`;
  availableTypes.forEach(key => {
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
  renderCalcSheet();
  updateBadges();
  switchTab('theory');
  renderFormulas();
}

function renderCalcSheet() {
  if (!calcSheetColsEl) return;
  const cols = [
    calcQuestions.slice(0, 31),
    calcQuestions.slice(31, 62),
    [...calcQuestions.slice(62, 73), null, ...calcQuestions.slice(73, 77), null, ...calcQuestions.slice(77, 91)]
  ];
  calcSheetColsEl.replaceChildren();
  for (const colItems of cols) {
    const colEl = document.createElement('div');
    colEl.className = 'calc-sheet-col';
    for (const q of colItems) {
      if (!q) {
        const gap = document.createElement('div');
        gap.className = 'calc-sheet-gap';
        gap.setAttribute('aria-hidden', 'true');
        colEl.append(gap);
        continue;
      }
      const rowEl = document.createElement('div');
      rowEl.className = calcSheetWideIds.has(q.id) ? 'calc-sheet-row is-wide' : 'calc-sheet-row';
      const keyEl = document.createElement('span');
      keyEl.className = 'calc-sheet-key';
      keyEl.textContent = memoryCues.get(q.id)?.displayKey || '';
      const ansEl = document.createElement('span');
      ansEl.className = 'calc-sheet-ans';
      ansEl.textContent = calcSheetAnswers[q.id] || q.options[q.correct];
      rowEl.append(keyEl, ansEl);
      colEl.append(rowEl);
    }
    calcSheetColsEl.append(colEl);
  }
}

function syncCalcSheetVisibility() {
  const isCalc = currentTab === 'calc';
  const open = isCalc && calcSheetOpen;
  if (calcSheetBtn) {
    calcSheetBtn.style.display = isCalc ? 'inline-flex' : 'none';
    calcSheetBtn.setAttribute('aria-expanded', String(open));
    calcSheetBtn.textContent = open ? 'Ẩn bảng tra' : 'Bảng tra 91';
  }
  if (calcSheetEl) calcSheetEl.hidden = !open;
  viewQuiz.classList.toggle('sheet-open', open);
  document.body.classList.toggle('calc-sheet-open', open);
}

function updateBadges() {
  const calcList = calcQuestions;
  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  const memCount = memoryPools.memorable.length;
  setTxt('cnt-cmem-all', `(${calcList.length})`);
  setTxt('cnt-cmem-mem', `(${memCount})`);
  setTxt('cnt-cmem-tricky', `(${calcList.length - memCount})`);

  const scopePool = getPhaseSlice(getTabBasePool());
  const wrongCount = scopePool.filter(q => userAnswers[q.id] && userAnswers[q.id].isSubmitted && !userAnswers[q.id].isCorrect).length;
  const answeredCount = scopePool.filter(q => userAnswers[q.id] && userAnswers[q.id].isSubmitted).length;

  setTxt('cnt-q-all', `(${scopePool.length})`);
  setTxt('cnt-q-wrong', `(${wrongCount})`);
  setTxt('cnt-q-unanswered', `(${Math.max(0, scopePool.length - answeredCount)})`);

  shuffleQuizBtn.textContent = quizShuffleOrder ? 'Bỏ trộn' : 'Trộn câu';
  filtersBtn.classList.toggle('filtered', quizFilter !== 'all' || quizSourceFilter !== 'all'
    || (currentTab === 'calc' && quizCalcTypeFilter !== 'all') || Boolean(quizShuffleOrder));
  renderPhaseBar();
}

function getTabBasePool() {
  let pool = currentTab === 'calc'
    ? (memoryPools[quizCalcMemFilter] || calcQuestions)
    : QUESTIONS_DATABASE.filter(q => !q.is_calc);

  if (currentTab === 'calc' && quizCalcTypeFilter !== 'all') {
    pool = pool.filter(q => q.calc_type === quizCalcTypeFilter);
  }
  if (quizSourceFilter !== 'all') {
    pool = pool.filter(q => q.source === quizSourceFilter);
  }
  return pool;
}

function usesMemoryGroups() {
  return currentTab === 'calc' && quizCalcMemFilter === 'tricky';
}

function getPhaseSlice(pool) {
  if (usesMemoryGroups()) {
    return currentPhase === 'all' ? pool : pool.filter(q => memoryCues.get(q.id).group === currentPhase);
  }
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
  const pool = getTabBasePool();
  const grouped = usesMemoryGroups();
  phaseBarEl.hidden = !pool.length || (!grouped && pool.length <= PHASE_SIZE);
  phasePillsEl.replaceChildren();
  if (phaseBarEl.hidden) return;
  const count = grouped ? memoryGroups.length : Math.ceil(pool.length / PHASE_SIZE);
  for (let i = 0; i < count; i++) {
    const start = i * PHASE_SIZE;
    const slice = grouped ? pool.filter(q => memoryCues.get(q.id).group === i)
      : pool.slice(start, start + PHASE_SIZE);
    if (!slice.length) continue;
    const done = slice.filter(q => userAnswers[q.id]?.isSubmitted).length;
    const label = grouped ? memoryGroups[i] : `Câu ${start + 1}–${start + slice.length}`;
    phasePillsEl.add(new Option(`${label} · ${done}/${slice.length}`, i));
  }
  phasePillsEl.add(new Option(`Tất cả ${pool.length} câu`, 'all'));
  phasePillsEl.value = String(currentPhase);
}

function resetStudyView() {
  gradedId = revealedId = null;
  isHintVisible = false;
  currentIndex = 0;
  updateBadges();
  buildQuizList();
  renderQuestion();
  renderGrid();
  updateStats();
}

function switchTab(tabId) {
  if (currentTab === 'bullet' && tabId !== 'bullet') {
    window.BulletGame?.onLeaveTab?.();
  }
  currentTab = tabId;
  tabBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
    btn.setAttribute('aria-pressed', String(btn.dataset.tab === tabId));
  });

  const isQuizTab = tabId === 'theory' || tabId === 'calc';
  viewQuiz.style.display = isQuizTab ? 'flex' : 'none';
  viewExam.style.display = tabId === 'exam' ? 'flex' : 'none';
  viewRef.style.display = tabId === 'ref' ? 'flex' : 'none';
  const viewBullet = document.getElementById('view-bullet');
  if (viewBullet) viewBullet.style.display = tabId === 'bullet' ? 'flex' : 'none';
  document.getElementById('view-teacher').style.display = tabId === 'teacher' ? 'flex' : 'none';
  if (tabId === 'teacher') openTeacherReview();
  if (tabId === 'bullet') window.BulletGame?.onEnterTab?.();

  if (tabId === 'exam' && examPaper.style.display !== 'none') document.activeElement.blur();
  if (isQuizTab) {
    if (calcTypeFilterEl) {
      calcTypeFilterEl.style.display = tabId === 'calc' ? 'inline-block' : 'none';
    }
    if (calcMemorizeBarEl) {
      calcMemorizeBarEl.style.display = tabId === 'calc' ? 'flex' : 'none';
    }
    currentPhase = tabId === 'calc' ? 'all' : 0;
    quizShuffleOrder = null;
    quizFilters.hidden = true;
    filtersBtn.setAttribute('aria-expanded', 'false');
    resetStudyView();
  } else if (tabId === 'ref') {
    runSearch();
  }
  syncCalcSheetVisibility();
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

function memoryMark(value, className = 'memory-number') {
  const mark = document.createElement('mark');
  mark.className = className;
  mark.textContent = value;
  return mark;
}

function renderMemoryPair(container, q) {
  container.replaceChildren();
  const { numbers, word, hint } = memoryCues.get(q.id);
  const cue = document.createElement('span');
  cue.className = 'memory-cue';
  numbers.forEach(n => cue.append(memoryMark(n)));
  if (word) cue.append(memoryMark(word, 'memory-word'));
  if (!numbers.length && !word) cue.append(memoryKeywords[q.id] || q.question);
  if (hint) cue.append(memoryMark(hint, 'memory-detail'));
  container.append(cue);
  if (container !== memoryPair || revealedId !== q.id) return;
  const answer = document.createElement('strong');
  answer.className = 'memory-answer';
  answer.textContent = q.options[q.correct];
  container.append(answer);
}

function renderMemoryTitleInto(targetEl, q) {
  const { numbers, word, titleMatch } = memoryCues.get(q.id);
  const marks = [];
  let start = 0;
  for (const number of numbers) {
    const index = q.question.indexOf(number, start);
    if (index >= 0) {
      marks.push({ index, value: number, className: 'memory-number' });
      start = index + number.length;
    }
  }
  if (titleMatch) {
    let index = q.question.indexOf(titleMatch);
    if (index < 0) index = q.question.toLowerCase().indexOf(titleMatch.toLowerCase());
    if (index >= 0) {
      marks.push({
        index,
        value: q.question.slice(index, index + titleMatch.length),
        className: word ? 'memory-word' : 'memory-detail'
      });
    }
  }
  marks.sort((a, b) => a.index - b.index);
  targetEl.replaceChildren();
  start = 0;
  for (const { index, value, className } of marks) {
    if (index < start) continue;
    targetEl.append(q.question.slice(start, index), memoryMark(value, className));
    start = index + value.length;
  }
  targetEl.append(q.question.slice(start));
}

function renderMemoryTitle(q) {
  renderMemoryTitleInto(qTitle, q);
}

function renderQuestion() {
  memoryStrip.hidden = !isMemoryMode() || !currentQuestionList.length;
  document.querySelector('.quiz-stage').classList.remove('showing-wrong-answer');
  answerFeedback.hidden = true;
  if (!currentQuestionList.length) {
    qCurrentBadge.textContent = '0 / 0';
    qCurrentBadge.removeAttribute('title');
    calcTypeBox.style.display = 'none';
    hintToggleBtn.style.display = 'none';
    hintBox.style.display = 'none';
    explanationCard.style.display = 'none';
    qTitle.textContent = quizFilter === 'wrong'
      ? 'Tuyệt vời! Bạn chưa có câu nào làm sai trong bộ lọc này.'
      : 'Không có câu hỏi nào phù hợp với bộ lọc hiện tại.';
    optionsList.innerHTML = '';
    prevBtn.disabled = true;
    nextBtn.hidden = false;
    nextBtn.disabled = true;
    submitBtn.style.display = 'none';
    quizThinProgressFill.style.width = '0%';
    return;
  }

  const q = currentQuestionList[currentIndex];
  const qState = gradedId === q.id ? userAnswers[q.id]
    : { selectedOption: drafts.get(q.id) ?? null, isSubmitted: false };
  answerFeedback.hidden = !(qState.isSubmitted && qState.isCorrect);
  document.querySelector('.quiz-stage').classList.toggle(
    'showing-wrong-answer', Boolean(qState.isSubmitted && !qState.isCorrect)
  );
  memoryToggle.textContent = revealedId === q.id ? 'Ẩn đáp án' : 'Xem đáp án';
  memoryToggle.setAttribute('aria-expanded', String(revealedId === q.id));
  qCurrentBadge.textContent = currentTab === 'calc'
    ? `Câu ${calcNumbers.get(q.id)} / ${calcQuestions.length}`
    : `Câu ${currentIndex + 1} / ${currentQuestionList.length}`;
  qCurrentBadge.title = q.source;
  const category = q.is_calc && CALC_CATEGORIES[q.calc_type];
  calcTypeBox.style.display = category ? 'flex' : 'none';
  if (category) {
    calcTypeTitle.textContent = category.title;
    calcTypeFormula.textContent = category.formula;
  }

  if (isMemoryMode()) {
    renderMemoryPair(memoryPair, q);
    renderMemoryTitle(q);
  } else {
    qTitle.textContent = q.question;
  }

  // Options
  optionsList.innerHTML = '';
  const optLabels = ['A', 'B', 'C', 'D'];

  q.options.forEach((optText, idx) => {
    const item = document.createElement('button');
    item.disabled = qState.isSubmitted;
    item.setAttribute('aria-pressed', String(qState.selectedOption === idx));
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
    hintToggleBtn.textContent = isHintVisible ? 'Ẩn gợi ý' : 'Gợi ý';
  } else {
    hintToggleBtn.style.display = 'none';
    hintBox.style.display = 'none';
  }

  // Explanation & Submit button visibility
  if (qState.isSubmitted && !qState.isCorrect) {
    explanationCard.style.display = 'block';
    explanationContent.innerHTML = '';
    const status = document.createElement('div');
    status.style.fontWeight = '700';
    status.style.marginBottom = '4px';
    status.style.color = 'var(--bad)';
    status.textContent = `✘ Chưa đúng — Đáp án đúng là ${optLabels[q.correct]}.`;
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
    if (!qState.isSubmitted && !instantMode && qState.selectedOption !== null) {
      submitBtn.style.display = 'inline-flex';
      submitBtn.disabled = false;
    } else {
      submitBtn.style.display = 'none';
    }
  }

  prevBtn.disabled = currentIndex === 0;
  nextBtn.hidden = !qState.isSubmitted && qState.selectedOption !== null;
  nextBtn.disabled = currentIndex === currentQuestionList.length - 1;
  updateGridActive();
}

function selectOption(optIndex) {
  const q = currentQuestionList[currentIndex];
  if (!q || gradedId === q.id || optIndex >= q.options.length) return;
  drafts.set(q.id, optIndex);
  if (instantMode) submitCurrentQuestion();
  else renderQuestion();
}

function submitCurrentQuestion() {
  const q = currentQuestionList[currentIndex];
  if (!q) return;
  if (gradedId === q.id) return nextQuestion();
  if (!drafts.has(q.id)) return;
  const selectedOption = drafts.get(q.id);
  const isCorrect = selectedOption === q.correct;
  userAnswers[q.id] = { selectedOption, isSubmitted: true, isCorrect };
  drafts.delete(q.id);
  gradedId = q.id;
  saveStorage(STORAGE_PROGRESS_KEY, userAnswers);
  updateBadges();
  updateStats();
  renderQuestion();
  renderGrid();
}

function goToQuestion(index) {
  if (index < 0 || index >= currentQuestionList.length) return;
  currentIndex = index;
  gradedId = revealedId = null;
  isHintVisible = false;
  renderQuestion();
  window.scrollTo(0, 0);
}

function nextQuestion() { goToQuestion(currentIndex + 1); }
function prevQuestion() { goToQuestion(currentIndex - 1); }

function renderGrid() {
  questionGrid.innerHTML = '';
  questionGrid.classList.toggle('memory-list', isMemoryMode());
  currentQuestionList.forEach((q, idx) => {
    const btn = document.createElement('button');
    btn.className = 'grid-btn';
    btn.textContent = currentTab === 'calc' ? calcNumbers.get(q.id) : idx + 1;
    if (isMemoryMode()) {
      const pair = document.createElement('span');
      pair.className = 'memory-pair';
      renderMemoryPair(pair, q);
      btn.append(pair);
    }

    const s = userAnswers[q.id];
    if (s && s.isSubmitted) {
      btn.classList.add(s.isCorrect ? 'correct' : 'wrong');
    }
    if (idx === currentIndex) {
      btn.classList.add('active');
    }
    btn.addEventListener('click', () => {
      progressDialog.close();
      goToQuestion(idx);
    });
    questionGrid.appendChild(btn);
  });
}

function updateGridActive() {
  const btns = questionGrid.querySelectorAll('.grid-btn');
  btns.forEach((btn, idx) => btn.classList.toggle('active', idx === currentIndex));
}

function scrollToActiveRow() {
  const row = questionGrid.children[currentIndex];
  if (!row) return;
  const bottom = row.offsetTop + row.offsetHeight;
  if (row.offsetTop < questionGrid.scrollTop) {
    questionGrid.scrollTop = row.offsetTop;
  } else if (bottom > questionGrid.scrollTop + questionGrid.clientHeight) {
    questionGrid.scrollTop = bottom - questionGrid.clientHeight;
  }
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
  progressText.textContent = `Đã làm ${done}/${total}`;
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
  examSetup.style.display = 'none';
  examPaper.style.display = 'flex';
  examResultEl.style.display = 'none';
  examReviewFilters.style.display = 'none';
  examBottomActions.style.display = 'flex';
  setExamOrder(false);
}

function setExamOrder(wrongOnly) {
  examOrder = examItems.map((_, i) => i).filter(i => !wrongOnly || examSelections[i] !== examItems[i].correct);
  examFilterAllBtn.classList.toggle('active', !wrongOnly);
  examFilterWrongBtn.classList.toggle('active', wrongOnly);
  showExamQuestion(0);
}

function updateExamProgressLabel() {
  const answered = examSelections.filter(s => s >= 0).length;
  examProgressLabel.textContent = examSubmitted ? '' : `Đã chọn ${answered}/${examItems.length}`;
  examMapCount.textContent = examSubmitted
    ? `Đã nộp ${examItems.length} câu`
    : `Đã chọn ${answered}/${examItems.length}`;
  examFill.style.width = (examSubmitted ? 100 : answered * 100 / examItems.length) + '%';
  examJump.replaceChildren();
  examOrder.forEach((index, pos) => {
    const state = examSelections[index] < 0 ? ' · Chưa chọn' : ' · Đã chọn';
    const label = `Câu ${index + 1} / ${examItems.length}`;
    examJump.add(new Option(pos === examIndex || examSubmitted ? label : label + state, pos));
  });
  examJump.value = String(examIndex);
  renderExamMap();
}

function renderExamMap() {
  examMapGrid.replaceChildren();
  examItems.forEach((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'exam-map-cell';
    button.textContent = String(index + 1);
    const selected = examSelections[index] >= 0;
    button.classList.toggle('answered', selected);
    button.classList.toggle('current', examOrder[examIndex] === index);
    if (examSubmitted) {
      button.classList.toggle('right', selected && examSelections[index] === item.correct);
      button.classList.toggle('wrong', !selected || examSelections[index] !== item.correct);
    }
    button.setAttribute('aria-label', `Câu ${index + 1}, ${examSubmitted
      ? (selected && examSelections[index] === item.correct ? 'đúng' : 'sai hoặc chưa làm')
      : (selected ? 'đã chọn' : 'chưa chọn')}`);
    button.setAttribute('aria-current', examOrder[examIndex] === index ? 'step' : 'false');
    button.addEventListener('click', () => {
      const position = examOrder.indexOf(index);
      if (position < 0) {
        setExamOrder(false);
        showExamQuestion(index);
      } else showExamQuestion(position);
      if (examMap.open) examMap.close();
    });
    examMapGrid.append(button);
  });
}

function selectExamOption(i) {
  const index = examOrder[examIndex];
  if (examSubmitted || !examItems[index] || i >= examItems[index].options.length) return;
  examSelections[index] = i;
  examQuestionsEl.querySelectorAll('.option-item').forEach((button, j) => {
    button.classList.toggle('selected', i === j);
    button.setAttribute('aria-pressed', String(i === j));
  });
  updateExamProgressLabel();
}

function showExamQuestion(pos) {
  if (pos < 0 || pos >= examOrder.length) return;
  if (document.activeElement.matches('button')) document.activeElement.blur();
  examIndex = pos;
  const index = examOrder[pos];
  const item = examItems[index];
  const last = pos === examOrder.length - 1;
  examPrev.disabled = pos === 0;
  examNext.disabled = examSubmitted && last;
  examNext.textContent = !examSubmitted && last ? 'Nộp bài' : 'Tiếp →';
  submitExamBtn.hidden = examSubmitted || last;
  updateExamProgressLabel();
  examQuestionsEl.replaceChildren();
  const title = document.createElement('div');
  title.className = 'question-text';
  title.textContent = item.base.question;
  const options = document.createElement('div');
  options.className = 'options-stack';
  item.options.forEach((text, i) => {
    const selected = examSelections[index] === i;
    const button = document.createElement('button');
    button.className = 'option-item';
    button.disabled = examSubmitted;
    button.setAttribute('aria-pressed', String(selected));
    if (examSubmitted) {
      button.classList.add('locked');
      if (i === item.correct) button.classList.add('correct');
      else if (selected) button.classList.add('wrong');
    } else {
      button.classList.toggle('selected', selected);
      button.addEventListener('click', () => selectExamOption(i));
    }
    const key = document.createElement('span');
    key.className = 'option-key';
    key.textContent = 'ABCD'[i];
    const label = document.createElement('span');
    label.className = 'option-text';
    label.textContent = text;
    button.append(key, label);
    options.append(button);
  });
  examQuestionsEl.append(title, options);
  if (examSubmitted) {
    const result = document.createElement('div');
    result.className = 'callout callout-explain';
    const status = examSelections[index] < 0 ? 'Chưa trả lời' : examSelections[index] === item.correct ? 'Đúng' : 'Sai';
    result.textContent = status + '. ' + (item.base.explanation || '');
    examQuestionsEl.append(result);
  }
  window.scrollTo(0, 0);
}

function advanceExam() {
  if (examIndex + 1 < examOrder.length) showExamQuestion(examIndex + 1);
  else if (!examSubmitted) submitExam();
}

function submitExam() {
  if (examSubmitted || !examItems.length) return;
  const unanswered = examSelections.filter(s => s < 0).length;
  if (!confirm(unanswered ? `Còn ${unanswered} câu chưa chọn. Bạn vẫn muốn nộp bài?` : 'Nộp bài và xem điểm?')) return;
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
  examFilterWrongBtn.disabled = right === examItems.length;
  examBottomActions.style.display = 'none';
  setExamOrder(false);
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
    const hay = stripAccents(`${q.question} ${q.options.join(' ')} ${q.explanation || ''} ${memoryCues.get(q.id)?.displayKey || ''}`);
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
    if (q.is_calc) renderMemoryTitleInto(qEl, q);
    else qEl.textContent = q.question;
    card.appendChild(qEl);

    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = 'Xem các lựa chọn và đáp án';
    details.append(summary);
    card.append(details);
    q.options.forEach((o, oIdx) => {
      const row = document.createElement('div');
      const isOk = oIdx === q.correct;
      row.className = isOk ? 'search-opt-ok' : 'search-opt';
      row.textContent = (isOk ? '✔ ' : '• ') + o;
      details.appendChild(row);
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
  filtersBtn.addEventListener('click', () => {
    quizFilters.hidden = !quizFilters.hidden;
    filtersBtn.setAttribute('aria-expanded', String(!quizFilters.hidden));
  });
  function setCalcSheetOpen(next) {
    calcSheetOpen = next;
    try { localStorage.setItem(STORAGE_SHEET_KEY, next ? '1' : '0'); } catch {}
    syncCalcSheetVisibility();
  }
  if (calcSheetBtn) calcSheetBtn.addEventListener('click', () => setCalcSheetOpen(!calcSheetOpen));
  if (calcSheetCloseBtn) calcSheetCloseBtn.addEventListener('click', () => setCalcSheetOpen(false));
  document.getElementById('progress-btn').addEventListener('click', () => {
    progressDialog.showModal();
    scrollToActiveRow();
  });
  document.getElementById('close-progress').addEventListener('click', () => progressDialog.close());
  progressDialog.addEventListener('click', e => {
    if (e.target !== progressDialog) return;
    const rect = progressDialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) progressDialog.close();
  });
  phasePillsEl.addEventListener('change', () => {
    phasePillsEl.blur();
    currentPhase = phasePillsEl.value === 'all' ? 'all' : Number(phasePillsEl.value);
    quizShuffleOrder = null;
    resetStudyView();
  });

  quizModePills.forEach(pill => {
    pill.addEventListener('click', () => {
      quizModePills.forEach(p => p.classList.toggle('active', p === pill));
      quizFilter = pill.dataset.qfilter;
      quizShuffleOrder = null;
      resetStudyView();
    });
  });

  memoryToggle.addEventListener('click', () => {
    const id = currentQuestionList[currentIndex].id;
    revealedId = revealedId === id ? null : id;
    renderQuestion();
  });

  function changeScope() {
    if (document.activeElement.matches('select')) document.activeElement.blur();
    currentPhase = currentTab === 'calc' ? 'all' : 0;
    quizShuffleOrder = null;
    resetStudyView();
  }
  calcMemPills.forEach(btn => {
    btn.addEventListener('click', () => {
      quizCalcMemFilter = btn.dataset.cmem;
      calcMemPills.forEach(b => b.classList.toggle('active', b === btn));
      changeScope();
    });
  });
  calcTypeFilterEl.addEventListener('change', () => {
    quizCalcTypeFilter = calcTypeFilterEl.value;
    changeScope();
  });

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
    changeScope();
  });

  shuffleQuizBtn.addEventListener('click', () => {
    quizShuffleOrder = quizShuffleOrder ? null : fisherYatesShuffle(currentQuestionList).map(q => q.id);
    resetStudyView();
  });

  instantModeToggle.addEventListener('change', () => {
    instantMode = instantModeToggle.checked;
    instantModeToggle.blur();
    if (instantMode && drafts.has(currentQuestionList[currentIndex]?.id)) submitCurrentQuestion();
    else renderQuestion();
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
      drafts.delete(q.id);
    });
    saveStorage(STORAGE_PROGRESS_KEY, userAnswers);
    progressDialog.close();
    resetStudyView();
  });

  // Exam events
  startExamBtn.addEventListener('click', startExam);
  examBackBtn.addEventListener('click', () => {
    if (examSelections.some(i => i >= 0) && !confirm('Thoát và bỏ lượt thi này?')) return;
    examPaper.style.display = 'none';
    examSetup.style.display = 'flex';
  });
  submitExamBtn.addEventListener('click', submitExam);
  examPrev.addEventListener('click', () => showExamQuestion(examIndex - 1));
  examNext.addEventListener('click', advanceExam);
  examJump.addEventListener('change', () => {
    showExamQuestion(Number(examJump.value));
    examJump.blur();
  });
  examMapToggle.addEventListener('click', () => examMap.showModal());
  examMapClose.addEventListener('click', () => examMap.close());
  examFilterAllBtn.addEventListener('click', () => setExamOrder(false));
  examFilterWrongBtn.addEventListener('click', () => setExamOrder(true));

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

  window.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.isComposing ||
        progressDialog.open || window.isCasioFocused?.()) return;
    const exam = currentTab === 'exam' && examPaper.style.display !== 'none';
    if (!exam && !['theory', 'calc'].includes(currentTab)) return;
    if (e.target.closest('input, textarea, select, [contenteditable]')) return;
    const key = e.key.toLowerCase();
    if (key === 'enter' && e.repeat) { e.preventDefault(); return; }
    if (key === 'enter' && e.target.matches('button:focus-visible:not(.option-item)')) return;
    const digit = /^[1-4]$/.test(key) ? Number(key) - 1 : 'abcd'.indexOf(key);
    if (digit >= 0 && key.length === 1) {
      e.preventDefault();
      if (e.target.matches('button')) e.target.blur();
      if (exam) selectExamOption(digit);
      else selectOption(digit);
    } else if (key === 'enter') {
      e.preventDefault();
      if (exam) advanceExam();
      else submitCurrentQuestion();
    } else if (key === 'arrowleft' || key === 'arrowright') {
      e.preventDefault();
      const offset = key === 'arrowleft' ? -1 : 1;
      if (exam) showExamQuestion(examIndex + offset);
      else goToQuestion(currentIndex + offset);
    } else if (!exam && ['h','g'].includes(key) && hintToggleBtn.style.display !== 'none') {
      e.preventDefault();
      hintToggleBtn.click();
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
  themeToggleBtn.textContent = theme === 'dark' ? 'Sáng' : 'Tối';
}

window.getCurrentTab = () => currentTab;

document.addEventListener('DOMContentLoaded', init);
