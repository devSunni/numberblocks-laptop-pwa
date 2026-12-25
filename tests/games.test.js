const test = require('node:test');
const assert = require('node:assert/strict');

const C = require('../js/characters.js');
const LED = require('../js/led-matrix.js');
const G = require('../js/games.js');
const A = require('../js/audio.js');
const CH = require('../js/chants.js');

test('Characters 0..10 metadata and official SVG rendering are complete', () => {
  for (let n = 0; n <= 10; n++) {
    const meta = C.CHARACTER_DATA[n];
    assert.ok(meta, `Missing character metadata for ${n}`);
    assert.ok(meta.nameKo && meta.nameEn, `Missing bilingual names for ${n}`);
    assert.ok(meta.introKo && meta.introEn, `Missing bilingual intros for ${n}`);
    const svg = C.renderCharacterSVG(n, { mood: 'happy' });
    assert.match(svg, /^<svg /);
    assert.match(svg, new RegExp(`aria-label="Numberblock ${n}"`));
    const keyFace = C.renderKeyFaceSVG(n);
    if (n <= 9) assert.match(keyFace, /^<svg /);
  }

  // Compound numbers (11..81) & multiplication arrays & buddies
  assert.match(C.renderCharacterSVG(24), /aria-label="Numberblock 24"/);
  assert.match(C.renderCharacterSVG(81), /aria-label="Numberblock 81"/);
  assert.match(C.renderArrayBlockSVG(3, 4), /aria-label="3 times 4"/);
  assert.match(C.renderBigTumSVG('excited'), /aria-label="Big Tum"/);
  assert.match(C.renderBlockzeeSVG('>'), /aria-label="Blockzee >"/);
  assert.match(C.renderLogoSVG(true), /Number/);
});

test('10x5 LED matrix produces valid 5x10 grids for rainbow boot, equations, numbers, and feedback', () => {
  const boot = LED.buildRainbowBootGrid(0);
  assert.equal(boot.length, 5);
  assert.equal(boot[0].length, 10);
  assert.equal(boot[0][0], LED.TVC_RAINBOW_COLS[0]);

  const eq = LED.buildEquationGrid(3, '+', 5);
  assert.equal(eq.length, 5);
  assert.equal(eq[0].length, 10);
  const litCells = eq.flat().filter(Boolean).length;
  assert.ok(litCells >= 20, 'Equation 3 + 5 should light up LED glyphs');

  const eqQ = LED.buildEquationGrid(6, '+', '?');
  assert.equal(eqQ.length, 5);
  assert.equal(eqQ[0].length, 10);
  assert.equal(eqQ[0][7], '#FACC15', 'Question mark operand should render in golden LED color');

  const html = LED.renderGridHTML(LED.buildResultFeedbackGrid(true));
  const matches = html.match(/class="led-cell/g) || [];
  assert.equal(matches.length, 50, '10x5 LED matrix must render exactly 50 cells');
});

test('Calculator, Addition, Subtraction, Multiplication, Big Tum, Blockzee, Merge, Silhouette, Piano work reliably', () => {
  assert.equal(G.evaluateCalculation(3, '+', 5), 8);
  assert.equal(G.evaluateCalculation(9, '−', 4), 5);
  assert.equal(G.evaluateCalculation(7, '×', 8), 56);

  for (const diff of ['easy', 'normal', 'hard']) {
    const add = G.generateAdditionProblem(diff);
    assert.equal(add.a + add.b, add.answer);
    const sub = G.generateSubtractionProblem(diff);
    assert.ok(sub.a >= sub.b);
    assert.equal(sub.a - sub.b, sub.answer);
  }

  for (let dan = 1; dan <= 9; dan++) {
    const mul = G.generateTimesProblem(dan, 6);
    assert.equal(mul.a, dan);
    assert.equal(mul.b, 6);
    assert.equal(mul.answer, dan * 6);
  }

  const bt = G.generateBigTumQuiz();
  assert.equal(bt.seq.length, 3);
  assert.equal(bt.seq[bt.hiddenIndex], bt.answer);

  const bzSign = G.generateBlockzeeQuiz('sign');
  assert.ok(['<', '>', '='].includes(bzSign.answer));
  const bzCond = G.generateBlockzeeQuiz('condition');
  assert.equal(G.checkBlockzeeCondition({ op: '<', target: 6 }, 3), true);
  assert.equal(G.checkBlockzeeCondition({ op: '<', target: 6 }, 8), false);
  assert.equal(G.checkBlockzeeCondition({ op: '=', target: 4 }, 4), true);

  const merge = G.generateMergeGame();
  assert.equal(merge.first + merge.answer, merge.target);

  const sil = G.generateSilhouetteGame();
  assert.ok(sil.answer >= 1 && sil.answer <= 10);

  const seq = G.generatePianoSequence(4);
  assert.equal(seq.length, 4);
  assert.equal(A.SONGS.length, 11, 'Must provide all 11 Numberblocks songs (0..10)');
});

test('Horizontal Tetris (Card 1: Block Match) moves, rotates, drops, and clears full 5-block vertical columns', () => {
  // Deterministic RNG returning 0 (1x1 red block)
  const rng0 = () => 0;
  const st = G.createTetrisState(rng0);
  assert.equal(st.board.length, 5);
  assert.equal(st.board[0].length, 10);
  assert.ok(st.active);

  // Fill 4 rows of column 9 manually, then hard-drop a 1x1 block into row 0 col 9 to complete the column!
  for (let r = 1; r < 5; r++) st.board[r][9] = '#4ADE80';
  st.active.row = 0;
  st.active.col = 0;
  const res = G.hardDropTetrisRight(st, rng0);
  assert.equal(res.locked, true);
  assert.equal(res.cleared, 1, 'Completing all 5 rows in a vertical column must clear the column');
  assert.equal(st.clearedCols, 1);
  assert.ok(st.score >= 110);
  assert.equal(st.board[4][9], null, 'Cleared column should now be empty');
});

test('Progress persistence saves & reloads stars, stickers, and preferences cleanly', () => {
  const mem = new Map();
  const mockStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => mem.set(k, String(v))
  };

  const p = G.loadProgress(mockStorage);
  assert.equal(p.stars, 5);
  p.stars = 18;
  p.lang = 'en';
  p.voiceMode = 'chipmunk';
  p.lidStickers.push({ id: 'rocket', x: 50, y: 50 });
  assert.equal(G.saveProgress(p, mockStorage), true);

  const loaded = G.loadProgress(mockStorage);
  assert.equal(loaded.stars, 18);
  assert.equal(loaded.lang, 'en');
  assert.equal(loaded.voiceMode, 'chipmunk');
  assert.equal(loaded.lidStickers.length, p.lidStickers.length);
});

