/* Authentic 10x5 RGB Glowing LED Matrix Engine (matching XOPLAY Numberblocks Smart Mini Laptop) */
(function (root) {
  'use strict';

  const COLS = 10;
  const ROWS = 5;

  // Exact 10-column rainbow palette seen in TVC frame 0:00.5 - 0:01.0!
  const TVC_RAINBOW_COLS = [
    '#3B82F6', // col 0: medium blue
    '#60A5FA', // col 1: sky blue
    '#4ADE80', // col 2: mint green
    '#84CC16', // col 3: lime green
    '#FDE047', // col 4: yellow
    '#FB923C', // col 5: orange
    '#F87171', // col 6: coral red
    '#C084FC', // col 7: lavender purple
    '#F472B6', // col 8: pink
    '#7DD3FC'  // col 9: light cyan
  ];

  const NUMBER_COLORS = {
    0: '#94A3B8',
    1: '#EF4444',
    2: '#F97316',
    3: '#FACC15',
    4: '#4ADE80',
    5: '#38BDF8',
    6: '#A855F7',
    7: '#C084FC',
    8: '#EC4899',
    9: '#CBD5E1',
    10: '#FFFFFF'
  };

  // Crisp 3x5 pixel glyphs (matching TVC "3 + 5" and rev1/rev2 LED numbers!)
  const FONT_3X5 = {
    '0': ['111', '101', '101', '101', '111'],
    '1': ['010', '010', '010', '010', '010'],
    '2': ['111', '001', '111', '100', '111'],
    '3': ['111', '001', '111', '001', '111'],
    '4': ['101', '101', '111', '001', '001'],
    '5': ['111', '100', '111', '001', '111'],
    '6': ['111', '100', '111', '101', '111'],
    '7': ['111', '001', '001', '001', '001'],
    '8': ['111', '101', '111', '101', '111'],
    '9': ['111', '101', '111', '001', '111'],
    '+': ['000', '010', '111', '010', '000'],
    '-': ['000', '000', '111', '000', '000'],
    'x': ['000', '101', '010', '101', '000'],
    '=': ['000', '111', '000', '111', '000'],
    '?': ['111', '001', '011', '000', '010'],
    '<': ['001', '010', '100', '010', '001'],
    '>': ['100', '010', '001', '010', '100'],
    'O': ['0110', '1001', '1001', '1001', '0110'],
    'X': ['1001', '0110', '0110', '1001', '0000']
  };

  function createEmptyGrid() {
    return Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  }

  function stampGlyph(grid, ch, offsetX, color) {
    const glyph = FONT_3X5[String(ch)];
    if (!glyph) return;
    for (let r = 0; r < Math.min(ROWS, glyph.length); r++) {
      for (let c = 0; c < glyph[r].length; c++) {
        const gx = offsetX + c;
        if (gx >= 0 && gx < COLS && glyph[r][c] === '1') {
          grid[r][gx] = color;
        }
      }
    }
  }

  function buildRainbowBootGrid(phase) {
    const p = phase || 0;
    const grid = createEmptyGrid();
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        grid[r][c] = TVC_RAINBOW_COLS[(c + p) % COLS];
      }
    }
    return grid;
  }

  function buildNumberGrid(n) {
    const grid = createEmptyGrid();
    const s = String(Math.max(0, Math.min(99, Math.round(n))));
    const baseColor = NUMBER_COLORS[n] || '#38BDF8';
    if (s.length === 1) {
      if (n === 7) {
        // Rainbow 7!
        const g = FONT_3X5['7'];
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 3; c++) {
            if (g[r][c] === '1') grid[r][3 + c] = TVC_RAINBOW_COLS[(r + c + 2) % COLS];
          }
        }
      } else {
        stampGlyph(grid, s[0], 3, baseColor);
      }
    } else {
      stampGlyph(grid, s[0], 1, NUMBER_COLORS[Number(s[0])] || '#FFFFFF');
      stampGlyph(grid, s[1], 6, NUMBER_COLORS[Number(s[1])] || '#38BDF8');
    }
    return grid;
  }

  /**
   * Builds the iconic TVC "3 + 5" 10x5 LED matrix display!
   */
  function buildEquationGrid(a, op, b) {
    const grid = createEmptyGrid();
    const isQ = String(b) === '?';
    const colA = NUMBER_COLORS[Number(a) % 10] || '#FACC15';
    const colB = isQ ? '#FACC15' : (NUMBER_COLORS[Number(b) % 10] || '#38BDF8');
    const opKey = op === '×' || op === '*' ? 'x' : (op === '−' ? '-' : op);
    const sa = String(a);
    const sb = String(b);
    if (sa.length === 1 && sb.length === 1) {
      stampGlyph(grid, sa, 0, colA);
      stampGlyph(grid, opKey, 3, '#F8FAFC');
      stampGlyph(grid, sb, 7, colB);
      return grid;
    }
    stampGlyph(grid, sa[sa.length - 1], 0, colA);
    stampGlyph(grid, opKey, 3, '#F8FAFC');
    stampGlyph(grid, sb[sb.length - 1], 7, colB);
    return grid;
  }

  /**
   * Builds equalizers seen in TVC frame 0:08.5 (music / playtime waves!)
   */
  function buildEqualizerGrid(heights, opSymbol) {
    const grid = createEmptyGrid();
    const rowColors = ['#FACC15', '#FDE047', '#FBBF24', '#FB923C', '#EF4444'];
    for (let c = 0; c < COLS; c++) {
      const h = Math.max(0, Math.min(ROWS, heights[c] || 0));
      for (let i = 0; i < h; i++) {
        const r = ROWS - 1 - i;
        grid[r][c] = rowColors[r];
      }
    }
    if (opSymbol) {
      const opKey = opSymbol === '×' ? 'x' : (opSymbol === '−' ? '-' : opSymbol);
      const glyph = FONT_3X5[opKey];
      if (glyph) {
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            if (glyph[r + 1] && glyph[r + 1][c] === '1') {
              grid[r][3 + c] = '#E0E7FF';
            }
          }
        }
      }
    }
    return grid;
  }

  function buildStaircaseGrid(level) {
    const grid = createEmptyGrid();
    const lv = Math.max(1, Math.min(5, level || 5));
    const cols = ['#EF4444', '#FB923C', '#FACC15', '#4ADE80', '#3B82F6'];
    for (let i = 0; i < lv; i++) {
      const c = 2 + i;
      for (let h = 0; h <= i; h++) {
        grid[ROWS - 1 - h][c] = cols[i];
      }
    }
    return grid;
  }

  function buildResultFeedbackGrid(ok) {
    const grid = createEmptyGrid();
    if (ok) {
      // Big glowing green O (just like TVC frame 0:06.0 & rev1 곱하기 게임!)
      const oShape = [
        '0001111000',
        '0010000100',
        '0010000100',
        '0010000100',
        '0001111000'
      ];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (oShape[r][c] === '1') grid[r][c] = '#22C55E';
        }
      }
    } else {
      const xShape = [
        '0010000100',
        '0001001000',
        '0000110000',
        '0001001000',
        '0010000100'
      ];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (xShape[r][c] === '1') grid[r][c] = '#EF4444';
        }
      }
    }
    return grid;
  }

  function buildChantBeatGrid(num, beatPos) {
    const grid = buildNumberGrid(num);
    const p = Math.abs(Math.round(beatPos || 0));
    const sideHeight = (p % 2 === 0) ? 5 : 3;
    const innerHeight = (p % 4 === 0) ? 4 : 2;
    const barColors = ['#FACC15', '#FB923C', '#F472B6', '#38BDF8', '#4ADE80'];
    const nStr = String(Math.max(0, Math.min(99, Math.round(num || 0))));
    const sideCols = nStr.length === 1 ? [0, 1, 8, 9] : [0, 9];
    for (const c of sideCols) {
      const h = (c === 0 || c === 9) ? sideHeight : innerHeight;
      for (let i = 0; i < h; i++) {
        const r = ROWS - 1 - i;
        if (!grid[r][c]) {
          grid[r][c] = barColors[(r + p + c) % barColors.length];
        }
      }
    }
    return grid;
  }

  function buildBlueGlowGrid() {
    const grid = createEmptyGrid();
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        grid[r][c] = (r + c) % 2 === 0 ? '#38BDF8' : '#0EA5E9';
      }
    }
    return grid;
  }

  /**
   * Render a 10x5 LED grid as crisp glowing HTML cells.
   */
  function renderGridHTML(grid) {
    const g = grid || createEmptyGrid();
    let html = '';
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const color = g[r] && g[r][c];
        if (color) {
          html += `<div class="led-cell led-on" style="--led-c:${color}"></div>`;
        } else {
          html += `<div class="led-cell"></div>`;
        }
      }
    }
    return html;
  }

  const api = {
    COLS,
    ROWS,
    TVC_RAINBOW_COLS,
    NUMBER_COLORS,
    FONT_3X5,
    createEmptyGrid,
    stampGlyph,
    buildRainbowBootGrid,
    buildNumberGrid,
    buildEquationGrid,
    buildEqualizerGrid,
    buildChantBeatGrid,
    buildStaircaseGrid,
    buildResultFeedbackGrid,
    buildBlueGlowGrid,
    renderGridHTML
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.NBLedMatrix = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
