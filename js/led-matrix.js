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
    const colA = NUMBER_COLORS[a % 10] || '#FACC15';
    const colB = NUMBER_COLORS[b % 10] || '#38BDF8';
    const opKey = op === '×' || op === '*' ? 'x' : (op === '−' ? '-' : op);
    const sa = String(a);
    const sb = String(b);
    if (sa.length === 1 && sb.length === 1) {
      stampGlyph(grid, sa, 0, colA);
      stampGlyph(grid, opKey, 3, '#FFFFFF');
      // Shift op slightly right to center between 0..2 and 7..9
      const centered = createEmptyGrid();
      stampGlyph(centered, sa, 0, colA);
      // 3x5 op placed at col 3..5 (gap at 3? let's put op at col 4 if 3-wide -> 4,5,6? Wait: 0,1,2 | gap 3? Actually in TVC 3+5: 3 is cols 0..2, + is cols 4..6, 5 is cols 7..9! Let's check!)
      // Yes! 0,1,2 = '3', col 3 = blank, cols 4,5,6 = '+',? wait 0..2 (3) + 4..6 (3) + 7..9 (3) = 10 cols!
      stampGlyph(centered, opKey, 3, '#FFFFFF');
      // Better: let's center symmetrically: a at 0..2, op at 3.5 -> 3..5? Wait: 0,1,2 (a), 3 (gap), 4,5,6 (op), 7,8,9 (b) leaves no gap between op & b.
      // Let's use 0,1,2 for a, 3.5 -> put 1-col gap if op fits, or put a at 0..2, op at 4..6? Look at TVC crop_front_full.png!
      // In crop_front_full.png: '3' is 3 cols wide, '+' is 3 cols wide with 1 gap on left and 1 gap on right -> wait: 3 + 1 + 3 + 1 + 3 = 11 cols, OR 3 + 3 + 3 = 9 cols with small margin!
      // With 10 cols: a at 0..2, op at 4..6 (with col 3 gap), b at 7..9 — wait, let's check op at 3..5 with b at 7..9! Actually '+' only lights col 4 on rows 1&3 and cols 3,4,5 on row 2!
      const res = createEmptyGrid();
      stampGlyph(res, sa, 0, colA);
      stampGlyph(res, opKey, 3, '#F8FAFC');
      stampGlyph(res, sb, 7, colB);
      return res;
    }
    // 2-digit fallback: show result or compact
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
