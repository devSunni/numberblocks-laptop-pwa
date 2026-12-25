/* Numberblocks Smart Mini Laptop PWA — High-Fidelity Official-Style SVG Characters */
(function (root) {
  'use strict';

  const RAINBOW_7 = [
    '#9B51E0', // top (row 0 - violet)
    '#4B4DB8', // indigo
    '#2EBCE8', // blue/cyan
    '#4CB944', // green
    '#FAD01E', // yellow
    '#F37021', // orange
    '#E52521'  // bottom (row 6 - red)
  ];

  const CHARACTER_DATA = {
    0: {
      n: 0,
      nameKo: '영 (제로)',
      nameEn: 'Zero',
      color: '#FFFFFF',
      border: '#64748B',
      accent: '#E52521',
      introKo: '안녕! 나는 0이야! 1보다 하나 작은 숫자야. 아무것도 없을 땐 나를 불러줘!',
      introEn: "Hi! I'm Zero! One less than One! Call me when there is nothing there!",
      chantKo: '영! 텅 비었어, 동글동글 영!',
      chantEn: 'Zero! Nothing at all, round and bright Zero!',
      songTitleKo: '0의 마법 노래',
      songTitleEn: 'Zero Magic Song',
      cols: 1,
      rows: 1
    },
    1: {
      n: 1,
      nameKo: '하나 (원)',
      nameEn: 'One',
      color: '#E52521',
      border: '#A91512',
      accent: '#FF6B6B',
      introKo: '안녕! 나는 1이야! 블록이 하나! 무엇이든 처음으로 시작하는 건 정말 재미있어!',
      introEn: "Hello! I'm One! One wonderful block! Starting every adventure is so much fun!",
      chantKo: '하나! 반짝반짝 멋진 일!',
      chantEn: 'One! One wonderful world!',
      songTitleKo: '하나의 신나는 모험',
      songTitleEn: 'One Wonderful World',
      cols: 1,
      rows: 1
    },
    2: {
      n: 2,
      nameKo: '둘 (투)',
      nameEn: 'Two',
      color: '#F37021',
      border: '#B84B0B',
      accent: '#7E3AA8',
      introKo: '안녕! 나는 2야! 블록이 두 개 있어! 보라색 안경 쓰고 댄스 신발로 춤을 출래?',
      introEn: "Hi! I'm Two! Two orange blocks! Put on your dancing shoes and dance with me!",
      chantKo: '하나, 둘! 짝꿍과 함께 춤춰요!',
      chantEn: 'One, two! Dancing shoes for Two!',
      songTitleKo: '둘의 댄스 슈즈 노래',
      songTitleEn: 'Another One Dance',
      cols: 1,
      rows: 2
    },
    3: {
      n: 3,
      nameKo: '셋 (쓰리)',
      nameEn: 'Three',
      color: '#FAD01E',
      border: '#C49200',
      accent: '#E52521',
      introKo: '짜잔! 나는 3이야! 모두 나를 봐줘! 빨간 공 세 개로 멋지게 저글링할 수 있어!',
      introEn: "Ta-da! I'm Three! Look at me! One, two, three juggling balls in the air!",
      chantKo: '하나, 둘, 셋! 짠짠짠 멋진 셋!',
      chantEn: 'One, two, three! Everybody look at me!',
      songTitleKo: '셋의 저글링 쇼',
      songTitleEn: 'Three Juggling Show',
      cols: 1,
      rows: 3
    },
    4: {
      n: 4,
      nameKo: '넷 (포)',
      nameEn: 'Four',
      color: '#4CB944',
      border: '#2B7D25',
      accent: '#1B5E20',
      introKo: '안녕! 나는 4야! 네모난 정사각형이 최고야! 2 곱하기 2, 반듯한 정사각형!',
      introEn: "Hi! I'm Four! I'm a square! Two by two, I love being a sturdy green square!",
      chantKo: '하나, 둘, 셋, 넷! 반듯한 정사각형!',
      chantEn: 'One, two, three, four! Four is a square!',
      songTitleKo: '넷의 정사각형 행진곡',
      songTitleEn: 'Four Square March',
      cols: 2,
      rows: 2
    },
    5: {
      n: 5,
      nameKo: '다섯 (파이브)',
      nameEn: 'Five',
      color: '#2EBCE8',
      border: '#0B83AB',
      accent: '#1E5BB8',
      introKo: '하이파이브! 나는 5야! 반짝이는 별 장갑으로 다 같이 손바닥을 마주쳐 볼까?',
      introEn: "High five! I'm Five! Give me a big star-glove high five and let's rock!",
      chantKo: '하나, 둘, 셋, 넷, 다섯! 신나는 하이파이브!',
      chantEn: 'One, two, three, four, five! High five!',
      songTitleKo: '다섯의 하이파이브 록앤롤',
      songTitleEn: 'High Five Rock',
      cols: 1,
      rows: 5
    },
    6: {
      n: 6,
      nameKo: '여섯 (식스)',
      nameEn: 'Six',
      color: '#6C4AB6',
      border: '#442685',
      accent: '#C084FC',
      introKo: '안녕! 나는 6이야! 주사위 놀이를 정말 좋아해! 주사위를 굴려 게임을 시작하자!',
      introEn: "Hey! I'm Six! In the mix! Roll the dice and let's play a super fun game!",
      chantKo: '여섯은 주사위 친구! 데굴데굴 게임하자!',
      chantEn: 'Six in the mix! Roll the dice!',
      songTitleKo: '여섯의 주사위 믹스',
      songTitleEn: 'Six in the Mix',
      cols: 2,
      rows: 3
    },
    7: {
      n: 7,
      nameKo: '일곱 (세븐)',
      nameEn: 'Seven',
      color: '#9B51E0',
      border: '#692CA6',
      accent: '#FAD01E',
      introKo: '와우! 나는 행운의 7이야! 빨주노초파남보 무지개 블록이 반짝반짝 빛나지?',
      introEn: "Whoa! I'm lucky Seven! Red, orange, yellow, green, blue, indigo, violet!",
      chantKo: '빨주노초파남보! 행운의 무지개 7!',
      chantEn: 'Rainbow bright! Lucky number Seven!',
      songTitleKo: '일곱의 무지개 행운송',
      songTitleEn: 'Lucky Rainbow Seven',
      cols: 1,
      rows: 7
    },
    8: {
      n: 8,
      nameKo: '여덟 (에잇)',
      nameEn: 'Eight',
      color: '#D81B7A',
      border: '#8E104E',
      accent: '#7A0D45',
      introKo: '옥토블록 등장! 나는 8이야! 1, 2, 3, 4, 5, 6, 7, 8! 무엇이든 도와줄게!',
      introEn: "Octoblock! I'm Eight! One, two, three, four, five, six, seven, eight — climb!",
      chantKo: '옥토블록! 팔이 여덟 개, 힘센 8!',
      chantEn: 'Octoblock! Super hero Eight!',
      songTitleKo: '옥토블록 히어로 테마',
      songTitleEn: 'Octoblock Hero Theme',
      cols: 2,
      rows: 4
    },
    9: {
      n: 9,
      nameKo: '아홉 (나인)',
      nameEn: 'Nine',
      color: '#9AA4B2',
      border: '#5E6775',
      accent: '#6E7887',
      introKo: '안녕! 나는 9야! 3 곱하기 3 커다란 회색 정사각형! 에취, 조심해 간지러워!',
      introEn: "Hello! I'm Nine! A big three-by-three grey square! Watch out — ah-choo!",
      chantKo: '삼 삼은 구! 든든한 3×3 정사각형!',
      chantEn: 'Three by three is Nine! A big strong square!',
      songTitleKo: '아홉의 3×3 스퀘어 왈츠',
      songTitleEn: 'Nine Square Waltz',
      cols: 3,
      rows: 3
    },
    10: {
      n: 10,
      nameKo: '열 (텐)',
      nameEn: 'Ten',
      color: '#FFFFFF',
      border: '#E52521',
      accent: '#E52521',
      introKo: '안녕! 나는 10이야! 열 개의 블록이 모였어! 10, 9, 8... 로켓 카운트다운 발사!',
      introEn: "Hi! I'm Ten! Ten blocks strong! Ten, nine, eight... rocket blast off!",
      chantKo: '열 개의 블록! 로켓 발사 10!',
      chantEn: 'Ten big blocks! Blast off Ten!',
      songTitleKo: '열의 우주 로켓 카운트다운',
      songTitleEn: 'Ten Rocket Countdown',
      cols: 2,
      rows: 5
    }
  };

  function blockRect(x, y, size, fill, stroke, rx, highlight) {
    const r = rx == null ? Math.max(3, Math.round(size * 0.14)) : rx;
    const sw = Math.max(1.8, size * 0.075);
    const hl = highlight ? ' class="nb-block-lit"' : '';
    return (
      `<g${hl}>` +
      `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>` +
      `<rect x="${x + sw * 0.9}" y="${y + sw * 0.8}" width="${size - sw * 1.8}" height="${Math.max(3, size * 0.22)}" rx="${Math.max(2, r * 0.6)}" fill="rgba(255,255,255,0.32)"/>` +
      `</g>`
    );
  }

  function mouthSVG(cx, cy, mood, color, scale) {
    const s = scale || 1;
    const stroke = color || '#2C1A1D';
    if (mood === 'oops') {
      return `<ellipse cx="${cx}" cy="${cy}" rx="${5 * s}" ry="${5.5 * s}" fill="${stroke}"/><ellipse cx="${cx}" cy="${cy + 1.5 * s}" rx="${2.8 * s}" ry="${2 * s}" fill="#FF8FA3"/>`;
    }
    if (mood === 'excited' || mood === 'happy') {
      return (
        `<path d="M ${cx - 8 * s} ${cy - 1 * s} Q ${cx} ${cy + 10 * s} ${cx + 8 * s} ${cy - 1 * s} Z" fill="${stroke}" stroke="${stroke}" stroke-width="${1.4 * s}" stroke-linejoin="round"/>` +
        `<path d="M ${cx - 5 * s} ${cy + 1 * s} Q ${cx} ${cy + 5.5 * s} ${cx + 5 * s} ${cy + 1 * s} Z" fill="#FFFFFF"/>` +
        `<ellipse cx="${cx}" cy="${cy + 4.5 * s}" rx="${3.4 * s}" ry="${1.8 * s}" fill="#FF7B93"/>`
      );
    }
    if (mood === 'talking') {
      return `<ellipse cx="${cx}" cy="${cy + 1 * s}" rx="${6 * s}" ry="${4.5 * s}" fill="${stroke}" class="nb-mouth-talk"/><ellipse cx="${cx}" cy="${cy + 3 * s}" rx="${3.5 * s}" ry="${1.6 * s}" fill="#FF7B93"/>`;
    }
    // idle cheerful smile
    return (
      `<path d="M ${cx - 7 * s} ${cy - 1 * s} Q ${cx} ${cy + 7.5 * s} ${cx + 7 * s} ${cy - 1 * s} Z" fill="${stroke}" stroke="${stroke}" stroke-width="${1.2 * s}" stroke-linejoin="round"/>` +
      `<path d="M ${cx - 4.5 * s} ${cy + 0.5 * s} Q ${cx} ${cy + 3.5 * s} ${cx + 4.5 * s} ${cy + 0.5 * s} Z" fill="#FFFFFF"/>`
    );
  }

  function starPath(cx, cy, outerR, innerR) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = (-Math.PI / 2) + (i * Math.PI / 5);
      const r = i % 2 === 0 ? outerR : innerR;
      pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
    }
    return `M ${pts.join(' L ')} Z`;
  }

  let gradUid = 0;

  function renderNumberling(n, cx, y, color, stroke, rainbowGradId) {
    const isSeven = n === 7;
    const fill = isSeven ? `url(#${rainbowGradId || 'nb-rainbow-grad'})` : (n === 10 ? '#FFFFFF' : color);
    const st = n === 10 ? '#E52521' : (stroke || '#1E293B');
    return (
      `<g class="nb-numberling">` +
      `<text x="${cx}" y="${y}" text-anchor="middle" font-family="'Fredoka','Jua','Nunito',sans-serif" font-weight="900" font-size="24" fill="${fill}" stroke="${st}" stroke-width="3.2" paint-order="stroke">${n}</text>` +
      `</g>`
    );
  }

  /**
   * Render a crisp, adorable official-style SVG for Numberblocks 0 through 10.
   * @param {number} n 0..10
   * @param {object} [opts] { mood, highlightCount, size, showNumberling, silhouette, anim }
   */
  function renderCharacterSVG(n, opts) {
    const o = opts || {};
    const mood = o.mood || 'idle';
    const showNumberling = o.showNumberling !== false;
    const highlightCount = typeof o.highlightCount === 'number' ? o.highlightCount : 0;
    const silhouette = !!o.silhouette;
    const animClass = o.anim ? ` nb-anim-${o.anim}` : '';
    const extraCls = silhouette ? ' nb-silhouette' : '';

    if (n < 0 || n > 10) {
      return renderCompoundNumberblockSVG(n, o);
    }

    const meta = CHARACTER_DATA[n];
    const vw = 180;
    const vh = 220;

    // Special case: Zero (0)
    if (n === 0) {
      const numling = showNumberling ? renderNumberling(0, 90, 44, '#FFFFFF', '#475569') : '';
      return (
        `<svg viewBox="0 0 ${vw} ${vh}" class="nb-char-svg${animClass}${extraCls}" role="img" aria-label="Numberblock 0">` +
        `${numling}` +
        `<g class="nb-body">` +
        // Cute waving arms
        `<path d="M 55 122 Q 32 108 38 88" fill="none" stroke="#64748B" stroke-width="5" stroke-linecap="round"/>` +
        `<circle cx="38" cy="86" r="5" fill="#FFFFFF" stroke="#64748B" stroke-width="2.5"/>` +
        `<path d="M 125 122 Q 148 108 142 88" fill="none" stroke="#64748B" stroke-width="5" stroke-linecap="round"/>` +
        `<circle cx="142" cy="86" r="5" fill="#FFFFFF" stroke="#64748B" stroke-width="2.5"/>` +
        // Legs
        `<path d="M 76 168 L 72 192" stroke="#64748B" stroke-width="5.5" stroke-linecap="round"/>` +
        `<ellipse cx="67" cy="195" rx="9" ry="5" fill="#FFFFFF" stroke="#64748B" stroke-width="2.5"/>` +
        `<path d="M 104 168 L 108 192" stroke="#64748B" stroke-width="5.5" stroke-linecap="round"/>` +
        `<ellipse cx="113" cy="195" rx="9" ry="5" fill="#FFFFFF" stroke="#64748B" stroke-width="2.5"/>` +
        // Ring body (classic Zero!)
        `<ellipse cx="90" cy="122" rx="34" ry="44" fill="#FFFFFF" stroke="#334155" stroke-width="6"/>` +
        `<ellipse cx="90" cy="122" rx="16" ry="26" fill="#E0F2FE" stroke="#334155" stroke-width="4.5"/>` +
        // Cute red smiling mouth at bottom of Zero ring
        `<path d="M 80 153 Q 90 163 100 153" fill="none" stroke="#E52521" stroke-width="4.2" stroke-linecap="round"/>` +
        // Sparkle stars
        `<path d="${starPath(142, 64, 8, 3.5)}" fill="#FAD01E" opacity="0.9"/>` +
        `<path d="${starPath(38, 66, 6, 2.8)}" fill="#38BDF8" opacity="0.9"/>` +
        `</g></svg>`
      );
    }

    // Choose block size & layout cleanly inside 180x220 so every character 1..10 looks balanced & prominent
    const layouts = {
      1:  { cols: 1, rows: 1, size: 68, baseY: 176 },
      2:  { cols: 1, rows: 2, size: 52, baseY: 184 },
      3:  { cols: 1, rows: 3, size: 42, baseY: 188 },
      4:  { cols: 2, rows: 2, size: 46, baseY: 182 },
      5:  { cols: 1, rows: 5, size: 28, baseY: 192 },
      6:  { cols: 2, rows: 3, size: 38, baseY: 186 },
      7:  { cols: 1, rows: 7, size: 21, baseY: 198 },
      8:  { cols: 2, rows: 4, size: 32, baseY: 188 },
      9:  { cols: 3, rows: 3, size: 34, baseY: 184 },
      10: { cols: 2, rows: 5, size: 29, baseY: 190 }
    };

    const L = layouts[n];
    const totalW = L.cols * L.size;
    const totalH = L.rows * L.size;
    const startX = (vw - totalW) / 2;
    const startY = L.baseY - totalH;
    const cx = vw / 2;

    // Build blocks bottom-to-top count index for sparkling counting animation
    let blocksSVG = '';
    const dicePips = {
      1: [[0.5, 0.5]],
      2: [[0.28, 0.28], [0.72, 0.72]],
      3: [[0.28, 0.28], [0.5, 0.5], [0.72, 0.72]],
      4: [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]],
      5: [[0.26, 0.26], [0.74, 0.26], [0.5, 0.5], [0.26, 0.74], [0.74, 0.74]],
      6: [[0.28, 0.24], [0.72, 0.24], [0.28, 0.5], [0.72, 0.5], [0.28, 0.76], [0.72, 0.76]]
    };
    const nineTones = ['#C8CFD8', '#9BA5B4', '#707A8A'];

    let idxFromBottom = 0;
    for (let r = L.rows - 1; r >= 0; r--) {
      for (let c = 0; c < L.cols; c++) {
        idxFromBottom++;
        const bx = startX + c * L.size;
        const by = startY + r * L.size;
        let fill = meta.color;
        let stroke = meta.border;
        if (n === 7) {
          fill = RAINBOW_7[r];
          stroke = 'rgba(0,0,0,0.22)';
        } else if (n === 9) {
          fill = nineTones[(r + c) % 3];
          stroke = '#4B5563';
        }
        const lit = highlightCount > 0 && idxFromBottom <= highlightCount;
        blocksSVG += blockRect(bx, by, L.size, fill, stroke, null, lit);

        // Subtle dice dots on Six's lower/side blocks (skip top face area where eyes sit)
        if (n === 6 && r > 0) {
          const pipCount = idxFromBottom <= 6 ? idxFromBottom : 1;
          const pips = dicePips[pipCount] || [];
          for (const [px, py] of pips) {
            blocksSVG += `<circle cx="${(bx + px * L.size).toFixed(1)}" cy="${(by + py * L.size).toFixed(1)}" r="2.7" fill="#3B1E75" opacity="0.65"/>`;
          }
        }
      }
    }

    // Limbs (arms & legs) customized per character!
    const limbColor = n === 10 ? '#E52521' : (n === 7 ? '#E52521' : meta.border);
    const armY = startY + Math.min(totalH * 0.48, L.size * 1.4);
    const footY = L.baseY + 20;
    let limbsSVG = '';

    if (n === 8) {
      // Octoblock! 8 heroic limbs (4 left, 4 right!)
      for (let k = 0; k < 4; k++) {
        const ly = startY + 18 + k * 27;
        const spread = k % 2 === 0 ? 28 : 22;
        const dy = k < 2 ? -10 : 8;
        limbsSVG += `<path d="M ${startX + 2} ${ly} Q ${startX - spread} ${ly + dy} ${startX - spread - 4} ${ly + dy - 6}" fill="none" stroke="#9C1056" stroke-width="5.5" stroke-linecap="round"/>`;
        limbsSVG += `<circle cx="${startX - spread - 4}" cy="${ly + dy - 6}" r="4.5" fill="#D81B7A"/>`;
        limbsSVG += `<path d="M ${startX + totalW - 2} ${ly} Q ${startX + totalW + spread} ${ly + dy} ${startX + totalW + spread + 4} ${ly + dy - 6}" fill="none" stroke="#9C1056" stroke-width="5.5" stroke-linecap="round"/>`;
        limbsSVG += `<circle cx="${startX + totalW + spread + 4}" cy="${ly + dy - 6}" r="4.5" fill="#D81B7A"/>`;
      }
      // Sturdy boots
      limbsSVG += `<path d="M ${cx - 14} ${L.baseY} L ${cx - 16} ${footY}" stroke="#9C1056" stroke-width="6" stroke-linecap="round"/>`;
      limbsSVG += `<ellipse cx="${cx - 20}" cy="${footY + 2}" rx="10" ry="5.5" fill="#D81B7A"/>`;
      limbsSVG += `<path d="M ${cx + 14} ${L.baseY} L ${cx + 16} ${footY}" stroke="#9C1056" stroke-width="6" stroke-linecap="round"/>`;
      limbsSVG += `<ellipse cx="${cx + 20}" cy="${footY + 2}" rx="10" ry="5.5" fill="#D81B7A"/>`;
    } else {
      // Standard arms
      const leftUp = mood === 'excited' || mood === 'happy' || n === 1 || n === 5 || n === 10;
      const armEndY = leftUp ? armY - 22 : armY + 12;
      limbsSVG += `<path d="M ${startX + 2} ${armY} Q ${startX - 18} ${armY - 4} ${startX - 24} ${armEndY}" fill="none" stroke="${limbColor}" stroke-width="5.5" stroke-linecap="round"/>`;
      limbsSVG += `<path d="M ${startX + totalW - 2} ${armY} Q ${startX + totalW + 18} ${armY - 4} ${startX + totalW + 24} ${leftUp ? armY - 24 : armY + 10}" fill="none" stroke="${limbColor}" stroke-width="5.5" stroke-linecap="round"/>`;

      // Hands / Gloves
      if (n === 5) {
        // Five's signature blue STAR GLOVE on raised right hand!
        limbsSVG += `<circle cx="${startX - 24}" cy="${armEndY}" r="5.5" fill="${meta.color}" stroke="${meta.border}" stroke-width="2"/>`;
        limbsSVG += `<path d="${starPath(startX + totalW + 26, armY - 26, 13, 6.5)}" fill="#1E5BB8" stroke="#0F3D85" stroke-width="2"/>`;
      } else if (n === 10) {
        // Ten's red ROCKET GLOVES!
        limbsSVG += `<path d="${starPath(startX - 25, armEndY, 10, 5.5)}" fill="#E52521" stroke="#991B1B" stroke-width="1.8"/>`;
        limbsSVG += `<path d="${starPath(startX + totalW + 25, armY - 24, 10, 5.5)}" fill="#E52521" stroke="#991B1B" stroke-width="1.8"/>`;
      } else {
        limbsSVG += `<circle cx="${startX - 24}" cy="${armEndY}" r="5" fill="${limbColor}"/>`;
        limbsSVG += `<circle cx="${startX + totalW + 24}" cy="${leftUp ? armY - 24 : armY + 10}" r="5" fill="${limbColor}"/>`;
      }

      // Legs & Shoes
      const legGap = Math.max(12, Math.min(22, totalW * 0.28));
      limbsSVG += `<path d="M ${cx - legGap} ${L.baseY} L ${cx - legGap - 2} ${footY}" stroke="${limbColor}" stroke-width="6" stroke-linecap="round"/>`;
      limbsSVG += `<path d="M ${cx + legGap} ${L.baseY} L ${cx + legGap + 2} ${footY}" stroke="${limbColor}" stroke-width="6" stroke-linecap="round"/>`;

      if (n === 2) {
        // Two's iconic ORANGE DANCING SHOES!
        limbsSVG += `<rect x="${cx - legGap - 16}" y="${footY - 4}" width="18" height="10" rx="5" fill="#F37021" stroke="#9A3412" stroke-width="2"/>`;
        limbsSVG += `<line x1="${cx - legGap - 14}" y1="${footY + 5}" x2="${cx - legGap}" y2="${footY + 5}" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>`;
        limbsSVG += `<rect x="${cx + legGap - 2}" y="${footY - 4}" width="18" height="10" rx="5" fill="#F37021" stroke="#9A3412" stroke-width="2"/>`;
        limbsSVG += `<line x1="${cx + legGap}" y1="${footY + 5}" x2="${cx + legGap + 14}" y2="${footY + 5}" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>`;
      } else if (n === 10) {
        // Ten's red ROCKET BOOTS + flame puffs!
        limbsSVG += `<rect x="${cx - legGap - 14}" y="${footY - 5}" width="16" height="11" rx="4" fill="#E52521" stroke="#991B1B" stroke-width="2"/>`;
        limbsSVG += `<rect x="${cx + legGap - 2}" y="${footY - 5}" width="16" height="11" rx="4" fill="#E52521" stroke="#991B1B" stroke-width="2"/>`;
        if (mood === 'excited' || mood === 'happy') {
          limbsSVG += `<polygon points="${cx - legGap - 10},${footY + 7} ${cx - legGap - 6},${footY + 17} ${cx - legGap - 2},${footY + 7}" fill="#FACC15"/>`;
          limbsSVG += `<polygon points="${cx + legGap + 2},${footY + 7} ${cx + legGap + 6},${footY + 17} ${cx + legGap + 10},${footY + 7}" fill="#FACC15"/>`;
        }
      } else {
        limbsSVG += `<ellipse cx="${cx - legGap - 5}" cy="${footY + 2}" rx="9.5" ry="5" fill="${limbColor}"/>`;
        limbsSVG += `<ellipse cx="${cx + legGap + 5}" cy="${footY + 2}" rx="9.5" ry="5" fill="${limbColor}"/>`;
      }
    }

    // Faces & Signature Accessories (exact per-character identity!)
    let faceSVG = '';
    const topCenterY = startY + L.size * 0.5;

    const rainbowGradId = n === 7 ? `nb-rg-${++gradUid}` : '';
    if (n === 1) {
      // ONE: Iconic single big round eye + happy smile!
      faceSVG += `<circle cx="${cx}" cy="${startY + 26}" r="16" fill="#FFFFFF" stroke="#8C1210" stroke-width="3"/>`;
      faceSVG += `<circle cx="${cx}" cy="${startY + 26}" r="8.2" fill="#1E1B18" class="nb-eye-pupil"/>`;
      faceSVG += `<circle cx="${cx - 3.2}" cy="${startY + 22.5}" r="3.2" fill="#FFFFFF"/>`;
      faceSVG += mouthSVG(cx, startY + 51, mood, '#6E0D0C', 1.15);
    } else if (n === 2) {
      // TWO: Purple round glasses + bright eyes + friendly smile!
      const ey = startY + 22;
      faceSVG += `<circle cx="${cx - 11}" cy="${ey}" r="10.5" fill="#FFFFFF" stroke="#7E3AA8" stroke-width="4.2"/>`;
      faceSVG += `<circle cx="${cx + 11}" cy="${ey}" r="10.5" fill="#FFFFFF" stroke="#7E3AA8" stroke-width="4.2"/>`;
      faceSVG += `<line x1="${cx - 1}" y1="${ey}" x2="${cx + 1}" y2="${ey}" stroke="#7E3AA8" stroke-width="4"/>`;
      faceSVG += `<circle cx="${cx - 10}" cy="${ey}" r="4.5" fill="#1E1B18"/>`;
      faceSVG += `<circle cx="${cx + 10}" cy="${ey}" r="4.5" fill="#1E1B18"/>`;
      faceSVG += `<circle cx="${cx - 11.5}" cy="${ey - 1.8}" r="1.8" fill="#FFFFFF"/>`;
      faceSVG += `<circle cx="${cx + 8.5}" cy="${ey - 1.8}" r="1.8" fill="#FFFFFF"/>`;
      faceSVG += mouthSVG(cx, startY + 41, mood, '#7C2D12', 0.95);
    } else if (n === 3) {
      // THREE: Red jester/crown motif on top, 3 red buttons down her body, theatrical smile!
      faceSVG += `<polygon points="${cx - 16},${startY + 1} ${cx - 13},${startY - 16} ${cx - 5},${startY - 2} ${cx},${startY - 20} ${cx + 5},${startY - 2} ${cx + 13},${startY - 16} ${cx + 16},${startY + 1}" fill="#E52521" stroke="#991B1B" stroke-width="2" stroke-linejoin="round"/>`;
      faceSVG += `<circle cx="${cx - 13}" cy="${startY - 17}" r="3.5" fill="#E52521"/>`;
      faceSVG += `<circle cx="${cx}" cy="${startY - 21}" r="3.8" fill="#E52521"/>`;
      faceSVG += `<circle cx="${cx + 13}" cy="${startY - 17}" r="3.5" fill="#E52521"/>`;
      const ey = startY + 18;
      faceSVG += `<ellipse cx="${cx - 9}" cy="${ey}" rx="6.5" ry="7.5" fill="#FFFFFF" stroke="#B91C1C" stroke-width="2.2"/>`;
      faceSVG += `<ellipse cx="${cx + 9}" cy="${ey}" rx="6.5" ry="7.5" fill="#FFFFFF" stroke="#B91C1C" stroke-width="2.2"/>`;
      faceSVG += `<circle cx="${cx - 8.5}" cy="${ey}" r="3.6" fill="#1E1B18"/>`;
      faceSVG += `<circle cx="${cx + 8.5}" cy="${ey}" r="3.6" fill="#1E1B18"/>`;
      faceSVG += `<circle cx="${cx - 10}" cy="${ey - 2}" r="1.4" fill="#FFFFFF"/>`;
      faceSVG += `<circle cx="${cx + 7}" cy="${ey - 2}" r="1.4" fill="#FFFFFF"/>`;
      faceSVG += mouthSVG(cx, startY + 33, mood, '#991B1B', 0.9);
      // 3 Red buttons on middle & bottom blocks
      faceSVG += `<circle cx="${cx}" cy="${startY + L.size + 14}" r="4.6" fill="#E52521" stroke="#991B1B" stroke-width="1.5"/>`;
      faceSVG += `<circle cx="${cx}" cy="${startY + L.size + 30}" r="4.6" fill="#E52521" stroke="#991B1B" stroke-width="1.5"/>`;
      faceSVG += `<circle cx="${cx}" cy="${startY + L.size * 2 + 18}" r="4.6" fill="#E52521" stroke="#991B1B" stroke-width="1.5"/>`;
    } else if (n === 4) {
      // FOUR: Sturdy square dark-green rectangular eyebrows & big friendly eyes!
      const ey = startY + 26;
      faceSVG += `<rect x="${cx - 24}" y="${ey - 16}" width="18" height="6.5" rx="2" fill="#1B5E20"/>`;
      faceSVG += `<rect x="${cx + 6}" y="${ey - 16}" width="18" height="6.5" rx="2" fill="#1B5E20"/>`;
      faceSVG += `<rect x="${cx - 22}" y="${ey - 7}" width="15" height="15" rx="4" fill="#FFFFFF" stroke="#1B5E20" stroke-width="2.4"/>`;
      faceSVG += `<rect x="${cx + 7}" y="${ey - 7}" width="15" height="15" rx="4" fill="#FFFFFF" stroke="#1B5E20" stroke-width="2.4"/>`;
      faceSVG += `<circle cx="${cx - 14}" cy="${ey + 0.5}" r="4.5" fill="#1E1B18"/>`;
      faceSVG += `<circle cx="${cx + 14}" cy="${ey + 0.5}" r="4.5" fill="#1E1B18"/>`;
      faceSVG += `<circle cx="${cx - 15.8}" cy="${ey - 1.5}" r="1.8" fill="#FFFFFF"/>`;
      faceSVG += `<circle cx="${cx + 12.2}" cy="${ey - 1.5}" r="1.8" fill="#FFFFFF"/>`;
      faceSVG += mouthSVG(cx, startY + 55, mood, '#14532D', 1.15);
    } else if (n === 5) {
      // FIVE: Blue 5-point STAR around left eye + bright star smile!
      const ey = startY + 15;
      faceSVG += `<path d="${starPath(cx - 8, ey, 11.5, 5.8)}" fill="#1E5BB8"/>`;
      faceSVG += `<circle cx="${cx - 8}" cy="${ey}" r="5.2" fill="#FFFFFF"/>`;
      faceSVG += `<circle cx="${cx - 8}" cy="${ey}" r="2.8" fill="#1E1B18"/>`;
      faceSVG += `<circle cx="${cx + 8}" cy="${ey}" r="5.8" fill="#FFFFFF" stroke="#1E5BB8" stroke-width="2"/>`;
      faceSVG += `<circle cx="${cx + 8}" cy="${ey}" r="2.8" fill="#1E1B18"/>`;
      faceSVG += `<circle cx="${cx - 9}" cy="${ey - 1.2}" r="1.1" fill="#FFFFFF"/>`;
      faceSVG += `<circle cx="${cx + 7}" cy="${ey - 1.2}" r="1.1" fill="#FFFFFF"/>`;
      faceSVG += mouthSVG(cx, startY + 36, mood, '#0C4A6E', 0.88);
    } else if (n === 6) {
      // SIX: Glamorous purple eyes with lashes + playful smile!
      const ey = startY + 21;
      faceSVG += `<line x1="${cx - 21}" y1="${ey - 9}" x2="${cx - 25}" y2="${ey - 13}" stroke="#3B1E75" stroke-width="2.4" stroke-linecap="round"/>`;
      faceSVG += `<line x1="${cx + 21}" y1="${ey - 9}" x2="${cx + 25}" y2="${ey - 13}" stroke="#3B1E75" stroke-width="2.4" stroke-linecap="round"/>`;
      faceSVG += `<ellipse cx="${cx - 13}" cy="${ey}" rx="8.5" ry="9.5" fill="#FFFFFF" stroke="#3B1E75" stroke-width="2.4"/>`;
      faceSVG += `<ellipse cx="${cx + 13}" cy="${ey}" rx="8.5" ry="9.5" fill="#FFFFFF" stroke="#3B1E75" stroke-width="2.4"/>`;
      faceSVG += `<circle cx="${cx - 12.5}" cy="${ey}" r="4.5" fill="#3B1E75"/>`;
      faceSVG += `<circle cx="${cx + 12.5}" cy="${ey}" r="4.5" fill="#3B1E75"/>`;
      faceSVG += `<circle cx="${cx - 14}" cy="${ey - 2}" r="1.8" fill="#FFFFFF"/>`;
      faceSVG += `<circle cx="${cx + 11}" cy="${ey - 2}" r="1.8" fill="#FFFFFF"/>`;
      faceSVG += mouthSVG(cx, startY + 46, mood, '#3B1E75', 1.0);
    } else if (n === 7) {
      // SEVEN: Rainbow hair tuft + lucky sparkles + cute face on top violet/indigo blocks!
      faceSVG += `<path d="M ${cx - 8} ${startY + 2} Q ${cx - 2} ${startY - 11} ${cx + 9} ${startY - 5} Q ${cx + 4} ${startY - 1} ${cx + 8} ${startY + 2} Z" fill="url(#${rainbowGradId})" stroke="#6D28D9" stroke-width="1.5"/>`;
      const ey = startY + 11.5;
      faceSVG += `<circle cx="${cx - 6.5}" cy="${ey}" r="5.2" fill="#FFFFFF" stroke="#4C1D95" stroke-width="1.8"/>`;
      faceSVG += `<circle cx="${cx + 6.5}" cy="${ey}" r="5.2" fill="#FFFFFF" stroke="#4C1D95" stroke-width="1.8"/>`;
      faceSVG += `<circle cx="${cx - 6}" cy="${ey}" r="2.6" fill="#1E1B18"/>`;
      faceSVG += `<circle cx="${cx + 6}" cy="${ey}" r="2.6" fill="#1E1B18"/>`;
      faceSVG += `<circle cx="${cx - 7}" cy="${ey - 1}" r="1" fill="#FFFFFF"/>`;
      faceSVG += `<circle cx="${cx + 5}" cy="${ey - 1}" r="1" fill="#FFFFFF"/>`;
      faceSVG += mouthSVG(cx, startY + 29, mood, '#312E81', 0.8);
      // Lucky gold sparkles around Seven
      faceSVG += `<path d="${starPath(startX - 18, startY + 14, 7, 3)}" fill="#FAD01E"/>`;
      faceSVG += `<path d="${starPath(startX + totalW + 18, startY + 30, 8, 3.5)}" fill="#FAD01E"/>`;
    } else if (n === 8) {
      // EIGHT: Iconic OCTOBLOCK superhero mask!
      const ey = startY + 20;
      faceSVG += `<path d="M ${startX + 4} ${ey - 9} Q ${cx} ${ey - 2} ${startX + totalW - 4} ${ey - 9} L ${startX + totalW - 2} ${ey + 8} Q ${cx} ${ey + 3} ${startX + 2} ${ey + 8} Z" fill="#880E4F" stroke="#560027" stroke-width="2"/>`;
      faceSVG += `<ellipse cx="${cx - 13}" cy="${ey}" rx="7" ry="6" fill="#FFFFFF"/>`;
      faceSVG += `<ellipse cx="${cx + 13}" cy="${ey}" rx="7" ry="6" fill="#FFFFFF"/>`;
      faceSVG += `<circle cx="${cx - 12.5}" cy="${ey}" r="3.4" fill="#1E1B18"/>`;
      faceSVG += `<circle cx="${cx + 12.5}" cy="${ey}" r="3.4" fill="#1E1B18"/>`;
      faceSVG += `<circle cx="${cx - 13.8}" cy="${ey - 1.5}" r="1.4" fill="#FFFFFF"/>`;
      faceSVG += `<circle cx="${cx + 11.2}" cy="${ey - 1.5}" r="1.4" fill="#FFFFFF"/>`;
      faceSVG += mouthSVG(cx, startY + 42, mood, '#560027', 1.0);
    } else if (n === 9) {
      // NINE: 3-tone grey sturdy square eyebrows & gentle eyes!
      const ey = startY + 24;
      faceSVG += `<rect x="${cx - 27}" y="${ey - 14}" width="20" height="6" rx="2" fill="#374151"/>`;
      faceSVG += `<rect x="${cx + 7}" y="${ey - 14}" width="20" height="6" rx="2" fill="#374151"/>`;
      faceSVG += `<circle cx="${cx - 16}" cy="${ey + 1}" r="8.5" fill="#FFFFFF" stroke="#374151" stroke-width="2.4"/>`;
      faceSVG += `<circle cx="${cx + 16}" cy="${ey + 1}" r="8.5" fill="#FFFFFF" stroke="#374151" stroke-width="2.4"/>`;
      faceSVG += `<circle cx="${cx - 15.5}" cy="${ey + 1}" r="4.2" fill="#1F2937"/>`;
      faceSVG += `<circle cx="${cx + 15.5}" cy="${ey + 1}" r="4.2" fill="#1F2937"/>`;
      faceSVG += `<circle cx="${cx - 17}" cy="${ey - 1}" r="1.6" fill="#FFFFFF"/>`;
      faceSVG += `<circle cx="${cx + 14}" cy="${ey - 1}" r="1.6" fill="#FFFFFF"/>`;
      faceSVG += mouthSVG(cx, startY + 52, mood, '#374151', 1.1);
    } else if (n === 10) {
      // TEN: Iconic RED STAR EYES!
      const ey = startY + 20;
      faceSVG += `<path d="${starPath(cx - 13, ey, 11.5, 5.5)}" fill="#E52521"/>`;
      faceSVG += `<path d="${starPath(cx + 13, ey, 11.5, 5.5)}" fill="#E52521"/>`;
      faceSVG += `<circle cx="${cx - 13}" cy="${ey}" r="4.8" fill="#FFFFFF"/>`;
      faceSVG += `<circle cx="${cx + 13}" cy="${ey}" r="4.8" fill="#FFFFFF"/>`;
      faceSVG += `<circle cx="${cx - 13}" cy="${ey}" r="2.6" fill="#1E1B18"/>`;
      faceSVG += `<circle cx="${cx + 13}" cy="${ey}" r="2.6" fill="#1E1B18"/>`;
      faceSVG += `<circle cx="${cx - 14}" cy="${ey - 1.2}" r="1.1" fill="#FFFFFF"/>`;
      faceSVG += `<circle cx="${cx + 12}" cy="${ey - 1.2}" r="1.1" fill="#FFFFFF"/>`;
      faceSVG += mouthSVG(cx, startY + 44, mood, '#B91C1C', 0.95);
    }

    const numlingY = Math.max(24, startY - (n === 3 ? 28 : (n === 7 ? 24 : 12)));
    const numling = showNumberling ? renderNumberling(n, cx, numlingY, meta.color, meta.border, rainbowGradId) : '';
    const defsSVG = n === 7
      ? `<defs><linearGradient id="${rainbowGradId}" x1="0" y1="0" x2="1" y2="0">` +
        `<stop offset="0%" stop-color="#E52521"/><stop offset="20%" stop-color="#F37021"/>` +
        `<stop offset="40%" stop-color="#FAD01E"/><stop offset="60%" stop-color="#4CB944"/>` +
        `<stop offset="80%" stop-color="#2EBCE8"/><stop offset="100%" stop-color="#9B51E0"/>` +
        `</linearGradient></defs>`
      : '';

    return (
      `<svg viewBox="0 0 ${vw} ${vh}" class="nb-char-svg${animClass}${extraCls}" role="img" aria-label="Numberblock ${n}">` +
      `${defsSVG}` +
      `${numling}` +
      `<g class="nb-body">${limbsSVG}${blocksSVG}${faceSVG}</g>` +
      `</svg>`
    );
  }

  /**
   * Compound Numberblocks renderer for 11..100 (Tens in white/red + Ones in official color!)
   */
  function renderCompoundNumberblockSVG(n, opts) {
    const val = Math.max(0, Math.min(100, Math.round(Number(n) || 0)));
    if (val <= 10) return renderCharacterSVG(val, opts);

    const tens = Math.floor(val / 10);
    const ones = val % 10;
    const vw = 240;
    const vh = 200;
    const unit = tens >= 5 ? 16 : 20;
    const tenW = unit * 2;
    const tenH = unit * 5;
    const gap = 5;
    const onesCols = ones === 0 ? 0 : (ones === 4 || ones === 6 || ones === 8 ? 2 : (ones === 9 ? 3 : 1));
    const onesRows = ones === 0 ? 0 : Math.ceil(ones / onesCols);
    const onesW = onesCols * unit;
    const totalW = tens * tenW + Math.max(0, tens - 1) * gap + (ones > 0 ? gap * 1.5 + onesW : 0);
    const startX = (vw - totalW) / 2;
    const baseY = 172;

    let svg = '';
    let curX = startX;
    for (let t = 0; t < tens; t++) {
      const sy = baseY - tenH;
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 2; c++) {
          svg += blockRect(curX + c * unit, sy + r * unit, unit, '#FFFFFF', '#E52521', 3, false);
        }
      }
      // Cute red star eyes on first ten-block
      if (t === 0) {
        const ey = sy + unit * 0.9;
        const mcx = curX + tenW / 2;
        svg += `<path d="${starPath(mcx - 7, ey, 6, 3)}" fill="#E52521"/>`;
        svg += `<path d="${starPath(mcx + 7, ey, 6, 3)}" fill="#E52521"/>`;
        svg += `<circle cx="${mcx - 7}" cy="${ey}" r="2.4" fill="#FFFFFF"/><circle cx="${mcx - 7}" cy="${ey}" r="1.2" fill="#1E1B18"/>`;
        svg += `<circle cx="${mcx + 7}" cy="${ey}" r="2.4" fill="#FFFFFF"/><circle cx="${mcx + 7}" cy="${ey}" r="1.2" fill="#1E1B18"/>`;
        svg += mouthSVG(mcx, ey + 15, 'happy', '#B91C1C', 0.65);
      }
      curX += tenW + gap;
    }

    if (ones > 0) {
      curX += gap * 0.5;
      const om = CHARACTER_DATA[ones];
      const oStartY = baseY - onesRows * unit;
      let placed = 0;
      for (let r = onesRows - 1; r >= 0; r--) {
        for (let c = 0; c < onesCols; c++) {
          if (placed >= ones) break;
          placed++;
          const fill = ones === 7 ? RAINBOW_7[Math.min(6, r)] : om.color;
          svg += blockRect(curX + c * unit, oStartY + r * unit, unit, fill, om.border, 3, false);
        }
      }
      // Cute mini eyes on ones group
      const ocx = curX + onesW / 2;
      const oey = oStartY + unit * 0.55;
      if (ones === 1) {
        svg += `<circle cx="${ocx}" cy="${oey}" r="5" fill="#FFFFFF" stroke="#8C1210" stroke-width="1.5"/><circle cx="${ocx}" cy="${oey}" r="2.4" fill="#1E1B18"/>`;
      } else {
        svg += `<circle cx="${ocx - 4.5}" cy="${oey}" r="3.6" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.2"/><circle cx="${ocx - 4.5}" cy="${oey}" r="1.8" fill="#1E1B18"/>`;
        svg += `<circle cx="${ocx + 4.5}" cy="${oey}" r="3.6" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.2"/><circle cx="${ocx + 4.5}" cy="${oey}" r="1.8" fill="#1E1B18"/>`;
      }
    }

    const numling = renderNumberling(val, vw / 2, 34, '#E52521', '#1E293B');
    return (
      `<svg viewBox="0 0 ${vw} ${vh}" class="nb-char-svg nb-anim-pop" role="img" aria-label="Numberblock ${val}">` +
      `${numling}<g class="nb-body">${svg}</g></svg>`
    );
  }

  /**
   * Multiplication Array visualizer: e.g., a x b = b groups of a-blocks!
   */
  function renderArrayBlockSVG(a, b) {
    const meta = CHARACTER_DATA[Math.min(10, Math.max(1, a))] || CHARACTER_DATA[3];
    const vw = 240;
    const vh = 170;
    const maxCols = Math.max(1, b);
    const maxRows = Math.max(1, a);
    const gap = 4;
    const cell = Math.min(24, Math.floor((vw - 24 - (maxCols - 1) * gap) / maxCols), Math.floor((vh - 36) / maxRows));
    const totalW = maxCols * cell + (maxCols - 1) * gap;
    const totalH = maxRows * cell;
    const sx = (vw - totalW) / 2;
    const sy = (vh - totalH) / 2 + 8;

    let rects = '';
    for (let g = 0; g < maxCols; g++) {
      const gx = sx + g * (cell + gap);
      for (let r = 0; r < maxRows; r++) {
        const fill = a === 7 ? RAINBOW_7[r % 7] : meta.color;
        rects += blockRect(gx, sy + r * cell, cell, fill, meta.border, 3, false);
      }
      // Tiny cute eyes on top block of each group!
      if (cell >= 13) {
        const ey = sy + cell * 0.48;
        const gcx = gx + cell / 2;
        if (a === 1) {
          rects += `<circle cx="${gcx}" cy="${ey}" r="${cell * 0.24}" fill="#FFFFFF"/><circle cx="${gcx}" cy="${ey}" r="${cell * 0.12}" fill="#1E1B18"/>`;
        } else {
          rects += `<circle cx="${gcx - cell * 0.18}" cy="${ey}" r="${cell * 0.16}" fill="#FFFFFF"/><circle cx="${gcx - cell * 0.18}" cy="${ey}" r="${cell * 0.08}" fill="#1E1B18"/>`;
          rects += `<circle cx="${gcx + cell * 0.18}" cy="${ey}" r="${cell * 0.16}" fill="#FFFFFF"/><circle cx="${gcx + cell * 0.18}" cy="${ey}" r="${cell * 0.08}" fill="#1E1B18"/>`;
        }
      }
    }
    return `<svg viewBox="0 0 ${vw} ${vh}" class="nb-array-svg" role="img" aria-label="${a} times ${b}">${rects}</svg>`;
  }

  /**
   * Big Tum (빅텀) cute friendly monster-robot for Sequence Quiz!
   */
  function renderBigTumSVG(mood) {
    const m = mood || 'idle';
    return (
      `<svg viewBox="0 0 140 140" class="nb-buddy-svg" role="img" aria-label="Big Tum">` +
      // Ears/horns
      `<rect x="26" y="18" width="16" height="22" rx="6" fill="#93C5FD" stroke="#3B82F6" stroke-width="3"/>` +
      `<rect x="98" y="18" width="16" height="22" rx="6" fill="#93C5FD" stroke="#3B82F6" stroke-width="3"/>` +
      // Chunky pale-blue body
      `<rect x="22" y="28" width="96" height="92" rx="22" fill="#BFDBFE" stroke="#2563EB" stroke-width="4"/>` +
      `<rect x="30" y="34" width="80" height="16" rx="8" fill="rgba(255,255,255,0.45)"/>` +
      // Big oval eyes
      `<ellipse cx="52" cy="60" rx="11" ry="13" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="3"/>` +
      `<ellipse cx="88" cy="60" rx="11" ry="13" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="3"/>` +
      `<circle cx="53" cy="60" r="5" fill="#1E293B"/><circle cx="87" cy="60" r="5" fill="#1E293B"/>` +
      `<circle cx="51" cy="57" r="2" fill="#FFFFFF"/><circle cx="85" cy="57" r="2" fill="#FFFFFF"/>` +
      // Iconic Big Tum wide tummy/mouth with square teeth!
      `<rect x="42" y="82" width="56" height="${m === 'excited' ? 28 : 22}" rx="10" fill="#1E293B"/>` +
      `<rect x="48" y="82" width="10" height="7" rx="1" fill="#FFFFFF"/>` +
      `<rect x="65" y="82" width="10" height="7" rx="1" fill="#FFFFFF"/>` +
      `<rect x="82" y="82" width="10" height="7" rx="1" fill="#FFFFFF"/>` +
      `<ellipse cx="70" cy="100" rx="14" ry="5" fill="#FB7185"/>` +
      `</svg>`
    );
  }

  /**
   * Blockzee (블록지) comparison monster (<, >, =)!
   */
  function renderBlockzeeSVG(sign) {
    const s = sign || '>';
    let mouth = '';
    if (s === '<') {
      mouth = `<polyline points="88,62 52,80 88,98" fill="none" stroke="#14532D" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else if (s === '>') {
      mouth = `<polyline points="52,62 88,80 52,98" fill="none" stroke="#14532D" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else {
      mouth = `<line x1="48" y1="72" x2="92" y2="72" stroke="#14532D" stroke-width="9" stroke-linecap="round"/>` +
              `<line x1="48" y1="90" x2="92" y2="90" stroke="#14532D" stroke-width="9" stroke-linecap="round"/>`;
    }
    return (
      `<svg viewBox="0 0 140 130" class="nb-buddy-svg" role="img" aria-label="Blockzee ${s}">` +
      // Orange fluffy spikes on head
      `<polygon points="36,34 48,14 60,32 70,12 80,32 92,14 104,34" fill="#F97316" stroke="#C2410C" stroke-width="3" stroke-linejoin="round"/>` +
      // Green Blockzee face
      `<rect x="20" y="28" width="100" height="86" rx="22" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>` +
      // Googly eyes
      `<circle cx="50" cy="48" r="10" fill="#FFFFFF" stroke="#14532D" stroke-width="2.5"/>` +
      `<circle cx="90" cy="48" r="10" fill="#FFFFFF" stroke="#14532D" stroke-width="2.5"/>` +
      `<circle cx="51" cy="48" r="4.5" fill="#1E293B"/>` +
      `<circle cx="89" cy="48" r="4.5" fill="#1E293B"/>` +
      `<circle cx="49" cy="46" r="1.8" fill="#FFFFFF"/>` +
      `<circle cx="87" cy="46" r="1.8" fill="#FFFFFF"/>` +
      // Signature < > = mouth!
      `${mouth}` +
      `</svg>`
    );
  }

  /**
   * Compact authentic keyboard key-cap face icons (matching real XOPLAY laptop keypad!)
   */
  function renderKeyFaceSVG(n) {
    if (n === 0) {
      return (
        `<svg viewBox="0 0 48 36" class="key-face-svg" aria-hidden="true">` +
        `<ellipse cx="24" cy="14" rx="8" ry="11" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.8"/>` +
        `<ellipse cx="24" cy="14" rx="3.8" ry="6.4" fill="#E2E8F0" stroke="#1E293B" stroke-width="1.8"/>` +
        `<path d="M 18 29 Q 24 34 30 29" fill="none" stroke="#E52521" stroke-width="2.8" stroke-linecap="round"/>` +
        `</svg>`
      );
    }
    const meta = CHARACTER_DATA[n];
    if (!meta) return '';
    const rainbowGradId = n === 7 ? `nb-rg-${++gradUid}` : '';
    if (n === 1) {
      return (
        `<svg viewBox="0 0 48 34" class="key-face-svg" aria-hidden="true">` +
        `<rect x="4" y="2" width="40" height="30" rx="6" fill="#E52521" stroke="#A91512" stroke-width="2"/>` +
        `<circle cx="24" cy="14" r="8" fill="#FFFFFF" stroke="#7F1D1D" stroke-width="1.6"/>` +
        `<circle cx="24" cy="14" r="4" fill="#111827"/>` +
        `<circle cx="22.5" cy="12.5" r="1.5" fill="#FFFFFF"/>` +
        `<path d="M 18 25 Q 24 30 30 25" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>` +
        `</svg>`
      );
    }
    if (n === 2) {
      return (
        `<svg viewBox="0 0 48 34" class="key-face-svg" aria-hidden="true">` +
        `<rect x="4" y="2" width="40" height="30" rx="6" fill="#F37021" stroke="#B84B0B" stroke-width="2"/>` +
        `<circle cx="17" cy="14" r="6.5" fill="#FFFFFF" stroke="#7E3AA8" stroke-width="3"/>` +
        `<circle cx="31" cy="14" r="6.5" fill="#FFFFFF" stroke="#7E3AA8" stroke-width="3"/>` +
        `<circle cx="17.5" cy="14" r="2.8" fill="#111827"/><circle cx="30.5" cy="14" r="2.8" fill="#111827"/>` +
        `<path d="M 19 25 Q 24 29 29 25" fill="none" stroke="#7C2D12" stroke-width="2.2" stroke-linecap="round"/>` +
        `</svg>`
      );
    }
    if (n === 3) {
      return (
        `<svg viewBox="0 0 48 34" class="key-face-svg" aria-hidden="true">` +
        `<rect x="4" y="4" width="40" height="28" rx="6" fill="#FAD01E" stroke="#C49200" stroke-width="2"/>` +
        `<polygon points="14,5 17,0 21,5 24,0 27,5 31,0 34,5" fill="#E52521"/>` +
        `<circle cx="18" cy="16" r="4.5" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.5"/><circle cx="18" cy="16" r="2.2" fill="#111827"/>` +
        `<circle cx="30" cy="16" r="4.5" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.5"/><circle cx="30" cy="16" r="2.2" fill="#111827"/>` +
        `<path d="M 18 25 Q 24 30 30 25" fill="#E52521"/>` +
        `</svg>`
      );
    }
    if (n === 4) {
      return (
        `<svg viewBox="0 0 48 34" class="key-face-svg" aria-hidden="true">` +
        `<rect x="4" y="2" width="40" height="30" rx="6" fill="#4CB944" stroke="#2B7D25" stroke-width="2"/>` +
        `<rect x="11" y="7" width="10" height="3.5" rx="1" fill="#14532D"/>` +
        `<rect x="27" y="7" width="10" height="3.5" rx="1" fill="#14532D"/>` +
        `<rect x="12" y="12" width="8" height="8" rx="2" fill="#FFFFFF"/><circle cx="16" cy="16" r="2.4" fill="#111827"/>` +
        `<rect x="28" y="12" width="8" height="8" rx="2" fill="#FFFFFF"/><circle cx="32" cy="16" r="2.4" fill="#111827"/>` +
        `<path d="M 18 25 Q 24 29 30 25" fill="none" stroke="#14532D" stroke-width="2.2" stroke-linecap="round"/>` +
        `</svg>`
      );
    }
    if (n === 5) {
      return (
        `<svg viewBox="0 0 48 34" class="key-face-svg" aria-hidden="true">` +
        `<rect x="4" y="2" width="40" height="30" rx="6" fill="#2EBCE8" stroke="#0B83AB" stroke-width="2"/>` +
        `<path d="${starPath(17, 15, 7.5, 3.6)}" fill="#1E5BB8"/>` +
        `<circle cx="17" cy="15" r="3.4" fill="#FFFFFF"/><circle cx="17" cy="15" r="1.8" fill="#111827"/>` +
        `<circle cx="31" cy="15" r="4.5" fill="#FFFFFF" stroke="#1E5BB8" stroke-width="1.5"/><circle cx="31" cy="15" r="2.1" fill="#111827"/>` +
        `<path d="M 18 25 Q 24 29 30 25" fill="none" stroke="#0C4A6E" stroke-width="2.2" stroke-linecap="round"/>` +
        `</svg>`
      );
    }
    if (n === 6) {
      return (
        `<svg viewBox="0 0 48 34" class="key-face-svg" aria-hidden="true">` +
        `<rect x="4" y="2" width="40" height="30" rx="6" fill="#6C4AB6" stroke="#442685" stroke-width="2"/>` +
        `<circle cx="18" cy="14" r="5" fill="#FFFFFF" stroke="#3B1E75" stroke-width="1.5"/><circle cx="18" cy="14" r="2.4" fill="#3B1E75"/>` +
        `<circle cx="30" cy="14" r="5" fill="#FFFFFF" stroke="#3B1E75" stroke-width="1.5"/><circle cx="30" cy="14" r="2.4" fill="#3B1E75"/>` +
        `<circle cx="10" cy="25" r="2" fill="#E9D5FF"/><circle cx="38" cy="25" r="2" fill="#E9D5FF"/>` +
        `<path d="M 18 24 Q 24 29 30 24" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round"/>` +
        `</svg>`
      );
    }
    if (n === 7) {
      return (
        `<svg viewBox="0 0 48 34" class="key-face-svg" aria-hidden="true">` +
        `<defs><linearGradient id="k7r" x1="0" y1="0" x2="1" y2="0">` +
        `<stop offset="0%" stop-color="#E52521"/><stop offset="20%" stop-color="#F37021"/><stop offset="40%" stop-color="#FAD01E"/>` +
        `<stop offset="60%" stop-color="#4CB944"/><stop offset="80%" stop-color="#2EBCE8"/><stop offset="100%" stop-color="#9B51E0"/>` +
        `</linearGradient></defs>` +
        `<rect x="4" y="2" width="40" height="30" rx="6" fill="url(#k7r)" stroke="#6D28D9" stroke-width="2"/>` +
        `<circle cx="18" cy="14" r="4.6" fill="#FFFFFF"/><circle cx="18" cy="14" r="2.2" fill="#111827"/>` +
        `<circle cx="30" cy="14" r="4.6" fill="#FFFFFF"/><circle cx="30" cy="14" r="2.2" fill="#111827"/>` +
        `<path d="M 18 24 Q 24 29 30 24" fill="none" stroke="#1E1B4B" stroke-width="2.2" stroke-linecap="round"/>` +
        `</svg>`
      );
    }
    if (n === 8) {
      return (
        `<svg viewBox="0 0 48 34" class="key-face-svg" aria-hidden="true">` +
        `<rect x="4" y="2" width="40" height="30" rx="6" fill="#D81B7A" stroke="#8E104E" stroke-width="2"/>` +
        `<rect x="8" y="8" width="32" height="12" rx="5" fill="#7A0D45"/>` +
        `<circle cx="17" cy="14" r="4" fill="#FFFFFF"/><circle cx="17" cy="14" r="2" fill="#111827"/>` +
        `<circle cx="31" cy="14" r="4" fill="#FFFFFF"/><circle cx="31" cy="14" r="2" fill="#111827"/>` +
        `<path d="M 18 25 Q 24 29 30 25" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round"/>` +
        `</svg>`
      );
    }
    if (n === 9) {
      return (
        `<svg viewBox="0 0 48 34" class="key-face-svg" aria-hidden="true">` +
        `<rect x="4" y="2" width="40" height="30" rx="6" fill="#9AA4B2" stroke="#4B5563" stroke-width="2"/>` +
        `<rect x="11" y="7" width="10" height="3.2" rx="1" fill="#374151"/>` +
        `<rect x="27" y="7" width="10" height="3.2" rx="1" fill="#374151"/>` +
        `<circle cx="17" cy="16" r="4.6" fill="#FFFFFF" stroke="#374151" stroke-width="1.3"/><circle cx="17" cy="16" r="2.2" fill="#111827"/>` +
        `<circle cx="31" cy="16" r="4.6" fill="#FFFFFF" stroke="#374151" stroke-width="1.3"/><circle cx="31" cy="16" r="2.2" fill="#111827"/>` +
        `<path d="M 18 25 Q 24 29 30 25" fill="none" stroke="#374151" stroke-width="2.2" stroke-linecap="round"/>` +
        `</svg>`
      );
    }
    return '';
  }

  /**
   * Iconic colorful NumberBLOCKS logo SVG (matching TVC & laptop bezel!)
   */
  function renderLogoSVG(compact) {
    const cls = compact ? 'nb-logo-svg nb-logo-compact' : 'nb-logo-svg';
    return (
      `<svg viewBox="0 0 180 56" class="${cls}" aria-label="Numberblocks">` +
      `<g font-family="'Fredoka','Jua','Nunito',sans-serif" font-weight="900" font-size="25" stroke="#FFFFFF" stroke-width="4" paint-order="stroke">` +
      `<text x="20" y="24" fill="#E52521">N</text>` +
      `<text x="41" y="23" fill="#F37021">u</text>` +
      `<text x="60" y="22" fill="#FAD01E">m</text>` +
      `<text x="86" y="23" fill="#4CB944">b</text>` +
      `<text x="106" y="24" fill="#2EBCE8">e</text>` +
      `<text x="125" y="25" fill="#6C4AB6">r</text>` +
      `</g>` +
      `<g transform="translate(14,29)">` +
      `<rect x="0" y="0" width="22" height="20" rx="4" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2"/>` +
      `<text x="11" y="15" text-anchor="middle" fill="#FFFFFF" font-family="'Fredoka',sans-serif" font-weight="900" font-size="14">B</text>` +
      `<rect x="24" y="0" width="22" height="20" rx="4" fill="#2563EB" stroke="#FFFFFF" stroke-width="2"/>` +
      `<text x="35" y="15" text-anchor="middle" fill="#FFFFFF" font-family="'Fredoka',sans-serif" font-weight="900" font-size="14">L</text>` +
      `<rect x="48" y="-3" width="24" height="24" rx="5" fill="#E52521" stroke="#FFFFFF" stroke-width="2"/>` +
      `<circle cx="60" cy="8" r="5.5" fill="#FFFFFF"/><circle cx="60" cy="8" r="2.8" fill="#111827"/>` +
      `<rect x="74" y="0" width="22" height="20" rx="4" fill="#2563EB" stroke="#FFFFFF" stroke-width="2"/>` +
      `<text x="85" y="15" text-anchor="middle" fill="#FFFFFF" font-family="'Fredoka',sans-serif" font-weight="900" font-size="14">C</text>` +
      `<rect x="98" y="0" width="22" height="20" rx="4" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2"/>` +
      `<text x="109" y="15" text-anchor="middle" fill="#FFFFFF" font-family="'Fredoka',sans-serif" font-weight="900" font-size="14">K</text>` +
      `<rect x="122" y="0" width="22" height="20" rx="4" fill="#2563EB" stroke="#FFFFFF" stroke-width="2"/>` +
      `<text x="133" y="15" text-anchor="middle" fill="#FFFFFF" font-family="'Fredoka',sans-serif" font-weight="900" font-size="14">S</text>` +
      `</g></svg>`
    );
  }

  const api = {
    CHARACTER_DATA,
    RAINBOW_7,
    renderCharacterSVG,
    renderCompoundNumberblockSVG,
    renderArrayBlockSVG,
    renderBigTumSVG,
    renderBlockzeeSVG,
    renderKeyFaceSVG,
    renderLogoSVG
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.NBCharacters = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
