/* ==========================================================================
   CASIO fx-580VN X (ClassWiz) Cosplay Simulator — Chuyên dụng ôn thi ATTT
   ========================================================================== */
(function (root) {
  'use strict';

  const SUPERSCRIPTS = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'
  };

  function toSuperscript(num) {
    return String(num)
      .split('')
      .map((ch) => SUPERSCRIPTS[ch] || ch)
      .join('');
  }

  function formatSci(val) {
    if (val === 0) return '0';
    const sign = val < 0 ? '-' : '';
    const abs = Math.abs(val);
    const rounded = Number(abs.toPrecision(10));
    const expStr = rounded.toExponential(9); // d.ddddddddd e+N
    const match = expStr.match(/^(\d(?:\.\d+)?)e([+-]\d+)$/);
    if (!match) return String(val);
    const mantissa = match[1].replace(/\.?0+$/, '');
    const exp = parseInt(match[2], 10);
    return `${sign}${mantissa}×10^${exp}`;
  }

  function formatNormalNumber(val) {
    if (!Number.isFinite(val)) return 'Math ERROR';
    if (Object.is(val, -0) || Math.abs(val) < 1e-13) return '0';
    const abs = Math.abs(val);
    if (abs >= 1e10 || abs < 1e-3) {
      return formatSci(val);
    }
    const rounded = Number(val.toPrecision(10));
    if (Math.abs(rounded - Math.round(rounded)) < 1e-11) {
      return String(Math.round(rounded));
    }
    return String(rounded);
  }

  function toFraction(val, maxDenom) {
    const limit = maxDenom || 10000;
    if (!Number.isFinite(val)) return null;
    if (Math.abs(val) >= 1e9) return null;
    if (Math.abs(val - Math.round(val)) < 1e-11) {
      return { num: Math.round(val), den: 1 };
    }
    const sign = val < 0 ? -1 : 1;
    let x = Math.abs(val);
    let h1 = 1, h2 = 0;
    let k1 = 0, k2 = 1;
    let b = x;
    for (let i = 0; i < 32; i++) {
      const a = Math.floor(b);
      const hNext = a * h1 + h2;
      const kNext = a * k1 + k2;
      if (kNext > limit) break;
      h2 = h1; h1 = hNext;
      k2 = k1; k1 = kNext;
      const frac = b - a;
      if (Math.abs(x - h1 / k1) < 1e-10) {
        return { num: sign * h1, den: k1 };
      }
      if (frac < 1e-12) break;
      b = 1 / frac;
    }
    if (k1 > 1 && Math.abs(x - h1 / k1) < 1e-9) {
      return { num: sign * h1, den: k1 };
    }
    return null;
  }

  function primeFactorize(n) {
    if (!Number.isInteger(n) || n < 2 || n > 1e10) return null;
    const factors = [];
    let rem = n;
    let count = 0;
    while (rem % 2 === 0) {
      count++;
      rem /= 2;
    }
    if (count > 0) factors.push({ p: 2, e: count });

    for (let d = 3; d * d <= rem; d += 2) {
      if (rem % d === 0) {
        let c = 0;
        while (rem % d === 0) {
          c++;
          rem /= d;
        }
        factors.push({ p: d, e: c });
      }
    }
    if (rem > 1) factors.push({ p: rem, e: 1 });
    return factors
      .map((f) => (f.e > 1 ? `${f.p}${toSuperscript(f.e)}` : `${f.p}`))
      .join('×');
  }

  // Pure Tokenizer & Recursive-Descent Expression Evaluator
  // Supports tokens: digits, '.', '×', '÷', '+', '-', 'neg', '^', '²', '³', '×10^', '(', ')', 'Ans', '÷R'
  function tokenizeString(str) {
    // Helper for automated tests / parsing string expressions into token arrays
    const tokens = [];
    let i = 0;
    while (i < str.length) {
      const ch = str[i];
      if (ch === ' ' || ch === '\t') {
        i++;
        continue;
      }
      if (str.startsWith('×10^', i)) {
        tokens.push('×10^');
        i += 4;
        continue;
      }
      if (str.startsWith('÷R', i)) {
        tokens.push('÷R');
        i += 2;
        continue;
      }
      if (str.startsWith('Ans', i)) {
        tokens.push('Ans');
        i += 3;
        continue;
      }
      if (str.startsWith('e^', i)) {
        tokens.push('e^');
        i += 2;
        continue;
      }
      if (str.toLowerCase().startsWith('pi', i)) {
        tokens.push('π');
        i += 2;
        continue;
      }
      if (ch === 'e' || ch === 'π') {
        tokens.push(ch);
        i++;
        continue;
      }
      if (ch === '*') {
        tokens.push('×');
        i++;
        continue;
      }
      if (ch === '/') {
        tokens.push('÷');
        i++;
        continue;
      }
      tokens.push(ch);
      i++;
    }
    return tokens;
  }

  function lexMathTokens(rawTokens, ansValue) {
    const out = [];
    let i = 0;
    while (i < rawTokens.length) {
      const t = rawTokens[i];
      if (/^[0-9.]$/.test(t)) {
        let numStr = '';
        let dots = 0;
        while (i < rawTokens.length && /^[0-9.]$/.test(rawTokens[i])) {
          if (rawTokens[i] === '.') dots++;
          if (dots > 1) throw new Error('Syntax ERROR');
          numStr += rawTokens[i];
          i++;
        }
        if (numStr === '.') throw new Error('Syntax ERROR');
        const val = Number(numStr);
        if (!Number.isFinite(val)) throw new Error('Math ERROR');
        out.push({ type: 'num', value: val });
        continue;
      }
      if (t === 'Ans') {
        out.push({ type: 'num', value: ansValue });
        i++;
        continue;
      }
      if (t === 'e') {
        out.push({ type: 'num', value: Math.E });
        i++;
        continue;
      }
      if (t === 'π') {
        out.push({ type: 'num', value: Math.PI });
        i++;
        continue;
      }
      if (t === 'e^') {
        out.push({ type: 'exp_e' });
        i++;
        continue;
      }
      if (t === 'neg') {
        out.push({ type: 'op', value: 'neg' });
        i++;
        continue;
      }
      if (t === '²' || t === '³') {
        out.push({ type: 'post', value: t === '²' ? 2 : 3 });
        i++;
        continue;
      }
      if (t === '×10^') {
        out.push({ type: 'sci' });
        i++;
        continue;
      }
      if (t === '+' || t === '-' || t === '×' || t === '÷' || t === '^') {
        out.push({ type: 'op', value: t });
        i++;
        continue;
      }
      if (t === '(' || t === ')') {
        out.push({ type: 'paren', value: t });
        i++;
        continue;
      }
      throw new Error('Syntax ERROR');
    }
    return out;
  }

  function evaluateTokens(rawTokens, ansValue) {
    if (!rawTokens || rawTokens.length === 0) {
      throw new Error('Syntax ERROR');
    }
    const items = lexMathTokens(rawTokens, ansValue || 0);
    let pos = 0;

    function peek() {
      return items[pos] || null;
    }

    function consume() {
      return items[pos++];
    }

    function parseExpr() {
      let left = parseTerm();
      while (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
        const op = consume().value;
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
        if (!Number.isFinite(left)) throw new Error('Math ERROR');
      }
      return left;
    }

    function canStartImplicitFactor(tok) {
      if (!tok) return false;
      if (tok.type === 'num' || tok.type === 'exp_e') return true;
      if (tok.type === 'paren' && tok.value === '(') return true;
      return false;
    }

    function parseTerm() {
      let left = parseSci();
      while (peek()) {
        const next = peek();
        if (next.type === 'op' && (next.value === '×' || next.value === '÷')) {
          consume();
          const right = parseSci();
          if (next.value === '÷') {
            if (right === 0) throw new Error('Math ERROR');
            left = left / right;
          } else {
            left = left * right;
          }
          if (!Number.isFinite(left)) throw new Error('Math ERROR');
        } else if (canStartImplicitFactor(next)) {
          const right = parseSci();
          left = left * right;
          if (!Number.isFinite(left)) throw new Error('Math ERROR');
        } else {
          break;
        }
      }
      return left;
    }

    function parseSci() {
      let left = parseUnary();
      while (peek() && peek().type === 'sci') {
        consume();
        const exp = parseUnary();
        left = left * Math.pow(10, exp);
        if (!Number.isFinite(left)) throw new Error('Math ERROR');
      }
      return left;
    }

    function parseUnary() {
      const next = peek();
      if (next && next.type === 'exp_e') {
        consume();
        const val = Math.exp(parseUnary());
        if (!Number.isFinite(val)) throw new Error('Math ERROR');
        return val;
      }
      if (next && next.type === 'op' && (next.value === '-' || next.value === '+' || next.value === 'neg')) {
        consume();
        const val = parseUnary();
        return next.value === '+' ? val : -val;
      }
      return parsePower();
    }

    function parsePower() {
      let base = parsePostfix();
      if (peek() && peek().type === 'op' && peek().value === '^') {
        consume();
        const exp = parseUnary();
        if (base < 0 && !Number.isInteger(exp)) throw new Error('Math ERROR');
        if (base === 0 && exp <= 0) throw new Error('Math ERROR');
        base = Math.pow(base, exp);
        if (!Number.isFinite(base)) throw new Error('Math ERROR');
      }
      return base;
    }

    function parsePostfix() {
      let val = parsePrimary();
      while (peek() && peek().type === 'post') {
        const exp = consume().value;
        val = Math.pow(val, exp);
        if (!Number.isFinite(val)) throw new Error('Math ERROR');
      }
      return val;
    }

    function parsePrimary() {
      const next = peek();
      if (!next) throw new Error('Syntax ERROR');
      if (next.type === 'num') {
        consume();
        return next.value;
      }
      if (next.type === 'paren' && next.value === '(') {
        consume();
        if (peek() && peek().type === 'paren' && peek().value === ')') {
          throw new Error('Syntax ERROR');
        }
        const val = parseExpr();
        const closing = peek();
        if (!closing || closing.type !== 'paren' || closing.value !== ')') {
          throw new Error('Syntax ERROR');
        }
        consume();
        return val;
      }
      throw new Error('Syntax ERROR');
    }

    const result = parseExpr();
    if (pos < items.length) throw new Error('Syntax ERROR');
    if (!Number.isFinite(result)) throw new Error('Math ERROR');
    return result;
  }

  function evaluateExpression(tokensOrString, ansValue) {
    const tokens = typeof tokensOrString === 'string'
      ? tokenizeString(tokensOrString)
      : tokensOrString.slice();

    if (!tokens.length) {
      return { ok: false, error: 'Syntax ERROR', hint: 'Chưa nhập phép tính.' };
    }

    const divRIndices = [];
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i] === '÷R') divRIndices.push(i);
    }

    if (divRIndices.length > 1) {
      return { ok: false, error: 'Syntax ERROR', hint: 'Chỉ dùng 1 phép chia có dư (÷R) trong 1 biểu thức.' };
    }

    if (divRIndices.length === 1) {
      const splitIdx = divRIndices[0];
      const lhsTokens = tokens.slice(0, splitIdx);
      const rhsTokens = tokens.slice(splitIdx + 1);
      if (!lhsTokens.length || !rhsTokens.length) {
        return { ok: false, error: 'Syntax ERROR', hint: 'Thiếu số bị chia hoặc số chia cho phép ÷R.' };
      }
      try {
        const lhs = evaluateTokens(lhsTokens, ansValue || 0);
        const rhs = evaluateTokens(rhsTokens, ansValue || 0);
        if (!Number.isInteger(lhs) || !Number.isInteger(rhs) || rhs === 0) {
          return { ok: false, error: 'Math ERROR', hint: '÷R chỉ nhận số nguyên và số chia khác 0.' };
        }
        if (Math.abs(lhs) >= 1e10 || Math.abs(rhs) >= 1e10) {
          return {
            ok: false,
            error: 'Math ERROR',
            hint: 'Quá 10 chữ số (giống Casio thật) — hãy tách mũ nhỏ!'
          };
        }
        let q = Math.trunc(lhs / rhs);
        if (Object.is(q, -0)) q = 0;
        let r = lhs - q * rhs;
        if (Object.is(r, -0)) r = 0;

        let hint = '';
        if (r < 0) {
          const posMod = r + Math.abs(rhs);
          hint = `Mẹo mod âm: lấy ${r} + ${Math.abs(rhs)} = ${posMod}`;
        }
        return {
          ok: true,
          kind: 'divR',
          quotient: q,
          remainder: r,
          value: q,
          display: `Q=${q}, R=${r}`,
          hint
        };
      } catch (err) {
        const msg = err && err.message === 'Math ERROR' ? 'Math ERROR' : 'Syntax ERROR';
        return { ok: false, error: msg, hint: '' };
      }
    }

    try {
      const value = evaluateTokens(tokens, ansValue || 0);
      const valClean = Object.is(value, -0) ? 0 : value;
      return {
        ok: true,
        kind: 'normal',
        value: valClean,
        display: formatNormalNumber(valClean),
        hint: ''
      };
    } catch (err) {
      const msg = err && err.message === 'Math ERROR' ? 'Math ERROR' : 'Syntax ERROR';
      return { ok: false, error: msg, hint: '' };
    }
  }

  const Casio580Engine = {
    evaluateExpression,
    evaluateTokens,
    tokenizeString,
    formatNormalNumber,
    formatSci,
    toFraction,
    primeFactorize
  };

  root.Casio580Engine = Casio580Engine;

  // Stop here when loaded in Node (no DOM)
  if (typeof document === 'undefined') return;

  // ========================================================================
  // UI & Interactive Hardware Cosplay (DOM)
  // ========================================================================

  const state = {
    isOpen: false,
    isFocused: false,
    isOff: false,
    guideOpen: false,
    shift: false,
    alpha: false,
    tokens: [],
    cursor: 0,
    ans: 0,
    lastResult: null, // last result object
    sdMode: 'normal', // 'normal' | 'frac' | 'sci'
    factText: null,
    history: [], // { tokens, result }
    historyIndex: -1,
    helperMsg: 'Môn ATTT: Dùng ÷R (ALPHA + ⌷/⌷), ^, x², x³, S⇔D, FACT.',
    helperKind: '' // '' | 'warn' | 'tip'
  };

  let helperTimer = null;
  let modGuideTimer = null;
  let widgetEl = null;
  let lcdEl = null;
  let exprEl = null;
  let resEl = null;
  let helperEl = null;
  let guideEl = null;
  let guideBtnEl = null;
  let shiftKeyEl = null;
  let alphaKeyEl = null;
  let fracKeyEl = null;
  let indShiftEl = null;
  let indAlphaEl = null;
  let indDivREl = null;
  let shiftTargetEls = [];
  let alphaTargetEls = [];
  let shiftOverrideEls = [];

  function tokenToDisplay(tok) {
    if (tok === 'neg') return '⁻';
    if (tok === '÷R') return '÷R';
    if (tok === '×10^') return '×10^';
    return tok;
  }

  function renderDisplay() {
    if (!lcdEl) return;

    lcdEl.classList.toggle('is-off', state.isOff);
    indShiftEl.classList.toggle('on', !state.isOff && state.shift);
    indAlphaEl.classList.toggle('on', !state.isOff && state.alpha);
    indDivREl.classList.toggle('on', !state.isOff && state.tokens.includes('÷R'));

    shiftKeyEl.classList.toggle('is-latched', state.shift);
    alphaKeyEl.classList.toggle('is-latched', state.alpha);

    shiftTargetEls.forEach((el) => el.classList.toggle('is-shift-target', state.shift));
    alphaTargetEls.forEach((el) => el.classList.toggle('is-alpha-target', state.alpha));
    shiftOverrideEls.forEach((el) => el.classList.toggle('is-shift-active-override', state.shift));

    if (state.isOff) {
      exprEl.innerHTML = '';
      resEl.textContent = '';
      return;
    }

    // Build expression HTML with blinking cursor at state.cursor
    let html = '';
    for (let i = 0; i <= state.tokens.length; i++) {
      if (i === state.cursor) {
        html += '<span class="casio-cursor"></span>';
      }
      if (i < state.tokens.length) {
        const text = tokenToDisplay(state.tokens[i])
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');
        html += text;
      }
    }
    exprEl.innerHTML = html;

    // Result line
    resEl.classList.remove('is-error');
    if (state.factText) {
      resEl.textContent = state.factText;
    } else if (!state.lastResult) {
      resEl.textContent = '0';
    } else if (!state.lastResult.ok) {
      resEl.textContent = state.lastResult.error;
      resEl.classList.add('is-error');
    } else if (state.lastResult.kind === 'divR') {
      resEl.textContent = state.lastResult.display;
    } else {
      const val = state.lastResult.value;
      if (state.sdMode === 'sci') {
        resEl.textContent = formatSci(val);
      } else if (state.sdMode === 'frac') {
        const frac = toFraction(val);
        resEl.textContent = frac && frac.den > 1 ? `${frac.num}/${frac.den}` : formatNormalNumber(val);
      } else {
        resEl.textContent = formatNormalNumber(val);
      }
    }

    helperEl.textContent = state.helperMsg;
    helperEl.className = 'casio-helper' + (state.helperKind ? ` is-${state.helperKind}` : '');
  }

  function setHelper(msg, kind, autoResetMs) {
    state.helperMsg = msg;
    state.helperKind = kind || '';
    if (helperTimer) clearTimeout(helperTimer);
    if (autoResetMs) {
      helperTimer = setTimeout(() => {
        state.helperMsg = 'Môn ATTT: Dùng ÷R (ALPHA + ⌷/⌷), ^, x², x³, S⇔D, FACT.';
        state.helperKind = '';
        renderDisplay();
      }, autoResetMs);
    }
  }

  function clearMods() {
    state.shift = false;
    state.alpha = false;
  }

  function insertTokens(newToks) {
    if (state.isOff) return;
    // If just evaluated and user presses an operator, chain with Ans
    if (state.lastResult && state.lastResult.ok && state.cursor === state.tokens.length && state.factText === null) {
      const first = newToks[0];
      if (['+', '-', '×', '÷', '^', '²', '³', '÷R'].includes(first)) {
        // Keep current tokens or replace with Ans + op? On real Casio, pressing + right after = starts "Ans+"
        state.tokens = ['Ans', ...newToks];
        state.cursor = state.tokens.length;
        state.lastResult = null;
        clearMods();
        renderDisplay();
        return;
      }
      if (/^[0-9.(]$/.test(first) || ['neg', 'Ans', 'e', 'π', 'e^'].includes(first)) {
        state.tokens = [...newToks];
        state.cursor = state.tokens.length;
        state.lastResult = null;
        clearMods();
        renderDisplay();
        return;
      }
    }

    state.lastResult = null;
    state.factText = null;
    state.tokens.splice(state.cursor, 0, ...newToks);
    state.cursor += newToks.length;
    clearMods();
    renderDisplay();
  }

  function handleEvaluate() {
    if (state.isOff) return;
    clearMods();
    state.factText = null;
    state.sdMode = 'normal';

    if (state.tokens.length === 0) {
      if (state.lastResult) {
        renderDisplay();
        return;
      }
      state.tokens = ['Ans'];
      state.cursor = 1;
    }

    const res = evaluateExpression(state.tokens, state.ans);
    state.lastResult = res;

    if (res.ok) {
      state.ans = res.value;
      state.history.push({ tokens: state.tokens.slice(), result: res });
      if (state.history.length > 30) state.history.shift();
      state.historyIndex = state.history.length;
      if (res.hint) {
        setHelper(res.hint, 'tip');
      } else if (res.kind === 'divR') {
        setHelper(`👉 Kết quả Mod (số dư) = ${res.remainder}  |  Thương Q = ${res.quotient}`, 'tip', 6000);
      } else {
        setHelper('Mẹo: Bấm SHIFT + °\'" (FACT) để phân tích thừa số nguyên tố.', '');
      }
    } else if (res.hint) {
      setHelper(res.hint, 'warn', 5000);
    } else {
      setHelper('Kiểm tra dấu ngoặc hoặc cú pháp biểu thức.', 'warn', 3500);
    }

    renderDisplay();
  }

  function handleDel() {
    if (state.isOff) return;
    clearMods();
    state.lastResult = null;
    state.factText = null;
    if (state.cursor > 0) {
      state.tokens.splice(state.cursor - 1, 1);
      state.cursor--;
    }
    renderDisplay();
  }

  function handleAC() {
    if (state.shift) {
      state.isOff = true;
      clearMods();
      state.tokens = [];
      state.cursor = 0;
      state.lastResult = null;
      state.factText = null;
      setHelper('Đã tắt màn hình. Bấm ON để bật lại.', '');
      renderDisplay();
      return;
    }
    state.isOff = false;
    clearMods();
    state.tokens = [];
    state.cursor = 0;
    state.lastResult = null;
    state.factText = null;
    state.sdMode = 'normal';
    setHelper('Môn ATTT: Dùng ÷R (ALPHA + ⌷/⌷), ^, x², x³, S⇔D, FACT.', '');
    renderDisplay();
  }

  function handleON() {
    state.isOff = false;
    clearMods();
    state.tokens = [];
    state.cursor = 0;
    state.lastResult = null;
    state.factText = null;
    state.sdMode = 'normal';
    setHelper('Casio fx-580VN X sẵn sàng tính toán ATTT.', 'tip', 2500);
    renderDisplay();
  }

  function handleSD() {
    if (state.isOff) return;
    clearMods();
    state.factText = null;
    if (!state.lastResult || !state.lastResult.ok || state.lastResult.kind === 'divR') {
      setHelper('S⇔D dùng để đổi phân số / số thập phân / 10^x cho kết quả thường.', 'warn', 3000);
      renderDisplay();
      return;
    }
    const order = ['normal', 'frac', 'sci'];
    const idx = order.indexOf(state.sdMode);
    state.sdMode = order[(idx + 1) % order.length];
    renderDisplay();
  }

  function handleFact() {
    clearMods();
    let targetVal = null;
    if (state.lastResult && state.lastResult.ok && state.lastResult.kind === 'normal') {
      targetVal = state.lastResult.value;
    } else if (state.tokens.length > 0) {
      const res = evaluateExpression(state.tokens, state.ans);
      if (res.ok && res.kind === 'normal') {
        state.lastResult = res;
        state.ans = res.value;
        targetVal = res.value;
      }
    }
    if (targetVal === null || !Number.isInteger(targetVal) || targetVal < 2 || targetVal > 1e10) {
      setHelper('FACT cần một kết quả số nguyên dương (2 ≤ n ≤ 10^10), vd tính 51 = rồi bấm SHIFT + °\'".', 'warn', 4500);
      renderDisplay();
      return;
    }
    const f = primeFactorize(targetVal);
    state.factText = f || String(targetVal);
    setHelper(`FACT(${targetVal}) = ${state.factText}`, 'tip', 5000);
    renderDisplay();
  }

  function handleDpad(dir) {
    if (state.isOff) return;
    clearMods();
    if (dir === 'left') {
      if (state.cursor > 0) state.cursor--;
      state.lastResult = null;
      state.factText = null;
    } else if (dir === 'right') {
      if (state.cursor < state.tokens.length) state.cursor++;
      state.lastResult = null;
      state.factText = null;
    } else if (dir === 'up') {
      if (state.history.length > 0) {
        if (state.historyIndex > 0) state.historyIndex--;
        const item = state.history[state.historyIndex];
        state.tokens = item.tokens.slice();
        state.cursor = state.tokens.length;
        state.lastResult = item.result;
        state.factText = null;
      }
    } else if (dir === 'down') {
      if (state.history.length > 0) {
        if (state.historyIndex < state.history.length - 1) {
          state.historyIndex++;
          const item = state.history[state.historyIndex];
          state.tokens = item.tokens.slice();
          state.cursor = state.tokens.length;
          state.lastResult = item.result;
          state.factText = null;
        } else {
          state.historyIndex = state.history.length;
          state.tokens = [];
          state.cursor = 0;
          state.lastResult = null;
          state.factText = null;
        }
      }
    }
    renderDisplay();
  }

  function triggerModPulse() {
    if (state.isOff) handleON();
    clearMods();
    setHelper('Bước 1: Bấm [ALPHA] (hồng) → Bước 2: Bấm [□/□] (hiện ÷R) → Nhập 26 → [=] và đọc R!', 'tip', 5500);
    if (alphaKeyEl) alphaKeyEl.classList.add('is-guide-pulse');
    if (fracKeyEl) fracKeyEl.classList.add('is-guide-pulse');
    if (modGuideTimer) clearTimeout(modGuideTimer);
    modGuideTimer = setTimeout(() => {
      if (alphaKeyEl) alphaKeyEl.classList.remove('is-guide-pulse');
      if (fracKeyEl) fracKeyEl.classList.remove('is-guide-pulse');
    }, 4200);
    renderDisplay();
  }

  function handleDisabledClick(label) {
    if (state.isOff) return;
    clearMods();
    setHelper(`Phím "${label}" không dùng trong môn ATTT (đã ẩn chức năng).`, 'warn', 2800);
    renderDisplay();
  }

  function createKeyCell({ sLabel = '', aLabel = '', sDim = false, aDim = false, mainHtml, classes = [], disabled = false, shiftTarget = false, alphaTarget = false, isShiftOverride = false, title = '', onClick }) {
    const cell = document.createElement('div');
    cell.className = 'casio-cell';
    if (disabled && !isShiftOverride && !sLabel && !aLabel) {
      cell.classList.add('is-fully-disabled');
    }

    const sub = document.createElement('div');
    sub.className = 'casio-sublabels';
    if (sLabel) {
      const sSpan = document.createElement('span');
      sSpan.className = 'casio-sub-s' + (sDim ? ' casio-sub-dim' : '');
      sSpan.textContent = sLabel;
      sub.appendChild(sSpan);
    }
    if (aLabel) {
      const aSpan = document.createElement('span');
      aSpan.className = 'casio-sub-a' + (aDim ? ' casio-sub-dim' : '');
      aSpan.textContent = aLabel;
      sub.appendChild(aSpan);
    }
    cell.appendChild(sub);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = ['casio-key', ...classes, disabled ? 'is-disabled' : ''].filter(Boolean).join(' ');
    btn.innerHTML = mainHtml;
    if (title) btn.title = title;
    if (shiftTarget) shiftTargetEls.push(btn);
    if (alphaTarget) alphaTargetEls.push(btn);
    if (isShiftOverride) shiftOverrideEls.push(btn);

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setFocused(true);
      onClick();
    });

    cell.appendChild(btn);
    return { cell, btn };
  }

  function buildWidget() {
    if (widgetEl) return widgetEl;

    const wrap = document.createElement('aside');
    wrap.id = 'casio580-widget';
    wrap.className = 'casio-widget';
    wrap.setAttribute('aria-label', 'Máy tính Casio fx-580VN X');

    // Draggable Topbar
    const topbar = document.createElement('div');
    topbar.className = 'casio-topbar';
    topbar.innerHTML = `
      <div class="casio-topbar-title">
        <span class="casio-drag-dots">⋮⋮</span>
        <span>Casio fx-580VN X • ATTT</span>
      </div>
      <div class="casio-topbar-actions">
        <button type="button" class="casio-top-btn" id="casio-mod-guide-btn" title="Nháy đèn chỉ đường bấm chia lấy dư Mod (÷R)">👉 Chỉ bấm Mod</button>
        <button type="button" class="casio-top-btn" id="casio-guide-toggle">📖 Cách bấm</button>
        <button type="button" class="casio-top-btn casio-close-btn" id="casio-close-btn" title="Đóng máy tính">✕</button>
      </div>
    `;
    wrap.appendChild(topbar);

    // Collapsible Keystroke Guide
    guideEl = document.createElement('div');
    guideEl.className = 'casio-guide-panel';
    guideEl.innerHTML = `
      <div class="casio-guide-title">⚡ Mẹo bấm fx-580VN X khi đi thi ATTT:</div>
      <div class="casio-guide-list">
        <div class="casio-guide-item">
          <strong>1. Chia lấy dư Mod (Caesar, Vigenere, Hill):</strong>
          Bấm <span class="casio-kbd">(</span> biểu thức <span class="casio-kbd">)</span> → <span class="casio-kbd alpha">ALPHA</span> + <span class="casio-kbd">⌷/⌷</span> (ra <b>÷R</b>) → <b>26</b> → <span class="casio-kbd">=</span>.<br>
          <i>Nếu R âm (vd R = -6): lấy -6 + 26 = 20.</i>
        </div>
        <div class="casio-guide-item">
          <strong>2. Thử khóa riêng d trong RSA (e·d ≡ 1 mod φ(n)):</strong>
          Thử từng đáp án: <b>e × d</b> → <span class="casio-kbd alpha">ALPHA</span> <span class="casio-kbd">÷R</span> → <b>φ(n)</b> → <span class="casio-kbd">=</span>. Đáp án nào ra <b>R = 1</b> là đúng!
        </div>
        <div class="casio-guide-item">
          <strong>3. Lũy thừa lớn RSA (y = x^e mod n):</strong>
          Bấm trực tiếp sẽ bị <i>Math ERROR</i>. Hãy tách mũ 2, 4, 8: bấm <span class="casio-kbd">x²</span> → <span class="casio-kbd alpha">÷R</span> n → <span class="casio-kbd">=</span>, lấy phần dư R bình phương tiếp rồi nhân gộp!
        </div>
        <div class="casio-guide-item">
          <strong>4. Tách n = p × q bằng FACT:</strong>
          Nhập số <i>n</i> → <span class="casio-kbd">=</span> → bấm <span class="casio-kbd shift">SHIFT</span> + <span class="casio-kbd">° ' "</span> (<b>FACT</b>) để phân tích ra tích hai số nguyên tố.
        </div>
        <div class="casio-guide-item">
          <strong>5. Hằng số e, π &amp; mũ eˣ:</strong>
          Bấm <span class="casio-kbd alpha">ALPHA</span> + <span class="casio-kbd">×10ˣ</span> để nhập số <b>e</b> (2.71828...); <span class="casio-kbd shift">SHIFT</span> + <span class="casio-kbd">×10ˣ</span> để nhập <b>π</b>; <span class="casio-kbd shift">SHIFT</span> + <span class="casio-kbd">ln</span> để tính <b>e^x</b>.
        </div>
      </div>
    `;
    wrap.appendChild(guideEl);

    // Calculator Faceplate
    const body = document.createElement('div');
    body.className = 'casio-body';

    // Brand + Solar Header
    const brandRow = document.createElement('div');
    brandRow.className = 'casio-brand-row';
    brandRow.innerHTML = `
      <div class="casio-brand-left">
        <div class="casio-brand-top">
          <span class="casio-logo">CASIO</span>
          <span class="casio-model">fx-580VN X</span>
        </div>
        <span class="casio-classwiz">CLASSWIZ</span>
      </div>
      <div class="casio-solar-wrap">
        <div class="casio-solar"><span></span><span></span><span></span><span></span></div>
        <span class="casio-power-label">TWO WAY POWER</span>
      </div>
    `;
    body.appendChild(brandRow);

    // LCD Screen
    const lcdBezel = document.createElement('div');
    lcdBezel.className = 'casio-lcd-bezel';
    lcdEl = document.createElement('div');
    lcdEl.className = 'casio-lcd';
    lcdEl.innerHTML = `
      <div class="casio-lcd-status">
        <span class="casio-ind" id="casio-ind-s">S</span>
        <span class="casio-ind" id="casio-ind-a">A</span>
        <span class="casio-ind">M</span>
        <span class="casio-ind on">Math</span>
        <span class="casio-ind on">D</span>
        <span class="casio-ind" id="casio-ind-divr">÷R</span>
        <span class="casio-ind-right">ATTT</span>
      </div>
      <div class="casio-lcd-expr" id="casio-lcd-expr"></div>
      <div class="casio-lcd-res" id="casio-lcd-res">0</div>
    `;
    lcdBezel.appendChild(lcdEl);
    body.appendChild(lcdBezel);

    // Contextual Helper Strip
    helperEl = document.createElement('div');
    helperEl.className = 'casio-helper';
    body.appendChild(helperEl);

    // Top Control Cluster (SHIFT/ALPHA + D-pad + MENU/ON + OPTN/CALC/Int/x)
    const topCluster = document.createElement('div');
    topCluster.className = 'casio-top-cluster';

    const leftTopPair = document.createElement('div');
    leftTopPair.className = 'casio-top-pair';
    const shiftObj = createKeyCell({
      mainHtml: 'SHIFT',
      classes: ['is-pill', 'key-shift'],
      title: 'Bật SHIFT (dùng với x², °\'"[FACT], ln[eˣ], ×10ˣ[π], AC[OFF])',
      onClick: () => {
        if (state.isOff) return;
        state.shift = !state.shift;
        if (state.shift) {
          state.alpha = false;
          setHelper('Đang bật SHIFT → [°\'"] FACT | [x²] x³ | [ln] eˣ | [×10ˣ] π | [AC] tắt máy', 'tip');
        } else {
          setHelper('Môn ATTT: Dùng ÷R (ALPHA + ⌷/⌷), ^, x², x³, S⇔D, FACT.', '');
        }
        renderDisplay();
      }
    });
    shiftKeyEl = shiftObj.btn;
    const alphaObj = createKeyCell({
      mainHtml: 'ALPHA',
      classes: ['is-pill', 'key-alpha'],
      title: 'Bật ALPHA (dùng với ⌷/⌷ để nhập ÷R hoặc ×10ˣ để nhập số e)',
      onClick: () => {
        if (state.isOff) return;
        state.alpha = !state.alpha;
        if (state.alpha) {
          state.shift = false;
          setHelper('Đang bật ALPHA → Bấm [□/□] lấy ÷R (Mod), hoặc [×10ˣ] lấy số e (2.71828...)', 'tip');
        } else {
          setHelper('Môn ATTT: Dùng ÷R (ALPHA + ⌷/⌷), ^, x², x³, S⇔D, FACT.', '');
        }
        renderDisplay();
      }
    });
    alphaKeyEl = alphaObj.btn;
    leftTopPair.appendChild(shiftObj.cell);
    leftTopPair.appendChild(alphaObj.cell);

    const rightTopPair = document.createElement('div');
    rightTopPair.className = 'casio-top-pair';
    rightTopPair.appendChild(createKeyCell({
      mainHtml: 'MENU',
      classes: ['is-pill'],
      disabled: true,
      title: 'Không dùng trong môn ATTT',
      onClick: () => handleDisabledClick('MENU')
    }).cell);
    rightTopPair.appendChild(createKeyCell({
      mainHtml: 'ON',
      classes: ['is-pill', 'key-on'],
      title: 'Bật máy / Xóa sạch (AC)',
      onClick: handleON
    }).cell);

    const leftBotPair = document.createElement('div');
    leftBotPair.className = 'casio-top-pair';
    leftBotPair.appendChild(createKeyCell({
      mainHtml: 'OPTN',
      classes: ['is-sci'],
      disabled: true,
      title: 'Không dùng trong môn ATTT',
      onClick: () => handleDisabledClick('OPTN')
    }).cell);
    leftBotPair.appendChild(createKeyCell({
      mainHtml: 'CALC',
      classes: ['is-sci'],
      disabled: true,
      title: 'Không dùng trong môn ATTT',
      onClick: () => handleDisabledClick('CALC')
    }).cell);

    const rightBotPair = document.createElement('div');
    rightBotPair.className = 'casio-top-pair';
    rightBotPair.appendChild(createKeyCell({
      mainHtml: '∫<sub>■</sub><sup>■</sup>',
      classes: ['is-sci'],
      disabled: true,
      title: 'Tích phân — không dùng trong môn ATTT',
      onClick: () => handleDisabledClick('∫')
    }).cell);
    rightBotPair.appendChild(createKeyCell({
      mainHtml: '<i>x</i>',
      classes: ['is-sci'],
      disabled: true,
      title: 'Biến x — không dùng trong môn ATTT',
      onClick: () => handleDisabledClick('x')
    }).cell);

    const dpad = document.createElement('div');
    dpad.className = 'casio-dpad';
    dpad.innerHTML = `
      <div class="casio-dpad-center"></div>
      <button type="button" class="casio-dpad-btn casio-dpad-up" data-dir="up" title="Xem lại phép tính trước">▲</button>
      <button type="button" class="casio-dpad-btn casio-dpad-down" data-dir="down" title="Xem phép tính sau">▼</button>
      <button type="button" class="casio-dpad-btn casio-dpad-left" data-dir="left" title="Dịch con trỏ trái">◄</button>
      <button type="button" class="casio-dpad-btn casio-dpad-right" data-dir="right" title="Dịch con trỏ phải">►</button>
    `;
    dpad.querySelectorAll('.casio-dpad-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        setFocused(true);
        handleDpad(btn.dataset.dir);
      });
    });

    topCluster.appendChild(leftTopPair);
    topCluster.appendChild(dpad);
    topCluster.appendChild(rightTopPair);
    topCluster.appendChild(leftBotPair);
    topCluster.appendChild(rightBotPair);
    body.appendChild(topCluster);

    // Scientific Grid (6 cols x 3 rows) — Exact Casio fx-580VN X layout
    const sciGrid = document.createElement('div');
    sciGrid.className = 'casio-sci-grid';

    const sciKeys = [
      // Row 1
      {
        sLabel: '⌷/⌷', sDim: true, aLabel: '÷R', alphaTarget: true,
        mainHtml: '<span class="casio-frac-icon"><span>□</span><span class="casio-frac-bar"></span><span>□</span></span>',
        title: 'Chia/Phân số (÷) — Bấm ALPHA trước để nhập ÷R (chia có dư)',
        onClick: () => {
          if (state.alpha) {
            insertTokens(['÷R']);
          } else {
            insertTokens(['÷']);
          }
        }
      },
      {
        sLabel: '³√', sDim: true, disabled: true,
        mainHtml: '√■',
        title: 'Không dùng trong môn ATTT',
        onClick: () => handleDisabledClick('√')
      },
      {
        sLabel: 'x³', shiftTarget: true,
        mainHtml: 'x²',
        title: 'Bình phương (x²) — Bấm SHIFT trước để tính lập phương (x³)',
        onClick: () => insertTokens([state.shift ? '³' : '²'])
      },
      {
        sLabel: 'ˣ√', sDim: true,
        mainHtml: 'x<sup>■</sup>',
        title: 'Lũy thừa (x^y)',
        onClick: () => insertTokens(['^'])
      },
      {
        sLabel: '10ˣ', sDim: true, disabled: true,
        mainHtml: 'log<sub>■</sub>',
        title: 'Không dùng trong môn ATTT',
        onClick: () => handleDisabledClick('log')
      },
      {
        sLabel: 'eˣ', shiftTarget: true, isShiftOverride: true, disabled: true,
        mainHtml: 'ln',
        title: 'ln đã tắt — nhưng Bấm SHIFT + phím này để tính e^x!',
        onClick: () => {
          if (state.shift) {
            insertTokens(['e^']);
          } else {
            handleDisabledClick('ln (bấm SHIFT trước để dùng eˣ)');
          }
        }
      },
      // Row 2
      {
        sLabel: '∠', sDim: true, aLabel: 'A', aDim: true,
        mainHtml: '(-)',
        title: 'Dấu âm (-)',
        onClick: () => insertTokens(['neg'])
      },
      {
        sLabel: 'FACT', shiftTarget: true, isShiftOverride: true, disabled: true,
        mainHtml: '° \' "',
        title: 'Độ/phút/giây đã tắt — nhưng Bấm SHIFT + phím này để chạy FACT (phân tích thừa số nguyên tố)!',
        onClick: () => {
          if (state.shift) {
            handleFact();
          } else {
            handleDisabledClick('° \' " (bấm SHIFT trước để dùng FACT)');
          }
        }
      },
      {
        sLabel: 'x!', sDim: true, aLabel: 'C', aDim: true, disabled: true,
        mainHtml: 'x⁻¹',
        title: 'Không dùng trong môn ATTT',
        onClick: () => handleDisabledClick('x⁻¹')
      },
      {
        sLabel: 'sin⁻¹', sDim: true, aLabel: 'D', aDim: true, disabled: true,
        mainHtml: 'sin',
        title: 'Không dùng trong môn ATTT',
        onClick: () => handleDisabledClick('sin')
      },
      {
        sLabel: 'cos⁻¹', sDim: true, aLabel: 'E', aDim: true, disabled: true,
        mainHtml: 'cos',
        title: 'Không dùng trong môn ATTT',
        onClick: () => handleDisabledClick('cos')
      },
      {
        sLabel: 'tan⁻¹', sDim: true, aLabel: 'F', aDim: true, disabled: true,
        mainHtml: 'tan',
        title: 'Không dùng trong môn ATTT',
        onClick: () => handleDisabledClick('tan')
      },
      // Row 3
      {
        sLabel: 'RECALL', sDim: true, disabled: true,
        mainHtml: 'STO',
        title: 'Không dùng trong môn ATTT',
        onClick: () => handleDisabledClick('STO')
      },
      {
        sLabel: '←', sDim: true, disabled: true,
        mainHtml: 'ENG',
        title: 'Không dùng trong môn ATTT',
        onClick: () => handleDisabledClick('ENG')
      },
      {
        sLabel: '%', sDim: true,
        mainHtml: '(',
        title: 'Mở ngoặc (',
        onClick: () => insertTokens(['('])
      },
      {
        sLabel: ',', sDim: true, aLabel: 'X', aDim: true,
        mainHtml: ')',
        title: 'Đóng ngoặc )',
        onClick: () => insertTokens([')'])
      },
      {
        sLabel: 'a b/c', sDim: true, aLabel: 'Y', aDim: true,
        mainHtml: 'S⇔D',
        title: 'Đổi dạng hiển thị thập phân / phân số / khoa học',
        onClick: handleSD
      },
      {
        sLabel: 'M-', sDim: true, aLabel: 'M', aDim: true, disabled: true,
        mainHtml: 'M+',
        title: 'Không dùng trong môn ATTT',
        onClick: () => handleDisabledClick('M+')
      }
    ];

    sciKeys.forEach((cfg, idx) => {
      const created = createKeyCell({ ...cfg, classes: ['is-sci'] });
      if (idx === 0) fracKeyEl = created.btn;
      sciGrid.appendChild(created.cell);
    });
    body.appendChild(sciGrid);

    // Numeric & Basic Operator Grid (5 cols x 4 rows)
    const numGrid = document.createElement('div');
    numGrid.className = 'casio-num-grid';

    const numKeys = [
      // Row 1
      { mainHtml: '7', onClick: () => insertTokens(['7']) },
      { mainHtml: '8', onClick: () => insertTokens(['8']) },
      { mainHtml: '9', onClick: () => insertTokens(['9']) },
      { sLabel: 'INS', sDim: true, mainHtml: 'DEL', classes: ['is-blue'], onClick: handleDel },
      { sLabel: 'OFF', shiftTarget: true, mainHtml: 'AC', classes: ['is-blue'], onClick: handleAC },
      // Row 2
      { mainHtml: '4', onClick: () => insertTokens(['4']) },
      { mainHtml: '5', onClick: () => insertTokens(['5']) },
      { mainHtml: '6', onClick: () => insertTokens(['6']) },
      { mainHtml: '×', classes: ['is-op'], onClick: () => insertTokens(['×']) },
      { mainHtml: '÷', classes: ['is-op'], onClick: () => insertTokens(['÷']) },
      // Row 3
      { mainHtml: '1', onClick: () => insertTokens(['1']) },
      { mainHtml: '2', onClick: () => insertTokens(['2']) },
      { mainHtml: '3', onClick: () => insertTokens(['3']) },
      { mainHtml: '+', classes: ['is-op'], onClick: () => insertTokens(['+']) },
      { mainHtml: '−', classes: ['is-op'], onClick: () => insertTokens(['-']) },
      // Row 4
      { mainHtml: '0', onClick: () => insertTokens(['0']) },
      { mainHtml: '.', onClick: () => insertTokens(['.']) },
      {
        sLabel: 'π', aLabel: 'e', shiftTarget: true, alphaTarget: true,
        mainHtml: '×10<sup>x</sup>', classes: ['is-small-txt'],
        title: 'Nhập ×10^x — Bấm ALPHA trước lấy số e, bấm SHIFT trước lấy số π',
        onClick: () => {
          if (state.alpha) insertTokens(['e']);
          else if (state.shift) insertTokens(['π']);
          else insertTokens(['×10^']);
        }
      },
      { sLabel: 'PreAns', sDim: true, mainHtml: 'Ans', classes: ['is-small-txt'], onClick: () => insertTokens(['Ans']) },
      { sLabel: '≈', sDim: true, mainHtml: '=', classes: ['is-op'], onClick: handleEvaluate }
    ];

    numKeys.forEach((cfg) => {
      const classes = ['is-num', ...(cfg.classes || [])];
      numGrid.appendChild(createKeyCell({ ...cfg, classes }).cell);
    });
    body.appendChild(numGrid);

    wrap.appendChild(body);
    document.body.appendChild(wrap);

    // Wire display elements
    exprEl = wrap.querySelector('#casio-lcd-expr');
    resEl = wrap.querySelector('#casio-lcd-res');
    indShiftEl = wrap.querySelector('#casio-ind-s');
    indAlphaEl = wrap.querySelector('#casio-ind-a');
    indDivREl = wrap.querySelector('#casio-ind-divr');
    guideBtnEl = wrap.querySelector('#casio-guide-toggle');

    guideBtnEl.addEventListener('click', (e) => {
      e.stopPropagation();
      state.guideOpen = !state.guideOpen;
      guideEl.classList.toggle('is-open', state.guideOpen);
      guideBtnEl.classList.toggle('is-active', state.guideOpen);
    });

    wrap.querySelector('#casio-mod-guide-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      setFocused(true);
      triggerModPulse();
    });

    wrap.querySelector('#casio-close-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(false);
    });

    wrap.addEventListener('mousedown', () => setFocused(true));
    document.addEventListener('mousedown', (e) => {
      if (!widgetEl) return;
      if (!widgetEl.contains(e.target) && !e.target.closest('#casio-toggle-btn')) {
        setFocused(false);
      }
    });

    // Enable drag by topbar
    enableDrag(wrap, topbar);

    widgetEl = wrap;
    renderDisplay();
    return wrap;
  }

  function enableDrag(targetEl, handleEl) {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let startLeft = 0;
    let startTop = 0;

    handleEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      dragging = true;
      setFocused(true);
      const rect = targetEl.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      startLeft = rect.left;
      startTop = rect.top;
      targetEl.style.right = 'auto';
      targetEl.style.bottom = 'auto';
      targetEl.style.left = `${startLeft}px`;
      targetEl.style.top = `${startTop}px`;
      handleEl.setPointerCapture(e.pointerId);
    });

    handleEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const maxLeft = Math.max(8, window.innerWidth - targetEl.offsetWidth - 8);
      const maxTop = Math.max(8, window.innerHeight - 60);
      const nextLeft = Math.min(maxLeft, Math.max(8, startLeft + dx));
      const nextTop = Math.min(maxTop, Math.max(8, startTop + dy));
      targetEl.style.left = `${nextLeft}px`;
      targetEl.style.top = `${nextTop}px`;
    });

    handleEl.addEventListener('pointerup', () => {
      dragging = false;
    });
  }

  function setFocused(focused) {
    state.isFocused = Boolean(focused && state.isOpen);
    if (widgetEl) {
      widgetEl.classList.toggle('is-focused', state.isFocused);
    }
  }

  function setOpen(open) {
    if (!widgetEl) buildWidget();
    state.isOpen = Boolean(open);
    widgetEl.classList.toggle('is-open', state.isOpen);
    setFocused(state.isOpen);

    const launchBtn = document.getElementById('casio-toggle-btn');
    if (launchBtn) {
      launchBtn.classList.toggle('is-open', state.isOpen);
    }
    if (state.isOpen) renderDisplay();
  }

  // Physical Keyboard Support when calculator is open & focused
  document.addEventListener('keydown', (e) => {
    if (!state.isOpen || !state.isFocused) return;
    const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
    if (['input', 'textarea', 'select'].includes(activeTag)) return;

    const k = e.key;
    if (/^[0-9.]$/.test(k)) {
      e.preventDefault();
      insertTokens([k]);
    } else if (k === '+') {
      e.preventDefault();
      insertTokens(['+']);
    } else if (k === '-') {
      e.preventDefault();
      insertTokens(['-']);
    } else if (k === '*') {
      e.preventDefault();
      insertTokens(['×']);
    } else if (k === '/') {
      e.preventDefault();
      insertTokens(['÷']);
    } else if (k === '^') {
      e.preventDefault();
      insertTokens(['^']);
    } else if (k === '(' || k === ')') {
      e.preventDefault();
      insertTokens([k]);
    } else if (k === 'e' || k === 'E') {
      e.preventDefault();
      insertTokens(['e']);
    } else if (k === 'r' || k === 'R' || k === '%') {
      e.preventDefault();
      insertTokens(['÷R']);
    } else if (k === 'Enter' || k === '=') {
      e.preventDefault();
      handleEvaluate();
    } else if (k === 'Backspace') {
      e.preventDefault();
      handleDel();
    } else if (k === 'Escape') {
      e.preventDefault();
      handleAC();
    } else if (k === 'ArrowLeft') {
      e.preventDefault();
      handleDpad('left');
    } else if (k === 'ArrowRight') {
      e.preventDefault();
      handleDpad('right');
    } else if (k === 'ArrowUp') {
      e.preventDefault();
      handleDpad('up');
    } else if (k === 'ArrowDown') {
      e.preventDefault();
      handleDpad('down');
    }
  });

  root.toggleCasio580 = function (force) {
    if (typeof force === 'boolean') {
      setOpen(force);
    } else {
      setOpen(!state.isOpen);
    }
  };

  root.isCasioFocused = function () {
    return Boolean(state.isOpen && state.isFocused);
  };

  document.addEventListener('DOMContentLoaded', () => {
    const launchBtn = document.getElementById('casio-toggle-btn');
    if (launchBtn) {
      launchBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        root.toggleCasio580();
      });
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
