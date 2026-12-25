/* Web Audio SFX + 11 Numberblocks Melodies + Dual-Language KR/EN TTS + Voice Recorder */
(function (root) {
  'use strict';

  let audioCtx = null;
  let muted = false;
  let lang = 'ko'; // 'ko' | 'en'
  let musicTimer = null;

  // Rhythm Chant Synthesizer & Groove Sequencer state
  let chantBus = null;
  let noiseBuffer = null;
  let chantBeatTimer = null;
  let chantStepTimer = null;
  let chantPlaying = false;

  // Dual-tier TTS state (following junjigames-pwa-builder Chromium race/pause/GC fixes)
  let cachedVoices = { ko: null, en: null };
  let activeUtterance = null;
  let activeSpeakAudio = null;
  let speakWatchdog = null;
  let speakDelayTimer = null;

  // Voice recorder state
  let mediaRecorder = null;
  let recordedChunks = [];
  let recordedBlobUrl = null;
  let recordedBuffer = null;
  let isRecording = false;
  let voiceMode = 'normal'; // 'normal' | 'chipmunk'
  let activeRecAudio = null;

  const PIANO_FREQS = {
    1: 261.63, // C4
    2: 293.66, // D4
    3: 329.63, // E4
    4: 349.23, // F4
    5: 392.00, // G4
    6: 440.00, // A4
    7: 493.88, // B4
    8: 523.25, // C5
    9: 587.33, // D5
    0: 659.25  // E5
  };

  // 11 cheerful original melodies for Numberblocks 0..10 (Playtime Music Mode!)
  const SONGS = [
    { n: 0, tempo: 240, notes: [523, 659, 784, 659, 523, 392, 523, 0] },
    { n: 1, tempo: 210, notes: [262, 330, 392, 523, 392, 523, 659, 523] },
    { n: 2, tempo: 200, notes: [294, 349, 440, 349, 294, 440, 587, 440] },
    { n: 3, tempo: 185, notes: [330, 392, 494, 523, 494, 392, 523, 659] },
    { n: 4, tempo: 220, notes: [349, 349, 440, 440, 523, 440, 349, 523] },
    { n: 5, tempo: 180, notes: [392, 494, 587, 659, 587, 494, 587, 784] },
    { n: 6, tempo: 195, notes: [440, 523, 659, 523, 440, 392, 440, 659] },
    { n: 7, tempo: 190, notes: [262, 294, 330, 349, 392, 440, 494, 523] },
    { n: 8, tempo: 175, notes: [523, 494, 440, 392, 349, 392, 440, 523] },
    { n: 9, tempo: 230, notes: [392, 440, 494, 392, 440, 494, 587, 523] },
    { n: 10, tempo: 170, notes: [523, 523, 659, 784, 659, 784, 880, 1046] }
  ];

  function ensureAudioContext() {
    if (typeof window === 'undefined') return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, durationSec, type, gainVal, delaySec) {
    if (muted || !freq) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + (delaySec || 0);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gainVal || 0.16, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + (durationSec || 0.15));
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + (durationSec || 0.15) + 0.02);
  }

  function playKeyClick(pitchOffset) {
    playTone(540 + (pitchOffset || 0) * 35, 0.06, 'sine', 0.11, 0);
  }

  function playPianoNote(num) {
    const f = PIANO_FREQS[num] || 440;
    playTone(f, 0.28, 'triangle', 0.2, 0);
    playTone(f * 2, 0.14, 'sine', 0.06, 0);
  }

  function playBootJingle() {
    const seq = [262, 330, 392, 523, 659, 784];
    seq.forEach((f, i) => playTone(f, 0.14, 'triangle', 0.16, i * 0.075));
  }

  function playCardInsert() {
    playTone(440, 0.08, 'square', 0.09, 0);
    playTone(659, 0.1, 'triangle', 0.15, 0.07);
    playTone(880, 0.18, 'triangle', 0.16, 0.14);
  }

  function playSuccess() {
    [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.18, 'triangle', 0.18, i * 0.09));
  }

  function playOops() {
    playTone(310, 0.14, 'sawtooth', 0.1, 0);
    playTone(230, 0.22, 'sawtooth', 0.1, 0.13);
  }

  function playChomp() {
    playTone(220, 0.07, 'square', 0.13, 0);
    playTone(165, 0.1, 'square', 0.13, 0.07);
  }

  function playRocketLaunch() {
    if (muted) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(920, now + 0.55);
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.62);
  }

  function stopChant() {
    chantPlaying = false;
    if (chantBeatTimer) {
      clearInterval(chantBeatTimer);
      chantBeatTimer = null;
    }
    if (chantStepTimer) {
      clearTimeout(chantStepTimer);
      chantStepTimer = null;
    }
    if (chantBus && audioCtx) {
      try {
        const oldBus = chantBus;
        chantBus = null;
        oldBus.gain.cancelScheduledValues(audioCtx.currentTime);
        oldBus.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.015);
        setTimeout(() => {
          try { oldBus.disconnect(); } catch (_) {}
        }, 60);
      } catch (_) {
        chantBus = null;
      }
    }
  }

  function ensureChantBus() {
    const ctx = ensureAudioContext();
    if (!ctx) return null;
    if (!chantBus) {
      chantBus = ctx.createGain();
      chantBus.gain.setValueAtTime(0.82, ctx.currentTime);
      chantBus.connect(ctx.destination);
    }
    return chantBus;
  }

  function getNoiseBuffer(ctx) {
    if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
    const len = Math.floor(ctx.sampleRate * 0.22);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    noiseBuffer = buf;
    return buf;
  }

  function playDrumKick(vol) {
    if (muted) return;
    const ctx = ensureAudioContext();
    const bus = ensureChantBus();
    if (!ctx || !bus) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(148, now);
    osc.frequency.exponentialRampToValueAtTime(44, now + 0.13);
    g.gain.setValueAtTime(vol || 0.34, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(g);
    g.connect(bus);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  function playDrumClap(vol) {
    if (muted) return;
    const ctx = ensureAudioContext();
    const bus = ensureChantBus();
    if (!ctx || !bus) return;
    const now = ctx.currentTime;
    // Filtered noise clap
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1350, now);
    filter.Q.setValueAtTime(1.1, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol || 0.18, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    src.connect(filter);
    filter.connect(g);
    g.connect(bus);
    src.start(now);
    src.stop(now + 0.13);
    // Warm snare body pop
    const body = ctx.createOscillator();
    const bg = ctx.createGain();
    body.type = 'triangle';
    body.frequency.setValueAtTime(210, now);
    body.frequency.exponentialRampToValueAtTime(120, now + 0.06);
    bg.gain.setValueAtTime((vol || 0.18) * 0.55, now);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
    body.connect(bg);
    bg.connect(bus);
    body.start(now);
    body.stop(now + 0.08);
  }

  function playDrumHiHat(vol) {
    if (muted) return;
    const ctx = ensureAudioContext();
    const bus = ensureChantBus();
    if (!ctx || !bus) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(6800, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol || 0.055, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
    src.connect(hp);
    hp.connect(g);
    g.connect(bus);
    src.start(now);
    src.stop(now + 0.05);
  }

  function playChantBass(freq, durationSec, vol) {
    if (muted || !freq) return;
    const ctx = ensureAudioContext();
    const bus = ensureChantBus();
    if (!ctx || !bus) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol || 0.15, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + (durationSec || 0.22));
    osc.connect(g);
    g.connect(bus);
    osc.start(now);
    osc.stop(now + (durationSec || 0.22) + 0.02);
  }

  function playChantMelody(freq, durationSec, vol) {
    if (muted || !freq) return;
    const ctx = ensureAudioContext();
    const bus = ensureChantBus();
    if (!ctx || !bus) return;
    const now = ctx.currentTime;
    const dur = durationSec || 0.18;
    const osc = ctx.createOscillator();
    const chime = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    chime.type = 'sine';
    chime.frequency.setValueAtTime(freq * 2, now);
    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.28, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol || 0.11, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    chime.connect(cg);
    cg.connect(g);
    g.connect(bus);
    osc.start(now);
    chime.start(now);
    osc.stop(now + dur + 0.02);
    chime.stop(now + dur + 0.02);
  }

  /**
   * Starts a kid-friendly rhythmic Web Audio beat groove (Kick + Clap + Hi-Hat + Bass + Toy Melody)
   * synchronized with step-by-step bilingual chant lyrics & visual dance callbacks.
   */
  function startChantGroove(opts) {
    stopMusic();
    stopChant();
    const o = opts || {};
    const bpm = Math.max(88, Math.min(150, Number(o.bpm) || 116));
    const eighthMs = Math.round((60000 / bpm) / 2); // 8th-note grid (~250ms at 120bpm)
    const bassSeq = Array.isArray(o.bass) && o.bass.length ? o.bass : [130.81, 164.81, 196.00, 146.83];
    const melodySeq = Array.isArray(o.melody) && o.melody.length ? o.melody : [261.63, 329.63, 392.00, 523.25];
    const style = o.style || 'march';
    const onBeat = o.onBeat;

    chantPlaying = true;
    ensureChantBus();
    let eighth = 0;

    const tick = () => {
      if (!chantPlaying) return;
      const pos = eighth % 8; // 8 eighth-notes per bar (4 beats)
      // Drum pattern tailored by groove style
      if (pos === 0 || pos === 4 || (style === 'dance' && pos === 6) || (style === 'rock' && pos === 3)) {
        playDrumKick(0.32);
      }
      if (pos === 2 || pos === 6) {
        playDrumClap(0.16);
      }
      playDrumHiHat(pos % 2 === 0 ? 0.055 : 0.032);

      // Bass on strong beats
      if (pos === 0 || pos === 4 || (pos === 6 && style !== 'bounce')) {
        const bIdx = Math.floor(eighth / 4) % bassSeq.length;
        playChantBass(bassSeq[bIdx], (eighthMs / 1000) * 1.4, 0.14);
      }

      // Cheerful melody riff (kept balanced below vocal TTS so voice stays crystal-clear!)
      const mFreq = melodySeq[pos % melodySeq.length];
      if (mFreq > 0 && (pos === 0 || pos === 2 || pos === 4 || pos === 5 || pos === 7)) {
        playChantMelody(mFreq, (eighthMs / 1000) * 0.85, 0.085);
      }

      if (typeof onBeat === 'function') {
        onBeat(eighth, pos);
      }
      eighth++;
    };

    tick();
    chantBeatTimer = setInterval(tick, eighthMs);
    return {
      bpm,
      eighthMs,
      barMs: eighthMs * 8
    };
  }

  function isChantPlaying() {
    return chantPlaying;
  }

  function stopMusic() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
    stopChant();
  }

  function playSong(songIndex, onBeat) {
    stopMusic();
    const song = SONGS[Math.abs(songIndex) % SONGS.length];
    let step = 0;
    const tick = () => {
      const note = song.notes[step % song.notes.length];
      if (note > 0) {
        playTone(note, song.tempo / 1000 * 0.9, 'triangle', 0.18, 0);
        playTone(note / 2, song.tempo / 1000 * 0.7, 'sine', 0.08, 0);
      }
      if (typeof onBeat === 'function') onBeat(step, song);
      step++;
      if (step >= song.notes.length * 2) {
        stopMusic();
      }
    };
    tick();
    musicTimer = setInterval(tick, song.tempo);
    return song;
  }

  // ---- Reliable Dual-Language TTS (KR / EN) ----
  function resolveVoice(targetLang) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return cachedVoices[targetLang] || null;
    const prefix = targetLang === 'en' ? 'en' : 'ko';
    const matching = voices.filter((v) => {
      const l = (v.lang || '').toLowerCase().replace('_', '-');
      return l === `${prefix}-${prefix === 'en' ? 'us' : 'kr'}` || l.startsWith(prefix);
    });
    if (!matching.length) return null;
    const preferredRegex = targetLang === 'en'
      ? /google|samantha|aria|zira|natural|siri|english/i
      : /google|samsung|yuna|sora|heami|sunhi/i;
    cachedVoices[targetLang] =
      matching.find((v) => preferredRegex.test(v.name) && v.localService) ||
      matching.find((v) => v.localService) ||
      matching.find((v) => preferredRegex.test(v.name)) ||
      matching[0];
    return cachedVoices[targetLang];
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    resolveVoice('ko');
    resolveVoice('en');
    window.speechSynthesis.addEventListener?.('voiceschanged', () => {
      resolveVoice('ko');
      resolveVoice('en');
    });
  }

  function normalizeSpeakText(text) {
    return String(text || '').replace(/[·/]/g, ', ').replace(/\s+/g, ' ').trim();
  }

  function playFallbackTTS(cleanText, targetLang, onToast, userTriggered) {
    if (typeof Audio === 'undefined') return;
    if (activeSpeakAudio) {
      try { activeSpeakAudio.pause(); } catch (_) {}
      activeSpeakAudio = null;
    }
    const audio = new Audio();
    audio.referrerPolicy = 'no-referrer';
    const tl = targetLang === 'en' ? 'en' : 'ko';
    audio.src = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${tl}&client=tw-ob&q=${encodeURIComponent(cleanText)}`;
    activeSpeakAudio = audio;
    audio.play?.().catch(() => {
      if (userTriggered && typeof onToast === 'function') {
        onToast(targetLang === 'en' ? '🔇 Speech audio is blocked on this device.' : '🔇 기기에서 음성 재생이 차단되었어요.');
      }
    });
  }

  function cancelSpeech() {
    clearTimeout(speakWatchdog);
    clearTimeout(speakDelayTimer);
    if (activeSpeakAudio) {
      try { activeSpeakAudio.pause(); } catch (_) {}
      activeSpeakAudio = null;
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    activeUtterance = null;
  }

  function speak(text, opts) {
    const o = opts || {};
    const targetLang = o.lang || lang;
    const userTriggered = !!o.userTriggered;
    const onToast = o.onToast;

    if (muted) {
      if (userTriggered && typeof onToast === 'function') {
        onToast(targetLang === 'en' ? '🔇 Muted! Tap the sound button to turn audio on.' : '🔇 음소거 상태예요! 소리 버튼을 켜주세요.');
      }
      return;
    }

    const cleanText = normalizeSpeakText(text);
    if (!cleanText || typeof window === 'undefined') return;

    clearTimeout(speakWatchdog);
    clearTimeout(speakDelayTimer);
    if (activeSpeakAudio) {
      try { activeSpeakAudio.pause(); } catch (_) {}
      activeSpeakAudio = null;
    }

    const synth = window.speechSynthesis;
    if (!synth || typeof SpeechSynthesisUtterance === 'undefined') {
      playFallbackTTS(cleanText, targetLang, onToast, userTriggered);
      return;
    }

    const voice = resolveVoice(targetLang);
    if ((synth.getVoices() || []).length > 0 && !voice) {
      playFallbackTTS(cleanText, targetLang, onToast, userTriggered);
      return;
    }

    const doSpeak = () => {
      if (synth.paused) synth.resume();
      const u = new SpeechSynthesisUtterance(cleanText);
      u.lang = targetLang === 'en' ? 'en-US' : 'ko-KR';
      u.rate = o.rate || (targetLang === 'en' ? 0.94 : 0.95);
      u.pitch = o.pitch || 1.12;
      if (voice) u.voice = voice;

      let started = false;
      let settled = false;
      activeUtterance = u;

      u.onstart = () => {
        started = true;
        clearTimeout(speakWatchdog);
      };
      u.onend = () => {
        settled = true;
        clearTimeout(speakWatchdog);
        if (activeUtterance === u) activeUtterance = null;
      };
      u.onerror = (ev) => {
        clearTimeout(speakWatchdog);
        if (activeUtterance === u) activeUtterance = null;
        if (ev && (ev.error === 'canceled' || ev.error === 'interrupted')) return;
        if (!settled) {
          settled = true;
          playFallbackTTS(cleanText, targetLang, onToast, userTriggered);
        }
      };

      synth.speak(u);
      if (synth.paused) synth.resume();

      speakWatchdog = setTimeout(() => {
        if (!started && !settled) {
          settled = true;
          try { synth.cancel(); } catch (_) {}
          playFallbackTTS(cleanText, targetLang, onToast, userTriggered);
        }
      }, 950);
    };

    const isIOS = typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent);
    if (synth.speaking || synth.pending) {
      synth.cancel();
      if (isIOS) doSpeak();
      else speakDelayTimer = setTimeout(doSpeak, 65);
    } else {
      doSpeak();
    }
  }

  // ---- MediaRecorder Voice Recording & Playback (Normal / Cute High-Pitch) ----
  function isRecorderSupported() {
    return typeof navigator !== 'undefined' &&
      !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) &&
      typeof MediaRecorder !== 'undefined';
  }

  async function startRecording(onState) {
    if (!isRecorderSupported()) {
      return { ok: false, reason: 'unsupported' };
    }
    if (isRecording) {
      stopRecording();
      return { ok: true, state: 'stopped' };
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      isRecording = true;

      mediaRecorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) recordedChunks.push(ev.data);
      };
      mediaRecorder.onstop = async () => {
        isRecording = false;
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(recordedChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
        if (recordedBlobUrl) {
          try { URL.revokeObjectURL(recordedBlobUrl); } catch (_) {}
        }
        recordedBlobUrl = URL.createObjectURL(blob);
        try {
          const ctx = ensureAudioContext();
          if (ctx) {
            const arr = await blob.arrayBuffer();
            recordedBuffer = await ctx.decodeAudioData(arr.slice(0));
          }
        } catch (_) {
          recordedBuffer = null;
        }
        if (typeof onState === 'function') onState('recorded');
      };

      mediaRecorder.start();
      if (typeof onState === 'function') onState('recording');
      return { ok: true, state: 'recording' };
    } catch (err) {
      isRecording = false;
      return { ok: false, reason: err && err.name === 'NotAllowedError' ? 'denied' : 'error' };
    }
  }

  function stopRecording() {
    if (mediaRecorder && isRecording) {
      try { mediaRecorder.stop(); } catch (_) {}
    }
    isRecording = false;
  }

  function playRecording(mode) {
    const pitchMode = mode || voiceMode;
    if (muted) return { ok: false, reason: 'muted' };
    if (!recordedBlobUrl && !recordedBuffer) return { ok: false, reason: 'empty' };

    if (recordedBuffer) {
      const ctx = ensureAudioContext();
      if (ctx) {
        const src = ctx.createBufferSource();
        src.buffer = recordedBuffer;
        src.playbackRate.value = pitchMode === 'chipmunk' ? 1.42 : 1.0;
        src.connect(ctx.destination);
        src.start(0);
        return { ok: true, mode: pitchMode };
      }
    }

    if (recordedBlobUrl && typeof Audio !== 'undefined') {
      if (activeRecAudio) {
        try { activeRecAudio.pause(); } catch (_) {}
      }
      const a = new Audio(recordedBlobUrl);
      a.playbackRate = pitchMode === 'chipmunk' ? 1.4 : 1.0;
      if ('preservesPitch' in a) a.preservesPitch = false;
      activeRecAudio = a;
      a.play().catch(() => {});
      return { ok: true, mode: pitchMode };
    }
    return { ok: false, reason: 'empty' };
  }

  function setMuted(val) {
    muted = !!val;
    if (muted) {
      stopMusic();
      stopChant();
      cancelSpeech();
    }
  }

  function getMuted() { return muted; }
  function setLang(l) { lang = l === 'en' ? 'en' : 'ko'; }
  function getLang() { return lang; }
  function setVoiceMode(m) { voiceMode = m === 'chipmunk' ? 'chipmunk' : 'normal'; }
  function getVoiceMode() { return voiceMode; }
  function getRecordingStatus() {
    return {
      supported: isRecorderSupported(),
      isRecording,
      hasRecording: !!(recordedBlobUrl || recordedBuffer),
      voiceMode
    };
  }

  const api = {
    SONGS,
    PIANO_FREQS,
    ensureAudioContext,
    playTone,
    playKeyClick,
    playPianoNote,
    playBootJingle,
    playCardInsert,
    playSuccess,
    playOops,
    playChomp,
    playRocketLaunch,
    playSong,
    stopMusic,
    startChantGroove,
    stopChant,
    isChantPlaying,
    playDrumKick,
    playDrumClap,
    playDrumHiHat,
    playChantBass,
    playChantMelody,
    speak,
    cancelSpeech,
    normalizeSpeakText,
    isRecorderSupported,
    startRecording,
    stopRecording,
    playRecording,
    setMuted,
    getMuted,
    setLang,
    getLang,
    setVoiceMode,
    getVoiceMode,
    getRecordingStatus
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.NBAudio = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
