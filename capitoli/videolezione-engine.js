/* ==========================================================================
   MOTORE CONDIVISO VIDEOLEZIONI — Teoria dei Segnali (9 CFU)
   Funzionalità comuni a tutti i capitoli (Cap. 01, 02, 03+):
   - Selezione automatica di UN'UNICA voce italiana più umana e fluida possibile
     (priorità assoluta alle voci Neural / Online Natural, poi Google italiano,
     poi Apple Enhanced; SAPI5 legacy solo come ultima risorsa)
   - Suddivisione intelligente in frasi naturali (chunking) per una lettura
     fluida, continua e senza blocchi anche su spiegazioni molto dettagliate
   - Barra temporale slide stile YouTube (#vlScrubber) con tacche capitoli,
     timecode MM:SS, anteprima al passaggio del mouse e pulsanti ⏪ -1 / +1 ⏩
   - Comparsa progressiva delle formule KaTeX + Canvas 2D HiDPI a 60fps
   - Modalità Cinema a schermo intero e scorciatoie da tastiera
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. POLYFILL E UTILITY DI DISEGNO CANVAS 2D CONDIVISE
     ------------------------------------------------------------------------ */
  if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
      const rad = Math.min(r || 0, w / 2, h / 2);
      this.moveTo(x + rad, y);
      this.arcTo(x + w, y, x + w, y + h, rad);
      this.arcTo(x + w, y + h, x, y + h, rad);
      this.arcTo(x, y + h, x, y, rad);
      this.arcTo(x, y, x + w, y, rad);
      this.closePath();
    };
  }

  const COL = {
    bg: '#060a14',
    grid: 'rgba(148, 163, 184, 0.11)',
    axis: 'rgba(148, 163, 184, 0.55)',
    text: '#cbd5e1',
    muted: '#94a3b8',
    bright: '#f8fafc',
    cyan: '#38bdf8',
    cyanSoft: 'rgba(56, 189, 248, 0.22)',
    emerald: '#34d399',
    emeraldSoft: 'rgba(52, 211, 153, 0.22)',
    violet: '#a78bfa',
    violetSoft: 'rgba(167, 139, 250, 0.22)',
    amber: '#fbbf24',
    amberSoft: 'rgba(251, 191, 36, 0.22)',
    coral: '#f87171',
    coralSoft: 'rgba(248, 113, 113, 0.22)'
  };

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function easeOutCubic(x) {
    const t = clamp(x, 0, 1);
    return 1 - Math.pow(1 - t, 3);
  }

  function clearBoard(ctx, W, H) {
    ctx.fillStyle = COL.bg;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = COL.grid;
    ctx.lineWidth = 1;
    const step = 34;
    ctx.beginPath();
    for (let x = step; x < W; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
    }
    for (let y = step; y < H; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
    }
    ctx.stroke();
  }

  function drawAxes(ctx, x0, y0, x1, y1, ox, oy, xLabel = 't', yLabel = 's(t)') {
    ctx.save();
    ctx.strokeStyle = COL.axis;
    ctx.fillStyle = COL.axis;
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(x0, oy);
    ctx.lineTo(x1, oy);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x1, oy);
    ctx.lineTo(x1 - 7, oy - 4);
    ctx.lineTo(x1 - 7, oy + 4);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(ox, y1);
    ctx.lineTo(ox, y0);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(ox, y0);
    ctx.lineTo(ox - 4, y0 + 7);
    ctx.lineTo(ox + 4, y0 + 7);
    ctx.closePath();
    ctx.fill();

    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.text;
    ctx.textAlign = 'right';
    ctx.fillText(xLabel, x1 - 4, oy - 8);
    ctx.textAlign = 'left';
    ctx.fillText(yLabel, ox + 8, y0 + 13);
    ctx.restore();
  }

  function drawPill(ctx, x, y, text, color, bg, opts = {}) {
    ctx.save();
    let fontSize = opts.fontSize || 12;
    let padX = 10;
    ctx.font = `700 ${fontSize}px Inter, sans-serif`;
    let w = ctx.measureText(text).width + padX * 2;
    if (opts.maxWidth && w > opts.maxWidth) {
      fontSize = Math.max(9.5, fontSize * (opts.maxWidth / w));
      padX = 8;
      ctx.font = `700 ${fontSize.toFixed(1)}px Inter, sans-serif`;
      w = Math.min(opts.maxWidth, ctx.measureText(text).width + padX * 2);
    }
    const h = 24;
    const drawX = opts.align === 'center' ? x - w / 2 : (opts.align === 'right' ? x - w : x);
    ctx.fillStyle = bg || 'rgba(15, 23, 42, 0.92)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.roundRect(drawX, y, w, h, 999);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, drawX + w / 2, y + h / 2 + 0.5, w - padX);
    ctx.restore();
  }

  function drawArrow(ctx, x0, y0, x1, y1, color, lw = 2.6, label = '', labelDx = 8, labelDy = -6) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
    const ang = Math.atan2(y1 - y0, x1 - x0);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - 9 * Math.cos(ang - 0.35), y1 - 9 * Math.sin(ang - 0.35));
    ctx.lineTo(x1 - 9 * Math.cos(ang + 0.35), y1 - 9 * Math.sin(ang + 0.35));
    ctx.closePath();
    ctx.fill();
    if (label) {
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.textAlign = labelDx < 0 ? 'right' : 'left';
      ctx.fillText(label, x1 + labelDx, y1 + labelDy);
    }
    ctx.restore();
  }

  /* ------------------------------------------------------------------------
     2. SELEZIONE UNICA VOCE ITALIANA PIÙ NATURALE E FLUIDA
     ------------------------------------------------------------------------ */
  function scoreItalianVoice(v) {
    if (!v) return -1;
    const lang = (v.lang || '').toLowerCase();
    const name = (v.name || '');
    const isIt = lang.startsWith('it');
    if (!isIt) return -1;

    let score = 0;

    // Tier 1: Microsoft Edge Azure Neural / Online (Natural) — qualità umana eccezionale!
    if (/online\s*\(natural\)|natural|neural/i.test(name)) {
      score += 500;
      if (/isabella/i.test(name)) score += 45;
      else if (/diego/i.test(name)) score += 40;
      else if (/giuseppe/i.test(name)) score += 35;
      else if (/elsa/i.test(name)) score += 25;
      else if (/multilingual/i.test(name)) score += 20;
    }
    // Tier 2: Google italiano (Chrome / Android — voce cloud molto scorrevole)
    else if (/google\s+italiano/i.test(name) || (/google/i.test(name) && isIt)) {
      score += 340;
    }
    // Tier 3: Apple Siri / Enhanced / Premium (macOS, iPad, iPhone)
    else if (/(premium|enhanced|migliorat|siri)/i.test(name)) {
      score += 300;
      if (/federica|alice|luca|paola/i.test(name)) score += 25;
    } else if (/federica|alice|luca|paola/i.test(name)) {
      score += 190;
    }
    // Tier 4: Altre voci remote cloud (quasi sempre neurali)
    else if (v.localService === false) {
      score += 140;
    }
    // Tier 5: SAPI5 Windows locale classica (Elsa / Cosimo desktop) — ultima risorsa
    else {
      score += 20;
      if (/elsa/i.test(name)) score += 5;
    }

    if (lang === 'it-it' || lang === 'it_it') score += 20;
    if (v.localService === false) score += 30;
    return score;
  }

  function describeVoiceQuality(v) {
    if (!v) {
      return {
        label: 'Voce IT predefinita',
        tier: 'fallback',
        title: 'Voce italiana predefinita del browser. Consiglio: su Microsoft Edge sono incluse gratis voci neurali italiane molto naturali (es. Isabella Online Natural).'
      };
    }
    const raw = v.name || 'Voce IT';
    const shortName = raw
      .replace(/^Microsoft\s+/i, '')
      .replace(/\s*Online\s*\(Natural\)/i, '')
      .replace(/\s*-\s*Italian\s*\(Italy\)/i, '')
      .replace(/\s*\(Italian.*?\)/i, '')
      .replace(/\s*\(Italy\)/i, '')
      .trim() || 'Italiano';

    if (/online\s*\(natural\)|natural|neural/i.test(raw)) {
      return {
        label: `${shortName} · Naturale`,
        tier: 'neural',
        title: `Voce neurale ad alta naturalezza attiva: ${raw}. Usata in modo unico e coerente su tutti i capitoli.`
      };
    }
    if (/google/i.test(raw)) {
      return {
        label: 'Google Italiano · Fluida',
        tier: 'cloud',
        title: `Voce cloud fluida attiva: ${raw}. Usata in modo unico su tutti i capitoli (su Microsoft Edge è disponibile anche la voce neurale Isabella).`
      };
    }
    if (/(premium|enhanced|migliorat|siri)/i.test(raw) || v.localService === false) {
      return {
        label: `${shortName} · Fluida`,
        tier: 'cloud',
        title: `Voce italiana avanzata attiva: ${raw}.`
      };
    }
    return {
      label: `${shortName} · Locale`,
      tier: 'local',
      title: `Voce di sistema attiva: ${raw}. Suggerimento: aprendo questa pagina con Microsoft Edge o Google Chrome si attiva automaticamente una voce italiana neurale molto più umana e fluida!`
    };
  }

  /* ------------------------------------------------------------------------
     3. NORMALIZZAZIONE E CHUNKING NATURALE DEL PARLATO ITALIANO
     ------------------------------------------------------------------------ */
  function prepareSpokenItalian(rawText) {
    return String(rawText || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s*[—–]\s*/g, ', ')
      .replace(/\s*\.\.\.\s*/g, '… ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function splitIntoFluidChunks(text, maxLen = 215) {
    const clean = prepareSpokenItalian(text);
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];

    // Spezza prima sui confini di frase naturali (. ! ? … ;)
    const sentences = clean.match(/[^.!?…;]+(?:[.!?…;]+["»”)]*|$)/g) || [clean];
    const chunks = [];
    let current = '';

    const pushPiece = (piece) => {
      const trimmed = piece.trim();
      if (!trimmed) return;
      if (trimmed.length <= maxLen) {
        if (!current) {
          current = trimmed;
        } else if (current.length + 1 + trimmed.length <= maxLen) {
          current = `${current} ${trimmed}`;
        } else {
          chunks.push(current);
          current = trimmed;
        }
        return;
      }

      // Frase molto lunga: spezza delicatamente su due punti o virgole
      if (current) {
        chunks.push(current);
        current = '';
      }
      const subParts = trimmed.split(/(?<=[:,])\s+/);
      let subBuf = '';
      for (const sp of subParts) {
        if (!subBuf) {
          subBuf = sp;
        } else if (subBuf.length + 1 + sp.length <= maxLen) {
          subBuf = `${subBuf} ${sp}`;
        } else {
          chunks.push(subBuf.trim());
          subBuf = sp;
        }
      }
      if (subBuf.trim()) chunks.push(subBuf.trim());
    };

    sentences.forEach(pushPiece);
    if (current) chunks.push(current);
    return chunks.length ? chunks : [clean];
  }

  /* ------------------------------------------------------------------------
     4. MONTAGGIO DEL PLAYER VIDEOLEZIONE
     ------------------------------------------------------------------------ */
  function mountVideoLesson(STEPS) {
    const player = document.getElementById('vlPlayer');
    const canvas = document.getElementById('vlCanvas');
    if (!player || !canvas || !Array.isArray(STEPS) || !STEPS.length) return;

    const ctx = canvas.getContext('2d');
    const stepDotsEl = document.getElementById('vlStepDots');
    const stepCounterEl = document.getElementById('vlStepCounter');
    const topicChipEl = document.getElementById('vlTopicChip');
    const canvasTagEl = document.getElementById('vlCanvasTag');
    const stepTitleEl = document.getElementById('vlStepTitle');
    const stepAnalogyEl = document.getElementById('vlStepAnalogy');
    const beatsListEl = document.getElementById('vlBeatsList');
    const tipSlotEl = document.getElementById('vlTipSlot');
    const captionBeatEl = document.getElementById('vlCaptionBeat');
    const captionTextEl = document.getElementById('vlCaptionText');
    const progressFill = document.getElementById('vlProgressFill');
    const speechPill = document.getElementById('vlSpeechPill');
    const speechLabel = document.getElementById('vlSpeechLabel');
    const jumpLinkEl = document.getElementById('vlJumpLink');

    const playBtn = document.getElementById('vlPlayBtn');
    const prevBtn = document.getElementById('vlPrevBtn');
    const nextBtn = document.getElementById('vlNextBtn');
    const backBeatBtn = document.getElementById('vlBackBeatBtn');
    const fwdBeatBtn = document.getElementById('vlFwdBeatBtn');
    const replayBtn = document.getElementById('vlReplayBtn');
    const voiceToggleBtn = document.getElementById('vlVoiceToggle');
    const rateSelect = document.getElementById('vlRateSelect');
    const voiceBadge = document.getElementById('vlVoiceBadge');
    const voiceSelect = document.getElementById('vlVoiceSelect');
    const autoNextCheck = document.getElementById('vlAutoNext');
    const revealAllBtn = document.getElementById('vlRevealAllBtn');
    const cinemaBtn = document.getElementById('vlCinemaBtn');
    const heroStartBtn = document.getElementById('vlHeroStart');

    const scrubberWrap = document.getElementById('vlScrubberWrap');
    const scrubberInput = document.getElementById('vlScrubber');
    const scrubberFill = document.getElementById('vlScrubberFill');
    const scrubberChapters = document.getElementById('vlScrubberChapters');
    const scrubberTooltip = document.getElementById('vlScrubberTooltip');
    const timeCurEl = document.getElementById('vlTimeCur');
    const timeTotalEl = document.getElementById('vlTimeTotal');

    const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';

    const state = {
      stepIdx: 0,
      beatIdx: 0,
      maxRevealedBeat: 0,
      isPlaying: false,
      voiceEnabled: true,
      autoNext: true,
      rate: 1.0,
      bestVoice: null,
      voices: [],
      visited: new Set([0]),
      playbackToken: 0,
      timerId: null,
      safetyTimerId: null,
      keepAliveId: null,
      animTime: 0,
      stepElapsed: 0,
      beatElapsed: 0,
      beatSpeechSec: 0,
      isScrubbing: false,
      wasPlayingBeforeScrub: false,
      lastFrameTs: performance.now(),
      W: 640,
      H: 400
    };

    /* --- Timeline continua stile YouTube --- */
    const timelineSegs = [];
    let totalBaseSec = 1;

    function stripPlainText(str) {
      return String(str || '').replace(/<[^>]+>/g, '').replace(/\$/g, '').trim();
    }

    function estimateBeatBaseSec(beat) {
      const txt = prepareSpokenItalian(beat.speak || beat.text || '');
      // ~14.5 caratteri/sec per parlato italiano caldo e ben scandito + breve respiro
      return Math.max(4.8, (txt.length / 14.5) + 0.65);
    }

    function formatTime(sec) {
      const s = Math.max(0, Math.round(sec));
      const mm = Math.floor(s / 60);
      const ss = s % 60;
      return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
    }

    function buildScrubberTimeline() {
      timelineSegs.length = 0;
      let cursor = 0;
      const stepStartTimes = [];

      STEPS.forEach((step, sIdx) => {
        stepStartTimes.push(cursor);
        step.beats.forEach((b, bIdx) => {
          const dur = estimateBeatBaseSec(b);
          timelineSegs.push({
            stepIdx: sIdx,
            beatIdx: bIdx,
            start: cursor,
            end: cursor + dur,
            dur,
            stepTitle: stripPlainText(step.title),
            beatLabel: stripPlainText(b.label)
          });
          cursor += dur;
        });
      });
      totalBaseSec = Math.max(1, cursor);

      if (scrubberChapters) {
        scrubberChapters.innerHTML = '';
        stepStartTimes.forEach((t, idx) => {
          if (idx === 0) return;
          const notch = document.createElement('span');
          notch.className = 'vl-scrubber-notch';
          notch.style.left = `${((t / totalBaseSec) * 100).toFixed(2)}%`;
          scrubberChapters.appendChild(notch);
        });
      }
      if (timeTotalEl) {
        timeTotalEl.textContent = formatTime(totalBaseSec / state.rate);
      }
    }

    function getFlatIndex(sIdx, bIdx) {
      return timelineSegs.findIndex((seg) => seg.stepIdx === sIdx && seg.beatIdx === bIdx);
    }

    function findSegmentAtFraction(frac) {
      const targetSec = clamp(frac, 0, 0.9999) * totalBaseSec;
      for (let i = 0; i < timelineSegs.length; i++) {
        if (targetSec <= timelineSegs[i].end || i === timelineSegs.length - 1) {
          return { seg: timelineSegs[i], targetSec };
        }
      }
      return { seg: timelineSegs[0], targetSec: 0 };
    }

    function syncScrubberUI() {
      if (!timelineSegs.length) return;
      const flatIdx = getFlatIndex(state.stepIdx, state.beatIdx);
      const seg = timelineSegs[flatIdx >= 0 ? flatIdx : 0];
      const inner = Math.min(seg.dur * 0.96, state.beatSpeechSec * state.rate);
      const curBaseSec = seg.start + inner;
      const frac = clamp(curBaseSec / totalBaseSec, 0, 1);

      if (scrubberFill) scrubberFill.style.width = `${(frac * 100).toFixed(2)}%`;
      if (progressFill) progressFill.style.width = `${(frac * 100).toFixed(2)}%`;
      if (scrubberInput && !state.isScrubbing) {
        scrubberInput.value = String(Math.round(frac * 1000));
      }
      if (timeCurEl) timeCurEl.textContent = formatTime(curBaseSec / state.rate);
      if (timeTotalEl) timeTotalEl.textContent = formatTime(totalBaseSec / state.rate);
    }

    /* --- Rendering KaTeX sicuro --- */
    function renderMathSafe(el, attempt = 0) {
      if (!el) return;
      if (typeof window.renderMathInElement === 'function' && typeof window.renderTDSMath === 'function') {
        window.renderTDSMath(el);
        return;
      }
      if (attempt < 15) {
        setTimeout(() => renderMathSafe(el, attempt + 1), 180);
      }
    }

    function renderFormulaTex(container, tex) {
      if (!container) return;
      if (typeof window.katex !== 'undefined' && typeof window.katex.render === 'function') {
        try {
          window.katex.render(tex, container, {
            displayMode: true,
            macros: (window.TDS_MATH_CONFIG && window.TDS_MATH_CONFIG.macros) || {},
            throwOnError: false,
            strict: 'ignore'
          });
          return;
        } catch (_) {}
      }
      container.textContent = `$$${tex}$$`;
      renderMathSafe(container);
    }

    /* --- Caricamento e blocco dell'UNICA miglior voce italiana --- */
    function updateVoiceBadgeUI() {
      const info = describeVoiceQuality(state.bestVoice);
      if (voiceBadge) {
        voiceBadge.textContent = `🎙️ ${info.label}`;
        voiceBadge.title = info.title;
        voiceBadge.classList.remove('is-neural', 'is-cloud', 'is-local');
        if (info.tier === 'neural') voiceBadge.classList.add('is-neural');
        else if (info.tier === 'cloud') voiceBadge.classList.add('is-cloud');
        else voiceBadge.classList.add('is-local');
      }
      // Compatibilità nel caso una pagina avesse ancora #vlVoiceSelect
      if (voiceSelect) {
        voiceSelect.innerHTML = '';
        const opt = document.createElement('option');
        opt.value = state.bestVoice ? state.bestVoice.voiceURI : '';
        opt.textContent = info.label;
        voiceSelect.appendChild(opt);
        voiceSelect.disabled = true;
        voiceSelect.title = info.title;
      }
    }

    function loadBestItalianVoice() {
      if (!hasSpeech) {
        if (voiceBadge) {
          voiceBadge.textContent = '🔇 Sintesi non supportata';
          voiceBadge.title = 'Il browser non supporta Web Speech API: avanzamento automatico con sottotitoli.';
        }
        return;
      }

      const all = window.speechSynthesis.getVoices() || [];
      const italian = all.filter((v) => scoreItalianVoice(v) >= 0);
      italian.sort((a, b) => scoreItalianVoice(b) - scoreItalianVoice(a));

      state.voices = italian;
      state.bestVoice = italian.length ? italian[0] : null;
      updateVoiceBadgeUI();
    }

    if (hasSpeech) {
      loadBestItalianVoice();
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', loadBestItalianVoice);
      } else {
        window.speechSynthesis.onvoiceschanged = loadBestItalianVoice;
      }
      // Secondo controllo leggero per Chrome/Edge che popolano le voci cloud con un lieve ritardo
      setTimeout(loadBestItalianVoice, 450);
    } else {
      updateVoiceBadgeUI();
    }

    function setSpeechPill(mode, text) {
      if (!speechPill || !speechLabel) return;
      speechPill.classList.toggle('is-speaking', mode === 'speaking');
      speechLabel.textContent = text;
    }

    function clearTimersAndSpeech() {
      state.playbackToken += 1;
      if (state.timerId) {
        clearTimeout(state.timerId);
        state.timerId = null;
      }
      if (state.safetyTimerId) {
        clearTimeout(state.safetyTimerId);
        state.safetyTimerId = null;
      }
      if (state.keepAliveId) {
        clearInterval(state.keepAliveId);
        state.keepAliveId = null;
      }
      if (hasSpeech) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
    }

    /* --- Timeline pallini Step --- */
    function buildTimeline() {
      stepDotsEl.innerHTML = '';
      STEPS.forEach((step, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vl-step-dot';
        btn.textContent = String(idx + 1).padStart(2, '0');
        btn.title = `Step ${idx + 1}: ${stripPlainText(step.title)}`;
        btn.addEventListener('click', () => goToStep(idx, state.isPlaying));
        stepDotsEl.appendChild(btn);
      });
    }

    function updateChrome() {
      const step = STEPS[state.stepIdx];
      stepCounterEl.textContent = `Step ${state.stepIdx + 1} / ${STEPS.length}`;
      topicChipEl.textContent = step.topic;
      canvasTagEl.textContent = step.canvasTag;
      if (jumpLinkEl) {
        jumpLinkEl.href = step.jumpHref;
        jumpLinkEl.textContent = step.jumpLabel;
      }

      const dots = stepDotsEl.querySelectorAll('.vl-step-dot');
      dots.forEach((d, idx) => {
        d.classList.toggle('is-active', idx === state.stepIdx);
        d.classList.toggle('is-visited', idx !== state.stepIdx && state.visited.has(idx));
      });

      prevBtn.disabled = state.stepIdx === 0;
      nextBtn.disabled = state.stepIdx === STEPS.length - 1;
      const flatNow = getFlatIndex(state.stepIdx, state.beatIdx);
      if (backBeatBtn) backBeatBtn.disabled = flatNow <= 0;
      if (fwdBeatBtn) fwdBeatBtn.disabled = flatNow >= timelineSegs.length - 1;
      playBtn.classList.toggle('is-playing', state.isPlaying);
      playBtn.textContent = state.isPlaying ? '⏸ Pausa' : '▶ Play';
      voiceToggleBtn.textContent = state.voiceEnabled ? '🔊 Voce ON' : '🔇 Voce OFF';
      syncScrubberUI();
    }

    function renderStepHeader() {
      const step = STEPS[state.stepIdx];
      stepTitleEl.innerHTML = step.title;
      stepAnalogyEl.innerHTML = `<strong>Analogia facile:</strong> ${step.analogy}`;
      renderMathSafe(stepTitleEl);
      renderMathSafe(stepAnalogyEl);
    }

    function renderBeats(animateNewest) {
      const step = STEPS[state.stepIdx];
      beatsListEl.innerHTML = '';

      for (let i = 0; i <= state.maxRevealedBeat && i < step.beats.length; i++) {
        const b = step.beats[i];
        const card = document.createElement('div');
        card.className = 'vl-beat-card';
        if (i === state.beatIdx) card.classList.add('is-current');
        else if (i < state.beatIdx) card.classList.add('is-done');
        if (!animateNewest || i < state.maxRevealedBeat) card.style.animation = 'none';

        const head = document.createElement('div');
        head.className = 'vl-beat-head';
        head.innerHTML = `<span class="vl-beat-num">${i + 1}</span><span class="vl-beat-label">${b.label}</span>`;
        card.appendChild(head);

        const p = document.createElement('p');
        p.className = 'vl-beat-text';
        p.innerHTML = b.text;
        card.appendChild(p);

        if (b.formula) {
          const fBox = document.createElement('div');
          fBox.className = 'vl-formula-box';
          if (!animateNewest || i < state.maxRevealedBeat) fBox.style.animation = 'none';
          const fMath = document.createElement('div');
          fMath.className = 'vl-formula-math';
          fBox.appendChild(fMath);
          renderFormulaTex(fMath, b.formula.tex);

          if (b.formula.meaning) {
            const fMean = document.createElement('div');
            fMean.className = 'vl-formula-meaning';
            fMean.innerHTML = `💡 ${b.formula.meaning}`;
            fBox.appendChild(fMean);
          }
          card.appendChild(fBox);
        }

        card.addEventListener('click', () => {
          state.beatIdx = i;
          state.beatElapsed = 0;
          state.beatSpeechSec = 0;
          updateBeatHighlightAndCaption();
          if (state.isPlaying) speakCurrentBeat();
        });

        beatsListEl.appendChild(card);
        renderMathSafe(card);
      }

      tipSlotEl.innerHTML = '';
      if (state.maxRevealedBeat >= step.beats.length - 1 && step.tip) {
        const tipEl = document.createElement('div');
        tipEl.className = 'vl-tip-card';
        tipEl.innerHTML = `🎯 ${step.tip}`;
        tipSlotEl.appendChild(tipEl);
        renderMathSafe(tipEl);
      }

      updateBeatHighlightAndCaption();
      const activeCard = beatsListEl.querySelector('.vl-beat-card.is-current');
      if (activeCard && typeof activeCard.scrollIntoView === 'function') {
        activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    function updateBeatHighlightAndCaption() {
      const step = STEPS[state.stepIdx];
      const beat = step.beats[state.beatIdx];
      const cards = beatsListEl.querySelectorAll('.vl-beat-card');
      cards.forEach((c, idx) => {
        c.classList.toggle('is-current', idx === state.beatIdx);
        c.classList.toggle('is-done', idx < state.beatIdx);
      });
      if (captionBeatEl) {
        captionBeatEl.innerHTML = `Passaggio ${state.beatIdx + 1} di ${step.beats.length} · ${beat.label}`;
        renderMathSafe(captionBeatEl);
      }
      if (captionTextEl) {
        captionTextEl.innerHTML = beat.text;
        renderMathSafe(captionTextEl);
      }
      updateChrome();
    }

    /* --- Avanzamento fluido e sintesi vocale chunked senza interruzioni --- */
    function onBeatFinished(token) {
      if (token !== state.playbackToken || !state.isPlaying) return;
      if (state.keepAliveId) {
        clearInterval(state.keepAliveId);
        state.keepAliveId = null;
      }
      const step = STEPS[state.stepIdx];

      if (state.beatIdx < step.beats.length - 1) {
        state.timerId = setTimeout(() => {
          if (token !== state.playbackToken || !state.isPlaying) return;
          state.beatIdx += 1;
          state.beatElapsed = 0;
          state.beatSpeechSec = 0;
          const isNew = state.beatIdx > state.maxRevealedBeat;
          if (isNew) state.maxRevealedBeat = state.beatIdx;
          renderBeats(isNew);
          speakCurrentBeat();
        }, 320);
      } else if (state.autoNext && state.stepIdx < STEPS.length - 1) {
        setSpeechPill('idle', 'Passo allo step successivo…');
        state.timerId = setTimeout(() => {
          if (token !== state.playbackToken || !state.isPlaying) return;
          goToStep(state.stepIdx + 1, true);
        }, 900);
      } else {
        state.isPlaying = false;
        setSpeechPill('idle', state.stepIdx === STEPS.length - 1 ? 'Videolezione completata!' : 'Step completato');
        updateChrome();
      }
    }

    function speakCurrentBeat() {
      clearTimersAndSpeech();
      if (!state.isPlaying) return;

      const token = state.playbackToken;
      const step = STEPS[state.stepIdx];
      const beat = step.beats[state.beatIdx];
      const spokenText = prepareSpokenItalian(beat.speak || beat.text);

      // Modalità muta (Voce OFF o browser senza sintesi)
      if (!state.voiceEnabled || !hasSpeech) {
        setSpeechPill('idle', 'Modalità muta (auto-avanza)');
        const ms = Math.max(4200, Math.round((spokenText.length * 60) / state.rate));
        state.timerId = setTimeout(() => onBeatFinished(token), ms);
        return;
      }

      if (!state.bestVoice) {
        loadBestItalianVoice();
      }

      const chunks = splitIntoFluidChunks(spokenText, 215);
      if (!chunks.length) {
        onBeatFinished(token);
        return;
      }

      // Cadenza umana morbida: a 1.0x leggermente rilassata (0.98) per non suonare frettolosa
      const effectiveRate = clamp(state.rate * 0.98, 0.75, 1.5);
      let chunkIdx = 0;

      // Heartbeat anti-freeze di Chrome sulle voci cloud
      state.keepAliveId = setInterval(() => {
        if (token !== state.playbackToken || !state.isPlaying) return;
        try {
          if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }
        } catch (_) {}
      }, 9500);

      function speakNextChunk() {
        if (token !== state.playbackToken || !state.isPlaying) return;
        if (chunkIdx >= chunks.length) {
          onBeatFinished(token);
          return;
        }

        const piece = chunks[chunkIdx];
        chunkIdx += 1;

        try {
          const utter = new SpeechSynthesisUtterance(piece);
          utter.lang = (state.bestVoice && state.bestVoice.lang) || 'it-IT';
          utter.rate = effectiveRate;
          utter.pitch = 1.0;
          utter.volume = 1.0;
          if (state.bestVoice) {
            utter.voice = state.bestVoice;
          }

          utter.onstart = () => {
            if (token === state.playbackToken) {
              setSpeechPill('speaking', 'Spiegazione vocale attiva…');
            }
          };

          utter.onend = () => {
            if (token !== state.playbackToken) return;
            if (state.safetyTimerId) {
              clearTimeout(state.safetyTimerId);
              state.safetyTimerId = null;
            }
            if (chunkIdx < chunks.length) {
              // Handoff quasi immediato tra frasi dello stesso passaggio: flusso continuo naturale!
              state.timerId = setTimeout(speakNextChunk, 25);
            } else {
              onBeatFinished(token);
            }
          };

          utter.onerror = (ev) => {
            if (token !== state.playbackToken) return;
            if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
            if (state.safetyTimerId) {
              clearTimeout(state.safetyTimerId);
              state.safetyTimerId = null;
            }
            setSpeechPill('idle', 'Voce non disponibile · proseguo con timer');
            const remainingChars = chunks.slice(chunkIdx - 1).join(' ').length;
            const ms = Math.max(3800, Math.round((remainingChars * 58) / state.rate));
            state.timerId = setTimeout(() => onBeatFinished(token), ms);
          };

          setSpeechPill('speaking', 'Spiegazione vocale attiva…');
          window.speechSynthesis.speak(utter);

          // Rete di sicurezza tarata sul singolo chunk (mai tagli prematuri!)
          const safetyMs = Math.max(14000, Math.round((piece.length * 145) / effectiveRate));
          state.safetyTimerId = setTimeout(() => {
            if (token !== state.playbackToken || !state.isPlaying) return;
            try { window.speechSynthesis.cancel(); } catch (_) {}
            speakNextChunk();
          }, safetyMs);
        } catch (_) {
          setSpeechPill('idle', 'Timer automatico attivo');
          const ms = Math.max(4000, Math.round((spokenText.length * 58) / state.rate));
          state.timerId = setTimeout(() => onBeatFinished(token), ms);
        }
      }

      speakNextChunk();
    }

    /* --- Controlli trasporto e scrubbing --- */
    function play() {
      if (state.isPlaying) return;
      state.isPlaying = true;
      updateChrome();
      speakCurrentBeat();
    }

    function pause() {
      state.isPlaying = false;
      clearTimersAndSpeech();
      setSpeechPill('idle', 'In pausa');
      updateChrome();
    }

    function togglePlay() {
      if (state.isPlaying) pause();
      else play();
    }

    function goToStep(idx, autoStart, targetBeat = 0, animate = true) {
      const target = clamp(idx, 0, STEPS.length - 1);
      const bTarget = clamp(targetBeat, 0, STEPS[target].beats.length - 1);
      const stepChanged = target !== state.stepIdx || state.stepElapsed === 0;
      clearTimersAndSpeech();
      state.stepIdx = target;
      state.beatIdx = bTarget;
      state.maxRevealedBeat = stepChanged ? bTarget : Math.max(state.maxRevealedBeat, bTarget);
      if (stepChanged) state.stepElapsed = 0;
      state.beatElapsed = 0;
      state.beatSpeechSec = 0;
      state.visited.add(target);
      state.isPlaying = Boolean(autoStart);

      renderStepHeader();
      renderBeats(animate);
      updateChrome();

      if (state.isPlaying) speakCurrentBeat();
      else setSpeechPill('idle', 'Premi Play per ascoltare');
    }

    function stepBeatDelta(delta) {
      const curFlat = getFlatIndex(state.stepIdx, state.beatIdx);
      const nextFlat = clamp(curFlat + delta, 0, timelineSegs.length - 1);
      if (nextFlat === curFlat) return;
      const seg = timelineSegs[nextFlat];
      goToStep(seg.stepIdx, state.isPlaying, seg.beatIdx, false);
    }

    function showScrubberTooltip(frac) {
      if (!scrubberTooltip || !scrubberWrap || !timelineSegs.length) return;
      const { seg, targetSec } = findSegmentAtFraction(frac);
      const w = scrubberWrap.clientWidth || 300;
      const px = clamp(frac * w, 86, Math.max(86, w - 86));
      scrubberTooltip.style.left = `${px.toFixed(1)}px`;
      scrubberTooltip.innerHTML = `<strong>${formatTime(targetSec / state.rate)}</strong>Step ${seg.stepIdx + 1} · ${seg.beatLabel}`;
      scrubberTooltip.classList.add('is-visible');
    }

    function hideScrubberTooltip() {
      if (scrubberTooltip) scrubberTooltip.classList.remove('is-visible');
    }

    /* --- Canvas HiDPI Resize & Loop 60fps --- */
    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state.W = rect.width;
      state.H = rect.height;
    }

    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resizeCanvas).observe(canvas);
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function animationLoop(ts) {
      const dt = Math.min(0.08, (ts - state.lastFrameTs) / 1000);
      state.lastFrameTs = ts;
      const speedMul = state.isPlaying ? 1.0 : 0.35;
      state.animTime += dt * speedMul;
      state.stepElapsed += dt;
      state.beatElapsed += dt;
      if (state.isPlaying && !state.isScrubbing) {
        state.beatSpeechSec += dt;
        syncScrubberUI();
      }

      const step = STEPS[state.stepIdx];
      if (step && typeof step.draw === 'function' && state.W > 20 && state.H > 20) {
        const curBeat = step.beats[state.beatIdx];
        const visualBeat = (curBeat && typeof curBeat.phase === 'number') ? curBeat.phase : state.beatIdx;
        step.draw(ctx, state.W, state.H, {
          beat: visualBeat,
          rawBeat: state.beatIdx,
          time: state.animTime,
          stepElapsed: state.stepElapsed,
          beatElapsed: state.beatElapsed,
          isPlaying: state.isPlaying
        });
      }
      requestAnimationFrame(animationLoop);
    }

    /* --- Event Listeners --- */
    playBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', () => goToStep(state.stepIdx - 1, state.isPlaying));
    nextBtn.addEventListener('click', () => goToStep(state.stepIdx + 1, state.isPlaying));
    if (backBeatBtn) backBeatBtn.addEventListener('click', () => stepBeatDelta(-1));
    if (fwdBeatBtn) fwdBeatBtn.addEventListener('click', () => stepBeatDelta(1));
    replayBtn.addEventListener('click', () => goToStep(state.stepIdx, true));

    if (scrubberWrap && scrubberInput) {
      scrubberWrap.addEventListener('mousemove', (ev) => {
        const rect = scrubberWrap.getBoundingClientRect();
        if (rect.width <= 0) return;
        const frac = clamp((ev.clientX - rect.left) / rect.width, 0, 1);
        showScrubberTooltip(frac);
      });
      scrubberWrap.addEventListener('mouseleave', () => {
        if (!state.isScrubbing) hideScrubberTooltip();
      });

      scrubberInput.addEventListener('input', () => {
        if (!state.isScrubbing) {
          state.isScrubbing = true;
          state.wasPlayingBeforeScrub = state.isPlaying;
          scrubberWrap.classList.add('is-dragging');
          if (state.isPlaying) {
            state.isPlaying = false;
            clearTimersAndSpeech();
          }
        }
        const frac = clamp(parseFloat(scrubberInput.value) / 1000, 0, 1);
        const { seg, targetSec } = findSegmentAtFraction(frac);
        if (scrubberFill) scrubberFill.style.width = `${(frac * 100).toFixed(2)}%`;
        if (progressFill) progressFill.style.width = `${(frac * 100).toFixed(2)}%`;
        if (timeCurEl) timeCurEl.textContent = formatTime(targetSec / state.rate);
        showScrubberTooltip(frac);

        if (seg.stepIdx !== state.stepIdx || seg.beatIdx !== state.beatIdx) {
          goToStep(seg.stepIdx, false, seg.beatIdx, false);
        }
      });

      const commitScrub = () => {
        if (!state.isScrubbing) return;
        const frac = clamp(parseFloat(scrubberInput.value) / 1000, 0, 1);
        const { seg } = findSegmentAtFraction(frac);
        const resume = state.wasPlayingBeforeScrub;
        state.isScrubbing = false;
        state.wasPlayingBeforeScrub = false;
        scrubberWrap.classList.remove('is-dragging');
        hideScrubberTooltip();
        goToStep(seg.stepIdx, resume, seg.beatIdx, false);
      };

      scrubberInput.addEventListener('change', commitScrub);
      scrubberInput.addEventListener('pointerup', commitScrub);
    }

    if (revealAllBtn) {
      revealAllBtn.addEventListener('click', () => {
        state.maxRevealedBeat = STEPS[state.stepIdx].beats.length - 1;
        renderBeats(false);
      });
    }

    voiceToggleBtn.addEventListener('click', () => {
      state.voiceEnabled = !state.voiceEnabled;
      updateChrome();
      if (state.isPlaying) speakCurrentBeat();
      else setSpeechPill('idle', state.voiceEnabled ? 'Voce IT pronta' : 'Audio disattivato');
    });

    if (rateSelect) {
      rateSelect.addEventListener('change', () => {
        state.rate = parseFloat(rateSelect.value) || 1.0;
        syncScrubberUI();
        if (state.isPlaying) speakCurrentBeat();
      });
    }

    if (autoNextCheck) {
      autoNextCheck.addEventListener('change', () => {
        state.autoNext = autoNextCheck.checked;
      });
    }

    if (cinemaBtn) {
      cinemaBtn.addEventListener('click', () => {
        const active = player.classList.toggle('is-cinema');
        cinemaBtn.textContent = active ? '✕ Esci da Cinema' : '⛶ Modalità Cinema';
        document.body.style.overflow = active ? 'hidden' : '';
        setTimeout(resizeCanvas, 60);
      });
    }

    if (heroStartBtn) {
      heroStartBtn.addEventListener('click', (ev) => {
        ev.preventDefault();
        const sec = document.getElementById('sec-videolezione');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => { if (!state.isPlaying) play(); }, 350);
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && player.classList.contains('is-cinema')) {
        player.classList.remove('is-cinema');
        if (cinemaBtn) cinemaBtn.textContent = '⛶ Modalità Cinema';
        document.body.style.overflow = '';
        setTimeout(resizeCanvas, 60);
        return;
      }
      const tag = (ev.target && ev.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return;
      if (player.classList.contains('is-cinema')) {
        if (ev.code === 'Space') { ev.preventDefault(); togglePlay(); }
        else if (ev.key === 'ArrowLeft') { ev.preventDefault(); stepBeatDelta(-1); }
        else if (ev.key === 'ArrowRight') { ev.preventDefault(); stepBeatDelta(1); }
      }
    });

    window.addEventListener('beforeunload', () => {
      if (hasSpeech) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
    });

    buildTimeline();
    buildScrubberTimeline();
    goToStep(0, false);
    requestAnimationFrame(animationLoop);
  }

  window.TDSVideoLesson = {
    mount(STEPS) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => mountVideoLesson(STEPS));
      } else {
        mountVideoLesson(STEPS);
      }
    },
    gfx: {
      COL,
      clamp,
      easeOutCubic,
      clearBoard,
      drawAxes,
      drawPill,
      drawArrow
    }
  };
})();
