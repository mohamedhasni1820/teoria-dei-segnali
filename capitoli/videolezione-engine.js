/* ==========================================================================
   MOTORE CONDIVISO VIDEOLEZIONI v2.0 — Teoria dei Segnali (9 CFU)
   Architettura moderna (Moduli Esame):
   - Audio MP3 HD generato con Python + edge-tts (voce it-IT-DiegoNeural)
   - Grafica vettoriale SVG animata tramite GSAP (CDN) sincronizzata 1-a-1
     con audio.currentTime (tl.time(audio.currentTime)) a 60fps
   - Barra temporale slide stile YouTube (#vlScrubber) basata sulle durate
     reali dei file MP3, con tacche capitoli, anteprima hover, velocità
     variabile e pulsanti per saltare ai singoli passaggi (⏪ -1 / +1 ⏩)
   - Comparsa progressiva delle formule KaTeX sincronizzata ai beat MP3
   - Retrocompatibilità al 100% con i vecchi capitoli archivio Canvas
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. PALETTE E LIBRERIA VETTORIALE SVG + GSAP (3Blue1Brown Dark Style)
     ------------------------------------------------------------------------ */
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const COL = {
    bg: '#060a14',
    grid: 'rgba(148, 163, 184, 0.09)',
    axis: '#64748b',
    text: '#cbd5e1',
    muted: '#94a3b8',
    bright: '#f8fafc',
    cyan: '#38bdf8',
    cyanSoft: 'rgba(56, 189, 248, 0.20)',
    emerald: '#34d399',
    emeraldSoft: 'rgba(52, 211, 153, 0.20)',
    violet: '#a78bfa',
    violetSoft: 'rgba(167, 139, 250, 0.20)',
    amber: '#fbbf24',
    amberSoft: 'rgba(251, 191, 36, 0.20)',
    coral: '#f87171',
    coralSoft: 'rgba(248, 113, 113, 0.20)'
  };

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function easeOutCubic(x) {
    const t = clamp(x, 0, 1);
    return 1 - Math.pow(1 - t, 3);
  }

  function svgEl(tag, attrs = {}, parent = null) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== null && v !== undefined) node.setAttribute(k, String(v));
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function setupBoard(svg, W = 640, H = 380) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

    const defs = svgEl('defs', {}, svg);

    // Sfondo radiale profondo
    const bgGrad = svgEl('radialGradient', { id: 'vlBgGrad', cx: '30%', cy: '18%', r: '85%' }, defs);
    svgEl('stop', { offset: '0%', 'stop-color': '#0d1729' }, bgGrad);
    svgEl('stop', { offset: '100%', 'stop-color': '#060a14' }, bgGrad);

    // Filtri glow discreti
    const glow = svgEl('filter', { id: 'vlGlow', x: '-20%', y: '-20%', width: '140%', height: '140%' }, defs);
    svgEl('feGaussianBlur', { stdDeviation: '2.2', result: 'blur' }, glow);
    const merge = svgEl('feMerge', {}, glow);
    svgEl('feMergeNode', { in: 'blur' }, merge);
    svgEl('feMergeNode', { in: 'SourceGraphic' }, merge);

    // Punte freccia vettoriali colorate
    const markerColors = {
      axis: COL.axis,
      cyan: COL.cyan,
      emerald: COL.emerald,
      violet: COL.violet,
      amber: COL.amber,
      coral: COL.coral
    };
    Object.entries(markerColors).forEach(([name, hex]) => {
      const m = svgEl('marker', {
        id: `vlArr-${name}`,
        viewBox: '0 0 10 10',
        refX: '8.5',
        refY: '5',
        markerWidth: '6.5',
        markerHeight: '6.5',
        orient: 'auto-start-reverse'
      }, defs);
      svgEl('path', { d: 'M 0 1.2 L 9 5 L 0 8.8 z', fill: hex }, m);
    });

    // Sfondo + griglia ingegneristica fine
    svgEl('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#vlBgGrad)' }, svg);
    const gridG = svgEl('g', { stroke: COL.grid, 'stroke-width': 1 }, svg);
    let gd = '';
    for (let x = 32; x < W; x += 32) gd += `M${x},0 V${H} `;
    for (let y = 32; y < H; y += 32) gd += `M0,${y} H${W} `;
    svgEl('path', { d: gd, fill: 'none' }, gridG);

    const root = svgEl('g', { class: 'vl-scene-root' }, svg);
    return { root, defs, W, H };
  }

  function addText(parent, x, y, text, opts = {}) {
    const t = svgEl('text', {
      x,
      y,
      fill: opts.fill || COL.bright,
      'font-size': opts.size || 12,
      'font-weight': opts.weight || 700,
      'font-family': opts.mono ? '"JetBrains Mono", monospace' : 'Inter, system-ui, sans-serif',
      'text-anchor': opts.anchor || 'middle',
      'dominant-baseline': opts.baseline || 'middle',
      opacity: opts.opacity !== undefined ? opts.opacity : 1
    }, parent);
    t.textContent = text;
    if (opts.maxW && text.length * (opts.size || 12) * 0.58 > opts.maxW) {
      t.setAttribute('textLength', String(opts.maxW));
      t.setAttribute('lengthAdjust', 'spacingAndGlyphs');
    }
    return t;
  }

  function addPill(parent, cx, y, text, color = COL.cyan, maxW = 604) {
    const g = svgEl('g', {}, parent);
    const estW = Math.min(maxW, Math.max(180, text.length * 6.8 + 28));
    const h = 26;
    svgEl('rect', {
      x: cx - estW / 2,
      y,
      width: estW,
      height: h,
      rx: 13,
      fill: 'rgba(15, 23, 42, 0.94)',
      stroke: color,
      'stroke-width': 1.4
    }, g);
    addText(g, cx, y + h / 2 + 0.5, text, {
      fill: color,
      size: estW >= maxW ? 10.6 : 11.6,
      weight: 700,
      maxW: estW - 18
    });
    return g;
  }

  function addAxes(parent, x0, y0, x1, y1, ox, oy, xLabel = 't', yLabel = 's(t)') {
    const g = svgEl('g', {}, parent);
    const xAxis = svgEl('line', {
      x1: x0, y1: oy, x2: x1, y2: oy,
      stroke: COL.axis, 'stroke-width': 1.6,
      'marker-end': 'url(#vlArr-axis)'
    }, g);
    const yAxis = svgEl('line', {
      x1: ox, y1: y1, x2: ox, y2: y0,
      stroke: COL.axis, 'stroke-width': 1.6,
      'marker-end': 'url(#vlArr-axis)'
    }, g);
    const lblX = addText(g, x1 - 4, oy - 11, xLabel, { fill: COL.text, size: 11.5, mono: true, anchor: 'end' });
    const lblY = addText(g, ox + 10, y0 + 8, yLabel, { fill: COL.text, size: 11.5, mono: true, anchor: 'start' });
    return { g, xAxis, yAxis, lblX, lblY };
  }

  function pathLen(pathEl) {
    try {
      if (pathEl && typeof pathEl.getTotalLength === 'function') {
        const len = pathEl.getTotalLength();
        if (len && isFinite(len) && len > 0) return len;
      }
    } catch (_) {}
    return 900;
  }

  function prepDraw(pathEl) {
    const len = pathLen(pathEl);
    pathEl.setAttribute('stroke-dasharray', `${len} ${len}`);
    pathEl.setAttribute('stroke-dashoffset', String(len));
    return len;
  }

  function animDraw(tl, pathEl, dur = 1.2, at = 0, ease = 'power2.inOut') {
    prepDraw(pathEl);
    tl.to(pathEl, { strokeDashoffset: 0, duration: Math.max(0.2, dur), ease }, at);
    return pathEl;
  }

  function curvePath(fn, xMin, xMax, samples, tx, ty, jumpLimit = null) {
    let d = '';
    let prevY = null;
    for (let i = 0; i <= samples; i++) {
      const x = xMin + ((xMax - xMin) * i) / samples;
      const y = fn(x);
      const px = tx(x).toFixed(2);
      const py = ty(y).toFixed(2);
      const breakStroke = i === 0 || (jumpLimit !== null && prevY !== null && Math.abs(y - prevY) > jumpLimit);
      d += breakStroke ? `M${px},${py} ` : `L${px},${py} `;
      prevY = y;
    }
    return d.trim();
  }

  function areaPath(fn, xMin, xMax, samples, tx, ty, baseY) {
    const pts = [];
    for (let i = 0; i <= samples; i++) {
      const x = xMin + ((xMax - xMin) * i) / samples;
      pts.push(`${tx(x).toFixed(2)},${ty(fn(x)).toFixed(2)}`);
    }
    const startX = tx(xMin).toFixed(2);
    const endX = tx(xMax).toFixed(2);
    const bY = baseY.toFixed(2);
    return `M${startX},${bY} L${pts.join(' L')} L${endX},${bY} Z`;
  }

  function addCard(parent, x, y, w, h, opts = {}) {
    const g = svgEl('g', {}, parent);
    const col = opts.color || COL.cyan;
    const rect = svgEl('rect', {
      x, y, width: w, height: h,
      rx: opts.rx || 12,
      fill: opts.fill || 'rgba(15, 23, 42, 0.92)',
      stroke: col,
      'stroke-width': opts.strokeWidth || 1.8
    }, g);

    if (opts.tag) {
      addText(g, x + 14, y + 17, opts.tag, {
        fill: col, size: 10, weight: 800, anchor: 'start', maxW: w - 28
      });
    }
    if (opts.line1 && opts.line2) {
      addText(g, x + w / 2, y + (opts.tag ? 39 : h * 0.36), opts.line1, {
        fill: opts.line1Color || COL.bright, size: opts.size1 || 12.2, mono: opts.mono1 !== false, maxW: w - 22
      });
      addText(g, x + w / 2, y + (opts.tag ? 59 : h * 0.68), opts.line2, {
        fill: opts.line2Color || COL.muted, size: opts.size2 || 11, mono: opts.mono2 === true, maxW: w - 22
      });
    } else if (opts.line1) {
      addText(g, x + w / 2, y + (opts.tag ? h * 0.64 : h * 0.52), opts.line1, {
        fill: opts.line1Color || COL.bright, size: opts.size1 || 12.4, mono: opts.mono1 !== false, maxW: w - 22
      });
    }
    return { g, rect };
  }

  function addArrow(parent, x1, y1, x2, y2, colorName = 'cyan', opts = {}) {
    const g = svgEl('g', {}, parent);
    const hex = COL[colorName] || COL.cyan;
    const line = svgEl('line', {
      x1, y1, x2, y2,
      stroke: hex,
      'stroke-width': opts.width || 2.6,
      'stroke-dasharray': opts.dashed ? '5 4' : null,
      'marker-end': `url(#vlArr-${colorName})`
    }, g);
    if (opts.label) {
      addText(g, x2 + (opts.ldx || 8), y2 + (opts.ldy || -6), opts.label, {
        fill: hex,
        size: opts.fontSize || 11.5,
        mono: true,
        anchor: (opts.ldx || 8) < 0 ? 'end' : 'start'
      });
    }
    return { g, line };
  }

  function addFlowConnector(parent, cx, y1, y2, colorName = 'amber') {
    const hex = COL[colorName] || COL.amber;
    return svgEl('line', {
      x1: cx, y1, x2: cx, y2,
      stroke: hex,
      'stroke-width': 2,
      'marker-end': `url(#vlArr-${colorName})`
    }, parent);
  }

  function addStem(parent, x, baseY, topY, color = COL.emerald, label = '') {
    const g = svgEl('g', {}, parent);
    const line = svgEl('line', {
      x1: x, y1: baseY, x2: x, y2: topY,
      stroke: color, 'stroke-width': 2.8, 'stroke-linecap': 'round'
    }, g);
    const dot = svgEl('circle', {
      cx: x, cy: topY, r: 4, fill: color
    }, g);
    if (label !== '') {
      addText(g, x, baseY + 15, String(label), { fill: COL.muted, size: 10.5, mono: true });
    }
    return { g, line, dot };
  }

  function animReveal(tl, target, at, dur = 0.55, dy = 10) {
    tl.fromTo(target,
      { opacity: 0, y: dy },
      { opacity: 1, y: 0, duration: dur, ease: 'power2.out' },
      at
    );
  }

  function animPop(tl, target, at, dur = 0.5) {
    tl.fromTo(target,
      { opacity: 0, scale: 0.92, transformOrigin: 'center center' },
      { opacity: 1, scale: 1, duration: dur, ease: 'back.out(1.4)' },
      at
    );
  }

  const SVG_KIT = {
    NS: SVG_NS,
    COL,
    el: svgEl,
    setupBoard,
    addText,
    addPill,
    addAxes,
    pathLen,
    prepDraw,
    animDraw,
    curvePath,
    areaPath,
    addCard,
    addArrow,
    addFlowConnector,
    addStem,
    animReveal,
    animPop
  };

  /* ------------------------------------------------------------------------
     2. LEGACY CANVAS 2D HELPERS (Mantenuti per i vecchi capitoli archivio)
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

  function clearBoard(ctx, W, H) {
    ctx.fillStyle = COL.bg;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.11)';
    ctx.lineWidth = 1;
    const step = 34;
    ctx.beginPath();
    for (let x = step; x < W; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
    for (let y = step; y < H; y += step) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
    ctx.stroke();
  }

  function drawAxes(ctx, x0, y0, x1, y1, ox, oy, xLabel = 't', yLabel = 's(t)') {
    ctx.save();
    ctx.strokeStyle = COL.axis; ctx.fillStyle = COL.axis; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x0, oy); ctx.lineTo(x1, oy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x1, oy); ctx.lineTo(x1 - 7, oy - 4); ctx.lineTo(x1 - 7, oy + 4); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(ox, y1); ctx.lineTo(ox, y0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ox, y0); ctx.lineTo(ox - 4, y0 + 7); ctx.lineTo(ox + 4, y0 + 7); ctx.closePath(); ctx.fill();
    ctx.font = '600 12px "JetBrains Mono", monospace'; ctx.fillStyle = COL.text;
    ctx.textAlign = 'right'; ctx.fillText(xLabel, x1 - 4, oy - 8);
    ctx.textAlign = 'left'; ctx.fillText(yLabel, ox + 8, y0 + 13);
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
    ctx.strokeStyle = color; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.roundRect(drawX, y, w, h, 999); ctx.fill(); ctx.stroke();
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, drawX + w / 2, y + h / 2 + 0.5, w - padX);
    ctx.restore();
  }

  function drawArrow(ctx, x0, y0, x1, y1, color, lw = 2.6, label = '', labelDx = 8, labelDy = -6) {
    ctx.save();
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    const ang = Math.atan2(y1 - y0, x1 - x0);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - 9 * Math.cos(ang - 0.35), y1 - 9 * Math.sin(ang - 0.35));
    ctx.lineTo(x1 - 9 * Math.cos(ang + 0.35), y1 - 9 * Math.sin(ang + 0.35));
    ctx.closePath(); ctx.fill();
    if (label) {
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.textAlign = labelDx < 0 ? 'right' : 'left';
      ctx.fillText(label, x1 + labelDx, y1 + labelDy);
    }
    ctx.restore();
  }

  /* ------------------------------------------------------------------------
     3. HELPER TESTO E TEMPO
     ------------------------------------------------------------------------ */
  function stripPlainText(str) {
    return String(str || '').replace(/<[^>]+>/g, '').replace(/\$/g, '').trim();
  }

  function prepareSpokenItalian(rawText) {
    return String(rawText || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s*[—–]\s*/g, ', ')
      .replace(/\s*\.\.\.\s*/g, '… ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function estimateBeatBaseSec(beat) {
    const txt = prepareSpokenItalian(beat.speak || beat.text || '');
    return Math.max(5.0, (txt.length / 13.8) + 0.7);
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.round(sec));
    const mm = Math.floor(s / 60);
    const ss = s % 60;
    return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
  }

  /* ------------------------------------------------------------------------
     4. MOTORE PLAYER UNIFICATO (MP3 + SVG + GSAP  |  Fallback Legacy Canvas)
     ------------------------------------------------------------------------ */
  function mountVideoLesson(STEPS, opts = {}) {
    const player = document.getElementById('vlPlayer');
    const canvas = document.getElementById('vlCanvas');
    if (!player || !Array.isArray(STEPS) || !STEPS.length) return;

    const canvasFrame = canvas ? canvas.parentElement : player.querySelector('.vl-canvas-frame');
    const manifest = opts.audioManifest || (typeof window !== 'undefined' ? window.TDS_AUDIO_MANIFEST : null);
    const useSvgGsap = STEPS.some((s) => typeof s.buildSvg === 'function') && typeof window.gsap !== 'undefined';
    const useMp3 = Boolean(manifest && Array.isArray(manifest.steps) && manifest.steps.length === STEPS.length);

    let svgElRoot = document.getElementById('vlSvg');
    if (useSvgGsap && canvasFrame) {
      canvasFrame.classList.add('is-svg-mode');
      if (!svgElRoot) {
        svgElRoot = svgEl('svg', {
          id: 'vlSvg',
          class: 'vl-svg-stage',
          viewBox: '0 0 640 380',
          role: 'img',
          'aria-label': 'Lavagna vettoriale SVG animata sincronizzata con la voce'
        }, canvasFrame);
      }
    }

    const ctx = (!useSvgGsap && canvas) ? canvas.getContext('2d') : null;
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

    const audio = useMp3 ? new Audio() : null;
    if (audio) {
      audio.preload = 'auto';
    }

    const state = {
      stepIdx: 0,
      beatIdx: 0,
      maxRevealedBeat: 0,
      isPlaying: false,
      voiceEnabled: true,
      autoNext: true,
      rate: 1.0,
      visited: new Set([0]),
      tl: null,
      stepTiming: null,
      loadedStepSrc: '',
      pendingSeekSec: null,
      audioErrorFallback: false,
      fallbackClockSec: 0,
      isScrubbing: false,
      wasPlayingBeforeScrub: false,
      playbackToken: 0,
      timerId: null,
      animTime: 0,
      stepElapsed: 0,
      beatElapsed: 0,
      lastFrameTs: performance.now(),
      W: 640,
      H: 380
    };

    /* --- Costruzione Timeline Esatta (da MP3 Manifest o stima fallback) --- */
    const stepTimings = [];
    const timelineSegs = [];
    let totalBaseSec = 1;

    function buildTimingsAndScrubber() {
      stepTimings.length = 0;
      timelineSegs.length = 0;
      let globalCursor = 0;

      STEPS.forEach((step, sIdx) => {
        const mStep = useMp3 ? manifest.steps[sIdx] : null;
        const localBeats = [];
        let localCursor = 0;

        step.beats.forEach((b, bIdx) => {
          const mb = (mStep && mStep.beats && mStep.beats[bIdx]) ? mStep.beats[bIdx] : null;
          const bStart = mb ? mb.start : localCursor;
          const bDur = mb ? Math.max(0.4, mb.dur) : estimateBeatBaseSec(b);
          const bEnd = mb ? mb.end : (bStart + bDur);
          localBeats.push({ start: bStart, end: bEnd, dur: bDur });

          timelineSegs.push({
            stepIdx: sIdx,
            beatIdx: bIdx,
            globalStart: globalCursor + bStart,
            globalEnd: globalCursor + bEnd,
            localStart: bStart,
            localEnd: bEnd,
            dur: bDur,
            stepTitle: stripPlainText(step.title),
            beatLabel: stripPlainText(b.label)
          });
          localCursor = bEnd + 0.45;
        });

        const stepDur = mStep ? Math.max(1, mStep.duration) : Math.max(1, localCursor);
        stepTimings.push({
          stepIdx: sIdx,
          src: mStep ? mStep.src : '',
          globalStart: globalCursor,
          duration: stepDur,
          beats: localBeats
        });
        globalCursor += stepDur;
      });

      totalBaseSec = Math.max(1, globalCursor);

      if (scrubberChapters) {
        scrubberChapters.innerHTML = '';
        stepTimings.forEach((st, idx) => {
          if (idx === 0) return;
          const notch = document.createElement('span');
          notch.className = 'vl-scrubber-notch';
          notch.style.left = `${((st.globalStart / totalBaseSec) * 100).toFixed(2)}%`;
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

    function getCurrentLocalTime() {
      if (useMp3 && audio && !state.audioErrorFallback && !isNaN(audio.currentTime)) {
        return audio.currentTime;
      }
      return state.fallbackClockSec;
    }

    function findBeatIndexAtLocalTime(timing, localSec) {
      if (!timing || !timing.beats.length) return 0;
      let idx = 0;
      for (let i = 0; i < timing.beats.length; i++) {
        if (localSec >= timing.beats[i].start - 0.04) idx = i;
      }
      return idx;
    }

    function findTargetAtGlobalSec(globalSec) {
      const clamped = clamp(globalSec, 0, Math.max(0, totalBaseSec - 0.05));
      for (let i = 0; i < stepTimings.length; i++) {
        const st = stepTimings[i];
        if (clamped < st.globalStart + st.duration || i === stepTimings.length - 1) {
          const localSec = clamp(clamped - st.globalStart, 0, Math.max(0, st.duration - 0.05));
          const beatIdx = findBeatIndexAtLocalTime(st, localSec);
          return { stepIdx: i, beatIdx, localSec, globalSec: clamped };
        }
      }
      return { stepIdx: 0, beatIdx: 0, localSec: 0, globalSec: 0 };
    }

    function syncScrubberUI(overrideGlobalSec = null) {
      const st = stepTimings[state.stepIdx];
      if (!st) return;
      const curGlobal = overrideGlobalSec !== null
        ? overrideGlobalSec
        : st.globalStart + clamp(getCurrentLocalTime(), 0, st.duration);
      const frac = clamp(curGlobal / totalBaseSec, 0, 1);

      if (scrubberFill) scrubberFill.style.width = `${(frac * 100).toFixed(2)}%`;
      if (progressFill) progressFill.style.width = `${(frac * 100).toFixed(2)}%`;
      if (scrubberInput && !state.isScrubbing) {
        scrubberInput.value = String(Math.round(frac * 1000));
      }
      if (timeCurEl) timeCurEl.textContent = formatTime(curGlobal / state.rate);
      if (timeTotalEl) timeTotalEl.textContent = formatTime(totalBaseSec / state.rate);
    }

    /* --- KaTeX sicuro --- */
    function renderMathSafe(el, attempt = 0) {
      if (!el) return;
      if (typeof window.renderMathInElement === 'function' && typeof window.renderTDSMath === 'function') {
        window.renderTDSMath(el);
        return;
      }
      if (attempt < 15) setTimeout(() => renderMathSafe(el, attempt + 1), 180);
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

    function setSpeechPill(mode, text) {
      if (!speechPill || !speechLabel) return;
      speechPill.classList.toggle('is-speaking', mode === 'speaking');
      speechLabel.textContent = text;
    }

    function updateVoiceBadge() {
      if (!voiceBadge) return;
      if (useMp3) {
        voiceBadge.textContent = '🎙️ Diego Neural · MP3 HD';
        voiceBadge.title = 'Audio MP3 alta qualità generato con Microsoft Edge Neural TTS (it-IT-DiegoNeural), sincronizzato 1-a-1 con la timeline vettoriale GSAP.';
        voiceBadge.classList.remove('is-local', 'is-cloud');
        voiceBadge.classList.add('is-neural', 'is-mp3');
      } else {
        voiceBadge.textContent = '🎙️ Voce IT';
      }
    }

    /* --- Costruzione SVG + Timeline GSAP per lo Step corrente --- */
    function buildStepSvgScene(sIdx, initialSec = 0) {
      if (!useSvgGsap || !svgElRoot) return;
      if (state.tl) {
        try { state.tl.kill(); } catch (_) {}
        state.tl = null;
      }
      const step = STEPS[sIdx];
      const timing = stepTimings[sIdx];
      state.stepTiming = timing;

      if (typeof step.buildSvg === 'function') {
        try {
          const tl = step.buildSvg(svgElRoot, window.gsap, timing, SVG_KIT);
          if (tl && typeof tl.time === 'function') {
            // Ancora la durata minima della timeline a timing.duration
            if (tl.duration() < timing.duration) {
              tl.to({}, { duration: 0.01 }, timing.duration);
            }
            tl.pause();
            tl.time(clamp(initialSec, 0, timing.duration));
            state.tl = tl;
          }
        } catch (err) {
          console.error('[TDSVideoLesson] Errore buildSvg step ' + sIdx, err);
        }
      }
    }

    /* --- UI Step Dots, Header, Beat Cards --- */
    function buildTimelineDots() {
      if (!stepDotsEl) return;
      stepDotsEl.innerHTML = '';
      STEPS.forEach((step, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vl-step-dot';
        btn.textContent = String(idx + 1).padStart(2, '0');
        btn.title = `Step ${idx + 1}: ${stripPlainText(step.title)}`;
        btn.addEventListener('click', () => goToStep(idx, state.isPlaying, 0, true));
        stepDotsEl.appendChild(btn);
      });
    }

    function updateChrome() {
      const step = STEPS[state.stepIdx];
      if (stepCounterEl) stepCounterEl.textContent = `Step ${state.stepIdx + 1} / ${STEPS.length}`;
      if (topicChipEl) topicChipEl.textContent = step.topic;
      if (canvasTagEl) canvasTagEl.textContent = step.canvasTag;
      if (jumpLinkEl) {
        jumpLinkEl.href = step.jumpHref;
        jumpLinkEl.textContent = step.jumpLabel;
      }

      if (stepDotsEl) {
        const dots = stepDotsEl.querySelectorAll('.vl-step-dot');
        dots.forEach((d, idx) => {
          d.classList.toggle('is-active', idx === state.stepIdx);
          d.classList.toggle('is-visited', idx !== state.stepIdx && state.visited.has(idx));
        });
      }

      if (prevBtn) prevBtn.disabled = state.stepIdx === 0;
      if (nextBtn) nextBtn.disabled = state.stepIdx === STEPS.length - 1;
      const flatNow = getFlatIndex(state.stepIdx, state.beatIdx);
      if (backBeatBtn) backBeatBtn.disabled = flatNow <= 0;
      if (fwdBeatBtn) fwdBeatBtn.disabled = flatNow >= timelineSegs.length - 1;
      if (playBtn) {
        playBtn.classList.toggle('is-playing', state.isPlaying);
        playBtn.textContent = state.isPlaying ? '⏸ Pausa' : '▶ Play';
      }
      if (voiceToggleBtn) {
        voiceToggleBtn.textContent = state.voiceEnabled ? '🔊 Voce ON' : '🔇 Voce OFF';
      }
      syncScrubberUI();
    }

    function renderStepHeader() {
      const step = STEPS[state.stepIdx];
      if (stepTitleEl) {
        stepTitleEl.innerHTML = step.title;
        renderMathSafe(stepTitleEl);
      }
      if (stepAnalogyEl) {
        stepAnalogyEl.innerHTML = `<strong>Analogia facile:</strong> ${step.analogy}`;
        renderMathSafe(stepAnalogyEl);
      }
    }

    function updateBeatHighlightAndCaption() {
      const step = STEPS[state.stepIdx];
      const beat = step.beats[state.beatIdx];
      if (!beat) return;
      if (beatsListEl) {
        const cards = beatsListEl.querySelectorAll('.vl-beat-card');
        cards.forEach((c, idx) => {
          c.classList.toggle('is-current', idx === state.beatIdx);
          c.classList.toggle('is-done', idx < state.beatIdx);
        });
      }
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

    function renderBeats(animateNewest) {
      const step = STEPS[state.stepIdx];
      if (!beatsListEl) return;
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
          const timing = stepTimings[state.stepIdx];
          const targetSec = (timing && timing.beats[i]) ? timing.beats[i].start : 0;
          seekInsideCurrentStep(targetSec, i);
        });

        beatsListEl.appendChild(card);
        renderMathSafe(card);
      }

      if (tipSlotEl) {
        tipSlotEl.innerHTML = '';
        if (state.maxRevealedBeat >= step.beats.length - 1 && step.tip) {
          const tipEl = document.createElement('div');
          tipEl.className = 'vl-tip-card';
          tipEl.innerHTML = `🎯 ${step.tip}`;
          tipSlotEl.appendChild(tipEl);
          renderMathSafe(tipEl);
        }
      }

      updateBeatHighlightAndCaption();
      const activeCard = beatsListEl.querySelector('.vl-beat-card.is-current');
      if (activeCard && typeof activeCard.scrollIntoView === 'function') {
        activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    /* --- Controllo Audio MP3 sincronizzato con GSAP --- */
    function clearLegacyTimers() {
      state.playbackToken += 1;
      if (state.timerId) { clearTimeout(state.timerId); state.timerId = null; }
      if (!useMp3 && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
    }

    function applyAudioSeek(sec) {
      if (!audio) return;
      const target = Math.max(0, sec);
      if (audio.readyState >= 1) {
        try { audio.currentTime = target; } catch (_) {}
        state.pendingSeekSec = null;
      } else {
        state.pendingSeekSec = target;
      }
    }

    function loadStepAudio(sIdx, startSec, autoPlay) {
      const timing = stepTimings[sIdx];
      state.fallbackClockSec = startSec;
      state.audioErrorFallback = false;

      if (!useMp3 || !audio || !timing || !timing.src) {
        if (autoPlay) startFallbackOrLegacyPlayback();
        return;
      }

      if (state.loadedStepSrc !== timing.src) {
        state.loadedStepSrc = timing.src;
        audio.src = timing.src;
        audio.load();
      }
      audio.playbackRate = state.rate;
      audio.muted = !state.voiceEnabled;
      applyAudioSeek(startSec);

      if (autoPlay) {
        setSpeechPill('speaking', state.voiceEnabled ? 'Diego Neural · Spiegazione attiva…' : 'Modalità muta (timeline sincronizzata)');
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            // Autoplay bloccato o file non ancora pronto: prosegue fluido con clock sincronizzato
            state.audioErrorFallback = true;
            setSpeechPill('idle', 'Premi Play per attivare l’audio');
          });
        }
      } else {
        audio.pause();
        setSpeechPill('idle', 'Premi Play per ascoltare Diego Neural');
      }
    }

    function seekInsideCurrentStep(localSec, forceBeatIdx = null) {
      const timing = stepTimings[state.stepIdx];
      if (!timing) return;
      const clamped = clamp(localSec, 0, Math.max(0, timing.duration - 0.04));
      state.fallbackClockSec = clamped;
      if (useMp3 && audio) applyAudioSeek(clamped);
      if (state.tl) state.tl.time(clamped);

      const newBeat = forceBeatIdx !== null ? forceBeatIdx : findBeatIndexAtLocalTime(timing, clamped);
      const changed = newBeat !== state.beatIdx;
      const revealedNew = newBeat > state.maxRevealedBeat;
      state.beatIdx = newBeat;
      if (revealedNew) state.maxRevealedBeat = newBeat;
      if (revealedNew) renderBeats(false);
      else if (changed) updateBeatHighlightAndCaption();
      else syncScrubberUI();
    }

    function startFallbackOrLegacyPlayback() {
      clearLegacyTimers();
      if (!state.isPlaying) return;
      setSpeechPill('speaking', 'Spiegazione attiva…');
    }

    function onStepEnded() {
      if (!state.isPlaying) return;
      if (state.autoNext && state.stepIdx < STEPS.length - 1) {
        setSpeechPill('idle', 'Passo allo step successivo…');
        const tok = state.playbackToken;
        state.timerId = setTimeout(() => {
          if (tok !== state.playbackToken || !state.isPlaying) return;
          goToStep(state.stepIdx + 1, true, 0, true);
        }, 550);
      } else {
        state.isPlaying = false;
        setSpeechPill('idle', state.stepIdx === STEPS.length - 1 ? 'Videolezione completata! ✓' : 'Step completato');
        updateChrome();
      }
    }

    if (audio) {
      audio.addEventListener('loadedmetadata', () => {
        if (state.pendingSeekSec !== null) {
          try { audio.currentTime = clamp(state.pendingSeekSec, 0, Math.max(0, (audio.duration || 999) - 0.05)); } catch (_) {}
          state.pendingSeekSec = null;
        }
      });
      audio.addEventListener('ended', onStepEnded);
      audio.addEventListener('error', () => {
        state.audioErrorFallback = true;
        if (state.isPlaying) {
          setSpeechPill('idle', 'Audio non raggiungibile · animazione attiva');
        }
      });
    }

    function play() {
      if (state.isPlaying) return;
      state.isPlaying = true;
      updateChrome();
      if (useMp3 && audio && !state.audioErrorFallback) {
        audio.playbackRate = state.rate;
        audio.muted = !state.voiceEnabled;
        const timing = stepTimings[state.stepIdx];
        if (timing && audio.currentTime >= timing.duration - 0.1) {
          applyAudioSeek(0);
          if (state.tl) state.tl.time(0);
          state.beatIdx = 0;
          updateBeatHighlightAndCaption();
        }
        setSpeechPill('speaking', state.voiceEnabled ? 'Diego Neural · Spiegazione attiva…' : 'Modalità muta (timeline sincronizzata)');
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => { state.audioErrorFallback = true; });
        }
      } else {
        startFallbackOrLegacyPlayback();
      }
    }

    function pause() {
      state.isPlaying = false;
      clearLegacyTimers();
      if (audio) audio.pause();
      setSpeechPill('idle', 'In pausa');
      updateChrome();
    }

    function togglePlay() {
      if (state.isPlaying) pause();
      else play();
    }

    function goToStep(idx, autoStart, targetBeat = 0, animate = true, explicitLocalSec = null) {
      const target = clamp(idx, 0, STEPS.length - 1);
      const bTarget = clamp(targetBeat, 0, STEPS[target].beats.length - 1);
      const stepChanged = target !== state.stepIdx || !state.tl;
      clearLegacyTimers();

      const timing = stepTimings[target];
      const startSec = explicitLocalSec !== null
        ? clamp(explicitLocalSec, 0, Math.max(0, timing.duration - 0.04))
        : ((timing && timing.beats[bTarget]) ? timing.beats[bTarget].start : 0);

      state.stepIdx = target;
      state.beatIdx = bTarget;
      state.maxRevealedBeat = stepChanged ? bTarget : Math.max(state.maxRevealedBeat, bTarget);
      state.stepElapsed = startSec;
      state.beatElapsed = 0;
      state.fallbackClockSec = startSec;
      state.visited.add(target);
      state.isPlaying = Boolean(autoStart);

      if (stepChanged || useSvgGsap) {
        buildStepSvgScene(target, startSec);
      } else if (state.tl) {
        state.tl.time(startSec);
      }

      renderStepHeader();
      renderBeats(animate);
      updateChrome();
      loadStepAudio(target, startSec, state.isPlaying);
    }

    function stepBeatDelta(delta) {
      const curFlat = getFlatIndex(state.stepIdx, state.beatIdx);
      const nextFlat = clamp(curFlat + delta, 0, timelineSegs.length - 1);
      if (nextFlat === curFlat) return;
      const seg = timelineSegs[nextFlat];
      if (seg.stepIdx === state.stepIdx) {
        seekInsideCurrentStep(seg.localStart, seg.beatIdx);
      } else {
        goToStep(seg.stepIdx, state.isPlaying, seg.beatIdx, false);
      }
    }

    /* --- Scrubber YouTube Tooltip --- */
    function showScrubberTooltip(frac) {
      if (!scrubberTooltip || !scrubberWrap || !timelineSegs.length) return;
      const tgt = findTargetAtGlobalSec(frac * totalBaseSec);
      const flat = getFlatIndex(tgt.stepIdx, tgt.beatIdx);
      const seg = timelineSegs[flat >= 0 ? flat : 0];
      const w = scrubberWrap.clientWidth || 300;
      const px = clamp(frac * w, 86, Math.max(86, w - 86));
      scrubberTooltip.style.left = `${px.toFixed(1)}px`;
      scrubberTooltip.innerHTML = `<strong>${formatTime(tgt.globalSec / state.rate)}</strong>Step ${seg.stepIdx + 1} · ${seg.beatLabel}`;
      scrubberTooltip.classList.add('is-visible');
    }

    function hideScrubberTooltip() {
      if (scrubberTooltip) scrubberTooltip.classList.remove('is-visible');
    }

    /* --- Legacy Canvas Resize (solo se non in SVG+GSAP mode) --- */
    function resizeCanvas() {
      if (useSvgGsap || !canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state.W = rect.width;
      state.H = rect.height;
    }

    if (!useSvgGsap && canvas) {
      if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resizeCanvas).observe(canvas);
      window.addEventListener('resize', resizeCanvas);
      resizeCanvas();
    }

    /* --- Loop 60fps: Sincronizzazione 1-a-1 audio.currentTime -> GSAP Timeline --- */
    function animationLoop(ts) {
      const dt = Math.min(0.08, (ts - state.lastFrameTs) / 1000);
      state.lastFrameTs = ts;

      if (useSvgGsap) {
        const timing = stepTimings[state.stepIdx];
        if (state.isPlaying && !state.isScrubbing && timing) {
          let localT = 0;
          if (useMp3 && audio && !state.audioErrorFallback && !audio.paused) {
            localT = audio.currentTime;
          } else if (!useMp3 || state.audioErrorFallback) {
            state.fallbackClockSec += dt * state.rate;
            localT = state.fallbackClockSec;
            if (localT >= timing.duration) {
              localT = timing.duration;
              onStepEnded();
            }
          } else {
            localT = getCurrentLocalTime();
          }

          // SINCRONIZZAZIONE ESATTA GSAP <-> MP3 currentTime!
          if (state.tl) state.tl.time(clamp(localT, 0, timing.duration));

          const activeBeat = findBeatIndexAtLocalTime(timing, localT);
          if (activeBeat !== state.beatIdx) {
            state.beatIdx = activeBeat;
            const isNew = activeBeat > state.maxRevealedBeat;
            if (isNew) {
              state.maxRevealedBeat = activeBeat;
              renderBeats(true);
            } else {
              updateBeatHighlightAndCaption();
            }
          } else {
            syncScrubberUI();
          }
        }
      } else if (ctx) {
        // Legacy Canvas fallback per vecchi capitoli archivio
        const speedMul = state.isPlaying ? 1.0 : 0.35;
        state.animTime += dt * speedMul;
        state.stepElapsed += dt;
        state.beatElapsed += dt;
        if (state.isPlaying && !state.isScrubbing) {
          state.fallbackClockSec += dt * state.rate;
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
      }

      requestAnimationFrame(animationLoop);
    }

    /* --- Event Listeners --- */
    if (playBtn) playBtn.addEventListener('click', togglePlay);
    if (prevBtn) prevBtn.addEventListener('click', () => goToStep(state.stepIdx - 1, state.isPlaying));
    if (nextBtn) nextBtn.addEventListener('click', () => goToStep(state.stepIdx + 1, state.isPlaying));
    if (backBeatBtn) backBeatBtn.addEventListener('click', () => stepBeatDelta(-1));
    if (fwdBeatBtn) fwdBeatBtn.addEventListener('click', () => stepBeatDelta(1));
    if (replayBtn) replayBtn.addEventListener('click', () => goToStep(state.stepIdx, true, 0, true, 0));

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
            if (audio) audio.pause();
          }
        }
        const frac = clamp(parseFloat(scrubberInput.value) / 1000, 0, 1);
        const tgt = findTargetAtGlobalSec(frac * totalBaseSec);
        syncScrubberUI(tgt.globalSec);
        showScrubberTooltip(frac);

        if (tgt.stepIdx !== state.stepIdx) {
          goToStep(tgt.stepIdx, false, tgt.beatIdx, false, tgt.localSec);
        } else {
          seekInsideCurrentStep(tgt.localSec, tgt.beatIdx);
        }
      });

      const commitScrub = () => {
        if (!state.isScrubbing) return;
        const frac = clamp(parseFloat(scrubberInput.value) / 1000, 0, 1);
        const tgt = findTargetAtGlobalSec(frac * totalBaseSec);
        const resume = state.wasPlayingBeforeScrub;
        state.isScrubbing = false;
        state.wasPlayingBeforeScrub = false;
        scrubberWrap.classList.remove('is-dragging');
        hideScrubberTooltip();
        if (tgt.stepIdx !== state.stepIdx) {
          goToStep(tgt.stepIdx, resume, tgt.beatIdx, false, tgt.localSec);
        } else {
          seekInsideCurrentStep(tgt.localSec, tgt.beatIdx);
          if (resume) play();
        }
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

    if (voiceToggleBtn) {
      voiceToggleBtn.addEventListener('click', () => {
        state.voiceEnabled = !state.voiceEnabled;
        if (audio) audio.muted = !state.voiceEnabled;
        updateChrome();
        setSpeechPill(
          state.isPlaying ? 'speaking' : 'idle',
          state.voiceEnabled
            ? (state.isPlaying ? 'Diego Neural · Spiegazione attiva…' : 'Diego Neural pronto')
            : 'Audio disattivato (timeline attiva)'
        );
      });
    }

    if (rateSelect) {
      rateSelect.addEventListener('change', () => {
        state.rate = parseFloat(rateSelect.value) || 1.0;
        if (audio) audio.playbackRate = state.rate;
        syncScrubberUI();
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
        if (!useSvgGsap) setTimeout(resizeCanvas, 60);
      });
    }

    if (heroStartBtn) {
      heroStartBtn.addEventListener('click', (ev) => {
        ev.preventDefault();
        const sec = document.getElementById('sec-videolezione');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => { if (!state.isPlaying) play(); }, 300);
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && player.classList.contains('is-cinema')) {
        player.classList.remove('is-cinema');
        if (cinemaBtn) cinemaBtn.textContent = '⛶ Modalità Cinema';
        document.body.style.overflow = '';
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
      if (audio) { try { audio.pause(); } catch (_) {} }
      if (state.tl) { try { state.tl.kill(); } catch (_) {} }
    });

    updateVoiceBadge();
    buildTimelineDots();
    buildTimingsAndScrubber();
    goToStep(0, false, 0, true, 0);
    requestAnimationFrame(animationLoop);
  }

  /* ------------------------------------------------------------------------
     5. MOTORE CINEMA WIDESCREEN 16:9 (1 FORMULA PER VOLTA + SVG GSAP + MP3)
     ------------------------------------------------------------------------ */
  function mountCinemaLesson(STEPS, opts = {}) {
    const player = document.getElementById('vlcPlayer');
    if (!player || !Array.isArray(STEPS) || !STEPS.length) return;

    const manifest = opts.audioManifest || (typeof window !== 'undefined' ? window.TDS_AUDIO_MANIFEST : null);
    const useMp3 = Boolean(manifest && Array.isArray(manifest.steps) && manifest.steps.length === STEPS.length);
    const hasGsap = typeof window !== 'undefined' && typeof window.gsap !== 'undefined';

    const screenEl = document.getElementById('vlcScreen');
    const stepPillEl = document.getElementById('vlcStepPill');
    const slidePillEl = document.getElementById('vlcSlidePill');
    const voicePillEl = document.getElementById('vlcVoicePill');
    const voiceLabelEl = document.getElementById('vlcVoiceLabel');

    const centerEl = document.getElementById('vlcStageCenter');
    const eyebrowEl = document.getElementById('vlcEyebrow');
    const headlineEl = document.getElementById('vlcHeadline');
    const svgSlotEl = document.getElementById('vlcSvgSlot');
    const svgElNode = document.getElementById('vlcSvg');
    const prevFormulaWrap = document.getElementById('vlcPrevFormula');
    const prevFormulaMath = document.getElementById('vlcPrevMath');
    const formulaBoxEl = document.getElementById('vlcFormulaBox');
    const formulaMathEl = document.getElementById('vlcFormulaMath');
    const takeawayEl = document.getElementById('vlcTakeaway');
    const subtitleEl = document.getElementById('vlcSubtitle');
    const slideDotsEl = document.getElementById('vlcSlideDots');
    const playOverlayEl = document.getElementById('vlcPlayOverlay');
    const bigPlayBtn = document.getElementById('vlcBigPlayBtn');

    const scrubberWrap = document.getElementById('vlScrubberWrap');
    const scrubberInput = document.getElementById('vlScrubber');
    const scrubberFill = document.getElementById('vlScrubberFill');
    const scrubberChapters = document.getElementById('vlScrubberChapters');
    const scrubberTooltip = document.getElementById('vlScrubberTooltip');
    const timeCurEl = document.getElementById('vlTimeCur');
    const timeTotalEl = document.getElementById('vlTimeTotal');

    const playBtn = document.getElementById('vlPlayBtn');
    const backBeatBtn = document.getElementById('vlBackBeatBtn');
    const fwdBeatBtn = document.getElementById('vlFwdBeatBtn');
    const replayBtn = document.getElementById('vlReplayBtn');
    const voiceToggleBtn = document.getElementById('vlVoiceToggle');
    const ccBtn = document.getElementById('vlcCcBtn');
    const rateSelect = document.getElementById('vlRateSelect');
    const autoNextCheck = document.getElementById('vlAutoNext');
    const cinemaBtn = document.getElementById('vlCinemaBtn');
    const chaptersBar = document.getElementById('vlcChaptersBar');
    const indexGrid = document.getElementById('vlcIndexGrid');
    const heroStartBtn = document.getElementById('vlHeroStart');

    const audio = useMp3 ? new Audio() : null;
    if (audio) audio.preload = 'auto';

    const state = {
      stepIdx: 0,
      beatIdx: 0,
      isPlaying: false,
      hasStarted: false,
      voiceEnabled: true,
      showCc: true,
      autoNext: true,
      rate: 1.0,
      slideTl: null,
      loadedSrc: '',
      pendingSeekSec: null,
      audioFallback: false,
      fallbackClockSec: 0,
      isScrubbing: false,
      wasPlayingBeforeScrub: false,
      playbackToken: 0,
      timerId: null,
      lastFrameTs: performance.now()
    };

    const stepTimings = [];
    const flatSlides = [];
    let totalBaseSec = 1;

    function renderMathSafe(el, attempt = 0) {
      if (!el) return;
      if (typeof window.renderMathInElement === 'function' && typeof window.renderTDSMath === 'function') {
        window.renderTDSMath(el);
        return;
      }
      if (attempt < 15) setTimeout(() => renderMathSafe(el, attempt + 1), 180);
    }

    function fitFormulaToBox() {
      if (formulaBoxEl && formulaMathEl) {
        formulaMathEl.style.fontSize = '';
        const avail = formulaBoxEl.clientWidth - 28;
        const natural = formulaMathEl.scrollWidth;
        if (avail > 80 && natural > avail) {
          const basePx = parseFloat(window.getComputedStyle(formulaMathEl).fontSize) || 22;
          const fitted = Math.max(11.5, Math.floor(basePx * (avail / natural) * 0.96 * 10) / 10);
          formulaMathEl.style.fontSize = `${fitted}px`;
        }
      }
      if (prevFormulaWrap && prevFormulaMath && prevFormulaWrap.classList.contains('has-prev')) {
        prevFormulaWrap.style.fontSize = '';
        const maxW = (centerEl ? centerEl.clientWidth : 800) - 24;
        const nat = prevFormulaWrap.scrollWidth;
        if (maxW > 80 && nat > maxW) {
          const basePx = parseFloat(window.getComputedStyle(prevFormulaWrap).fontSize) || 13.5;
          const fitted = Math.max(10, Math.floor(basePx * (maxW / nat) * 0.95 * 10) / 10);
          prevFormulaWrap.style.fontSize = `${fitted}px`;
        }
      }
    }

    function renderFormulaTex(container, tex, displayMode = true) {
      if (!container) return;
      if (typeof window.katex !== 'undefined' && typeof window.katex.render === 'function') {
        try {
          window.katex.render(tex, container, {
            displayMode,
            macros: (window.TDS_MATH_CONFIG && window.TDS_MATH_CONFIG.macros) || {},
            throwOnError: false,
            strict: 'ignore'
          });
          requestAnimationFrame(fitFormulaToBox);
          return;
        } catch (_) {}
      }
      container.textContent = displayMode ? `$$${tex}$$` : `$${tex}$`;
      renderMathSafe(container);
      setTimeout(fitFormulaToBox, 260);
    }

    function buildTimings() {
      stepTimings.length = 0;
      flatSlides.length = 0;
      let globalCursor = 0;

      STEPS.forEach((step, sIdx) => {
        const mStep = useMp3 ? manifest.steps[sIdx] : null;
        const localBeats = [];
        let localCursor = 0;

        step.beats.forEach((b, bIdx) => {
          const mb = (mStep && mStep.beats && mStep.beats[bIdx]) ? mStep.beats[bIdx] : null;
          const bStart = mb ? mb.start : localCursor;
          const bDur = mb ? Math.max(0.5, mb.dur) : estimateBeatBaseSec(b);
          const bEnd = mb ? mb.end : (bStart + bDur);
          localBeats.push({ start: bStart, end: bEnd, dur: bDur });
          flatSlides.push({
            flatIdx: flatSlides.length,
            stepIdx: sIdx,
            beatIdx: bIdx,
            globalStart: globalCursor + bStart,
            globalEnd: globalCursor + bEnd,
            localStart: bStart,
            localEnd: bEnd,
            dur: bDur,
            stepShort: step.shortTitle || stripPlainText(step.title),
            headline: stripPlainText(b.headline || b.label || '')
          });
          localCursor = bEnd + 0.45;
        });

        const stepDur = mStep ? Math.max(1, mStep.duration) : Math.max(1, localCursor);
        stepTimings.push({
          stepIdx: sIdx,
          src: mStep ? mStep.src : '',
          globalStart: globalCursor,
          duration: stepDur,
          beats: localBeats
        });
        globalCursor += stepDur;
      });

      totalBaseSec = Math.max(1, globalCursor);

      if (scrubberChapters) {
        scrubberChapters.innerHTML = '';
        stepTimings.forEach((st, idx) => {
          if (idx === 0) return;
          const notch = document.createElement('span');
          notch.className = 'vl-scrubber-notch';
          notch.style.left = `${((st.globalStart / totalBaseSec) * 100).toFixed(2)}%`;
          scrubberChapters.appendChild(notch);
        });
      }
      if (timeTotalEl) timeTotalEl.textContent = formatTime(totalBaseSec / state.rate);
    }

    function buildChaptersAndIndex() {
      if (chaptersBar) {
        chaptersBar.innerHTML = '';
        STEPS.forEach((step, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'vlc-chap-btn';
          btn.innerHTML = `<span class="vlc-chap-num">${idx + 1}</span><span>${step.shortTitle || stripPlainText(step.topic)}</span>`;
          btn.addEventListener('click', () => goToSlide(idx, 0, state.isPlaying));
          chaptersBar.appendChild(btn);
        });
      }
      if (indexGrid) {
        indexGrid.innerHTML = '';
        flatSlides.forEach((sl) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'vlc-idx-item';
          btn.dataset.flat = String(sl.flatIdx);
          btn.innerHTML = `<span class="vlc-idx-time">${formatTime(sl.globalStart)}</span><span>${sl.headline}</span>`;
          btn.addEventListener('click', () => goToSlide(sl.stepIdx, sl.beatIdx, true));
          indexGrid.appendChild(btn);
        });
      }
    }

    function getFlatIndex(sIdx, bIdx) {
      return flatSlides.findIndex((sl) => sl.stepIdx === sIdx && sl.beatIdx === bIdx);
    }

    function getCurrentLocalTime() {
      if (useMp3 && audio && !state.audioFallback && !isNaN(audio.currentTime)) {
        return audio.currentTime;
      }
      return state.fallbackClockSec;
    }

    function findBeatAtLocal(timing, localSec) {
      if (!timing || !timing.beats.length) return 0;
      let idx = 0;
      for (let i = 0; i < timing.beats.length; i++) {
        if (localSec >= timing.beats[i].start - 0.05) idx = i;
      }
      return idx;
    }

    function findTargetAtGlobalSec(globalSec) {
      const clamped = clamp(globalSec, 0, Math.max(0, totalBaseSec - 0.05));
      for (let i = 0; i < stepTimings.length; i++) {
        const st = stepTimings[i];
        if (clamped < st.globalStart + st.duration || i === stepTimings.length - 1) {
          const localSec = clamp(clamped - st.globalStart, 0, Math.max(0, st.duration - 0.05));
          const beatIdx = findBeatAtLocal(st, localSec);
          return { stepIdx: i, beatIdx, localSec, globalSec: clamped };
        }
      }
      return { stepIdx: 0, beatIdx: 0, localSec: 0, globalSec: 0 };
    }

    function syncScrubberUI(overrideGlobalSec = null) {
      const st = stepTimings[state.stepIdx];
      if (!st) return;
      const curGlobal = overrideGlobalSec !== null
        ? overrideGlobalSec
        : st.globalStart + clamp(getCurrentLocalTime(), 0, st.duration);
      const frac = clamp(curGlobal / totalBaseSec, 0, 1);

      if (scrubberFill) scrubberFill.style.width = `${(frac * 100).toFixed(2)}%`;
      if (scrubberInput && !state.isScrubbing) scrubberInput.value = String(Math.round(frac * 1000));
      if (timeCurEl) timeCurEl.textContent = formatTime(curGlobal / state.rate);
      if (timeTotalEl) timeTotalEl.textContent = formatTime(totalBaseSec / state.rate);
    }

    function applyThemeClass(el, theme) {
      if (!el) return;
      el.classList.remove('theme-cyan', 'theme-emerald', 'theme-violet', 'theme-amber', 'theme-coral');
      if (theme) el.classList.add('theme-' + theme);
    }

    function buildSlideDots() {
      if (!slideDotsEl) return;
      const step = STEPS[state.stepIdx];
      slideDotsEl.innerHTML = '';
      step.beats.forEach((b, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'vlc-slide-dot';
        if (i === state.beatIdx) dot.classList.add('is-active');
        else if (i < state.beatIdx) dot.classList.add('is-done');
        dot.title = stripPlainText(b.headline || b.label || `Slide ${i + 1}`);
        dot.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const timing = stepTimings[state.stepIdx];
          const sec = (timing && timing.beats[i]) ? timing.beats[i].start : 0;
          seekCurrentStep(sec, i);
        });
        slideDotsEl.appendChild(dot);
      });
    }

    function renderActiveSlide(animateIn = true, offsetInBeat = 0) {
      const step = STEPS[state.stepIdx];
      const beat = step.beats[state.beatIdx];
      const timing = stepTimings[state.stepIdx];
      const beatMeta = (timing && timing.beats[state.beatIdx]) || { start: 0, dur: 10 };
      const theme = beat.theme || 'cyan';

      if (state.slideTl) {
        try { state.slideTl.kill(); } catch (_) {}
        state.slideTl = null;
      }

      if (stepPillEl) stepPillEl.textContent = `STEP ${state.stepIdx + 1}/${STEPS.length} · ${step.shortTitle || step.topic}`;
      if (slidePillEl) slidePillEl.textContent = `Formula ${state.beatIdx + 1} / ${step.beats.length}`;

      if (eyebrowEl) {
        eyebrowEl.textContent = beat.eyebrow || `PASSAGGIO ${state.beatIdx + 1}`;
        applyThemeClass(eyebrowEl, theme);
      }
      if (headlineEl) {
        headlineEl.innerHTML = beat.headline || beat.label || '';
        renderMathSafe(headlineEl);
      }

      // SVG vettoriale opzionale (solo nelle slide con grafico!)
      if (svgSlotEl && svgElNode) {
        if (typeof beat.buildSvg === 'function') {
          svgSlotEl.classList.add('has-svg');
          if (hasGsap) {
            try {
              const tl = beat.buildSvg(svgElNode, window.gsap, beatMeta.dur, SVG_KIT);
              if (tl && typeof tl.time === 'function') {
                if (tl.duration() < beatMeta.dur) tl.to({}, { duration: 0.01 }, beatMeta.dur);
                tl.pause();
                tl.time(clamp(offsetInBeat, 0, beatMeta.dur));
                state.slideTl = tl;
              }
            } catch (err) {
              console.error('[TDSVideoLesson Cinema] buildSvg error:', err);
            }
          }
        } else {
          svgSlotEl.classList.remove('has-svg');
          while (svgElNode.firstChild) svgElNode.removeChild(svgElNode.firstChild);
        }
      }

      // Piccola formula precedente opzionale (per mostrare da dove arriviamo)
      if (prevFormulaWrap && prevFormulaMath) {
        if (beat.prevTex) {
          prevFormulaWrap.classList.add('has-prev');
          renderFormulaTex(prevFormulaMath, beat.prevTex, false);
        } else {
          prevFormulaWrap.classList.remove('has-prev');
          prevFormulaMath.textContent = '';
        }
      }

      // FORMULA PROTAGONISTA UNICA AL CENTRO (sempre auto-adattata, ZERO scrollbar!)
      if (formulaBoxEl && formulaMathEl) {
        applyThemeClass(formulaBoxEl, theme);
        const tex = beat.tex || (beat.formula && beat.formula.tex) || '';
        renderFormulaTex(formulaMathEl, tex, true);
      }
      requestAnimationFrame(fitFormulaToBox);
      setTimeout(fitFormulaToBox, 180);

      if (takeawayEl) {
        takeawayEl.innerHTML = beat.takeaway || (beat.formula && beat.formula.meaning) || '';
        renderMathSafe(takeawayEl);
      }

      if (subtitleEl) {
        subtitleEl.innerHTML = beat.subtitle || beat.speak || '';
        subtitleEl.classList.toggle('is-hidden', !state.showCc);
      }

      buildSlideDots();
      updateChrome();

      // Transizione fluida GSAP (vecchia formula sparisce -> nuova entra pulita!)
      if (animateIn && hasGsap && centerEl) {
        const targets = [eyebrowEl, headlineEl, formulaBoxEl, takeawayEl].filter(Boolean);
        window.gsap.killTweensOf(targets);
        window.gsap.fromTo(targets,
          { opacity: 0, y: 14, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.42, stagger: 0.055, ease: 'power3.out', clearProps: 'transform' }
        );
      }
    }

    function updateChrome() {
      const flatNow = getFlatIndex(state.stepIdx, state.beatIdx);
      if (backBeatBtn) backBeatBtn.disabled = flatNow <= 0;
      if (fwdBeatBtn) fwdBeatBtn.disabled = flatNow >= flatSlides.length - 1;
      if (playBtn) {
        playBtn.classList.toggle('is-playing', state.isPlaying);
        playBtn.textContent = state.isPlaying ? '⏸ Pausa' : '▶ Play';
      }
      if (voiceToggleBtn) voiceToggleBtn.textContent = state.voiceEnabled ? '🔊' : '🔇';
      if (ccBtn) ccBtn.classList.toggle('is-active', state.showCc);
      if (voicePillEl && voiceLabelEl) {
        voicePillEl.classList.toggle('is-speaking', state.isPlaying && state.voiceEnabled);
        voiceLabelEl.textContent = useMp3
          ? (state.isPlaying ? 'Diego Neural · In corso…' : 'Diego Neural · MP3 HD')
          : 'Modalità visiva';
      }
      if (playOverlayEl) {
        playOverlayEl.classList.toggle('is-hidden', state.isPlaying || state.hasStarted);
      }
      if (chaptersBar) {
        chaptersBar.querySelectorAll('.vlc-chap-btn').forEach((b, i) => {
          b.classList.toggle('is-active', i === state.stepIdx);
        });
      }
      if (indexGrid) {
        indexGrid.querySelectorAll('.vlc-idx-item').forEach((b) => {
          b.classList.toggle('is-active', Number(b.dataset.flat) === flatNow);
        });
      }
      syncScrubberUI();
    }

    function applyAudioSeek(sec) {
      if (!audio) return;
      const target = Math.max(0, sec);
      if (audio.readyState >= 1) {
        try { audio.currentTime = target; } catch (_) {}
        state.pendingSeekSec = null;
      } else {
        state.pendingSeekSec = target;
      }
    }

    function loadStepAudio(sIdx, startSec, autoPlay) {
      const timing = stepTimings[sIdx];
      state.fallbackClockSec = startSec;
      state.audioFallback = false;

      if (!useMp3 || !audio || !timing || !timing.src) return;

      if (state.loadedSrc !== timing.src) {
        state.loadedSrc = timing.src;
        audio.src = timing.src;
        audio.load();
      }
      audio.playbackRate = state.rate;
      audio.muted = !state.voiceEnabled;
      applyAudioSeek(startSec);

      if (autoPlay) {
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => { state.audioFallback = true; });
        }
      } else {
        audio.pause();
      }
    }

    function seekCurrentStep(localSec, forceBeat = null) {
      const timing = stepTimings[state.stepIdx];
      if (!timing) return;
      const clamped = clamp(localSec, 0, Math.max(0, timing.duration - 0.04));
      state.fallbackClockSec = clamped;
      if (useMp3 && audio) applyAudioSeek(clamped);

      const newBeat = forceBeat !== null ? forceBeat : findBeatAtLocal(timing, clamped);
      const offsetInBeat = Math.max(0, clamped - (timing.beats[newBeat] ? timing.beats[newBeat].start : 0));

      if (newBeat !== state.beatIdx) {
        state.beatIdx = newBeat;
        renderActiveSlide(true, offsetInBeat);
      } else {
        if (state.slideTl) state.slideTl.time(offsetInBeat);
        syncScrubberUI();
      }
    }

    function goToSlide(sIdx, bIdx, autoStart, explicitLocalSec = null) {
      state.playbackToken += 1;
      if (state.timerId) { clearTimeout(state.timerId); state.timerId = null; }

      const targetS = clamp(sIdx, 0, STEPS.length - 1);
      const targetB = clamp(bIdx, 0, STEPS[targetS].beats.length - 1);
      const timing = stepTimings[targetS];
      const beatStart = (timing && timing.beats[targetB]) ? timing.beats[targetB].start : 0;
      const startSec = explicitLocalSec !== null
        ? clamp(explicitLocalSec, 0, Math.max(0, timing.duration - 0.04))
        : beatStart;

      state.stepIdx = targetS;
      state.beatIdx = targetB;
      state.fallbackClockSec = startSec;
      state.isPlaying = Boolean(autoStart);
      if (autoStart) state.hasStarted = true;

      renderActiveSlide(true, Math.max(0, startSec - beatStart));
      loadStepAudio(targetS, startSec, state.isPlaying);
    }

    function play() {
      if (state.isPlaying) return;
      state.isPlaying = true;
      state.hasStarted = true;
      updateChrome();
      if (useMp3 && audio && !state.audioFallback) {
        audio.playbackRate = state.rate;
        audio.muted = !state.voiceEnabled;
        const timing = stepTimings[state.stepIdx];
        if (timing && audio.currentTime >= timing.duration - 0.1) {
          seekCurrentStep(0, 0);
        }
        const p = audio.play();
        if (p && typeof p.catch === 'function') p.catch(() => { state.audioFallback = true; });
      }
    }

    function pause() {
      state.isPlaying = false;
      state.playbackToken += 1;
      if (state.timerId) { clearTimeout(state.timerId); state.timerId = null; }
      if (audio) audio.pause();
      updateChrome();
    }

    function togglePlay() {
      if (state.isPlaying) pause();
      else play();
    }

    function stepSlideDelta(delta) {
      const curFlat = getFlatIndex(state.stepIdx, state.beatIdx);
      const nextFlat = clamp(curFlat + delta, 0, flatSlides.length - 1);
      if (nextFlat === curFlat) return;
      const sl = flatSlides[nextFlat];
      if (sl.stepIdx === state.stepIdx) {
        seekCurrentStep(sl.localStart, sl.beatIdx);
      } else {
        goToSlide(sl.stepIdx, sl.beatIdx, state.isPlaying);
      }
    }

    function onStepEnded() {
      if (!state.isPlaying) return;
      if (state.autoNext && state.stepIdx < STEPS.length - 1) {
        const tok = state.playbackToken;
        state.timerId = setTimeout(() => {
          if (tok !== state.playbackToken || !state.isPlaying) return;
          goToSlide(state.stepIdx + 1, 0, true);
        }, 420);
      } else {
        state.isPlaying = false;
        updateChrome();
      }
    }

    if (audio) {
      audio.addEventListener('loadedmetadata', () => {
        if (state.pendingSeekSec !== null) {
          try { audio.currentTime = clamp(state.pendingSeekSec, 0, Math.max(0, (audio.duration || 999) - 0.05)); } catch (_) {}
          state.pendingSeekSec = null;
        }
      });
      audio.addEventListener('ended', onStepEnded);
      audio.addEventListener('error', () => { state.audioFallback = true; });
    }

    function showScrubberTooltip(frac) {
      if (!scrubberTooltip || !scrubberWrap || !flatSlides.length) return;
      const tgt = findTargetAtGlobalSec(frac * totalBaseSec);
      const flat = getFlatIndex(tgt.stepIdx, tgt.beatIdx);
      const sl = flatSlides[flat >= 0 ? flat : 0];
      const w = scrubberWrap.clientWidth || 300;
      const px = clamp(frac * w, 86, Math.max(86, w - 86));
      scrubberTooltip.style.left = `${px.toFixed(1)}px`;
      scrubberTooltip.innerHTML = `<strong>${formatTime(tgt.globalSec / state.rate)}</strong>${sl.headline}`;
      scrubberTooltip.classList.add('is-visible');
    }

    function hideScrubberTooltip() {
      if (scrubberTooltip) scrubberTooltip.classList.remove('is-visible');
    }

    function loop(ts) {
      const dt = Math.min(0.08, (ts - state.lastFrameTs) / 1000);
      state.lastFrameTs = ts;
      const timing = stepTimings[state.stepIdx];

      if (state.isPlaying && !state.isScrubbing && timing) {
        let localT = 0;
        if (useMp3 && audio && !state.audioFallback && !audio.paused) {
          localT = audio.currentTime;
        } else if (!useMp3 || state.audioFallback) {
          state.fallbackClockSec += dt * state.rate;
          localT = state.fallbackClockSec;
          if (localT >= timing.duration) {
            localT = timing.duration;
            onStepEnded();
          }
        } else {
          localT = getCurrentLocalTime();
        }

        const activeBeat = findBeatAtLocal(timing, localT);
        const beatMeta = timing.beats[activeBeat] || { start: 0, dur: 10 };
        const offsetInBeat = Math.max(0, localT - beatMeta.start);

        if (activeBeat !== state.beatIdx) {
          state.beatIdx = activeBeat;
          renderActiveSlide(true, offsetInBeat);
        } else {
          if (state.slideTl) state.slideTl.time(clamp(offsetInBeat, 0, beatMeta.dur));
          syncScrubberUI();
        }
      }

      requestAnimationFrame(loop);
    }

    // Event listeners
    if (screenEl) screenEl.addEventListener('click', togglePlay);
    if (bigPlayBtn) bigPlayBtn.addEventListener('click', (ev) => { ev.stopPropagation(); play(); });
    if (playBtn) playBtn.addEventListener('click', togglePlay);
    if (backBeatBtn) backBeatBtn.addEventListener('click', () => stepSlideDelta(-1));
    if (fwdBeatBtn) fwdBeatBtn.addEventListener('click', () => stepSlideDelta(1));
    if (replayBtn) replayBtn.addEventListener('click', () => goToSlide(state.stepIdx, state.beatIdx, true));

    if (voiceToggleBtn) {
      voiceToggleBtn.addEventListener('click', () => {
        state.voiceEnabled = !state.voiceEnabled;
        if (audio) audio.muted = !state.voiceEnabled;
        updateChrome();
      });
    }
    if (ccBtn) {
      ccBtn.addEventListener('click', () => {
        state.showCc = !state.showCc;
        if (subtitleEl) subtitleEl.classList.toggle('is-hidden', !state.showCc);
        updateChrome();
      });
    }
    if (rateSelect) {
      rateSelect.addEventListener('change', () => {
        state.rate = parseFloat(rateSelect.value) || 1.0;
        if (audio) audio.playbackRate = state.rate;
        syncScrubberUI();
      });
    }
    if (autoNextCheck) {
      autoNextCheck.addEventListener('change', () => { state.autoNext = autoNextCheck.checked; });
    }
    if (cinemaBtn) {
      cinemaBtn.addEventListener('click', () => {
        const active = player.classList.toggle('is-cinema');
        cinemaBtn.textContent = active ? '✕ Esci' : '⛶ Cinema';
        document.body.style.overflow = active ? 'hidden' : '';
        requestAnimationFrame(fitFormulaToBox);
        setTimeout(fitFormulaToBox, 120);
      });
    }
    window.addEventListener('resize', () => { requestAnimationFrame(fitFormulaToBox); });
    if (heroStartBtn) {
      heroStartBtn.addEventListener('click', (ev) => {
        ev.preventDefault();
        const sec = document.getElementById('sec-videolezione');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => { if (!state.isPlaying) play(); }, 280);
      });
    }

    if (scrubberWrap && scrubberInput) {
      scrubberWrap.addEventListener('mousemove', (ev) => {
        const rect = scrubberWrap.getBoundingClientRect();
        if (rect.width <= 0) return;
        showScrubberTooltip(clamp((ev.clientX - rect.left) / rect.width, 0, 1));
      });
      scrubberWrap.addEventListener('mouseleave', () => { if (!state.isScrubbing) hideScrubberTooltip(); });

      scrubberInput.addEventListener('input', () => {
        if (!state.isScrubbing) {
          state.isScrubbing = true;
          state.wasPlayingBeforeScrub = state.isPlaying;
          scrubberWrap.classList.add('is-dragging');
          if (state.isPlaying) { state.isPlaying = false; if (audio) audio.pause(); }
        }
        const frac = clamp(parseFloat(scrubberInput.value) / 1000, 0, 1);
        const tgt = findTargetAtGlobalSec(frac * totalBaseSec);
        syncScrubberUI(tgt.globalSec);
        showScrubberTooltip(frac);
        if (tgt.stepIdx !== state.stepIdx) goToSlide(tgt.stepIdx, tgt.beatIdx, false, tgt.localSec);
        else seekCurrentStep(tgt.localSec, tgt.beatIdx);
      });

      const commitScrub = () => {
        if (!state.isScrubbing) return;
        const frac = clamp(parseFloat(scrubberInput.value) / 1000, 0, 1);
        const tgt = findTargetAtGlobalSec(frac * totalBaseSec);
        const resume = state.wasPlayingBeforeScrub;
        state.isScrubbing = false;
        state.wasPlayingBeforeScrub = false;
        scrubberWrap.classList.remove('is-dragging');
        hideScrubberTooltip();
        if (tgt.stepIdx !== state.stepIdx) goToSlide(tgt.stepIdx, tgt.beatIdx, resume, tgt.localSec);
        else { seekCurrentStep(tgt.localSec, tgt.beatIdx); if (resume) play(); }
      };

      scrubberInput.addEventListener('change', commitScrub);
      scrubberInput.addEventListener('pointerup', commitScrub);
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && player.classList.contains('is-cinema')) {
        player.classList.remove('is-cinema');
        if (cinemaBtn) cinemaBtn.textContent = '⛶ Cinema';
        document.body.style.overflow = '';
        return;
      }
      const tag = (ev.target && ev.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return;
      if (player.classList.contains('is-cinema')) {
        if (ev.code === 'Space') { ev.preventDefault(); togglePlay(); }
        else if (ev.key === 'ArrowLeft') { ev.preventDefault(); stepSlideDelta(-1); }
        else if (ev.key === 'ArrowRight') { ev.preventDefault(); stepSlideDelta(1); }
      }
    });

    window.addEventListener('beforeunload', () => {
      if (audio) { try { audio.pause(); } catch (_) {} }
      if (state.slideTl) { try { state.slideTl.kill(); } catch (_) {} }
    });

    buildTimings();
    buildChaptersAndIndex();
    goToSlide(0, 0, false, 0);
    requestAnimationFrame(loop);
  }

  window.TDSVideoLesson = {
    mount(STEPS, opts) {
      const boot = () => {
        if (document.getElementById('vlcPlayer')) mountCinemaLesson(STEPS, opts);
        else mountVideoLesson(STEPS, opts);
      };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
      else boot();
    },
    svg: SVG_KIT,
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
