/* Numberblocks Smart Mini Laptop — Complete Game & Persistence Engine */
(function (root) {
  'use strict';

  const STORAGE_KEY = 'nb_smart_mini_laptop_v1';

  const TETRIS_COLS = 10;
  const TETRIS_ROWS = 5;

  // Numberblock-colored polyominoes for Horizontal Tetris (Card 1: 블록 맞추기 게임!)
  const TETRIS_PIECES = [
    { id: 1, color: '#EF4444', cells: [[0, 0]] },                        // One (1x1)
    { id: 2, color: '#F97316', cells: [[0, 0], [1, 0]] },                // Two vertical (2x1)
    { id: 22, color: '#FB923C', cells: [[0, 0], [0, 1]] },               // Two horizontal (1x2)
    { id: 3, color: '#FACC15', cells: [[0, 0], [1, 0], [2, 0]] },        // Three vertical (3x1)
    { id: 33, color: '#FDE047', cells: [[0, 0], [1, 0], [1, 1]] },       // Three L-shape
    { id: 4, color: '#4ADE80', cells: [[0, 0], [0, 1], [1, 0], [1, 1]] } // Four 2x2 square!
  ];

  // Sticker catalog for White Laptop Lid Decoration (matches TVC lid stickers!)
  const STICKER_CATALOG = [
    { id: 'nb-1', labelKo: '원 (1)', labelEn: 'One', kind: 'char', value: 1, cost: 0 },
    { id: 'nb-2', labelKo: '투 (2)', labelEn: 'Two', kind: 'char', value: 2, cost: 0 },
    { id: 'nb-3', labelKo: '쓰리 (3)', labelEn: 'Three', kind: 'char', value: 3, cost: 0 },
    { id: 'nb-4', labelKo: '포 (4)', labelEn: 'Four', kind: 'char', value: 4, cost: 2 },
    { id: 'nb-5', labelKo: '파이브 (5)', labelEn: 'Five', kind: 'char', value: 5, cost: 0 },
    { id: 'nb-6', labelKo: '식스 (6)', labelEn: 'Six', kind: 'char', value: 6, cost: 4 },
    { id: 'nb-7', labelKo: '세븐 (7)', labelEn: 'Seven', kind: 'char', value: 7, cost: 0 },
    { id: 'nb-8', labelKo: '옥토블록 (8)', labelEn: 'Eight', kind: 'char', value: 8, cost: 6 },
    { id: 'nb-9', labelKo: '나인 (9)', labelEn: 'Nine', kind: 'char', value: 9, cost: 8 },
    { id: 'nb-10', labelKo: '텐 로켓 (10)', labelEn: 'Ten', kind: 'char', value: 10, cost: 0 },
    { id: 'star-gold', labelKo: '황금 별', labelEn: 'Gold Star', kind: 'icon', value: '⭐', cost: 0 },
    { id: 'rainbow', labelKo: '무지개', labelEn: 'Rainbow', kind: 'icon', value: '🌈', cost: 3 },
    { id: 'rocket', labelKo: '우주 로켓', labelEn: 'Rocket', kind: 'icon', value: '🚀', cost: 5 },
    { id: 'crown', labelKo: '왕관', labelEn: 'Crown', kind: 'icon', value: '👑', cost: 10 }
  ];

  const DEFAULT_LID_STICKERS = [
    { id: 'nb-1', x: 24, y: 54 },
    { id: 'star-gold', x: 47, y: 26 },
    { id: 'nb-7', x: 70, y: 42 },
    { id: 'nb-5', x: 64, y: 68 }
  ];

  function defaultProgress() {
    return {
      stars: 5,
      bestCombo: 0,
      solvedCount: 0,
      tetrisBest: 0,
      lang: 'ko',
      muted: false,
      voiceMode: 'normal',
      lidStickers: DEFAULT_LID_STICKERS.map((s) => ({ ...s }))
    };
  }

  function loadProgress(storage) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    if (!store) return defaultProgress();
    try {
      const raw = store.getItem(STORAGE_KEY);
      if (!raw) return defaultProgress();
      const parsed = JSON.parse(raw);
      return {
        ...defaultProgress(),
        ...parsed,
        stars: Math.max(0, Number(parsed.stars) || 0),
        bestCombo: Math.max(0, Number(parsed.bestCombo) || 0),
        solvedCount: Math.max(0, Number(parsed.solvedCount) || 0),
        tetrisBest: Math.max(0, Number(parsed.tetrisBest) || 0),
        lang: parsed.lang === 'en' ? 'en' : 'ko',
        muted: !!parsed.muted,
        voiceMode: parsed.voiceMode === 'chipmunk' ? 'chipmunk' : 'normal',
        lidStickers: Array.isArray(parsed.lidStickers) ? parsed.lidStickers.slice(0, 12) : DEFAULT_LID_STICKERS.map((s) => ({ ...s }))
      };
    } catch (_) {
      return defaultProgress();
    }
  }

  function saveProgress(data, storage) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    if (!store) return false;
    try {
      store.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (_) {
      return false;
    }
  }

  function randInt(min, max, rng) {
    const r = typeof rng === 'function' ? rng() : Math.random();
    return min + Math.floor(r * (max - min + 1));
  }

  // ---- Calculator Evaluator ----
  function evaluateCalculation(a, op, b) {
    const x = Number(a);
    const y = Number(b);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
    if (op === '+') return x + y;
    if (op === '-' || op === '−') return Math.max(0, x - y);
    if (op === '×' || op === '*' || op === 'x') return x * y;
    return null;
  }

  // ---- Addition & Subtraction Problem Generators ----
  function generateAdditionProblem(difficulty, rng) {
    const diff = difficulty || 'easy';
    let a, b;
    if (diff === 'easy') {
      a = randInt(1, 5, rng);
      b = randInt(1, Math.min(5, 10 - a), rng);
    } else if (diff === 'normal') {
      a = randInt(2, 9, rng);
      b = randInt(2, 9, rng);
    } else {
      a = randInt(5, 15, rng);
      b = randInt(4, 15, rng);
    }
    return { kind: 'add', a, b, op: '+', answer: a + b };
  }

  function generateSubtractionProblem(difficulty, rng) {
    const diff = difficulty || 'easy';
    let a, b;
    if (diff === 'easy') {
      a = randInt(2, 10, rng);
      b = randInt(1, a - 1, rng);
    } else if (diff === 'normal') {
      a = randInt(5, 15, rng);
      b = randInt(1, Math.min(9, a), rng);
    } else {
      a = randInt(10, 25, rng);
      b = randInt(3, a - 1, rng);
    }
    return { kind: 'sub', a, b, op: '−', answer: a - b };
  }

  // ---- Multiplication / Times Table (1~9단 Sequential or Random!) ----
  function generateTimesProblem(dan, stepOrRandom, rng) {
    const a = dan ? Math.max(1, Math.min(9, dan)) : randInt(2, 9, rng);
    const b = typeof stepOrRandom === 'number'
      ? Math.max(1, Math.min(9, stepOrRandom))
      : randInt(1, 9, rng);
    return { kind: 'mul', a, b, op: '×', answer: a * b };
  }

  // ---- Big Tum Sequence Quiz (rev1 & rev2: 3 consecutive numbers, 1 hidden!) ----
  function generateBigTumQuiz(rng) {
    const start = randInt(1, 8, rng); // produces [1..3] up to [8..10]
    const seq = [start, start + 1, start + 2];
    const hiddenIndex = randInt(0, 2, rng);
    const answer = seq[hiddenIndex];
    return {
      kind: 'bigtum',
      seq,
      hiddenIndex,
      answer
    };
  }

  // ---- Blockzee Comparison Quiz (rev1 & rev2: BOTH < > = AND "N보다 작은/큰/같은 숫자") ----
  function generateBlockzeeQuiz(subType, rng) {
    const mode = subType || (randInt(0, 1, rng) === 0 ? 'sign' : 'condition');
    if (mode === 'sign') {
      const a = randInt(1, 10, rng);
      const b = randInt(1, 10, rng);
      const answer = a < b ? '<' : (a > b ? '>' : '=');
      return { kind: 'blockzee', subType: 'sign', a, b, answer };
    }
    // Condition mode: e.g. "6보다 작은 숫자", "4와 같은 숫자", "5보다 큰 숫자"
    const ops = ['<', '>', '='];
    const op = ops[randInt(0, 2, rng)];
    let target;
    if (op === '<') target = randInt(2, 9, rng);
    else if (op === '>') target = randInt(1, 8, rng);
    else target = randInt(1, 9, rng);
    return { kind: 'blockzee', subType: 'condition', op, target };
  }

  function checkBlockzeeCondition(quiz, userNum) {
    const n = Number(userNum);
    if (!Number.isFinite(n)) return false;
    if (quiz.op === '<') return n < quiz.target;
    if (quiz.op === '>') return n > quiz.target;
    if (quiz.op === '=') return n === quiz.target;
    return false;
  }

  // ---- Mini-Game: Make Target Sum (블록 합체 — 10 만들기 / 목표 숫자 만들기) ----
  function generateMergeGame(rng) {
    const target = randInt(0, 1, rng) === 0 ? 10 : randInt(5, 9, rng);
    const first = randInt(1, target - 1, rng);
    const needed = target - first;
    return { kind: 'merge', target, first, answer: needed };
  }

  // ---- Mini-Game: Hidden Silhouette Count (숨은 넘버블록 찾기) ----
  function generateSilhouetteGame(rng) {
    const answer = randInt(1, 10, rng);
    return { kind: 'silhouette', answer };
  }

  // ---- Mini-Game: Rhythm Piano Follow-Me Sequence ----
  function generatePianoSequence(length, rng) {
    const len = Math.max(2, Math.min(6, length || 3));
    const seq = [];
    for (let i = 0; i < len; i++) {
      seq.push(randInt(1, 7, rng));
    }
    return seq;
  }

  // ---- Game Card 1: Horizontal Tetris (10x5 LED Matrix — exact rev1 & rev2 gameplay!) ----
  function createTetrisState(rng) {
    const board = Array.from({ length: TETRIS_ROWS }, () => Array(TETRIS_COLS).fill(null));
    const st = {
      board,
      active: null,
      score: 0,
      clearedCols: 0,
      gameOver: false,
      paused: false,
      elapsedSec: 0
    };
    spawnTetrisPiece(st, rng);
    return st;
  }

  function pieceBounds(cells) {
    let maxR = 0;
    let maxC = 0;
    for (const [r, c] of cells) {
      if (r > maxR) maxR = r;
      if (c > maxC) maxC = c;
    }
    return { h: maxR + 1, w: maxC + 1 };
  }

  function canPlacePiece(board, cells, row, col) {
    for (const [dr, dc] of cells) {
      const r = row + dr;
      const c = col + dc;
      if (r < 0 || r >= TETRIS_ROWS || c < 0 || c >= TETRIS_COLS) return false;
      if (board[r][c] !== null) return false;
    }
    return true;
  }

  function spawnTetrisPiece(st, rng) {
    const tpl = TETRIS_PIECES[randInt(0, TETRIS_PIECES.length - 1, rng)];
    const cells = tpl.cells.map(([r, c]) => [r, c]);
    const { h } = pieceBounds(cells);
    const startRow = Math.floor((TETRIS_ROWS - h) / 2);
    const startCol = 0;
    if (!canPlacePiece(st.board, cells, startRow, startCol)) {
      st.gameOver = true;
      st.active = null;
      return false;
    }
    st.active = {
      id: tpl.id,
      color: tpl.color,
      cells,
      row: startRow,
      col: startCol
    };
    return true;
  }

  function moveTetrisVertical(st, deltaRow) {
    if (!st.active || st.gameOver || st.paused) return false;
    const nr = st.active.row + deltaRow;
    if (canPlacePiece(st.board, st.active.cells, nr, st.active.col)) {
      st.active.row = nr;
      return true;
    }
    return false;
  }

  function rotateTetrisPiece(st) {
    if (!st.active || st.gameOver || st.paused) return false;
    const { h } = pieceBounds(st.active.cells);
    const rotated = st.active.cells.map(([r, c]) => [c, h - 1 - r]);
    const minR = Math.min(...rotated.map(([r]) => r));
    const minC = Math.min(...rotated.map(([, c]) => c));
    const norm = rotated.map(([r, c]) => [r - minR, c - minC]);
    // Try current pos or slight vertical kick
    for (const kick of [0, -1, 1, -2, 2]) {
      if (canPlacePiece(st.board, norm, st.active.row + kick, st.active.col)) {
        st.active.cells = norm;
        st.active.row += kick;
        return true;
      }
    }
    return false;
  }

  function lockAndClearTetris(st, rng) {
    if (!st.active) return { locked: false, cleared: 0 };
    for (const [dr, dc] of st.active.cells) {
      const r = st.active.row + dr;
      const c = st.active.col + dc;
      if (r >= 0 && r < TETRIS_ROWS && c >= 0 && c < TETRIS_COLS) {
        st.board[r][c] = st.active.color;
      }
    }
    st.score += st.active.cells.length * 10;

    // Check full vertical columns (all 5 rows filled — "위에서부터 아래까지 블록 5개 세워보기"!)
    let cleared = 0;
    for (let c = TETRIS_COLS - 1; c >= 0; c--) {
      let full = true;
      for (let r = 0; r < TETRIS_ROWS; r++) {
        if (st.board[r][c] === null) { full = false; break; }
      }
      if (full) {
        cleared++;
        for (let shiftC = c; shiftC > 0; shiftC--) {
          for (let r = 0; r < TETRIS_ROWS; r++) {
            st.board[r][shiftC] = st.board[r][shiftC - 1];
          }
        }
        for (let r = 0; r < TETRIS_ROWS; r++) {
          st.board[r][0] = null;
        }
        c++; // re-check shifted column
      }
    }
    if (cleared > 0) {
      st.clearedCols += cleared;
      st.score += cleared * 100;
    }
    spawnTetrisPiece(st, rng);
    return { locked: true, cleared };
  }

  function stepTetrisRight(st, rng) {
    if (!st.active || st.gameOver || st.paused) return { moved: false, locked: false, cleared: 0 };
    if (canPlacePiece(st.board, st.active.cells, st.active.row, st.active.col + 1)) {
      st.active.col += 1;
      return { moved: true, locked: false, cleared: 0 };
    }
    const res = lockAndClearTetris(st, rng);
    return { moved: false, ...res };
  }

  function hardDropTetrisRight(st, rng) {
    if (!st.active || st.gameOver || st.paused) return { locked: false, cleared: 0 };
    while (canPlacePiece(st.board, st.active.cells, st.active.row, st.active.col + 1)) {
      st.active.col += 1;
    }
    return lockAndClearTetris(st, rng);
  }

  function renderTetrisToGrid(st) {
    const grid = st.board.map((row) => row.slice());
    if (st.active) {
      for (const [dr, dc] of st.active.cells) {
        const r = st.active.row + dr;
        const c = st.active.col + dc;
        if (r >= 0 && r < TETRIS_ROWS && c >= 0 && c < TETRIS_COLS) {
          grid[r][c] = st.active.color;
        }
      }
    }
    return grid;
  }

  const api = {
    STORAGE_KEY,
    TETRIS_COLS,
    TETRIS_ROWS,
    TETRIS_PIECES,
    STICKER_CATALOG,
    DEFAULT_LID_STICKERS,
    defaultProgress,
    loadProgress,
    saveProgress,
    evaluateCalculation,
    generateAdditionProblem,
    generateSubtractionProblem,
    generateTimesProblem,
    generateBigTumQuiz,
    generateBlockzeeQuiz,
    checkBlockzeeCondition,
    generateMergeGame,
    generateSilhouetteGame,
    generatePianoSequence,
    createTetrisState,
    moveTetrisVertical,
    rotateTetrisPiece,
    stepTetrisRight,
    hardDropTetrisRight,
    renderTetrisToGrid
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.NBGames = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
