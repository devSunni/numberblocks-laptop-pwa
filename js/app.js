/* Numberblocks Smart Mini Laptop PWA — Main Application Controller */
(function () {
  'use strict';

  const C = window.NBCharacters;
  const LED = window.NBLedMatrix;
  const A = window.NBAudio;
  const CH = window.NBChants;
  const G = window.NBGames;

  const progress = G.loadProgress();
  A.setLang(progress.lang);
  A.setMuted(progress.muted);
  A.setVoiceMode(progress.voiceMode);

  // Runtime state (Always starts cleanly on Home / Number Play mode per spec!)
  const state = {
    mode: 'home',       // home | add | sub | mul | tetris | bigtum | blockzee | merge | silhouette | piano | music | talk | gamemenu | record
    viewMode: 'both',   // both | led | char
    activeCard: null,   // null | tetris | add | sub | mul
    difficulty: 'easy', // easy | normal | hard
    combo: 0,
    // Number Play & Calculator
    currentNum: 1,
    calcA: null,
    calcOp: null,
    calcB: null,
    calcResult: null,
    inputBuffer: '',
    // Active quiz / game data
    quiz: null,
    timesDan: 2,
    timesStep: 1,
    timesSequential: true,
    tetris: null,
    tetrisTimer: null,
    // Piano / Follow-me
    pianoFollow: false,
    pianoSeq: [],
    pianoStep: 0,
    pianoPlayingSeq: false,
    // Music, Chant & Talk
    songIndex: 0,
    talkNum: 1,
    chantType: 'numbers', // numbers | countdown | character | times
    chantTrack: null,
    chantStepIdx: 0,
    chantPlaying: false,
    chantBeatPos: 0,
    chantStepTimer: null,
    // Game Menu selector
    gameMenuIdx: 0,
    // Counting / demo / next-quiz timers
    countTimer: null,
    nextQuizTimer: null,
    bootWelcomeActive: false,
    // Sticker Studio
    selectedStickerId: 'nb-1',
    // Deferred PWA install prompt
    deferredInstallPrompt: null
  };

  const GAME_MENU_ITEMS = [
    { id: 'tetris', icon: '🧱', ko: '블록 맞추기 (테트리스)', en: 'Block Match (Tetris)' },
    { id: 'merge', icon: '🧩', ko: '블록 합체 (10 만들기)', en: 'Make Target Sum' },
    { id: 'blockzee', icon: '🐊', ko: '블록지 크기 비교', en: 'Blockzee Compare' },
    { id: 'silhouette', icon: '🔍', ko: '숨은 넘버블록 찾기', en: 'Find Hidden Block' },
    { id: 'piano', icon: '🎹', ko: '넘버블록 리듬 피아노', en: 'Rhythm Piano' },
    { id: 'bigtum', icon: '👾', ko: '빅텀 숫자 퀴즈', en: 'Big Tum Quiz' }
  ];

  // ---- DOM References ----
  const $ = (id) => document.getElementById(id);
  const el = {
    topLogoMount: $('topLogoMount'),
    topTitle: $('topTitle'),
    starCount: $('starCount'),
    langKoBtn: $('langKoBtn'),
    langEnBtn: $('langEnBtn'),
    stickerModalBtn: $('stickerModalBtn'),
    stickerBtnLabel: $('stickerBtnLabel'),
    muteBtn: $('muteBtn'),
    installBtn: $('installBtn'),
    screenViewport: $('screenViewport'),
    ledMatrixLayer: $('ledMatrixLayer'),
    modeBadge: $('modeBadge'),
    comboBadge: $('comboBadge'),
    viewToggleBtn: $('viewToggleBtn'),
    stageCenter: $('stageCenter'),
    stageCaption: $('stageCaption'),
    screenChinLogo: $('screenChinLogo'),
    kbdChinLogo: $('kbdChinLogo'),
    cardSlotHousing: $('cardSlotHousing'),
    slotLed: $('slotLed'),
    slotLabel: $('slotLabel'),
    ejectCardBtn: $('ejectCardBtn'),
    cardsTrayHeading: $('cardsTrayHeading'),
    miniTrayHeading: $('miniTrayHeading'),
    voicePitchBtn: $('voicePitchBtn'),
    chantControlPanel: $('chantControlPanel'),
    chantTypeButtons: $('chantTypeButtons'),
    chantPlayToggleBtn: $('chantPlayToggleBtn'),
    timesDanPanel: $('timesDanPanel'),
    danButtons: $('danButtons'),
    keyMusic: $('keyMusic'),
    keyMusicSub: $('keyMusicSub'),
    keyRec: $('keyRec'),
    keyPlay: $('keyPlay'),
    keyBigTum: $('keyBigTum'),
    keyLt: $('keyLt'),
    keyGt: $('keyGt'),
    keyEqCmp: $('keyEqCmp'),
    stickerBackdrop: $('stickerBackdrop'),
    stickerModalTitle: $('stickerModalTitle'),
    closeStickerBtn: $('closeStickerBtn'),
    closedLidCanvas: $('closedLidCanvas'),
    closedLidLogo: $('closedLidLogo'),
    placedStickersLayer: $('placedStickersLayer'),
    stickerPalette: $('stickerPalette'),
    clearStickersBtn: $('clearStickersBtn'),
    stickerHint: $('stickerHint'),
    toast: $('toast')
  };

  let toastTimer = null;
  function showToast(msg) {
    if (!el.toast) return;
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2200);
  }

  function t(ko, en) {
    return progress.lang === 'en' ? en : ko;
  }

  // Korean Sino-Korean number final consonant (batchim) helper:
  // 0(영), 1(일), 3(삼), 6(육), 7(칠), 8(팔), 10(십) have batchim; 2(이), 4(사), 5(오), 9(구) do not.
  function hasKoBatchim(num) {
    const n = Math.abs(Math.round(Number(num) || 0));
    const last = n % 10;
    return [0, 1, 3, 6, 7, 8].includes(last);
  }

  function koP(num, withB, withoutB) {
    return `${num}${hasKoBatchim(num) ? withB : withoutB}`;
  }

  const KO_SINO = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];

  function persist() {
    G.saveProgress(progress);
    el.starCount.textContent = String(progress.stars);
  }

  function addStars(amount) {
    progress.stars += amount;
    progress.solvedCount += 1;
    state.combo += 1;
    if (state.combo > progress.bestCombo) progress.bestCombo = state.combo;
    persist();
    updateComboBadge();
  }

  function resetCombo() {
    state.combo = 0;
    updateComboBadge();
  }

  function updateComboBadge() {
    if (state.combo >= 2) {
      el.comboBadge.style.display = 'inline-block';
      el.comboBadge.textContent = `🔥 ${state.combo}`;
    } else {
      el.comboBadge.style.display = 'none';
    }
  }

  function clearTimers() {
    if (state.tetrisTimer) {
      clearInterval(state.tetrisTimer);
      state.tetrisTimer = null;
    }
    if (state.countTimer) {
      clearInterval(state.countTimer);
      clearTimeout(state.countTimer);
      state.countTimer = null;
    }
    if (state.nextQuizTimer) {
      clearTimeout(state.nextQuizTimer);
      state.nextQuizTimer = null;
    }
    if (state.chantStepTimer) {
      clearTimeout(state.chantStepTimer);
      state.chantStepTimer = null;
    }
    state.chantPlaying = false;
    el.keyMusic?.classList.remove('playing-chant');
    A.stopMusic();
    A.cancelSpeech();
  }

  function setLedGrid(grid) {
    el.ledMatrixLayer.innerHTML = LED.renderGridHTML(grid);
  }

  function applyViewportFocus(defaultFocus) {
    el.screenViewport.classList.remove('char-focus', 'led-focus', 'split-focus');
    if (state.viewMode === 'led') el.screenViewport.classList.add('led-focus');
    else if (state.viewMode === 'char') el.screenViewport.classList.add('char-focus');
    else el.screenViewport.classList.add(defaultFocus || 'split-focus');
  }

  // ---- Mount Authentic Keycap Faces & Logos ----
  function mountHardwareGraphics() {
    el.topLogoMount.innerHTML = C.renderLogoSVG(true);
    el.screenChinLogo.innerHTML = C.renderLogoSVG(true);
    el.kbdChinLogo.innerHTML = C.renderLogoSVG(true);
    el.closedLidLogo.innerHTML = C.renderLogoSVG(false);

    // Mount Numberblocks 1~9 & 0 faces on the physical keypad
    document.querySelectorAll('.key-num').forEach((btn) => {
      const n = Number(btn.dataset.key);
      if (n === 0) {
        btn.innerHTML = C.renderKeyFaceSVG(0);
      } else {
        btn.innerHTML = `<span class="key-num-tiny">${n}</span>${C.renderKeyFaceSVG(n)}`;
      }
    });

    // Mount Big Tum & Blockzee icons on blue zone keys
    el.keyBigTum.innerHTML = C.renderBigTumSVG('idle').replace('class="nb-buddy-svg"', 'style="height:36px;width:auto"');
    el.keyLt.innerHTML = C.renderBlockzeeSVG('<').replace('class="nb-buddy-svg"', 'style="height:36px;width:auto"');
    el.keyGt.innerHTML = C.renderBlockzeeSVG('>').replace('class="nb-buddy-svg"', 'style="height:36px;width:auto"');
    el.keyEqCmp.innerHTML = C.renderBlockzeeSVG('=').replace('class="nb-buddy-svg"', 'style="height:36px;width:auto"');

    // Mount Mini Numberblocks characters on the 4 Blue Game Cards!
    document.querySelectorAll('[data-card-char]').forEach((box) => {
      const n = Number(box.dataset.cardChar);
      box.innerHTML = C.renderCharacterSVG(n, { mood: 'happy', showNumberling: false });
    });

    // Build 4 Chant Mode pills for Chant Control Panel
    el.chantTypeButtons.innerHTML = '';
    CH.CHANT_TYPES.forEach((ct) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'quick-pill' + (ct.id === state.chantType ? ' active' : '');
      b.dataset.chantType = ct.id;
      b.textContent = `${ct.icon} ${t(ct.labelKo, ct.labelEn)}`;
      b.addEventListener('click', () => {
        if (ct.id === 'times') startChant('times', { dan: state.timesDan });
        else if (ct.id === 'character') startChant('character', { charNum: state.currentNum });
        else startChant(ct.id);
      });
      el.chantTypeButtons.appendChild(b);
    });

    // Build 1~9단 quick selector pills for Times Tables
    el.danButtons.innerHTML = '';
    for (let d = 1; d <= 9; d++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'quick-pill' + (d === state.timesDan ? ' active' : '');
      b.dataset.dan = String(d);
      b.textContent = `${d}단`;
      b.addEventListener('click', () => {
        state.timesDan = d;
        state.timesStep = 1;
        state.timesSequential = true;
        updateDanButtons();
        if (state.mode === 'chant' && state.chantType === 'times') {
          startChant('times', { dan: d });
        } else {
          startTimesCard(d, true);
        }
      });
      el.danButtons.appendChild(b);
    }
    const chantBtn = document.createElement('button');
    chantBtn.type = 'button';
    chantBtn.className = 'quick-pill quick-pill-chant';
    chantBtn.id = 'rhythmChantBtn';
    chantBtn.textContent = '🎵 구구단 챈트';
    chantBtn.addEventListener('click', () => playTimesRhythmChant(state.timesDan));
    el.danButtons.appendChild(chantBtn);
  }

  function updateDanButtons() {
    el.danButtons.querySelectorAll('[data-dan]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.dan) === state.timesDan);
    });
  }

  function updateChantControlsUI() {
    el.chantTypeButtons.querySelectorAll('[data-chant-type]').forEach((b) => {
      b.classList.toggle('active', b.dataset.chantType === state.chantType);
    });
    const quickChant = document.querySelector('[data-quick="chant"]');
    if (quickChant) quickChant.classList.toggle('active', state.mode === 'chant');
    if (el.chantPlayToggleBtn) {
      el.chantPlayToggleBtn.textContent = state.chantPlaying
        ? t('⏹ 멈춤', '⏹ Stop')
        : t('▶ 다시 듣기', '▶ Replay');
    }
    el.keyMusic?.classList.toggle('playing-chant', state.mode === 'chant' && state.chantPlaying);
  }

  function updateCardVisuals() {
    document.querySelectorAll('.nb-game-card').forEach((card) => {
      card.classList.toggle('inserted', card.dataset.card === state.activeCard);
    });
    el.slotLed.classList.toggle('active', !!state.activeCard);
    if (state.activeCard) {
      const names = {
        tetris: t('블록 맞추기', 'Block Match'),
        add: t('더하기 카드', 'Add Card'),
        sub: t('빼기 카드', 'Sub Card'),
        mul: t('곱하기 카드', 'Times Card')
      };
      el.slotLabel.textContent = `● ${names[state.activeCard]}`;
    } else {
      el.slotLabel.textContent = t('카드 슬롯', 'Card Slot');
    }
    el.chantControlPanel.style.display = state.mode === 'chant' ? 'flex' : 'none';
    el.timesDanPanel.style.display = (state.mode === 'mul' || (state.mode === 'chant' && state.chantType === 'times')) ? 'flex' : 'none';
    updateChantControlsUI();
  }

  function updateViewToggleLabel() {
    el.viewToggleBtn.textContent = state.viewMode === 'led'
      ? 'LED'
      : (state.viewMode === 'char' ? t('캐릭터', 'Char') : t('LED+캐릭터', 'LED+Char'));
  }

  function refreshActiveScreenLanguage() {
    if (state.mode === 'home') {
      if (state.calcOp !== null || state.calcResult !== null) {
        renderCalculatorStage();
      } else if (state.bootWelcomeActive) {
        el.modeBadge.textContent = t('🔢 숫자 놀이 · 계산기', '🔢 Numbers & Calc');
        el.stageCaption.textContent = t(
          '안녕! 만나서 반가워! 숫자나 게임 카드를 눌러봐!',
          'Hello! Nice to meet you! Tap any number or Game Card!'
        );
      } else {
        const meta = C.CHARACTER_DATA[state.currentNum] || C.CHARACTER_DATA[1];
        el.modeBadge.textContent = `🔢 ${state.currentNum} · ${t(meta.nameKo, meta.nameEn)}`;
        el.stageCaption.textContent = t(meta.chantKo, meta.chantEn);
      }
    } else if (state.mode === 'tetris' && state.tetris) {
      el.modeBadge.textContent = t('🧱 블록 맞추기 (가로 테트리스)', '🧱 Block Match (Tetris)');
      renderTetrisFrame();
    } else if ((state.mode === 'add' || state.mode === 'sub' || state.mode === 'mul') && state.quiz) {
      renderMathQuizStage(false);
    } else if (state.mode === 'bigtum' && state.quiz) {
      renderBigTumStage(false);
    } else if (state.mode === 'blockzee' && state.quiz) {
      renderBlockzeeStage(false);
    } else if (state.mode === 'merge' && state.quiz) {
      renderMergeStage(false);
    } else if (state.mode === 'silhouette' && state.quiz) {
      renderSilhouetteStage(false);
    } else if (state.mode === 'piano') {
      el.modeBadge.textContent = state.pianoFollow
        ? t('🎹 리듬 피아노 · 따라 치기', '🎹 Rhythm Piano · Follow Me')
        : t('🎹 넘버블록 리듬 피아노', '🎹 Numberblock Rhythm Piano');
      const fBtn = $('toggleFollowBtn');
      if (fBtn) {
        fBtn.textContent = state.pianoFollow
          ? t('🎵 자유 연주로 바꾸기', '🎵 Switch to Free Play')
          : t('⭐ 따라 치기 도전!', '⭐ Start Follow-Me!');
      }
      el.stageCaption.textContent = state.pianoFollow
        ? t('반짝이는 순서대로 숫자 건반을 따라 눌러봐!', 'Watch the glowing numbers and play them back!')
        : t('숫자 키 1~9, 0을 눌러 신나게 연주해봐!', 'Tap keys 1–9 and 0 to play music!');
    } else if (state.mode === 'chant' && state.chantTrack) {
      if (state.chantPlaying) {
        const resumeStep = Math.min(state.chantStepIdx, state.chantTrack.steps.length - 1);
        startChant(state.chantType, {
          dan: state.timesDan,
          charNum: state.chantTrack.charNum,
          startStep: resumeStep,
          silentSwitch: true
        });
      } else {
        renderChantStep(state.chantTrack, Math.min(state.chantStepIdx, state.chantTrack.steps.length - 1), false);
      }
    } else if (state.mode === 'gamemenu') {
      renderGameMenu();
    }
  }

  function updateLanguageUI() {
    el.langKoBtn.classList.toggle('active', progress.lang === 'ko');
    el.langEnBtn.classList.toggle('active', progress.lang === 'en');
    el.topTitle.textContent = t('스마트 미니 노트북', 'Smart Mini Laptop');
    el.stickerBtnLabel.textContent = t('스티커', 'Stickers');
    el.installBtn.textContent = t('📲 설치', '📲 Install');
    el.cardsTrayHeading.textContent = t('🎴 넘버블록스 게임 카드 4종', '🎴 4 Numberblocks Game Cards');
    el.miniTrayHeading.textContent = t('🕹️ 놀이 & 학습 바로가기', '🕹️ Mini-Games & Quick Modes');
    el.ejectCardBtn.textContent = t('홈으로', 'Home');
    el.stickerModalTitle.textContent = t('✨ 나만의 노트북 뚜껑 스티커 꾸미기', '✨ Decorate Your Laptop Lid');
    el.closeStickerBtn.textContent = t('✕ 닫기', '✕ Close');
    el.clearStickersBtn.textContent = t('🧹 모두 떼기', '🧹 Clear All');
    el.stickerHint.textContent = t(
      '스티커를 고르고 흰색 뚜껑을 터치하세요! (붙인 스티커를 누르면 떼어져요)',
      'Pick a sticker and tap the white lid! Tap a placed sticker to remove it.'
    );
    el.voicePitchBtn.textContent = progress.voiceMode === 'chipmunk'
      ? t('🐿️ 캐릭터 변조', '🐿️ Cute Voice')
      : t('🎤 일반 목소리', '🎤 Normal Voice');
    el.muteBtn.textContent = progress.muted ? '🔇' : '🔊';
    updateViewToggleLabel();

    const i18nMap = {
      cardTetris: ['블록 맞추기 게임', 'Block Match Game'],
      cardTetrisSub: ['가로형 LED 테트리스', 'Horizontal LED Tetris'],
      cardAdd: ['더하기 게임 (+)', 'Addition Game (+)'],
      cardAddSub: ['블록 합체 연산 퀴즈', 'Block Merge Math Quiz'],
      cardSub: ['빼기 게임 (−)', 'Subtraction Game (−)'],
      cardSubSub: ['블록 분리 연산 퀴즈', 'Block Split Math Quiz'],
      cardMul: ['곱하기 · 구구단 (×)', 'Multiplication (×)'],
      cardMulSub: ['1~9단 배열 & 낭독', '1~9 Times Array & Chant']
    };
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const pair = i18nMap[node.dataset.i18n];
      if (pair) node.textContent = t(pair[0], pair[1]);
    });

    const quickMap = {
      chant: ['🎤 리듬 챈트', '🎤 Rhythm Chant'],
      ten: ['🚀 10 만나기', '🚀 Meet 10'],
      merge: ['🧩 블록 합체', '🧩 Make Sum'],
      blockzee: ['🐊 크기 비교', '🐊 Compare'],
      silhouette: ['🔍 숨은 블록', '🔍 Shadow'],
      piano: ['🎹 리듬 피아노', '🎹 Piano'],
      bigtum: ['👾 빅텀 퀴즈', '👾 Big Tum']
    };
    document.querySelectorAll('[data-quick]').forEach((btn) => {
      const pair = quickMap[btn.dataset.quick];
      if (pair) btn.textContent = t(pair[0], pair[1]);
    });

    if (el.keyMusicSub) el.keyMusicSub.textContent = t('챈트', 'Chant');
    if (el.keyMusic) el.keyMusic.setAttribute('aria-label', t('노래 및 챈트 모드', 'Music and Chant Mode'));
    CH.CHANT_TYPES.forEach((ct) => {
      const btn = el.chantTypeButtons.querySelector(`[data-chant-type="${ct.id}"]`);
      if (btn) btn.textContent = `${ct.icon} ${t(ct.labelKo, ct.labelEn)}`;
    });

    const diffMap = {
      easy: ['쉬움', 'Easy'],
      normal: ['보통', 'Normal'],
      hard: ['도전', 'Hard']
    };
    document.querySelectorAll('[data-diff]').forEach((btn) => {
      const pair = diffMap[btn.dataset.diff];
      if (pair) btn.textContent = t(pair[0], pair[1]);
    });

    el.danButtons.querySelectorAll('[data-dan]').forEach((btn) => {
      const d = Number(btn.dataset.dan);
      btn.textContent = t(`${d}단`, `×${d}`);
    });
    const chantBtn = $('rhythmChantBtn');
    if (chantBtn) chantBtn.textContent = t('🎵 구구단 챈트', '🎵 Times Chant');

    updateCardVisuals();
    refreshActiveScreenLanguage();
  }

  // ---- MODE 1: HOME / NUMBER PLAY (1~10) & CALCULATOR ----
  function enterHome(bootWelcome) {
    clearTimers();
    state.mode = 'home';
    state.activeCard = null;
    state.calcA = null;
    state.calcOp = null;
    state.calcB = null;
    state.calcResult = null;
    state.inputBuffer = '';
    updateCardVisuals();

    el.modeBadge.textContent = t('🔢 숫자 놀이 · 계산기', '🔢 Numbers & Calc');
    applyViewportFocus('split-focus');

    if (bootWelcome) {
      state.bootWelcomeActive = true;
      setLedGrid(LED.buildRainbowBootGrid(0));
      el.stageCenter.innerHTML =
        `<div class="stage-char-slot">${C.renderCharacterSVG(1, { mood: 'excited', anim: 'pop' })}</div>` +
        `<div class="stage-char-slot">${C.renderCharacterSVG(2, { mood: 'happy', anim: 'pop' })}</div>` +
        `<div class="stage-char-slot">${C.renderCharacterSVG(3, { mood: 'happy', anim: 'pop' })}</div>`;
      el.stageCaption.textContent = t(
        '안녕! 만나서 반가워! 숫자나 게임 카드를 눌러봐!',
        'Hello! Nice to meet you! Tap any number or Game Card!'
      );
    } else {
      state.bootWelcomeActive = false;
      showNumberCharacter(state.currentNum, false);
    }
  }

  function showNumberCharacter(n, speakIntro) {
    clearTimers();
    state.bootWelcomeActive = false;
    state.currentNum = n;
    const meta = C.CHARACTER_DATA[n] || C.CHARACTER_DATA[1];
    el.modeBadge.textContent = `🔢 ${n} · ${t(meta.nameKo, meta.nameEn)}`;
    applyViewportFocus('char-focus');
    setLedGrid(LED.buildNumberGrid(n));

    const specialAnim = n === 10 ? 'rocket' : 'pop';
    el.stageCenter.innerHTML =
      `<div class="stage-char-slot">${C.renderCharacterSVG(n, { mood: 'excited', anim: specialAnim })}</div>`;
    el.stageCaption.textContent = t(meta.chantKo, meta.chantEn);

    if (n === 10) A.playRocketLaunch();
    else A.playPianoNote(n % 10);

    // Block-by-block sparkling count animation for 1..10!
    if (n >= 1 && n <= 10) {
      let step = 0;
      state.countTimer = setInterval(() => {
        step++;
        el.stageCenter.innerHTML =
          `<div class="stage-char-slot">${C.renderCharacterSVG(n, { mood: 'happy', highlightCount: step })}</div>`;
        if (step >= n) {
          clearInterval(state.countTimer);
          state.countTimer = null;
        }
      }, Math.max(95, Math.floor(650 / n)));
    }

    if (speakIntro) {
      const say = progress.lang === 'en'
        ? `I am ${meta.nameEn}! ${n}!`
        : `나는 ${koP(n, '이야', '야')}! ${meta.chantKo}`;
      A.speak(say, { userTriggered: true, onToast: showToast });
    }
  }

  function renderCalculatorStage() {
    clearTimers();
    el.modeBadge.textContent = t('🧮 넘버블록 계산기', '🧮 Numberblocks Calc');
    applyViewportFocus('split-focus');
    const a = state.calcA;
    const op = state.calcOp;
    const b = state.calcB;
    const res = state.calcResult;

    if (res !== null) {
      setLedGrid(LED.buildNumberGrid(res));
      el.stageCenter.innerHTML =
        `<div class="stage-expr-row">` +
        `<div class="stage-char-slot">${C.renderCharacterSVG(res, { mood: 'excited', anim: 'pop' })}</div>` +
        `</div>`;
      el.stageCaption.textContent = `${a} ${op} ${b} = ${res}!`;
      return;
    }

    if (op && b !== null) {
      setLedGrid(LED.buildEquationGrid(a, op, b));
      el.stageCenter.innerHTML =
        `<div class="stage-expr-row">` +
        `<div class="stage-char-slot">${C.renderCharacterSVG(a, { mood: 'happy' })}</div>` +
        `<span class="stage-op-symbol">${op}</span>` +
        `<div class="stage-char-slot">${C.renderCharacterSVG(b, { mood: 'happy' })}</div>` +
        `</div>`;
      el.stageCaption.textContent = t(`${a} ${op} ${b} = ? (Enter를 눌러봐!)`, `${a} ${op} ${b} = ? (Press Enter!)`);
    } else if (op) {
      setLedGrid(LED.buildEquationGrid(a, op, '?'));
      el.stageCenter.innerHTML =
        `<div class="stage-expr-row">` +
        `<div class="stage-char-slot">${C.renderCharacterSVG(a, { mood: 'happy' })}</div>` +
        `<span class="stage-op-symbol">${op}</span>` +
        `<span class="stage-answer-box">?</span>` +
        `</div>`;
      el.stageCaption.textContent = t(`${a} ${op} 다음 숫자를 눌러줘!`, `${a} ${op} Tap the next number!`);
    }
  }

  // ---- CARD 1: HORIZONTAL TETRIS (블록 맞추기 게임 — exact rev1 & rev2!) ----
  function startTetrisCard() {
    clearTimers();
    state.mode = 'tetris';
    state.activeCard = 'tetris';
    state.tetris = G.createTetrisState();
    updateCardVisuals();
    A.playCardInsert();

    el.modeBadge.textContent = t('🧱 블록 맞추기 (가로 테트리스)', '🧱 Block Match (Tetris)');
    applyViewportFocus('led-focus');
    renderTetrisFrame();
    A.speak(
      t('블록 맞추기 게임! 위아래 방향키로 움직여서 세로 다섯 칸을 가득 채워봐!', 'Block Match Game! Move up and down to fill a full 5-block column!'),
      { userTriggered: true, onToast: showToast }
    );

    state.tetrisTimer = setInterval(() => {
      if (!state.tetris || state.tetris.paused || state.tetris.gameOver) return;
      const res = G.stepTetrisRight(state.tetris);
      if (res.cleared > 0) {
        A.playSuccess();
        addStars(res.cleared);
        showToast(t(`🎉 한 줄 완성! +${res.cleared}별!`, `🎉 Column Cleared! +${res.cleared} Star!`));
      } else if (res.locked) {
        A.playKeyClick(2);
      }
      if (state.tetris.gameOver) {
        if (state.tetris.score > progress.tetrisBest) {
          progress.tetrisBest = state.tetris.score;
          persist();
        }
        A.playOops();
        A.speak(t('게임 끝! Start 버튼을 누르면 다시 시작할 수 있어!', 'Game over! Press Start to play again!'));
      }
      renderTetrisFrame();
    }, 680);
  }

  function renderTetrisFrame() {
    if (!state.tetris) return;
    setLedGrid(G.renderTetrisToGrid(state.tetris));
    if (state.tetris.gameOver) {
      el.stageCenter.innerHTML =
        `<div style="background:rgba(15,23,42,0.86);padding:8px 14px;border-radius:14px;border:2px solid #facc15;text-align:center;color:#fff;">` +
        `<div style="font-size:15px;font-weight:900;color:#fde047;">${t('블록이 가득 찼어요!', 'Blocks Stacked Full!')}</div>` +
        `<div style="font-size:12px;margin-top:2px;">${t('점수', 'Score')}: ${state.tetris.score} · ${t('완성 줄', 'Lines')}: ${state.tetris.clearedCols}</div>` +
        `</div>`;
    } else {
      el.stageCenter.innerHTML = '';
    }
    el.stageCaption.textContent = t(
      `점수 ${state.tetris.score} | 완성 ${state.tetris.clearedCols}줄 | ▲▼이동 · ◀회전 · ▶빠른낙하`,
      `Score ${state.tetris.score} | Lines ${state.tetris.clearedCols} | ▲▼Move · ◀Rotate · ▶Drop`
    );
  }

  // ---- CARD 2 & 3: ADDITION & SUBTRACTION QUIZ GAMES ----
  function startMathQuiz(kind) {
    clearTimers();
    state.mode = kind;
    state.activeCard = kind;
    state.inputBuffer = '';
    state.quiz = kind === 'add'
      ? G.generateAdditionProblem(state.difficulty)
      : G.generateSubtractionProblem(state.difficulty);
    updateCardVisuals();
    A.playCardInsert();
    renderMathQuizStage(false);

    const q = state.quiz;
    const msg = kind === 'add'
      ? t(`더하기 게임! ${q.a} 더하기 ${koP(q.b, '은', '는')} 몇 개일까?`, `Addition Game! ${q.a} plus ${q.b} equals what?`)
      : t(`빼기 게임! ${q.a} 빼기 ${koP(q.b, '은', '는')} 몇 개일까?`, `Subtraction Game! ${q.a} minus ${q.b} equals what?`);
    A.speak(msg, { userTriggered: true, onToast: showToast });
  }

  function renderMathQuizStage(solved) {
    const q = state.quiz;
    if (!q) return;
    el.modeBadge.textContent = q.kind === 'add'
      ? t('➕ 더하기 게임', '➕ Addition Game')
      : (q.kind === 'sub' ? t('➖ 빼기 게임', '➖ Subtraction Game') : t(`✖️ 구구단 ${q.a}단`, `✖️ Times Table ×${q.a}`));
    applyViewportFocus('split-focus');

    if (solved) {
      setLedGrid(LED.buildResultFeedbackGrid(true));
      el.stageCenter.innerHTML =
        `<div class="stage-expr-row">` +
        `<div class="stage-char-slot">${C.renderCharacterSVG(q.answer, { mood: 'excited', anim: 'pop' })}</div>` +
        `</div>`;
      el.stageCaption.textContent = t(
        `정답! ${q.a} ${q.op} ${q.b} = ${q.answer}! 정말 잘했어! ⭐`,
        `Correct! ${q.a} ${q.op} ${q.b} = ${q.answer}! Amazing! ⭐`
      );
      return;
    }

    setLedGrid(LED.buildEquationGrid(q.a, q.op, q.b));
    if (q.kind === 'mul') {
      el.stageCenter.innerHTML =
        `<div class="stage-expr-row">` +
        `<div class="stage-char-slot">${C.renderArrayBlockSVG(q.a, q.b)}</div>` +
        `<span class="stage-op-symbol">=</span>` +
        `<span class="stage-answer-box">${state.inputBuffer || '?'}</span>` +
        `</div>`;
    } else {
      el.stageCenter.innerHTML =
        `<div class="stage-expr-row">` +
        `<div class="stage-char-slot">${C.renderCharacterSVG(q.a, { mood: 'happy' })}</div>` +
        `<span class="stage-op-symbol">${q.op}</span>` +
        `<div class="stage-char-slot">${C.renderCharacterSVG(q.b, { mood: 'happy' })}</div>` +
        `<span class="stage-op-symbol">=</span>` +
        `<span class="stage-answer-box">${state.inputBuffer || '?'}</span>` +
        `</div>`;
    }
    el.stageCaption.textContent = t(
      `${q.a} ${q.op} ${q.b} = ? 숫자 키를 누르고 = Enter!`,
      `${q.a} ${q.op} ${q.b} = ? Type answer & press = Enter!`
    );
  }

  // ---- CARD 4: MULTIPLICATION / TIMES TABLES (1~9단 + Rhythm Chant) ----
  function startTimesCard(dan, sequential) {
    clearTimers();
    state.mode = 'mul';
    state.activeCard = 'mul';
    state.inputBuffer = '';
    if (dan) state.timesDan = dan;
    state.timesSequential = sequential !== false;
    state.quiz = G.generateTimesProblem(state.timesDan, state.timesSequential ? state.timesStep : null);
    updateCardVisuals();
    updateDanButtons();
    A.playCardInsert();
    renderMathQuizStage(false);

    const q = state.quiz;
    A.speak(
      t(`곱하기 게임! ${q.a} 곱하기 ${koP(q.b, '은', '는')} 얼마일까?`, `Multiplication! ${q.a} times ${q.b} equals what?`),
      { userTriggered: true, onToast: showToast }
    );
  }

  function playTimesRhythmChant(dan) {
    state.timesDan = Math.max(1, Math.min(9, Number(dan) || state.timesDan || 2));
    updateDanButtons();
    startChant('times', { dan: state.timesDan });
  }

  // ---- BIG TUM NUMBER QUIZ (rev1 & rev2: 3 consecutive numbers, 1 hidden!) ----
  function startBigTumQuiz() {
    clearTimers();
    state.mode = 'bigtum';
    state.activeCard = null;
    state.inputBuffer = '';
    state.quiz = G.generateBigTumQuiz();
    updateCardVisuals();
    A.playCardInsert();
    renderBigTumStage(false);

    A.speak(
      t('냠냠! 나는 빅텀! 빈칸에 누가 숨어 있을까?', "Yum yum! I'm Big Tum! Which Numberblock is hiding?"),
      { userTriggered: true, onToast: showToast }
    );
  }

  function renderBigTumStage(solved) {
    const q = state.quiz;
    el.modeBadge.textContent = t('👾 빅텀 숫자 퀴즈', '👾 Big Tum Number Quiz');
    applyViewportFocus('split-focus');
    setLedGrid(solved ? LED.buildResultFeedbackGrid(true) : LED.buildBlueGlowGrid());

    const cards = q.seq.map((num, idx) => {
      if (idx === q.hiddenIndex && !solved) {
        return `<div class="seq-card blank">${state.inputBuffer || '?'}</div>`;
      }
      const brightColors = { 1:'#FF5252', 2:'#FB923C', 3:'#FDE047', 4:'#4ADE80', 5:'#38BDF8', 6:'#C084FC', 7:'#E879F9', 8:'#F472B6', 9:'#E2E8F0', 10:'#FFFFFF' };
      const col = brightColors[num] || '#FFFFFF';
      return `<div class="seq-card" style="border-color:${col};color:${col}">${num}</div>`;
    }).join('');

    el.stageCenter.innerHTML =
      `<div class="stage-expr-row">` +
      `${C.renderBigTumSVG(solved ? 'excited' : 'idle')}` +
      `<div class="stage-seq-row">${cards}</div>` +
      `</div>`;
    el.stageCaption.textContent = solved
      ? t(`정답은 ${q.answer}! 빅텀이 정말 기뻐해! ⭐`, `It's ${q.answer}! Big Tum is so happy! ⭐`)
      : t('연속된 숫자 중 숨은 숫자를 누르고 = Enter!', 'Find the missing number in order and press = Enter!');
  }

  // ---- BLOCKZEE COMPARISON (<, >, = AND Condition Mode — rev1 & rev2!) ----
  function startBlockzeeMode(preferredSubType) {
    clearTimers();
    state.mode = 'blockzee';
    state.activeCard = null;
    state.inputBuffer = '';
    state.quiz = G.generateBlockzeeQuiz(preferredSubType);
    updateCardVisuals();
    A.playChomp();
    renderBlockzeeStage(false);

    const q = state.quiz;
    if (q.subType === 'sign') {
      A.speak(
        t(`안녕 나는 블록지! ${koP(q.a, '과', '와')} ${q.b} 중 어느 쪽이 더 클까? 부등호 버튼을 눌러줘!`,
          `Hi I'm Blockzee! Compare ${q.a} and ${q.b}! Press less, greater, or equal!`),
        { userTriggered: true, onToast: showToast }
      );
    } else {
      const condKo = q.op === '<' ? `${q.target}보다 작은 숫자` : (q.op === '>' ? `${q.target}보다 큰 숫자` : `${koP(q.target, '과', '와')} 같은 숫자`);
      const condEn = q.op === '<' ? `a number less than ${q.target}` : (q.op === '>' ? `a number greater than ${q.target}` : `the number equal to ${q.target}`);
      A.speak(
        t(`안녕 나는 블록지! ${condKo}는 무엇일까?`, `Hi I'm Blockzee! Find ${condEn}!`),
        { userTriggered: true, onToast: showToast }
      );
    }
  }

  function renderBlockzeeStage(solved, chosenNum) {
    const q = state.quiz;
    el.modeBadge.textContent = t('🐊 블록지 대소 비교', '🐊 Blockzee Compare');
    applyViewportFocus('split-focus');
    setLedGrid(solved ? LED.buildResultFeedbackGrid(true) : LED.buildBlueGlowGrid());

    if (q.subType === 'sign') {
      const signDisplay = solved ? q.answer : '?';
      el.stageCenter.innerHTML =
        `<div class="stage-expr-row">` +
        `<div class="stage-char-slot">${C.renderCharacterSVG(q.a, { mood: 'happy' })}</div>` +
        (solved ? C.renderBlockzeeSVG(q.answer) : `<span class="stage-answer-box">${signDisplay}</span>`) +
        `<div class="stage-char-slot">${C.renderCharacterSVG(q.b, { mood: 'happy' })}</div>` +
        `</div>`;
      el.stageCaption.textContent = solved
        ? t(`딩동댕! ${q.a} ${q.answer} ${q.b}! 블록지가 큰 수를 좋아해! ⭐`, `Yay! ${q.a} ${q.answer} ${q.b}! Blockzee loves bigger numbers! ⭐`)
        : t('파란 존의 < , > , = 블록지 버튼을 눌러 비교해봐!', 'Press < , > , or = Blockzee key to compare!');
    } else {
      const condKo = q.op === '<' ? `${q.target}보다 작은 수` : (q.op === '>' ? `${q.target}보다 큰 수` : `${koP(q.target, '과', '와')} 같은 수`);
      const condEn = q.op === '<' ? `Less than ${q.target}` : (q.op === '>' ? `Greater than ${q.target}` : `Equal to ${q.target}`);
      el.stageCenter.innerHTML =
        `<div class="stage-expr-row">` +
        `${C.renderBlockzeeSVG(q.op)}` +
        `<span class="stage-answer-box">${solved ? chosenNum : (state.inputBuffer || '?')}</span>` +
        `<span class="stage-op-symbol">${q.op}</span>` +
        `<div class="stage-char-slot">${C.renderCharacterSVG(q.target, { mood: 'happy' })}</div>` +
        `</div>`;
      el.stageCaption.textContent = solved
        ? t(`정답! ${chosenNum} ${q.op} ${q.target}! 정말 멋져! ⭐`, `Correct! ${chosenNum} ${q.op} ${q.target}! ⭐`)
        : t(`${condKo}를 눌러서 = Enter!`, `Enter ${condEn} & press = Enter!`);
    }
  }

  // ---- MINI-GAME: BLOCK MERGE (블록 합체 — 10 만들기 / 목표 숫자 만들기) ----
  function startMergeGame() {
    clearTimers();
    state.mode = 'merge';
    state.activeCard = null;
    state.inputBuffer = '';
    state.quiz = G.generateMergeGame();
    updateCardVisuals();
    A.playCardInsert();
    renderMergeStage(false);
    const q = state.quiz;
    A.speak(
      t(`블록 합체! ${q.first}에 어떤 친구를 더하면 ${koP(q.target, '이', '가')} 될까?`, `Block Merge! What plus ${q.first} makes ${q.target}?`),
      { userTriggered: true, onToast: showToast }
    );
  }

  function renderMergeStage(solved) {
    const q = state.quiz;
    el.modeBadge.textContent = t(`🧩 블록 합체 (${q.target} 만들기)`, `🧩 Make ${q.target}`);
    applyViewportFocus('split-focus');
    if (solved) {
      setLedGrid(LED.buildResultFeedbackGrid(true));
      el.stageCenter.innerHTML =
        `<div class="stage-char-slot">${C.renderCharacterSVG(q.target, { mood: 'excited', anim: q.target === 10 ? 'rocket' : 'pop' })}</div>`;
      el.stageCaption.textContent = t(`합체 성공! ${q.first} + ${q.answer} = ${q.target}! ⭐`, `Merged! ${q.first} + ${q.answer} = ${q.target}! ⭐`);
    } else {
      setLedGrid(LED.buildEquationGrid(q.first, '+', '?'));
      el.stageCenter.innerHTML =
        `<div class="stage-expr-row">` +
        `<div class="stage-char-slot">${C.renderCharacterSVG(q.first, { mood: 'happy' })}</div>` +
        `<span class="stage-op-symbol">+</span>` +
        `<span class="stage-answer-box">${state.inputBuffer || '?'}</span>` +
        `<span class="stage-op-symbol">=</span>` +
        `<span class="stage-op-symbol" style="color:#fde047">${q.target}</span>` +
        `</div>`;
      el.stageCaption.textContent = t(
        `${q.first} + ? = ${q.target}! 알맞은 숫자를 누르고 = Enter!`,
        `${q.first} + ? = ${q.target}! Press number & = Enter!`
      );
    }
  }

  // ---- MINI-GAME: HIDDEN SILHOUETTE COUNT (숨은 넘버블록 찾기) ----
  function startSilhouetteGame() {
    clearTimers();
    state.mode = 'silhouette';
    state.activeCard = null;
    state.inputBuffer = '';
    state.quiz = G.generateSilhouetteGame();
    updateCardVisuals();
    A.playCardInsert();
    renderSilhouetteStage(false);
    A.speak(
      t('숨은 넘버블록 찾기! 블록이 몇 개인지 세어보고 누구인지 맞춰봐!', 'Find the hidden Numberblock! Count the blocks and guess who it is!'),
      { userTriggered: true, onToast: showToast }
    );
  }

  function renderSilhouetteStage(solved) {
    const q = state.quiz;
    el.modeBadge.textContent = t('🔍 숨은 넘버블록 찾기', '🔍 Hidden Numberblock');
    applyViewportFocus('char-focus');
    setLedGrid(solved ? LED.buildResultFeedbackGrid(true) : LED.buildStaircaseGrid(5));
    el.stageCenter.innerHTML =
      `<div class="stage-expr-row">` +
      `<div class="stage-char-slot">${C.renderCharacterSVG(q.answer, { mood: solved ? 'excited' : 'idle', showNumberling: solved, silhouette: !solved, anim: solved ? 'pop' : '' })}</div>` +
      (!solved ? `<span class="stage-answer-box">${state.inputBuffer || '?'}</span>` : '') +
      `</div>`;
    el.stageCaption.textContent = solved
      ? t(`짠! 나는 ${q.answer}이야! 정확하게 찾았어! ⭐`, `Ta-da! I'm ${q.answer}! You found me! ⭐`)
      : t('그림자 속 블록 개수를 세어 숫자를 누르고 = Enter!', 'Count the blocks in the shadow and press = Enter!');
  }

  function renderPianoStage(charNum, anim, mood) {
    el.stageCenter.innerHTML =
      `<div class="piano-stage-wrap">` +
      `<div class="stage-char-slot">${C.renderCharacterSVG(charNum, { mood: mood || 'happy', anim: anim || '' })}</div>` +
      `<button type="button" id="toggleFollowBtn" class="minigame-choice" style="padding:3px 10px;font-size:11px;">` +
      `${state.pianoFollow ? t('🎵 자유 연주로 바꾸기', '🎵 Switch to Free Play') : t('⭐ 따라 치기 도전!', '⭐ Start Follow-Me!')}` +
      `</button></div>`;
    $('toggleFollowBtn')?.addEventListener('click', () => startPianoMode(!state.pianoFollow));
  }

  // ---- MINI-GAME: RHYTHM PIANO & FOLLOW-ME ----
  function startPianoMode(followMe) {
    clearTimers();
    state.mode = 'piano';
    state.activeCard = null;
    state.pianoFollow = !!followMe;
    state.pianoStep = 0;
    state.pianoSeq = followMe ? G.generatePianoSequence(3) : [];
    updateCardVisuals();

    el.modeBadge.textContent = followMe
      ? t('🎹 리듬 피아노 · 따라 치기', '🎹 Rhythm Piano · Follow Me')
      : t('🎹 넘버블록 리듬 피아노', '🎹 Numberblock Rhythm Piano');
    applyViewportFocus('split-focus');
    setLedGrid(LED.buildStaircaseGrid(5));

    renderPianoStage(5, 'bounce', 'happy');

    el.stageCaption.textContent = followMe
      ? t('반짝이는 순서대로 숫자 건반을 따라 눌러봐!', 'Watch the glowing numbers and play them back!')
      : t('숫자 키 1~9, 0을 눌러 신나게 연주해봐!', 'Tap keys 1–9 and 0 to play music!');

    if (followMe) playPianoDemoSequence();
    else A.playPianoNote(1);
  }

  function playPianoDemoSequence() {
    state.pianoPlayingSeq = true;
    state.pianoStep = 0;
    let i = 0;
    const playNext = () => {
      if (state.mode !== 'piano' || !state.pianoFollow) return;
      if (i >= state.pianoSeq.length) {
        state.pianoPlayingSeq = false;
        el.stageCaption.textContent = t('이제 네 차례야! 순서대로 눌러봐!', 'Your turn! Play the notes in order!');
        return;
      }
      const n = state.pianoSeq[i];
      A.playPianoNote(n);
      flashHardwareKey(String(n));
      setLedGrid(LED.buildNumberGrid(n));
      renderPianoStage(n, 'pop', 'excited');
      i++;
      state.countTimer = setTimeout(playNext, 560);
    };
    state.countTimer = setTimeout(playNext, 420);
  }

  function flashHardwareKey(keyName) {
    const btn = document.querySelector(`.hw-key[data-key="${keyName}"]`);
    if (!btn) return;
    btn.classList.add('highlight-key');
    setTimeout(() => btn.classList.remove('highlight-key'), 360);
  }

  // ---- RHYTHM CHANT & MUSIC ENGINE (1~10 Numbers / 10→1 Rocket / 0~10 Characters / 1~9단 Times) ----
  function renderChantStep(track, stepIdx, isPlaying) {
    if (!track || !track.steps || !track.steps.length) return;
    const idx = Math.max(0, Math.min(stepIdx, track.steps.length - 1));
    const step = track.steps[idx];
    const lyric = t(step.ko, step.en);

    el.modeBadge.textContent = `🎤 ${t(track.titleKo, track.titleEn)} (${idx + 1}/${track.steps.length})`;
    applyViewportFocus('split-focus');

    let visualHtml = '';
    if (track.type === 'times') {
      visualHtml =
        `<div class="chant-char-dance${isPlaying ? ' dancing' : ''}" id="chantDanceEl">` +
        `${C.renderArrayBlockSVG(step.dan, step.step)}` +
        `</div>` +
        `<span class="stage-answer-box" style="min-width:44px;height:44px;font-size:22px;">${step.answer}</span>`;
    } else {
      const anim = step.isBlastOff ? 'rocket' : (isPlaying ? '' : 'pop');
      visualHtml =
        `<div class="chant-char-dance${isPlaying ? ' dancing' : ''}" id="chantDanceEl">` +
        `${C.renderCharacterSVG(step.num, { mood: isPlaying ? 'excited' : 'happy', anim })}` +
        `</div>`;
    }

    const dotsHtml = [0, 1, 2, 3]
      .map((d) => `<span class="beat-dot" data-beat-dot="${d}"></span>`)
      .join('');

    const toggleLabel = isPlaying ? t('⏹ 멈춤', '⏹ Stop') : t('▶ 다시 듣기', '▶ Replay');
    const nextLabel = track.type === 'character'
      ? t('다음 노래 ▶', 'Next Song ▶')
      : (track.type === 'times' ? t('다음 단 ▶', 'Next × ▶') : t('다음 챈트 ▶', 'Next Chant ▶'));

    el.stageCenter.innerHTML =
      `<div class="chant-stage-wrap">` +
      `<div class="chant-visual-col">${visualHtml}</div>` +
      `<div class="chant-info-col">` +
      `<div class="chant-lyric-card">${lyric}</div>` +
      `<div class="chant-beat-bar">` +
      `<div class="beat-dots" aria-hidden="true">${dotsHtml}</div>` +
      `<button type="button" id="stageChantToggleBtn" class="chant-stage-btn">${toggleLabel}</button>` +
      `<button type="button" id="stageChantNextBtn" class="chant-stage-btn">${nextLabel}</button>` +
      `</div>` +
      `</div>` +
      `</div>`;

    $('stageChantToggleBtn')?.addEventListener('click', () => {
      if (state.chantPlaying) stopActiveChant(true);
      else replayCurrentChant();
    });
    $('stageChantNextBtn')?.addEventListener('click', () => cycleChantNext(1));

    if (track.type === 'times') {
      el.stageCaption.textContent = `🎵 ${step.display} — ${t('숫자 1~9로 단 선택 · Start로 멈춤', 'Press 1–9 for table · Start to stop')}`;
    } else if (track.type === 'character') {
      el.stageCaption.textContent = `🎵 ${t(track.titleKo, track.titleEn)} — ${t('숫자 0~9·🎵로 캐릭터 챈트 전환!', 'Press 0–9 or 🎵 for more songs!')}`;
    } else {
      el.stageCaption.textContent = `🎵 ${lyric}`;
    }
  }

  function updateChantBeatVisuals(eighth, pos) {
    const track = state.chantTrack;
    if (!track || state.mode !== 'chant') return;
    const step = track.steps[state.chantStepIdx] || track.steps[0];
    if (!step) return;

    // Update 10x5 LED Matrix with rhythmic beat equalizer + number/equation!
    if (track.type === 'times') {
      if (pos === 0 || pos === 1 || pos === 4 || pos === 5) {
        setLedGrid(LED.buildEquationGrid(step.dan, '×', step.step));
      } else {
        const heights = Array.from({ length: 10 }, (_, idx) => ((eighth + idx * 2) % 4) + 1);
        setLedGrid(LED.buildEqualizerGrid(heights, '×'));
      }
    } else if (step.isBlastOff) {
      setLedGrid(LED.buildRainbowBootGrid(eighth));
    } else {
      setLedGrid(LED.buildChantBeatGrid(step.num, pos));
    }

    // Pulse the 4 beat indicator dots
    const quarterBeat = Math.floor(pos / 2) % 4;
    document.querySelectorAll('[data-beat-dot]').forEach((dot) => {
      dot.classList.toggle('lit', Number(dot.dataset.beatDot) === quarterBeat);
    });

    // Subtle extra bounce accent on strong beats
    const danceEl = $('chantDanceEl');
    if (danceEl) {
      danceEl.classList.toggle('beat-hit', pos === 0 || pos === 4);
    }
  }

  function startChant(type, opts) {
    const o = opts || {};
    clearTimers();

    const kind = type || state.chantType || 'numbers';
    let track;
    if (kind === 'countdown') {
      track = CH.getCountdownChantTrack();
    } else if (kind === 'character') {
      const charNum = typeof o.charNum === 'number' ? o.charNum : state.currentNum;
      state.currentNum = Math.max(0, Math.min(10, charNum));
      track = CH.getCharacterChantTrack(state.currentNum);
    } else if (kind === 'times') {
      const dan = Math.max(1, Math.min(9, Number(o.dan) || state.timesDan || 2));
      state.timesDan = dan;
      updateDanButtons();
      track = CH.getTimesChantTrack(dan);
    } else {
      track = CH.getNumberChantTrack();
    }

    state.mode = 'chant';
    state.chantType = track.type;
    state.chantTrack = track;
    state.chantStepIdx = Math.max(0, Math.min(Number(o.startStep) || 0, track.steps.length - 1));
    state.chantPlaying = true;
    state.activeCard = track.type === 'times' ? 'mul' : null;
    updateCardVisuals();

    const groove = A.startChantGroove({
      bpm: track.bpm,
      bass: track.bass,
      melody: track.melody,
      style: track.style || (track.type === 'times' ? 'rock' : 'march'),
      onBeat: (eighth, pos) => {
        state.chantBeatPos = pos;
        updateChantBeatVisuals(eighth, pos);
      }
    });

    // Sync each chant step cleanly to 1 full bar (min 2050ms so bilingual TTS finishes crisply!)
    const stepDurationMs = Math.max(
      track.type === 'times' ? 2050 : (track.type === 'character' ? 2450 : 2150),
      groove.barMs
    );

    const runStep = (idx) => {
      if (!state.chantPlaying || state.mode !== 'chant' || state.chantTrack !== track) return;
      if (idx >= track.steps.length) {
        // Chant completed! Celebrate and cleanly stop groove!
        clearTimers();
        addStars(1);
        A.playSuccess();
        setLedGrid(LED.buildResultFeedbackGrid(true));
        renderChantStep(track, track.steps.length - 1, false);
        el.stageCaption.textContent = t(
          `🎉 ${track.titleKo} 완성! +1별! 다시 들으려면 ▶ 버튼!`,
          `🎉 ${track.titleEn} complete! +1 Star! Tap ▶ to replay!`
        );
        updateChantControlsUI();
        return;
      }

      state.chantStepIdx = idx;
      const step = track.steps[idx];
      renderChantStep(track, idx, true);
      updateChantBeatVisuals(idx * 8, 0);

      if (step.isBlastOff || (track.type === 'numbers' && step.isFinale)) {
        A.playRocketLaunch();
      }
      A.speak(t(step.ko, step.en), {
        rate: track.type === 'times' ? 1.02 : 0.98,
        pitch: 1.15,
        userTriggered: idx === (Number(o.startStep) || 0) && !o.silentSwitch,
        onToast: showToast
      });

      state.chantStepTimer = setTimeout(() => runStep(idx + 1), stepDurationMs);
    };

    runStep(state.chantStepIdx);
  }

  function stopActiveChant(showMsg) {
    clearTimers();
    if (state.mode === 'chant' && state.chantTrack) {
      renderChantStep(state.chantTrack, state.chantStepIdx, false);
      if (showMsg) {
        el.stageCaption.textContent = t(
          '⏹ 챈트를 멈췄어요! ▶ 다시 듣기 또는 다른 챈트를 골라봐!',
          '⏹ Chant stopped! Tap ▶ Replay or pick another chant!'
        );
      }
    }
    updateChantControlsUI();
  }

  function replayCurrentChant() {
    if (!state.chantTrack) {
      startChant('numbers');
      return;
    }
    startChant(state.chantType, {
      dan: state.timesDan,
      charNum: state.chantTrack.charNum
    });
  }

  function cycleChantNext(delta) {
    const dir = delta >= 0 ? 1 : -1;
    if (state.chantType === 'character') {
      const nextChar = (state.currentNum + dir + 11) % 11;
      startChant('character', { charNum: nextChar });
      return;
    }
    if (state.chantType === 'times') {
      const nextDan = ((state.timesDan - 1 + dir + 9) % 9) + 1;
      startChant('times', { dan: nextDan });
      return;
    }
    const order = CH.CHANT_TYPES.map((c) => c.id);
    const nextIdx = (order.indexOf(state.chantType) + dir + order.length) % order.length;
    const nextType = order[nextIdx];
    if (nextType === 'times') startChant('times', { dan: state.timesDan });
    else if (nextType === 'character') startChant('character', { charNum: state.currentNum });
    else startChant(nextType);
  }

  // ---- MUSIC / CHANT MODE (* 🎵 Key — 11 Character Chant Songs 0~10 from real product!) ----
  function triggerMusicMode() {
    const charNum = state.songIndex;
    state.songIndex = (state.songIndex + 1) % 11;
    startChant('character', { charNum });
  }

  // ---- TALK MODE (# Talk Key — 0~10 Character Dialogues from rev1!) ----
  function triggerTalkMode(num) {
    clearTimers();
    state.mode = 'talk';
    state.activeCard = null;
    updateCardVisuals();
    const n = typeof num === 'number' ? num : state.talkNum;
    const meta = C.CHARACTER_DATA[n];
    el.modeBadge.textContent = t(`💬 대화 모드 · ${meta.nameKo}`, `💬 Talk Mode · ${meta.nameEn}`);
    applyViewportFocus('char-focus');
    setLedGrid(LED.buildNumberGrid(n));
    el.stageCenter.innerHTML =
      `<div class="stage-char-slot">${C.renderCharacterSVG(n, { mood: 'talking', anim: 'pop' })}</div>`;
    el.stageCaption.textContent = t(meta.introKo, meta.introEn);
    A.speak(t(meta.introKo, meta.introEn), { userTriggered: true, onToast: showToast });
    state.talkNum = (n + 1) % 11;
  }

  // ---- GAME MENU (🎮 Game Button — all mini-games without card!) ----
  function openGameMenu() {
    clearTimers();
    state.mode = 'gamemenu';
    state.activeCard = null;
    updateCardVisuals();
    A.playKeyClick(3);
    renderGameMenu();
  }

  function renderGameMenu() {
    el.modeBadge.textContent = t('🎮 미니게임 선택', '🎮 Choose Mini-Game');
    applyViewportFocus('char-focus');
    setLedGrid(LED.buildRainbowBootGrid(state.gameMenuIdx));

    const html = GAME_MENU_ITEMS.map((item, idx) =>
      `<button type="button" class="minigame-choice${idx === state.gameMenuIdx ? ' selected' : ''}" data-launch-game="${item.id}">` +
      `<span>${item.icon}</span><span>${t(item.ko, item.en)}</span></button>`
    ).join('');
    el.stageCenter.innerHTML = `<div class="minigame-grid">${html}</div>`;
    el.stageCenter.querySelectorAll('[data-launch-game]').forEach((b) => {
      b.addEventListener('click', () => launchMiniGame(b.dataset.launchGame));
    });
    el.stageCaption.textContent = t('게임을 터치하거나 방향키 + Start로 시작하세요!', 'Tap a game or use arrows + Start!');
  }

  function launchMiniGame(id) {
    if (id === 'tetris') startTetrisCard();
    else if (id === 'merge') startMergeGame();
    else if (id === 'blockzee') startBlockzeeMode('sign');
    else if (id === 'silhouette') startSilhouetteGame();
    else if (id === 'piano') startPianoMode(false);
    else if (id === 'bigtum') startBigTumQuiz();
  }

  // ---- VOICE RECORDER (● Rec / ▶ Play Keys) ----
  async function handleRecKey() {
    clearTimers();
    state.mode = 'record';
    state.activeCard = null;
    updateCardVisuals();
    el.modeBadge.textContent = t('🎤 목소리 녹음', '🎤 Voice Recorder');
    applyViewportFocus('split-focus');

    const status = A.getRecordingStatus();
    if (status.isRecording) {
      A.stopRecording();
      el.keyRec.classList.remove('recording');
      return;
    }

    const res = await A.startRecording((st) => {
      if (st === 'recording') {
        el.keyRec.classList.add('recording');
        setLedGrid(LED.buildEqualizerGrid([2, 4, 3, 5, 4, 5, 3, 4, 2, 3]));
        el.stageCenter.innerHTML =
          `<div class="stage-char-slot">${C.renderCharacterSVG(1, { mood: 'talking', anim: 'bounce' })}</div>`;
        el.stageCaption.textContent = t(
          '🔴 녹음 중! 1부터 10까지 말해봐! (다시 Rec 누르면 멈춤)',
          '🔴 Recording! Count 1 to 10! (Tap Rec again to stop)'
        );
      } else if (st === 'recorded') {
        el.keyRec.classList.remove('recording');
        setLedGrid(LED.buildResultFeedbackGrid(true));
        el.stageCenter.innerHTML =
          `<div class="stage-char-slot">${C.renderCharacterSVG(5, { mood: 'excited', anim: 'pop' })}</div>`;
        el.stageCaption.textContent = t(
          '✅ 녹음 완료! ▶ Play 버튼을 눌러 내 목소리를 들어봐!',
          '✅ Saved! Press ▶ Play to hear your voice!'
        );
        A.playSuccess();
      }
    });

    if (!res.ok) {
      el.keyRec.classList.remove('recording');
      setLedGrid(LED.buildBlueGlowGrid());
      el.stageCenter.innerHTML =
        `<div class="stage-char-slot">${C.renderCharacterSVG(2, { mood: 'idle' })}</div>`;
      const msg = res.reason === 'denied'
        ? t('🎤 마이크 권한이 거부되었어요. 브라우저 설정에서 허용해 주세요!', '🎤 Mic permission denied. Allow microphone in browser settings!')
        : t('🎤 이 기기에서는 마이크 녹음이 지원되지 않아요. 소리 놀이로 즐겨봐요!', '🎤 Microphone recording is not available on this device.');
      el.stageCaption.textContent = msg;
      showToast(msg);
    }
  }

  function handlePlayKey() {
    const res = A.playRecording(progress.voiceMode);
    if (res.ok) {
      state.mode = 'record';
      el.modeBadge.textContent = progress.voiceMode === 'chipmunk'
        ? t('🐿️ 캐릭터 변조 재생', '🐿️ Cute Pitch Playback')
        : t('▶ 내 목소리 재생', '▶ Voice Playback');
      setLedGrid(LED.buildEqualizerGrid([3, 5, 4, 2, 5, 5, 2, 4, 5, 3]));
      el.stageCenter.innerHTML =
        `<div class="stage-char-slot">${C.renderCharacterSVG(3, { mood: 'excited', anim: 'bounce' })}</div>`;
      el.stageCaption.textContent = progress.voiceMode === 'chipmunk'
        ? t('귀여운 넘버블록 목소리로 재생 중!', 'Playing back in cute Numberblock pitch!')
        : t('방금 녹음한 목소리를 들려줄게!', 'Playing back your recorded voice!');
    } else if (res.reason === 'muted') {
      showToast(t('🔇 음소거 상태예요! 상단 소리 버튼을 켜주세요.', '🔇 Muted! Turn sound on first.'));
    } else {
      showToast(t('● Rec 버튼을 먼저 눌러 목소리를 녹음해 주세요!', 'Press ● Rec first to record your voice!'));
      A.playKeyClick(0);
    }
  }

  // ---- SUBMIT QUIZ ANSWER (= Enter) ----
  function checkQuizAnswer() {
    if (state.mode === 'add' || state.mode === 'sub' || state.mode === 'mul') {
      const q = state.quiz;
      if (!q || !state.inputBuffer) {
        showToast(t('숫자 키를 먼저 눌러주세요!', 'Type a number first!'));
        return;
      }
      const userVal = Number(state.inputBuffer);
      if (userVal === q.answer) {
        A.playSuccess();
        addStars(1);
        renderMathQuizStage(true);
        A.speak(t(`정답은 ${q.answer}! 정말 잘했어!`, `Correct! The answer is ${q.answer}!`));
        state.inputBuffer = '';
        state.nextQuizTimer = setTimeout(() => {
          if (state.mode === 'add' || state.mode === 'sub') startMathQuiz(state.mode);
          else if (state.mode === 'mul') {
            if (state.timesSequential) {
              state.timesStep = state.timesStep >= 9 ? 1 : state.timesStep + 1;
            }
            startTimesCard(state.timesDan, state.timesSequential);
          }
        }, 1650);
      } else {
        A.playOops();
        resetCombo();
        setLedGrid(LED.buildResultFeedbackGrid(false));
        el.stageCaption.textContent = t(`아쉬워요! 다시 한번 생각해 볼까?`, `Almost! Try again!`);
        A.speak(t('아쉬워요! 다시 한번 해볼까?', 'Oops! Try again!'));
        state.inputBuffer = '';
        state.nextQuizTimer = setTimeout(() => {
          if (state.mode === 'add' || state.mode === 'sub' || state.mode === 'mul') renderMathQuizStage(false);
        }, 900);
      }
      return;
    }

    if (state.mode === 'bigtum') {
      const q = state.quiz;
      if (!state.inputBuffer) return;
      if (Number(state.inputBuffer) === q.answer) {
        A.playSuccess();
        addStars(1);
        renderBigTumStage(true);
        A.speak(t(`딩동댕! 정답은 ${q.answer}! 잘했어!`, `Correct! It is ${q.answer}!`));
        state.nextQuizTimer = setTimeout(() => { if (state.mode === 'bigtum') startBigTumQuiz(); }, 1600);
      } else {
        A.playOops();
        resetCombo();
        setLedGrid(LED.buildResultFeedbackGrid(false));
        el.stageCaption.textContent = t('다시 한번 빈칸을 맞춰봐!', 'Try guessing the missing number again!');
        state.inputBuffer = '';
        state.nextQuizTimer = setTimeout(() => { if (state.mode === 'bigtum') renderBigTumStage(false); }, 850);
      }
      return;
    }

    if (state.mode === 'blockzee' && state.quiz && state.quiz.subType === 'sign') {
      showToast(t('파란색 <, >, = 블록지 버튼을 눌러주세요!', 'Press the blue <, >, or = Blockzee key!'));
      return;
    }

    if (state.mode === 'blockzee' && state.quiz && state.quiz.subType === 'condition') {
      if (!state.inputBuffer) return;
      const num = Number(state.inputBuffer);
      if (G.checkBlockzeeCondition(state.quiz, num)) {
        A.playSuccess();
        addStars(1);
        renderBlockzeeStage(true, num);
        A.speak(t(`정답이야! 정말 잘했어!`, `Correct! Great job!`));
        state.nextQuizTimer = setTimeout(() => { if (state.mode === 'blockzee') startBlockzeeMode(); }, 1650);
      } else {
        A.playOops();
        resetCombo();
        setLedGrid(LED.buildResultFeedbackGrid(false));
        el.stageCaption.textContent = t('그건 맞지 않아! 다른 숫자를 눌러봐!', 'Not quite! Try another number!');
        A.speak(t('아니, 그건 맞지 않아! 다시 해볼까?', 'Not quite! Try another number!'));
        state.inputBuffer = '';
        state.nextQuizTimer = setTimeout(() => { if (state.mode === 'blockzee') renderBlockzeeStage(false); }, 900);
      }
      return;
    }

    if (state.mode === 'merge') {
      if (!state.inputBuffer) return;
      if (Number(state.inputBuffer) === state.quiz.answer) {
        A.playSuccess();
        addStars(1);
        renderMergeStage(true);
        A.speak(t(`합체 성공! ${koP(state.quiz.target, '이', '가')} 되었어!`, `Merged! You made ${state.quiz.target}!`));
        state.nextQuizTimer = setTimeout(() => { if (state.mode === 'merge') startMergeGame(); }, 1650);
      } else {
        A.playOops();
        resetCombo();
        setLedGrid(LED.buildResultFeedbackGrid(false));
        state.inputBuffer = '';
        state.nextQuizTimer = setTimeout(() => { if (state.mode === 'merge') renderMergeStage(false); }, 850);
      }
      return;
    }

    if (state.mode === 'silhouette') {
      if (!state.inputBuffer) return;
      if (Number(state.inputBuffer) === state.quiz.answer) {
        A.playSuccess();
        addStars(1);
        renderSilhouetteStage(true);
        A.speak(t(`찾았다! 나는 ${koP(state.quiz.answer, '이야', '야')}!`, `Found me! I am ${state.quiz.answer}!`));
        state.nextQuizTimer = setTimeout(() => { if (state.mode === 'silhouette') startSilhouetteGame(); }, 1650);
      } else {
        A.playOops();
        resetCombo();
        setLedGrid(LED.buildResultFeedbackGrid(false));
        state.inputBuffer = '';
        state.nextQuizTimer = setTimeout(() => { if (state.mode === 'silhouette') renderSilhouetteStage(false); }, 850);
      }
    }
  }

  // ---- UNIFIED 28-KEY HARDWARE INPUT DISPATCHER ----
  function handleHardwareKey(key) {
    // Visual tactile press feedback
    const btn = document.querySelector(`.hw-key[data-key="${key}"]`);
    if (btn) {
      btn.classList.add('pressed');
      setTimeout(() => btn.classList.remove('pressed'), 110);
    }

    // Global function keys
    if (key === 'game') { openGameMenu(); return; }
    if (key === 'rec') { handleRecKey(); return; }
    if (key === 'play') { handlePlayKey(); return; }
    if (key === 'bigtum') { startBigTumQuiz(); return; }
    if (key === 'talk') { triggerTalkMode(); return; }
    if (key === 'music') { triggerMusicMode(); return; }

    // Blockzee comparison keys (<, >, =)
    if (key === '<' || key === '>' || key === 'cmp=') {
      const sign = key === 'cmp=' ? '=' : key;
      if (state.mode === 'blockzee' && state.quiz && state.quiz.subType === 'sign') {
        A.playChomp();
        if (sign === state.quiz.answer) {
          A.playSuccess();
          addStars(1);
          renderBlockzeeStage(true);
          A.speak(t(`정답! ${state.quiz.a} ${sign} ${state.quiz.b}!`, `Correct! ${state.quiz.a} ${sign} ${state.quiz.b}!`));
          state.nextQuizTimer = setTimeout(() => { if (state.mode === 'blockzee') startBlockzeeMode(); }, 1650);
        } else {
          A.playOops();
          resetCombo();
          setLedGrid(LED.buildResultFeedbackGrid(false));
          el.stageCaption.textContent = t('다시 비교해 볼까?', 'Compare again!');
          state.nextQuizTimer = setTimeout(() => { if (state.mode === 'blockzee') renderBlockzeeStage(false); }, 850);
        }
      } else {
        startBlockzeeMode('sign');
      }
      return;
    }

    // Start / Cancel key
    if (key === 'start') {
      A.playKeyClick(1);
      if (state.mode === 'chant') {
        if (state.chantPlaying) {
          stopActiveChant(true);
        } else {
          enterHome(false);
        }
        return;
      }
      if (state.mode === 'tetris') {
        if (state.tetris && state.tetris.gameOver) startTetrisCard();
        else if (state.tetris) {
          state.tetris.paused = !state.tetris.paused;
          showToast(state.tetris.paused ? t('⏸ 일시 정지', '⏸ Paused') : t('▶ 계속하기', '▶ Resumed'));
        }
        return;
      }
      if (state.mode === 'gamemenu') {
        launchMiniGame(GAME_MENU_ITEMS[state.gameMenuIdx].id);
        return;
      }
      if (state.inputBuffer) {
        state.inputBuffer = '';
        if (state.mode === 'add' || state.mode === 'sub' || state.mode === 'mul') renderMathQuizStage(false);
        else if (state.mode === 'bigtum') renderBigTumStage(false);
        else if (state.mode === 'merge') renderMergeStage(false);
        else if (state.mode === 'silhouette') renderSilhouetteStage(false);
        return;
      }
      enterHome(false);
      return;
    }

    // D-Pad Arrows (▲ ▼ ◀ ▶)
    if (key === 'up' || key === 'down' || key === 'left' || key === 'right') {
      A.playKeyClick(2);
      if (state.mode === 'tetris' && state.tetris) {
        if (key === 'up') G.moveTetrisVertical(state.tetris, -1);
        else if (key === 'down') G.moveTetrisVertical(state.tetris, 1);
        else if (key === 'left') G.rotateTetrisPiece(state.tetris);
        else if (key === 'right') {
          const res = G.hardDropTetrisRight(state.tetris);
          if (res.cleared > 0) {
            A.playSuccess();
            addStars(res.cleared);
            showToast(t(`🎉 한 줄 완성! +${res.cleared}별!`, `🎉 Line Cleared! +${res.cleared} Star!`));
          }
        }
        renderTetrisFrame();
        return;
      }
      if (state.mode === 'gamemenu') {
        const delta = (key === 'right' || key === 'down') ? 1 : -1;
        state.gameMenuIdx = (state.gameMenuIdx + delta + GAME_MENU_ITEMS.length) % GAME_MENU_ITEMS.length;
        renderGameMenu();
        return;
      }
      if (state.mode === 'chant') {
        const delta = (key === 'right' || key === 'up') ? 1 : -1;
        cycleChantNext(delta);
        return;
      }
      if (state.mode === 'home') {
        const delta = (key === 'right' || key === 'up') ? 1 : -1;
        const next = (state.currentNum + delta + 11) % 11;
        showNumberCharacter(next, true);
        return;
      }
      return;
    }

    // Operators (+, -, ×)
    if (key === '+' || key === '-' || key === '×') {
      A.playKeyClick(4);
      const opSym = key === '-' ? '−' : key;
      if (state.mode === 'home') {
        state.calcA = state.currentNum;
        state.calcOp = opSym;
        state.calcB = null;
        state.calcResult = null;
        renderCalculatorStage();
        const opName = opSym === '+' ? t('더하기', 'plus') : (opSym === '−' ? t('빼기', 'minus') : t('곱하기', 'times'));
        A.speak(`${state.calcA} ${opName}`);
      } else {
        // Direct shortcut into the matching math game (just like rev2 5:21!)
        if (key === '+') startMathQuiz('add');
        else if (key === '-') startMathQuiz('sub');
        else startTimesCard(state.timesDan, true);
      }
      return;
    }

    // Enter (=)
    if (key === 'enter') {
      if (state.mode === 'home' && state.calcOp !== null && state.calcB !== null) {
        const result = G.evaluateCalculation(state.calcA, state.calcOp, state.calcB);
        state.calcResult = result;
        A.playSuccess();
        renderCalculatorStage();
        A.speak(`${state.calcA} ${state.calcOp === '+' ? t('더하기', 'plus') : (state.calcOp === '−' ? t('빼기', 'minus') : t('곱하기', 'times'))} ${state.calcB} ${t('은', 'equals')} ${result}`);
        state.currentNum = Math.min(10, Math.max(0, result));
        state.calcA = null;
        state.calcOp = null;
        state.calcB = null;
        return;
      }
      if (state.mode === 'gamemenu') {
        launchMiniGame(GAME_MENU_ITEMS[state.gameMenuIdx].id);
        return;
      }
      checkQuizAnswer();
      return;
    }

    // Digits 0-9
    if (/^[0-9]$/.test(key)) {
      const digit = Number(key);
      if (state.mode === 'piano') {
        if (state.pianoPlayingSeq) return;
        A.playPianoNote(digit);
        setLedGrid(LED.buildNumberGrid(digit));
        const showN = digit === 0 ? 10 : digit;
        renderPianoStage(showN, 'pop', 'excited');

        if (state.pianoFollow) {
          if (digit === state.pianoSeq[state.pianoStep]) {
            state.pianoStep++;
            if (state.pianoStep >= state.pianoSeq.length) {
              A.playSuccess();
              addStars(1);
              el.stageCaption.textContent = t('완벽한 연주야! 다음 곡으로 도전! ⭐', 'Perfect melody! Next round! ⭐');
              state.nextQuizTimer = setTimeout(() => {
                if (state.mode === 'piano' && state.pianoFollow) {
                  state.pianoSeq = G.generatePianoSequence(Math.min(6, state.pianoSeq.length + 1));
                  playPianoDemoSequence();
                }
              }, 1100);
            }
          } else {
            A.playOops();
            resetCombo();
            el.stageCaption.textContent = t('다시 들어보고 따라 쳐봐!', 'Listen again and copy the beat!');
            state.nextQuizTimer = setTimeout(() => {
              if (state.mode === 'piano' && state.pianoFollow) playPianoDemoSequence();
            }, 900);
          }
        }
        return;
      }

      if (state.mode === 'talk') {
        triggerTalkMode(digit);
        return;
      }

      if (state.mode === 'chant') {
        if (state.chantType === 'times' && digit >= 1) {
          startChant('times', { dan: digit });
        } else {
          startChant('character', { charNum: digit });
        }
        return;
      }

      if (state.mode === 'home') {
        if (state.calcOp !== null) {
          state.calcB = digit;
          A.playKeyClick(digit);
          renderCalculatorStage();
          A.speak(String(digit));
        } else {
          // If user typed 1 then 0 quickly? Let them meet 10 via 🚀 10 button or 0-9 directly
          showNumberCharacter(digit, true);
        }
        return;
      }

      if (state.mode === 'add' || state.mode === 'sub' || state.mode === 'mul' ||
          state.mode === 'bigtum' || state.mode === 'merge' || state.mode === 'silhouette' ||
          (state.mode === 'blockzee' && state.quiz && state.quiz.subType === 'condition')) {
        A.playKeyClick(digit);
        if (state.inputBuffer.length >= 2) state.inputBuffer = key;
        else state.inputBuffer += key;

        if (state.mode === 'add' || state.mode === 'sub' || state.mode === 'mul') renderMathQuizStage(false);
        else if (state.mode === 'bigtum') renderBigTumStage(false);
        else if (state.mode === 'blockzee') renderBlockzeeStage(false);
        else if (state.mode === 'merge') renderMergeStage(false);
        else if (state.mode === 'silhouette') renderSilhouetteStage(false);
      }
    }
  }

  // ---- LID STICKER STUDIO ----
  function renderStickerStudio() {
    el.placedStickersLayer.innerHTML = '';
    progress.lidStickers.forEach((st, idx) => {
      const meta = G.STICKER_CATALOG.find((c) => c.id === st.id);
      if (!meta) return;
      const div = document.createElement('div');
      div.className = 'placed-sticker';
      div.style.left = `${st.x}%`;
      div.style.top = `${st.y}%`;
      div.title = t('터치하면 스티커를 떼어요', 'Tap to remove sticker');
      div.innerHTML = meta.kind === 'char'
        ? C.renderCharacterSVG(meta.value, { mood: 'happy', showNumberling: true })
        : `<span>${meta.value}</span>`;
      div.addEventListener('click', (e) => {
        e.stopPropagation();
        progress.lidStickers.splice(idx, 1);
        persist();
        A.playKeyClick(0);
        renderStickerStudio();
      });
      el.placedStickersLayer.appendChild(div);
    });

    el.stickerPalette.innerHTML = '';
    G.STICKER_CATALOG.forEach((item) => {
      const unlocked = progress.stars >= item.cost;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `sticker-item-btn${state.selectedStickerId === item.id ? ' selected' : ''}${unlocked ? '' : ' locked'}`;
      const thumb = item.kind === 'char'
        ? C.renderCharacterSVG(item.value, { mood: 'happy', showNumberling: false })
        : item.value;
      btn.innerHTML =
        `<div class="sticker-thumb">${thumb}</div>` +
        `<span>${t(item.labelKo, item.labelEn)}</span>` +
        (unlocked ? '' : `<span style="color:#d97706;">🔒⭐${item.cost}</span>`);
      btn.addEventListener('click', () => {
        if (!unlocked) {
          showToast(t(`별점 ⭐${item.cost}개를 모으면 열려요!`, `Earn ⭐${item.cost} stars to unlock!`));
          A.playOops();
          return;
        }
        state.selectedStickerId = item.id;
        A.playKeyClick(3);
        renderStickerStudio();
      });
      el.stickerPalette.appendChild(btn);
    });
  }

  // ---- WIRE EVENTS ----
  function bindEvents() {
    // All 28 hardware keys
    document.querySelectorAll('.hw-key').forEach((btn) => {
      btn.addEventListener('click', () => handleHardwareKey(btn.dataset.key));
    });

    // 4 Physical Blue Game Cards
    document.querySelectorAll('.nb-game-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.dataset.card;
        if (id === 'tetris') startTetrisCard();
        else if (id === 'add') startMathQuiz('add');
        else if (id === 'sub') startMathQuiz('sub');
        else if (id === 'mul') startTimesCard(state.timesDan, true);
      });
    });

    // Eject card / go home
    el.ejectCardBtn.addEventListener('click', () => { A.playKeyClick(1); enterHome(false); });
    el.cardSlotHousing.addEventListener('click', () => {
      if (state.activeCard) {
        showToast(t('게임 카드를 뺐어요!', 'Game Card ejected!'));
        enterHome(false);
      } else {
        showToast(t('오른쪽 게임 카드를 눌러 슬롯에 꽂아보세요!', 'Tap a blue Game Card to insert it!'));
      }
    });

    // Quick Mode shortcuts
    document.querySelectorAll('[data-quick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = btn.dataset.quick;
        if (q === 'chant') startChant('numbers');
        else if (q === 'ten') { state.mode = 'home'; state.activeCard = null; updateCardVisuals(); showNumberCharacter(10, true); }
        else if (q === 'merge') startMergeGame();
        else if (q === 'blockzee') startBlockzeeMode('sign');
        else if (q === 'silhouette') startSilhouetteGame();
        else if (q === 'piano') startPianoMode(false);
        else if (q === 'bigtum') startBigTumQuiz();
      });
    });

    // Chant Play / Stop toggle button
    el.chantPlayToggleBtn?.addEventListener('click', () => {
      if (state.chantPlaying) stopActiveChant(true);
      else replayCurrentChant();
    });

    // Difficulty buttons
    document.querySelectorAll('[data-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.difficulty = btn.dataset.diff;
        document.querySelectorAll('[data-diff]').forEach((b) => b.classList.toggle('active', b === btn));
        A.playKeyClick(2);
        if (state.mode === 'add' || state.mode === 'sub') startMathQuiz(state.mode);
      });
    });

    // Voice pitch toggle
    el.voicePitchBtn.addEventListener('click', () => {
      progress.voiceMode = progress.voiceMode === 'chipmunk' ? 'normal' : 'chipmunk';
      A.setVoiceMode(progress.voiceMode);
      persist();
      updateLanguageUI();
      A.playKeyClick(progress.voiceMode === 'chipmunk' ? 6 : 1);
    });

    // View mode toggle (LED+Char / LED only / Char focus)
    el.viewToggleBtn.addEventListener('click', () => {
      const order = ['both', 'led', 'char'];
      state.viewMode = order[(order.indexOf(state.viewMode) + 1) % order.length];
      updateViewToggleLabel();
      applyViewportFocus('split-focus');
      A.playKeyClick(2);
    });

    // A(한국어) / B(English) language switch
    [el.langKoBtn, el.langEnBtn].forEach((btn) => {
      btn.addEventListener('click', () => {
        progress.lang = btn.dataset.lang;
        A.setLang(progress.lang);
        persist();
        updateLanguageUI();
        A.playKeyClick(4);
        if (!(state.mode === 'chant' && state.chantPlaying)) {
          A.speak(progress.lang === 'en' ? 'English mode!' : '한국어 모드!', { userTriggered: true, onToast: showToast });
        }
      });
    });

    // Mute toggle
    el.muteBtn.addEventListener('click', () => {
      progress.muted = !progress.muted;
      A.setMuted(progress.muted);
      if (progress.muted && state.mode === 'chant' && state.chantPlaying) {
        stopActiveChant(false);
      }
      persist();
      updateLanguageUI();
      if (!progress.muted) A.playKeyClick(3);
    });

    // Lid Sticker Studio Modal
    el.stickerModalBtn.addEventListener('click', () => {
      A.playKeyClick(3);
      renderStickerStudio();
      el.stickerBackdrop.classList.remove('hidden');
    });
    el.closeStickerBtn.addEventListener('click', () => el.stickerBackdrop.classList.add('hidden'));
    el.stickerBackdrop.addEventListener('click', (e) => {
      if (e.target === el.stickerBackdrop) el.stickerBackdrop.classList.add('hidden');
    });
    el.closedLidCanvas.addEventListener('click', (e) => {
      const rect = el.closedLidCanvas.getBoundingClientRect();
      const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
      const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
      if (progress.lidStickers.length >= 12) progress.lidStickers.shift();
      progress.lidStickers.push({ id: state.selectedStickerId, x, y });
      persist();
      A.playSuccess();
      renderStickerStudio();
    });
    el.clearStickersBtn.addEventListener('click', () => {
      progress.lidStickers = [];
      persist();
      A.playKeyClick(0);
      renderStickerStudio();
    });

    // Full Physical PC Keyboard Support!
    window.addEventListener('keydown', (e) => {
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key >= '0' && e.key <= '9') { e.preventDefault(); handleHardwareKey(e.key); }
      else if (e.key === '+') { e.preventDefault(); handleHardwareKey('+'); }
      else if (e.key === '-') { e.preventDefault(); handleHardwareKey('-'); }
      else if (e.key === '*' || e.key === 'x' || e.key === 'X') { e.preventDefault(); handleHardwareKey('×'); }
      else if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); handleHardwareKey('enter'); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); handleHardwareKey('up'); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); handleHardwareKey('down'); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); handleHardwareKey('left'); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); handleHardwareKey('right'); }
      else if (e.key === '<') { e.preventDefault(); handleHardwareKey('<'); }
      else if (e.key === '>') { e.preventDefault(); handleHardwareKey('>'); }
      else if (e.key === 'Escape' || e.key === 'Backspace') { e.preventDefault(); handleHardwareKey('start'); }
    });

    // Native-App Long-Press & Drag Guards (per tablet-landscape-and-touch.md!)
    document.addEventListener('contextmenu', (e) => {
      if (!e.target || !e.target.closest('input, textarea')) e.preventDefault();
    });
    document.addEventListener('dragstart', (e) => {
      if (!e.target || !e.target.closest('input, textarea')) e.preventDefault();
    });

    // PWA Install Prompt UX
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      el.installBtn.classList.remove('hidden');
    });
    el.installBtn.addEventListener('click', async () => {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
      el.installBtn.classList.add('hidden');
    });
    window.addEventListener('appinstalled', () => {
      state.deferredInstallPrompt = null;
      el.installBtn.classList.add('hidden');
      showToast(t('🎉 넘버블록스 노트북이 설치되었어요!', '🎉 Numberblocks Laptop installed!'));
    });

    // Service Worker Registration (https, localhost, AND 127.0.0.1!)
    if ('serviceWorker' in navigator &&
        (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  // ---- BOOT ----
  function init() {
    mountHardwareGraphics();
    el.starCount.textContent = String(progress.stars);
    updateLanguageUI();
    bindEvents();
    enterHome(true);
  }

  init();
})();
