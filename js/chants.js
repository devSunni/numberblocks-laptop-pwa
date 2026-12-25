/* Numberblocks Smart Mini Laptop PWA — Bilingual Rhythm Chant Catalog & Helpers */
(function (root) {
  'use strict';

  const KO_SINO_DIGIT = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const BATCHIM_DIGITS = new Set([0, 1, 3, 6, 7, 8]);

  function hasKoBatchim(num) {
    const n = Math.abs(Math.round(Number(num) || 0));
    return BATCHIM_DIGITS.has(n % 10);
  }

  function toKoSino(num) {
    const n = Math.max(0, Math.min(99, Math.round(Number(num) || 0)));
    if (n < 10) return KO_SINO_DIGIT[n];
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    const tensPart = tens === 1 ? '십' : `${KO_SINO_DIGIT[tens]}십`;
    return ones === 0 ? tensPart : `${tensPart}${KO_SINO_DIGIT[ones]}`;
  }

  function formatTimesChantKo(dan, step) {
    const a = Math.max(1, Math.min(9, Number(dan) || 1));
    const b = Math.max(1, Math.min(9, Number(step) || 1));
    const ans = a * b;
    const aWord = KO_SINO_DIGIT[a];
    const bWord = KO_SINO_DIGIT[b];
    const ansWord = toKoSino(ans);
    if (ans < 10) {
      const particle = hasKoBatchim(b) ? '은' : '는';
      return `${aWord} ${bWord}${particle} ${ansWord}!`;
    }
    return `${aWord} ${bWord}, ${ansWord}!`;
  }

  function formatTimesChantEn(dan, step) {
    const a = Math.max(1, Math.min(9, Number(dan) || 1));
    const b = Math.max(1, Math.min(9, Number(step) || 1));
    return `${a} times ${b} is ${a * b}!`;
  }

  const CHANT_TYPES = [
    { id: 'numbers', icon: '🔢', labelKo: '1~10 숫자 챈트', labelEn: '1–10 Chant' },
    { id: 'countdown', icon: '🚀', labelKo: '10→1 카운트다운', labelEn: '10–1 Rocket' },
    { id: 'character', icon: '🎶', labelKo: '캐릭터 챈트 (0~10)', labelEn: '0–10 Songs' },
    { id: 'times', icon: '✖️', labelKo: '구구단 챈트', labelEn: 'Times Chant' }
  ];

  // 11 authentic character chant songs (0..10) tied to hardware * 🎵 button & Chant Studio
  const CHARACTER_CHANTS = [
    {
      n: 0,
      bpm: 110,
      style: 'bounce',
      titleKo: '0의 동글동글 마법 챈트',
      titleEn: 'Zero Magic Bounce Chant',
      bass: [130.81, 146.83, 164.81, 130.81],
      melody: [523.25, 0, 659.25, 587.33, 523.25, 392.00, 523.25, 0],
      verses: [
        { ko: '영! 영! 동글동글 영이야!', en: 'Zero! Zero! Round and bright Zero!' },
        { ko: '일보다 하나 작은 신기한 숫자!', en: 'One less than One, magic and fun!' },
        { ko: '텅 비어 있을 땐 나를 불러줘!', en: 'Nothing in the box? Call on Zero!' },
        { ko: '짠짠짠! 동그라미 마법의 영!', en: 'Yay! Round and bright, Zero is here!' }
      ]
    },
    {
      n: 1,
      bpm: 116,
      style: 'march',
      titleKo: '1의 반짝반짝 모험 챈트',
      titleEn: 'One Wonderful World Chant',
      bass: [130.81, 164.81, 196.00, 164.81],
      melody: [261.63, 329.63, 392.00, 523.25, 392.00, 523.25, 659.25, 523.25],
      verses: [
        { ko: '하나! 일! 반짝반짝 멋진 일!', en: 'One! One! One wonderful world!' },
        { ko: '빨간 블록 하나, 모험이 시작돼!', en: 'One red block, ready to play!' },
        { ko: '하나의 태양, 하나의 나, 출발!', en: 'One bright sun, one fun day!' },
        { ko: '하나! 하나! 넘버블록 원, 최고!', en: 'One! One! Numberblock One, hooray!' }
      ]
    },
    {
      n: 2,
      bpm: 120,
      style: 'dance',
      titleKo: '2의 댄스 슈즈 챈트',
      titleEn: 'Two Dancing Shoes Chant',
      bass: [146.83, 174.61, 220.00, 174.61],
      melody: [293.66, 349.23, 440.00, 349.23, 293.66, 440.00, 587.33, 440.00],
      verses: [
        { ko: '하나, 둘! 나는 주황색 둘이야!', en: 'One, two! I am orange Two!' },
        { ko: '보라색 안경 쓰고 댄스 신발 신어!', en: 'Purple glasses on, dancing shoes too!' },
        { ko: '좋아! 넌 나랑 같이 춤출래?', en: 'Come on! Will you dance with me?' },
        { ko: '원 투, 원 투! 신나는 댄스 타임!', en: 'One two, one two! Dance to the beat!' }
      ]
    },
    {
      n: 3,
      bpm: 122,
      style: 'march',
      titleKo: '3의 저글링 쇼 챈트',
      titleEn: 'Three Juggling Show Chant',
      bass: [164.81, 196.00, 246.94, 196.00],
      melody: [329.63, 392.00, 493.88, 523.25, 493.88, 392.00, 523.25, 659.25],
      verses: [
        { ko: '하나, 둘, 셋! 모두 나를 봐줘!', en: 'One, two, three! Everybody look at me!' },
        { ko: '노란 왕관 쓰고 짠짠짠 등장!', en: 'Yellow crown shining, ta-da! Here is Three!' },
        { ko: '빨간 공 세 개, 저글링 쇼 시작!', en: 'Three red balls juggling up in the air!' },
        { ko: '하나, 둘, 셋! 신나는 넘버블록 쓰리!', en: 'One, two, three! Superstar Three!' }
      ]
    },
    {
      n: 4,
      bpm: 114,
      style: 'march',
      titleKo: '4의 정사각형 행진 챈트',
      titleEn: 'Four Square March Chant',
      bass: [174.61, 174.61, 220.00, 130.81],
      melody: [349.23, 349.23, 440.00, 440.00, 523.25, 440.00, 349.23, 523.25],
      verses: [
        { ko: '하나, 둘, 셋, 넷! 나는 초록색 사!', en: 'One, two, three, four! I am green Four!' },
        { ko: '이 곱하기 이, 반듯한 정사각형!', en: 'Two by two, I am a sturdy square!' },
        { ko: '네 개의 변, 네 개의 꼭짓점, 딱딱!', en: 'Four straight sides, four corners strong!' },
        { ko: '하나, 둘, 셋, 넷! 정사각형 행진곡!', en: 'One, two, three, four! Square club march!' }
      ]
    },
    {
      n: 5,
      bpm: 124,
      style: 'rock',
      titleKo: '5의 하이파이브 록 챈트',
      titleEn: 'Five High-Five Rock Chant',
      bass: [196.00, 246.94, 293.66, 196.00],
      melody: [392.00, 493.88, 587.33, 659.25, 587.33, 493.88, 587.33, 783.99],
      verses: [
        { ko: '하이파이브! 하나 둘 셋 넷 다섯!', en: 'High five! One, two, three, four, five!' },
        { ko: '반짝이는 별 장갑, 다 같이 손뼉!', en: 'Sparkly star glove, clap your hands!' },
        { ko: '기타 치고 노래해, 신나는 록앤롤!', en: 'Rock and roll band, feel that beat!' },
        { ko: '다섯 손가락 쫙! 멋쟁이 하이파이브!', en: 'Five bright fingers! Give me a high five!' }
      ]
    },
    {
      n: 6,
      bpm: 118,
      style: 'dance',
      titleKo: '6의 주사위 믹스 챈트',
      titleEn: 'Six in the Mix Chant',
      bass: [220.00, 196.00, 164.81, 220.00],
      melody: [440.00, 523.25, 659.25, 523.25, 440.00, 392.00, 440.00, 659.25],
      verses: [
        { ko: '여섯! 육! 주사위 친구 등장!', en: 'Six! Six! Numberblock Six in the mix!' },
        { ko: '데굴데굴 주사위, 무슨 숫자가 나올까?', en: 'Roll the dice! Let us play a fun game!' },
        { ko: '하나부터 여섯까지, 라임 맞춰 점프!', en: 'Count one to six and jump to the rhyme!' },
        { ko: '여섯은 게임 대장! 신나는 믹스 타임!', en: 'Six loves games! Shake, roll, and groove!' }
      ]
    },
    {
      n: 7,
      bpm: 116,
      style: 'bounce',
      titleKo: '7의 무지개 행운 챈트',
      titleEn: 'Lucky Rainbow Seven Chant',
      bass: [130.81, 146.83, 164.81, 196.00],
      melody: [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25],
      verses: [
        { ko: '빨주노초파남보! 행운의 무지개 칠!', en: 'Red, orange, yellow, green, blue, indigo, violet!' },
        { ko: '일곱 빛깔 블록이 반짝반짝 빛나!', en: 'Seven bright rainbow blocks up so high!' },
        { ko: '무슨 일이 생겨도 행운이 가득해!', en: 'Lucky number Seven brings smiles all day!' },
        { ko: '일곱! 칠! 무지개 행운 챈트, 야호!', en: 'Seven! Seven! Lucky rainbow cheer!' }
      ]
    },
    {
      n: 8,
      bpm: 124,
      style: 'hero',
      titleKo: '8의 옥토블록 히어로 챈트',
      titleEn: 'Octoblock Hero Chant',
      bass: [174.61, 196.00, 220.00, 174.61],
      melody: [523.25, 493.88, 440.00, 392.00, 349.23, 392.00, 440.00, 523.25],
      verses: [
        { ko: '옥토블록 출동! 나는 힘센 팔!', en: 'Octoblock! Super hero Eight is here!' },
        { ko: '하나 둘 셋 넷, 다섯 여섯 일곱 여덟!', en: 'One, two, three, four, five, six, seven, eight!' },
        { ko: '여덟 개 팔로 슉슉, 무엇이든 도와줘!', en: 'Eight strong arms ready to climb and save!' },
        { ko: '옥토블록! 팔! 슈퍼 히어로 만세!', en: 'Octoblock! Eight! Super hero cheer!' }
      ]
    },
    {
      n: 9,
      bpm: 112,
      style: 'march',
      titleKo: '9의 3×3 정사각형 챈트',
      titleEn: 'Nine 3x3 Square Chant',
      bass: [196.00, 164.81, 146.83, 196.00],
      melody: [392.00, 440.00, 493.88, 392.00, 440.00, 493.88, 587.33, 523.25],
      verses: [
        { ko: '아홉! 구! 커다란 회색 정사각형!', en: 'Nine! Nine! Big strong grey square!' },
        { ko: '삼 곱하기 삼, 삼 삼은 구!', en: 'Three by three, three times three is Nine!' },
        { ko: '에취! 재채기 조심, 여덟과 하나!', en: 'Ah-choo! Eight plus One makes Nine again!' },
        { ko: '아홉! 구! 든든한 3 곱하기 3!', en: 'Nine! Nine! Three by three feels fine!' }
      ]
    },
    {
      n: 10,
      bpm: 126,
      style: 'rocket',
      titleKo: '10의 우주 로켓 챈트',
      titleEn: 'Ten Rocket Countdown Chant',
      bass: [130.81, 196.00, 220.00, 261.63],
      melody: [523.25, 523.25, 659.25, 783.99, 659.25, 783.99, 880.00, 1046.50],
      verses: [
        { ko: '열! 십! 블록이 열 개 모였어!', en: 'Ten! Ten! Ten bright blocks together!' },
        { ko: '빨간 별눈 반짝, 로켓 부츠 장착!', en: 'Red star eyes shining, rocket boots on!' },
        { ko: '셋, 둘, 하나! 우주로 카운트다운!', en: 'Three, two, one! Ready for lift off!' },
        { ko: '로켓 발사! 슈우웅! 멋쟁이 넘버블록 텐!', en: 'Blast off! Zoom! Super Rocket Ten!' }
      ]
    }
  ];

  // 1~10 Counting Chant Steps
  const NUMBER_CHANT_STEPS = [
    { num: 1, ko: '하나! 일! 반짝반짝 멋진 일!', en: 'One! One! One wonderful block!', note: 261.63 },
    { num: 2, ko: '둘! 이! 짝꿍이랑 춤춰요!', en: 'Two! Two! Put on dancing shoes!', note: 293.66 },
    { num: 3, ko: '셋! 삼! 짠짠짠 저글링 쇼!', en: 'Three! Three! Everybody look at me!', note: 329.63 },
    { num: 4, ko: '넷! 사! 반듯한 정사각형!', en: 'Four! Four! Four is a square!', note: 349.23 },
    { num: 5, ko: '다섯! 오! 신나는 하이파이브!', en: 'Five! Five! Give me a high five!', note: 392.00 },
    { num: 6, ko: '여섯! 육! 주사위 데굴데굴!', en: 'Six! Six! Roll the dice in the mix!', note: 440.00 },
    { num: 7, ko: '일곱! 칠! 빨주노초 무지개!', en: 'Seven! Seven! Lucky rainbow bright!', note: 493.88 },
    { num: 8, ko: '여덟! 팔! 힘센 옥토블록!', en: 'Eight! Eight! Octoblock is great!', note: 523.25 },
    { num: 9, ko: '아홉! 구! 삼 삼은 구 네모!', en: 'Nine! Nine! Three by three is fine!', note: 587.33 },
    { num: 10, ko: '열! 십! 로켓 발사, 만세!', en: 'Ten! Ten! Rocket blast off, yay!', note: 659.25, isFinale: true }
  ];

  const COUNTDOWN_KO = {
    10: '열! 십! 로켓 준비!',
    9: '아홉! 구! 엔진 시동!',
    8: '여덟! 팔! 옥토 파워!',
    7: '일곱! 칠! 무지개 빛!',
    6: '여섯! 육! 신나게!',
    5: '다섯! 오! 하이파이브!',
    4: '넷! 사! 튼튼하게!',
    3: '셋! 삼! 거의 다 됐어!',
    2: '둘! 이! 출발 직전!',
    1: '하나! 일! 지금이야!'
  };

  const COUNTDOWN_EN = {
    10: 'Ten! Rocket ready!',
    9: 'Nine! Engines on!',
    8: 'Eight! Super power!',
    7: 'Seven! Rainbow glow!',
    6: 'Six! Here we go!',
    5: 'Five! High five!',
    4: 'Four! Stand strong!',
    3: 'Three! Almost time!',
    2: 'Two! Get set!',
    1: 'One! Ready now!'
  };

  function getNumberChantTrack() {
    return {
      type: 'numbers',
      bpm: 114,
      titleKo: '1~10 숫자 리듬 챈트',
      titleEn: '1–10 Number Rhythm Chant',
      bass: [130.81, 146.83, 164.81, 196.00],
      melody: [261.63, 329.63, 392.00, 523.25, 392.00, 329.63, 293.66, 392.00],
      steps: NUMBER_CHANT_STEPS.map((s) => ({ ...s }))
    };
  }

  function getCountdownChantTrack() {
    const steps = [];
    const descNotes = [659.25, 587.33, 523.25, 493.88, 440.00, 392.00, 349.23, 329.63, 293.66, 261.63];
    for (let n = 10; n >= 1; n--) {
      steps.push({
        num: n,
        ko: COUNTDOWN_KO[n],
        en: COUNTDOWN_EN[n],
        note: descNotes[10 - n]
      });
    }
    steps.push({
      num: 10,
      ko: '발사! 슈우웅! 10부터 1까지 성공!',
      en: 'Blast off! Zoom! Ten to one complete!',
      note: 1046.50,
      isBlastOff: true,
      isFinale: true
    });
    return {
      type: 'countdown',
      bpm: 118,
      titleKo: '10→1 로켓 카운트다운 챈트',
      titleEn: '10–1 Rocket Countdown Chant',
      bass: [196.00, 174.61, 164.81, 130.81],
      melody: [523.25, 493.88, 440.00, 392.00, 440.00, 493.88, 523.25, 659.25],
      steps
    };
  }

  function getCharacterChantTrack(charNum) {
    const idx = ((Number(charNum) || 0) % CHARACTER_CHANTS.length + CHARACTER_CHANTS.length) % CHARACTER_CHANTS.length;
    const ch = CHARACTER_CHANTS[idx];
    return {
      type: 'character',
      charNum: ch.n,
      bpm: ch.bpm,
      style: ch.style,
      titleKo: ch.titleKo,
      titleEn: ch.titleEn,
      bass: ch.bass.slice(),
      melody: ch.melody.slice(),
      steps: ch.verses.map((v, i) => ({
        num: ch.n,
        verseIdx: i,
        ko: v.ko,
        en: v.en,
        isFinale: i === ch.verses.length - 1
      }))
    };
  }

  function getTimesChantTrack(dan) {
    const d = Math.max(1, Math.min(9, Math.round(Number(dan) || 2)));
    const steps = [];
    for (let s = 1; s <= 9; s++) {
      steps.push({
        dan: d,
        step: s,
        answer: d * s,
        num: d,
        ko: formatTimesChantKo(d, s),
        en: formatTimesChantEn(d, s),
        display: `${d} × ${s} = ${d * s}`,
        isFinale: s === 9
      });
    }
    return {
      type: 'times',
      dan: d,
      bpm: 116,
      titleKo: `구구단 ${d}단 리듬 챈트`,
      titleEn: `Times ×${d} Rhythm Chant`,
      bass: [130.81, 164.81, 196.00, 146.83],
      melody: [261.63, 329.63, 392.00, 440.00, 523.25, 440.00, 392.00, 329.63],
      steps
    };
  }

  const api = {
    CHANT_TYPES,
    CHARACTER_CHANTS,
    NUMBER_CHANT_STEPS,
    hasKoBatchim,
    toKoSino,
    formatTimesChantKo,
    formatTimesChantEn,
    getNumberChantTrack,
    getCountdownChantTrack,
    getCharacterChantTrack,
    getTimesChantTrack
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.NBChants = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