test('Chant catalog provides bilingual 1~10, 10->1 countdown, 11 character songs (0..10), and 1~9단 times chants', () => {
  assert.equal(CH.CHANT_TYPES.length, 4);
  assert.equal(CH.CHARACTER_CHANTS.length, 11);

  // 1..10 number chant
  const numTrack = CH.getNumberChantTrack();
  assert.equal(numTrack.steps.length, 10);
  assert.equal(numTrack.steps[0].num, 1);
  assert.equal(numTrack.steps[9].num, 10);
  assert.equal(numTrack.steps[9].isFinale, true);
  for (const s of numTrack.steps) {
    assert.ok(s.ko && s.en, `Missing bilingual lyrics for number chant step ${s.num}`);
  }

  // 10..1 rocket countdown chant
  const cdTrack = CH.getCountdownChantTrack();
  assert.equal(cdTrack.steps.length, 11);
  assert.equal(cdTrack.steps[0].num, 10);
  assert.equal(cdTrack.steps[9].num, 1);
  assert.equal(cdTrack.steps[10].isBlastOff, true);

  // 0..10 character chants (4 verses each, KO + EN)
  for (let n = 0; n <= 10; n++) {
    const chTrack = CH.getCharacterChantTrack(n);
    assert.equal(chTrack.charNum, n);
    assert.equal(chTrack.steps.length, 4);
    assert.ok(chTrack.bpm >= 100 && chTrack.bpm <= 140);
    assert.ok(chTrack.titleKo && chTrack.titleEn);
    for (const v of chTrack.steps) {
      assert.ok(v.ko && v.en);
    }
  }

  // Korean Sino-Korean Gugudan pronunciation accuracy (batchim & 2-digit numbers)
  assert.equal(CH.toKoSino(0), '영');
  assert.equal(CH.toKoSino(10), '십');
  assert.equal(CH.toKoSino(12), '십이');
  assert.equal(CH.toKoSino(81), '팔십일');
  assert.equal(CH.formatTimesChantKo(2, 1), '이 일은 이!');
  assert.equal(CH.formatTimesChantKo(2, 2), '이 이는 사!');
  assert.equal(CH.formatTimesChantKo(2, 3), '이 삼은 육!');
  assert.equal(CH.formatTimesChantKo(2, 5), '이 오, 십!');
  assert.equal(CH.formatTimesChantKo(7, 8), '칠 팔, 오십육!');
  assert.equal(CH.formatTimesChantEn(7, 8), '7 times 8 is 56!');

  for (let dan = 1; dan <= 9; dan++) {
    const tTrack = CH.getTimesChantTrack(dan);
    assert.equal(tTrack.dan, dan);
    assert.equal(tTrack.steps.length, 9);
    assert.equal(tTrack.steps[8].answer, dan * 9);
  }

  // LED chant beat grid renders valid 5x10 grid with side equalizer bars
  const beatGrid = LED.buildChantBeatGrid(5, 0);
  assert.equal(beatGrid.length, 5);
  assert.equal(beatGrid[0].length, 10);
  assert.ok(beatGrid[4][0], 'Left beat bar should light up on beat 0');
  assert.ok(beatGrid[4][9], 'Right beat bar should light up on beat 0');

  // Web Audio chant groove scheduler starts and stops cleanly with zero leftover state
  const groove = A.startChantGroove({ bpm: 120, onBeat: () => {} });
  assert.equal(groove.bpm, 120);
  assert.equal(A.isChantPlaying(), true);
  A.stopChant();
  assert.equal(A.isChantPlaying(), false);
});
