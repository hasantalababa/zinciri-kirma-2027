/* ==========================================================================
   ZİNCİRİ KIRMA 2027 · SONSUZLUK
   52-Ring Lemniscate Cartography, Web Audio Fountain-Pen Atelier & State Engine
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'zk2027_sonsuzluk_v1';
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const TR_MONTHS_UPPER = [
    '', 'OCAK', 'ŞUBAT', 'MART', 'NİSAN', 'MAYIS', 'HAZİRAN',
    'TEMMUZ', 'AĞUSTOS', 'EYLÜL', 'EKİM', 'KASIM', 'ARALIK'
  ];
  const TR_MONTHS_TITLE = [
    '', 'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];
  const TR_WEEKDAYS_SHORT = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  const TR_WEEKDAYS_FULL = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];

  const PIGMENTS = {
    amber: {
      name: 'Kehribar',
      main: '#D68838',
      strong: '#B56B1E',
      soft: 'rgba(214, 136, 56, 0.16)',
      wash: '#E59B4C',
      hatch: '#C57424'
    },
    cobalt: {
      name: 'Çivit',
      main: '#2B5B84',
      strong: '#1E4668',
      soft: 'rgba(43, 91, 132, 0.15)',
      wash: '#4479A6',
      hatch: '#244E73'
    },
    sage: {
      name: 'Adaçayı',
      main: '#3D7054',
      strong: '#2B563E',
      soft: 'rgba(61, 112, 84, 0.15)',
      wash: '#558E6F',
      hatch: '#315E45'
    },
    terracotta: {
      name: 'Kiremit',
      main: '#B44938',
      strong: '#923526',
      soft: 'rgba(180, 73, 56, 0.15)',
      wash: '#CB6251',
      hatch: '#9E3C2C'
    }
  };

  const SURFACES = [
    { id: 'paper', label: 'Kâğıt', themeColor: '#F7F3EB', paperHex: '#F7F3EB', inkHex: '#1B1A18', mutedHex: '#6E685F', guideHex: '#BDB6AA' },
    { id: 'parchment', label: 'Parşömen', themeColor: '#EFE6D5', paperHex: '#EFE6D5', inkHex: '#231D16', mutedHex: '#6D6050', guideHex: '#B5A894' },
    { id: 'obsidian', label: 'Gece', themeColor: '#16181B', paperHex: '#16181B', inkHex: '#EFE9DD', mutedHex: '#9C9588', guideHex: '#4A4740' }
  ];

  const PRELUDE_DATES = [
    { iso: '2027-01-01', label: '1 Oca Cum' },
    { iso: '2027-01-02', label: '2 Oca Cmt' },
    { iso: '2027-01-03', label: '3 Oca Paz' }
  ];

  /* ========================================================================
     1. PROCEDURAL WEB AUDIO FOUNTAIN-PEN & SINGING-BOWL SOUND ENGINE
     ======================================================================== */
  class SoundAtelier {
    constructor() {
      this.ctx = null;
      this.enabled = true;
    }

    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    // Crisp graphite/fountain-pen stroke on paper (Days 1, 2, 3)
    playInkStroke(step = 1) {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;

      // Short filtered paper friction noise
      const len = Math.floor(ctx.sampleRate * 0.055);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.sin((i / len) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env * 0.28;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1450 + step * 210, now);
      filter.Q.setValueAtTime(2.4, now);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.22, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);

      // Subtle warm wooden desk resonance
      const osc = ctx.createOscillator();
      const oGain = ctx.createGain();
      const baseFreq = [293.66, 329.63, 369.99][Math.max(0, Math.min(2, step - 1))];
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseFreq, now);
      oGain.gain.setValueAtTime(0.09, now);
      oGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.13);
      osc.connect(oGain);
      oGain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    }

    // Day 4: "Halka Kapanır, İçini Boya!" — Warm harmonic singing-bowl chime + brush sweep
    playRingClosed() {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const freqs = [293.66, 440.0, 554.37, 659.25]; // D major add9 warm chord

      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, now + idx * 0.028);

        const peak = 0.11 / (1 + idx * 0.35);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.028);
        gain.gain.linearRampToValueAtTime(peak, now + idx * 0.028 + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0006, now + 0.68 + idx * 0.06);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.028);
        osc.stop(now + 0.78 + idx * 0.06);
      });
    }

    // Days 5, 6, 7: Crown Ray ignited — Crystalline upper harmonic
    playCrownRay(dayNum = 5) {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const map = { 5: 739.99, 6: 880.0, 7: 1108.73 };
      const freq = map[dayNum] || 880;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.1, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0006, now + 0.34);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.36);

      if (dayNum === 7) {
        // Perfect 7/7 subtle octave shimmer
        const osc2 = ctx.createOscillator();
        const g2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 1.5, now + 0.05);
        g2.gain.setValueAtTime(0.06, now + 0.05);
        g2.gain.exponentialRampToValueAtTime(0.0006, now + 0.45);
        osc2.connect(g2);
        g2.connect(ctx.destination);
        osc2.start(now + 0.05);
        osc2.stop(now + 0.47);
      }
    }

    playUndo() {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(165, now + 0.09);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    }
  }

  const sound = new SoundAtelier();

  function pulseHaptic(ms = 12) {
    if (navigator.vibrate) {
      try { navigator.vibrate(ms); } catch (_) {}
    }
  }

  /* ========================================================================
     2. 2027 CALENDAR & EXACT 52-RING LEMNISCATE CARTOGRAPHY ENGINE
     ======================================================================== */
  function pad2(n) {
    return n < 10 ? `0${n}` : `${n}`;
  }

  function formatISO(d) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function addDays(baseDate, days) {
    const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + days);
    return d;
  }

  function build2027WeeksAndGeometry() {
    const CX = 700.0;
    const CY = 392.0;
    const A = 596.0;
    const B = 706.0;
    const K = 0.85;

    function rawPoint(t) {
      const s = Math.sin(t);
      const c = Math.cos(t);
      const den = 1.0 + K * s * s;
      return {
        x: CX + (A * c) / den,
        y: CY + (B * s * c) / den
      };
    }

    function sampleLobe(t0, t1, nIntervals, isLeftLobe) {
      const SAMPLES = 16000;
      const pts = new Array(SAMPLES + 1);
      const cum = new Array(SAMPLES + 1);
      cum[0] = 0;
      pts[0] = rawPoint(t0);

      for (let i = 1; i <= SAMPLES; i++) {
        const t = t0 + ((t1 - t0) * i) / SAMPLES;
        pts[i] = rawPoint(t);
        cum[i] = cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      }

      const total = cum[SAMPLES];
      const nodes = [];
      let idx = 0;

      for (let k = 1; k < nIntervals; k++) {
        const target = (total * k) / nIntervals;
        while (idx < SAMPLES && cum[idx + 1] < target) idx++;
        const seg = cum[idx + 1] - cum[idx] || 1e-9;
        const frac = (target - cum[idx]) / seg;
        const t = t0 + ((t1 - t0) * (idx + frac)) / SAMPLES;
        const p = rawPoint(t);

        const dt = 1e-4;
        const p1 = rawPoint(t - dt);
        const p2 = rawPoint(t + dt);
        let tx = p2.x - p1.x;
        let ty = p2.y - p1.y;
        const tl = Math.hypot(tx, ty) || 1;
        tx /= tl;
        ty /= tl;

        // Outward normal vector pointing away from lobe interior
        const nx = isLeftLobe ? -ty : ty;
        const ny = isLeftLobe ? tx : -tx;

        nodes.push({ x: p.x, y: p.y, nx, ny, lobe: isLeftLobe ? 'left' : 'right' });
      }
      return nodes;
    }

    // Center W1 + 26 Left Lobe rings (W2..W27) + 25 Right Lobe rings (W28..W52) = 52 Rings
    const centerNode = { x: CX, y: CY, nx: 0, ny: -1, lobe: 'center' };
    const leftNodes = sampleLobe(Math.PI / 2, (3 * Math.PI) / 2, 27, true);
    const rightNodes = sampleLobe((3 * Math.PI) / 2, (5 * Math.PI) / 2, 26, false);
    const geomNodes = [centerNode, ...leftNodes, ...rightNodes];

    const weeks = [];
    const firstMonday = new Date(2027, 0, 4);
    const seenMonths = new Set();

    for (let i = 0; i < 52; i++) {
      const mon = addDays(firstMonday, i * 7);
      const sun = addDays(mon, 6);
      const g = geomNodes[i];
      const month = mon.getMonth() + 1;
      const isFirstMondayOfMonth = !seenMonths.has(month);
      if (isFirstMondayOfMonth) seenMonths.add(month);

      const days = [];
      for (let d = 0; d < 7; d++) {
        const cur = addDays(mon, d);
        days.push({
          dow: d,
          shortName: TR_WEEKDAYS_SHORT[d],
          fullName: TR_WEEKDAYS_FULL[d],
          dayNum: cur.getDate(),
          month: cur.getMonth() + 1,
          year: cur.getFullYear(),
          iso: formatISO(cur)
        });
      }

      const rangeText = mon.getMonth() === sun.getMonth()
        ? `${mon.getDate()} – ${sun.getDate()} ${TR_MONTHS_TITLE[month]} ${sun.getFullYear()}`
        : `${mon.getDate()} ${TR_MONTHS_TITLE[month]} – ${sun.getDate()} ${TR_MONTHS_TITLE[sun.getMonth() + 1]} ${sun.getFullYear()}`;

      weeks.push({
        index: i + 1, // 1..52
        mondayDay: mon.getDate(),
        month,
        monthUpper: TR_MONTHS_UPPER[month],
        monthTitle: TR_MONTHS_TITLE[month],
        isFirstMondayOfMonth,
        mondayISO: formatISO(mon),
        sundayISO: formatISO(sun),
        rangeText,
        days,
        x: g.x,
        y: g.y,
        nx: g.nx,
        ny: g.ny,
        lobe: g.lobe
      });
    }

    return weeks;
  }

  const WEEKS_2027 = build2027WeeksAndGeometry();
  const RING_RADIUS = 22.8;

  /* ========================================================================
     3. APPLICATION STATE & PERSISTENCE
     ======================================================================== */
  function createBlankChain({
    id,
    name = 'Ana Sonsuzluk Zincirim',
    leftVow = '',
    rightVow = '',
    minRule = '',
    pigment = 'amber'
  } = {}) {
    return {
      id: id || `chain_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      name,
      leftVow,
      rightVow,
      minRule,
      pigment,
      prelude: {}, // { '2027-01-01': true, ... }
      weeks: {}    // { '1': { days: [bool x7], note: '', depth: 'flow' } }
    };
  }

  function loadInitialState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.chains) && parsed.chains.length > 0) {
          return {
            surface: SURFACES.some((s) => s.id === parsed.surface) ? parsed.surface : 'paper',
            soundEnabled: parsed.soundEnabled !== false,
            activeChainId: parsed.chains.some((c) => c.id === parsed.activeChainId)
              ? parsed.activeChainId
              : parsed.chains[0].id,
            chains: parsed.chains
          };
        }
      }
    } catch (_) {}

    const first = createBlankChain({
      id: 'chain_primary_2027',
      name: 'Ana Sonsuzluk Zincirim',
      leftVow: '',
      rightVow: '',
      minRule: 'Zor günde bile en az 20 dakika odaklanmak',
      pigment: 'amber'
    });

    return {
      surface: 'paper',
      soundEnabled: true,
      activeChainId: first.id,
      chains: [first]
    };
  }

  const state = loadInitialState();
  sound.enabled = state.soundEnabled;

  // Ephemeral UI State
  const ui = {
    activeView: 'poster',     // 'poster' | 'ledger' | 'insights'
    selectedWeek: detectDefaultWeekIndex(),
    touchMode: 'inspect',     // 'inspect' | 'brush'
    cameraPreset: 'full',     // 'full' | 'left' | 'right' | 'focus'
    currentViewBox: [0, 0, 1400, 845],
    animFrame: null,
    fullCanvas: false,
    ledgerFilter: 'all',
    ledgerSearch: '',
    isSimulating: false,
    simTimer: null,
    simBackupWeeks: null,
    editingNewChain: false
  };

  function saveState() {
    if (ui.isSimulating) return; // Never overwrite real user storage with simulation frames
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        surface: state.surface,
        soundEnabled: state.soundEnabled,
        activeChainId: state.activeChainId,
        chains: state.chains
      }));
    } catch (_) {}
  }

  function getActiveChain() {
    return state.chains.find((c) => c.id === state.activeChainId) || state.chains[0];
  }

  function getWeekRecord(chain, weekIndex) {
    const key = String(weekIndex);
    if (!chain.weeks[key]) {
      chain.weeks[key] = {
        days: [false, false, false, false, false, false, false],
        note: '',
        depth: 'flow'
      };
    }
    const rec = chain.weeks[key];
    if (!Array.isArray(rec.days) || rec.days.length !== 7) {
      rec.days = [false, false, false, false, false, false, false];
    }
    return rec;
  }

  function getWeekCount(chain, weekIndex) {
    const rec = chain.weeks[String(weekIndex)];
    if (!rec || !Array.isArray(rec.days)) return 0;
    let c = 0;
    for (let i = 0; i < 7; i++) if (rec.days[i]) c++;
    return c;
  }

  function detectRealClockContext() {
    const now = new Date();
    const todayLocal = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayISO = formatISO(todayLocal);
    const jan1 = new Date(2027, 0, 1);
    const jan4 = new Date(2027, 0, 4);
    const jan2_2028 = new Date(2028, 0, 2);

    if (todayLocal < jan1) {
      const daysTo2027 = Math.round((jan1 - todayLocal) / 86400000);
      const daysToRing1 = Math.round((jan4 - todayLocal) / 86400000);
      return {
        phase: 'pre2027',
        todayISO,
        daysTo2027,
        daysToRing1,
        weekIndex: 1,
        dow: 0
      };
    }

    if (todayLocal >= jan1 && todayLocal < jan4) {
      const daysToRing1 = Math.round((jan4 - todayLocal) / 86400000);
      return {
        phase: 'prelude',
        todayISO,
        daysToRing1,
        weekIndex: 1,
        dow: 0
      };
    }

    if (todayLocal >= jan4 && todayLocal <= jan2_2028) {
      const diffDays = Math.floor((todayLocal - jan4) / 86400000);
      const weekIndex = Math.min(52, Math.max(1, Math.floor(diffDays / 7) + 1));
      const dow = ((diffDays % 7) + 7) % 7;
      return {
        phase: 'active2027',
        todayISO,
        weekIndex,
        dow
      };
    }

    return {
      phase: 'post2027',
      todayISO,
      weekIndex: 52,
      dow: 6
    };
  }

  function detectDefaultWeekIndex() {
    return detectRealClockContext().weekIndex;
  }

  /* ========================================================================
     4. SVG RING GEOMETRY BUILDERS (POSTER + MINIATURE + HERO + EXPORT)
     ======================================================================== */
  function polarCW(cx, cy, r, degFrom12) {
    const rad = ((degFrom12 - 90) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    };
  }

  function describeArcCW(cx, cy, r, startDeg, endDeg) {
    const start = polarCW(cx, cy, r, startDeg);
    const end = polarCW(cx, cy, r, endDeg);
    const span = endDeg - startDeg;
    const largeArc = span > 180 ? 1 : 0;
    return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
  }

  /**
   * Builds SVG markup string for a single Barış Özcan 2027 ring at (cx, cy)
   * with count 0..7, outward normal (nx, ny), radius r, and optional label.
   */
  function buildRingInnerMarkup({
    cx,
    cy,
    r,
    count,
    nx = 0,
    ny = -1,
    label = '',
    hasNote = false,
    inkColor,
    guideColor,
    paperColor,
    pigmentColor,
    hatchId = 'activeHatchPattern',
    strokeScale = 1
  }) {
    const parts = [];
    const isClosed = count >= 4;

    // Base paper disc
    parts.push(
      `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${r.toFixed(2)}" fill="${paperColor}" />`
    );

    // Day 4+: "Halka kapanır, içini boya" — diagonal hand-colored hatch fill
    if (isClosed) {
      parts.push(
        `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${(r - 0.9).toFixed(2)}" fill="url(#${hatchId})" />`
      );
    }

    // 4 Empty Quarter Guide Arcs (shown for remaining unearned quarters)
    const guideStroke = (1.35 * strokeScale).toFixed(2);
    const quarters = [
      [7, 83],
      [97, 173],
      [187, 263],
      [277, 353]
    ];

    if (!isClosed) {
      for (let q = count; q < 4; q++) {
        const [a0, a1] = quarters[q];
        parts.push(
          `<path d="${describeArcCW(cx, cy, r, a0, a1)}" fill="none" stroke="${guideColor}" stroke-width="${guideStroke}" stroke-linecap="round" />`
        );
      }
    }

    // Earned Inked Ring Stroke (1=90°, 2=180°, 3=270°, 4+=full 360° circle)
    const inkStroke = ((isClosed ? 2.95 : 2.75) * strokeScale).toFixed(2);
    if (count >= 4) {
      parts.push(
        `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${r.toFixed(2)}" fill="none" stroke="${inkColor}" stroke-width="${inkStroke}" />`
      );
    } else if (count >= 1) {
      const endAngle = count * 90;
      parts.push(
        `<path d="${describeArcCW(cx, cy, r, 0, endAngle)}" fill="none" stroke="${inkColor}" stroke-width="${inkStroke}" stroke-linecap="round" />`
      );
    }

    // 3 Outward-Normal Crown Rays (5., 6., 7. gün)
    const baseAngleRad = Math.atan2(ny, nx);
    const rayOffsetsDeg = [-24, 0, 24];

    for (let rIdx = 0; rIdx < 3; rIdx++) {
      const offRad = (rayOffsetsDeg[rIdx] * Math.PI) / 180;
      const ang = baseAngleRad + offRad;
      const innerR = r + 4.2 * strokeScale;
      const outerR = r + (rIdx === 1 ? 12.2 : 10.4) * strokeScale;
      const x1 = cx + innerR * Math.cos(ang);
      const y1 = cy + innerR * Math.sin(ang);
      const x2 = cx + outerR * Math.cos(ang);
      const y2 = cy + outerR * Math.sin(ang);

      const isLit = count >= 5 + rIdx;
      const rayColor = isLit ? inkColor : guideColor;
      const rayWidth = ((isLit ? 2.55 : 1.2) * strokeScale).toFixed(2);
      const rayOpacity = isLit ? '1' : '0.68';

      parts.push(
        `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="${rayColor}" stroke-width="${rayWidth}" stroke-opacity="${rayOpacity}" stroke-linecap="round" />`
      );
    }

    // Date Numeral Centered Inside Circle
    if (label !== '') {
      const fontSize = (r * 0.66).toFixed(1);
      parts.push(
        `<text x="${cx.toFixed(2)}" y="${(cy + r * 0.23).toFixed(2)}" text-anchor="middle" font-family="'Barlow Condensed', 'Oswald', 'Arial Narrow', sans-serif" font-weight="600" font-size="${fontSize}" fill="${inkColor}" style="pointer-events:none">${escapeXml(String(label))}</text>`
      );
    }

    // Optional Tiny Reflection Note Indicator Dot
    if (hasNote) {
      const dotColor = isClosed ? inkColor : pigmentColor;
      parts.push(
        `<circle cx="${cx.toFixed(2)}" cy="${(cy + r * 0.63).toFixed(2)}" r="${(2.1 * strokeScale).toFixed(2)}" fill="${dotColor}" opacity="0.85" />`
      );
    }

    return parts.join('');
  }

  function escapeXml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  /* ========================================================================
     5. COMPLETE POSTER SVG RENDERER (INTERACTIVE SCREEN & EXPORT)
     ======================================================================== */
  function getCurrentSurfaceMeta() {
    return SURFACES.find((s) => s.id === state.surface) || SURFACES[0];
  }

  function getActivePigmentMeta(chain) {
    return PIGMENTS[chain.pigment] || PIGMENTS.amber;
  }

  function applyThemeVariables() {
    const chain = getActiveChain();
    const pig = getActivePigmentMeta(chain);
    const surf = getCurrentSurfaceMeta();

    document.documentElement.setAttribute('data-surface', surf.id);
    const root = document.documentElement.style;
    root.setProperty('--pigment', pig.main);
    root.setProperty('--pigment-strong', pig.strong);
    root.setProperty('--pigment-soft', pig.soft);
    root.setProperty('--pigment-hatch', pig.hatch);

    const metaTheme = document.getElementById('metaThemeColor');
    if (metaTheme) metaTheme.setAttribute('content', surf.themeColor);

    const surfaceLabel = document.getElementById('surfaceLabel');
    if (surfaceLabel) surfaceLabel.textContent = surf.label;

    const dot = document.getElementById('activeChainDot');
    if (dot) dot.style.backgroundColor = pig.main;
  }

  function buildConnectorSegment(x1, y1, x2, y2, trimStart, trimEnd, stroke, width, dash = '') {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy) || 1;
    if (dist <= trimStart + trimEnd + 2) return '';
    const ux = dx / dist;
    const uy = dy / dist;
    const sx = x1 + ux * trimStart;
    const sy = y1 + uy * trimStart;
    const ex = x2 - ux * trimEnd;
    const ey = y2 - uy * trimEnd;
    const dashAttr = dash ? ` stroke-dasharray="${dash}"` : '';
    return `<line x1="${sx.toFixed(2)}" y1="${sy.toFixed(2)}" x2="${ex.toFixed(2)}" y2="${ey.toFixed(2)}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"${dashAttr} />`;
  }

  /**
   * Builds the full 1400x845 Sonsuzluk Poster SVG markup.
   * When forExport === true, includes clean standalone background, crisp margins,
   * and omits interactive selection halos.
   */
  function generatePosterSVGMarkup({ forExport = false } = {}) {
    const chain = getActiveChain();
    const surf = getCurrentSurfaceMeta();
    const pig = getActivePigmentMeta(chain);
    const clock = detectRealClockContext();

    const ink = surf.inkHex;
    const muted = surf.mutedHex;
    const guide = surf.guideHex;
    const paper = surf.paperHex;
    const hatchId = forExport ? 'exportHatchPattern' : 'screenHatchPattern';

    const out = [];

    // Defs: Diagonal coloured-pencil hatch pattern
    out.push(`<defs>
      <pattern id="${hatchId}" width="6.5" height="6.5" patternUnits="userSpaceOnUse" patternTransform="rotate(36)">
        <rect width="6.5" height="6.5" fill="${pig.wash}" fill-opacity="${state.surface === 'obsidian' ? '0.34' : '0.44'}" />
        <line x1="0" y1="0" x2="0" y2="6.5" stroke="${pig.hatch}" stroke-width="2.1" stroke-opacity="${state.surface === 'obsidian' ? '0.72' : '0.62'}" />
      </pattern>
    </defs>`);

    if (forExport) {
      out.push(`<rect x="0" y="0" width="1400" height="845" fill="${paper}" />`);
    }

    // 1. Poster Top Typography (Faithful to Barış Özcan 2027 Sonsuzluk Header)
    out.push(
      `<text x="64" y="62" font-family="'Barlow Condensed', 'Oswald', 'Arial Narrow', sans-serif" font-style="italic" font-weight="700" font-size="46" letter-spacing="1.2" fill="${ink}">ZİNCİRİ KIRMA</text>`
    );

    if (state.chains.length > 1 || (chain.name && chain.name !== 'Ana Sonsuzluk Zincirim')) {
      out.push(
        `<text x="66" y="88" font-family="'Newsreader', Georgia, serif" font-style="italic" font-size="16.5" fill="${muted}">${escapeXml(chain.name)}</text>`
      );
    }

    out.push(
      `<text x="1336" y="62" text-anchor="end" font-family="'Barlow Condensed', 'Oswald', 'Arial Narrow', sans-serif" font-style="italic" font-weight="700" font-size="46" letter-spacing="1" fill="${pig.main}">2027</text>`
    );

    // 2. Connecting Infinity Bridges Between Consecutive Rings (W1 -> W2 ... -> W52 -> W1)
    out.push('<g class="infinity-connectors">');
    for (let i = 0; i < 52; i++) {
      const curr = WEEKS_2027[i];
      const next = WEEKS_2027[(i + 1) % 52];
      const bothClosed = getWeekCount(chain, curr.index) >= 4 && getWeekCount(chain, next.index) >= 4;
      const bridgeColor = bothClosed ? pig.main : guide;
      const bridgeWidth = bothClosed ? '2.4' : '1.45';

      if (curr.index === 27 && next.index === 28) {
        // Special diagonal pass-under bridge behind Center W1 (5 Temmuz -> under 4 Ocak -> 12 Temmuz)
        const w1 = WEEKS_2027[0];
        out.push(buildConnectorSegment(curr.x, curr.y, w1.x, w1.y, RING_RADIUS + 4, RING_RADIUS + 6, bridgeColor, bridgeWidth));
        out.push(buildConnectorSegment(w1.x, w1.y, next.x, next.y, RING_RADIUS + 6, RING_RADIUS + 4, bridgeColor, bridgeWidth));
      } else if (curr.index === 1 && next.index === 2) {
        // W1 -> W2 with directional black arrowhead pointing up-left (exact poster detail!)
        const dx = next.x - curr.x;
        const dy = next.y - curr.y;
        const dist = Math.hypot(dx, dy) || 1;
        const ux = dx / dist;
        const uy = dy / dist;
        const px = -uy;
        const py = ux;

        const tipX = curr.x + ux * (RING_RADIUS + 14.5);
        const tipY = curr.y + uy * (RING_RADIUS + 14.5);
        const baseX = curr.x + ux * (RING_RADIUS + 5.5);
        const baseY = curr.y + uy * (RING_RADIUS + 5.5);

        out.push(buildConnectorSegment(curr.x, curr.y, next.x, next.y, RING_RADIUS + 13, RING_RADIUS + 4.5, bridgeColor, bridgeWidth));
        out.push(
          `<polygon points="${tipX.toFixed(2)},${tipY.toFixed(2)} ${(baseX + px * 4.2).toFixed(2)},${(baseY + py * 4.2).toFixed(2)} ${(baseX - px * 4.2).toFixed(2)},${(baseY - py * 4.2).toFixed(2)}" fill="${ink}" />`
        );
      } else {
        out.push(
          buildConnectorSegment(curr.x, curr.y, next.x, next.y, RING_RADIUS + 4.5, RING_RADIUS + 4.5, bridgeColor, bridgeWidth)
        );
      }
    }
    out.push('</g>');

    // 3. Twelve Month Labels Along the Interior of the Loop (Matching PDF typography & positions)
    out.push('<g class="month-labels">');
    WEEKS_2027.forEach((w) => {
      if (!w.isFirstMondayOfMonth) return;
      let lx;
      let ly;
      let anchor = 'middle';

      if (w.month === 1) {
        // OCAK centered cleanly in the open V-valley above rings 11 & 12
        lx = w.x;
        ly = w.y - 78;
      } else if (w.month === 7) {
        // TEMMUZ cleanly to the left of ring 5 (W27)
        lx = w.x - 36;
        ly = w.y + 5;
        anchor = 'end';
      } else {
        const inX = -w.nx;
        const inY = -w.ny;
        if (inX > 0.35) {
          anchor = 'start';
          lx = w.x + inX * 35;
          ly = w.y + inY * 38 + 5;
        } else if (inX < -0.35) {
          anchor = 'end';
          lx = w.x + inX * 35;
          ly = w.y + inY * 38 + 5;
        } else {
          anchor = 'middle';
          lx = w.x + inX * 46;
          ly = w.y + inY * 46 + 5;
        }
      }

      out.push(
        `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" font-family="'Barlow Condensed', 'Oswald', 'Arial Narrow', sans-serif" font-style="italic" font-weight="700" font-size="14.5" letter-spacing="0.6" fill="${ink}">${w.monthUpper}</text>`
      );
    });
    out.push('</g>');

    // 4. Left Lobe & Right Lobe Philosophical Vows
    const leftCenterX = 384;
    const lobePromptY = 355;
    const lobeLineY = 446;

    const leftVowText = (chain.leftVow || '').trim();
    const rightVowText = (chain.rightVow || '').trim();

    // Left Lobe Vow Group
    out.push(`<g class="vow-hotspot" data-vow="left" role="${forExport ? 'presentation' : 'button'}" tabindex="${forExport ? '-1' : '0'}" aria-label="Sol lop niyetini düzenle">`);
    out.push(`<rect x="${leftCenterX - 185}" y="${lobePromptY - 24}" width="370" height="118" fill="transparent" />`);
    out.push(
      `<text x="${leftCenterX}" y="${lobePromptY}" text-anchor="middle" font-family="'Newsreader', Georgia, serif" font-style="italic" font-size="19" fill="${ink}">Sonucunu hazır verseler bile</text>`
    );
    out.push(
      `<text x="${leftCenterX}" y="${lobePromptY + 25}" text-anchor="middle" font-family="'Newsreader', Georgia, serif" font-style="italic" font-size="19" fill="${ink}">yapmak istediğim şey</text>`
    );

    if (leftVowText) {
      const leftFontSize = leftVowText.length > 42 ? 15.5 : leftVowText.length > 28 ? 17.5 : 20;
      out.push(
        `<text x="${leftCenterX}" y="${lobeLineY - 10}" text-anchor="middle" font-family="'Newsreader', Georgia, serif" font-weight="500" font-size="${leftFontSize}" fill="${pig.strong}">${escapeXml(leftVowText)}</text>`
      );
    } else if (!forExport) {
      out.push(
        `<text class="vow-edit-hint" x="${leftCenterX}" y="${lobeLineY - 10}" text-anchor="middle" font-family="'Newsreader', Georgia, serif" font-style="italic" font-size="15" fill="${muted}" opacity="0.72">Yazmak için dokun...</text>`
      );
    }
    out.push(
      `<line class="vow-line" x1="${leftCenterX - 156}" y1="${lobeLineY}" x2="${leftCenterX + 156}" y2="${lobeLineY}" stroke="${ink}" stroke-width="1.15" stroke-opacity="0.65" />`
    );
    out.push('</g>');

    // Right Lobe Vow Group
    const rightCenterX = 1016;
    out.push(`<g class="vow-hotspot" data-vow="right" role="${forExport ? 'presentation' : 'button'}" tabindex="${forExport ? '-1' : '0'}" aria-label="Sağ lop yılın adını düzenle">`);
    out.push(`<rect x="${rightCenterX - 185}" y="${lobePromptY - 24}" width="370" height="118" fill="transparent" />`);
    out.push(
      `<text x="${rightCenterX}" y="${lobePromptY}" text-anchor="middle" font-family="'Newsreader', Georgia, serif" font-style="italic" font-size="19" fill="${ink}">Bir yıl sonra bu yılı</text>`
    );
    out.push(
      `<text x="${rightCenterX}" y="${lobePromptY + 25}" text-anchor="middle" font-family="'Newsreader', Georgia, serif" font-style="italic" font-size="19" fill="${ink}">hangi adla anacağım</text>`
    );

    const lineStartX = rightCenterX - 158;
    const lineEndX = rightCenterX + 122;
    const lineMidX = (lineStartX + lineEndX) / 2;

    if (rightVowText) {
      const rightFontSize = rightVowText.length > 24 ? 17 : 21;
      out.push(
        `<text x="${lineMidX}" y="${lobeLineY - 10}" text-anchor="middle" font-family="'Newsreader', Georgia, serif" font-weight="500" font-size="${rightFontSize}" fill="${pig.strong}">${escapeXml(rightVowText)}</text>`
      );
    } else if (!forExport) {
      out.push(
        `<text class="vow-edit-hint" x="${lineMidX}" y="${lobeLineY - 10}" text-anchor="middle" font-family="'Newsreader', Georgia, serif" font-style="italic" font-size="15" fill="${muted}" opacity="0.72">Yılına bir ad ver...</text>`
      );
    }

    out.push(
      `<line class="vow-line" x1="${lineStartX}" y1="${lobeLineY}" x2="${lineEndX}" y2="${lobeLineY}" stroke="${ink}" stroke-width="1.15" stroke-opacity="0.65" />`
    );
    out.push(
      `<text x="${lineEndX + 10}" y="${lobeLineY}" font-family="'Barlow Condensed', 'Oswald', 'Arial Narrow', sans-serif" font-weight="700" font-size="25" letter-spacing="0.8" fill="${ink}">YIL</text>`
    );
    out.push('</g>');

    // 5. All 52 Interactive Rings
    out.push('<g class="rings-layer">');
    WEEKS_2027.forEach((w) => {
      const rec = chain.weeks[String(w.index)];
      const count = getWeekCount(chain, w.index);
      const hasNote = Boolean(rec && rec.note && rec.note.trim().length > 0);
      const isSelected = !forExport && ui.selectedWeek === w.index;
      const isCurrentWeek = !forExport && clock.phase === 'active2027' && clock.weekIndex === w.index;

      const cls = [
        'ring-node',
        isSelected ? 'is-selected' : '',
        isCurrentWeek ? 'is-current-week' : ''
      ].filter(Boolean).join(' ');

      out.push(
        `<g class="${cls}" data-week="${w.index}" role="${forExport ? 'presentation' : 'button'}" tabindex="${forExport ? '-1' : '0'}" aria-label="${w.index}. Halka: ${w.rangeText}, ${count} gün tamamlandı">`
      );

      if (!forExport) {
        // Generous finger-friendly hit circle
        out.push(`<circle class="ring-hit" cx="${w.x.toFixed(2)}" cy="${w.y.toFixed(2)}" r="${(RING_RADIUS + 10).toFixed(2)}" />`);
        if (isCurrentWeek) {
          out.push(
            `<circle class="ring-current-beacon" cx="${w.x.toFixed(2)}" cy="${w.y.toFixed(2)}" r="${(RING_RADIUS + 5.5).toFixed(2)}" fill="none" stroke="${pig.main}" stroke-width="1.8" />`
          );
        }
        out.push(
          `<circle class="ring-hover-halo" cx="${w.x.toFixed(2)}" cy="${w.y.toFixed(2)}" r="${(RING_RADIUS + 4.2).toFixed(2)}" />`
        );
      }

      out.push(
        buildRingInnerMarkup({
          cx: w.x,
          cy: w.y,
          r: RING_RADIUS,
          count,
          nx: w.nx,
          ny: w.ny,
          label: w.mondayDay,
          hasNote,
          inkColor: ink,
          guideColor: guide,
          paperColor: paper,
          pigmentColor: pig.main,
          hatchId
        })
      );

      out.push('</g>');
    });
    out.push('</g>');

    // 6. Celebration Particle Layer (Screen Only)
    if (!forExport) {
      out.push('<g id="svgCelebrationLayer" style="pointer-events:none"></g>');
    }

    // 7. Canonical Bottom Legend (5 Example Rings + Two Foundational Rules)
    const legY = 768;
    const legendExamples = [
      { count: 1, caption: '1. gün', x: 96 },
      { count: 2, caption: '2. gün', x: 176 },
      { count: 3, caption: '3. gün', x: 256 },
      { count: 4, caption: '4. gün', x: 336 },
      { count: 7, caption: '5, 6, 7. gün', x: 418 }
    ];

    out.push('<g class="poster-legend">');
    legendExamples.forEach((ex) => {
      out.push(
        buildRingInnerMarkup({
          cx: ex.x,
          cy: legY,
          r: 19.5,
          count: ex.count,
          nx: 0,
          ny: -1,
          label: '',
          hasNote: false,
          inkColor: ink,
          guideColor: guide,
          paperColor: paper,
          pigmentColor: pig.main,
          hatchId,
          strokeScale: 0.92
        })
      );
      out.push(
        `<text x="${ex.x}" y="${legY + 38}" text-anchor="middle" font-family="'Newsreader', Georgia, serif" font-style="italic" font-size="13.5" fill="${ink}">${ex.caption}</text>`
      );
    });

    // Foundational Philosophy Copy
    out.push(
      `<text x="548" y="${legY + 2}" font-family="'Newsreader', Georgia, serif" font-size="18.5" fill="${ink}">Haftada dört gün: halka kapanır, içini boya.</text>`
    );
    out.push(
      `<text x="548" y="${legY + 28}" font-family="'Newsreader', Georgia, serif" font-size="18.5" fill="${ink}">Yarım kalan hafta yarım kalsın. Sıradaki halkadan devam et.</text>`
    );

    const closedTotal = countClosedRings(chain);
    out.push(
      `<text x="1336" y="${legY + 28}" text-anchor="end" font-family="'Barlow Condensed', 'Oswald', 'Arial Narrow', sans-serif" font-weight="600" font-size="14.5" letter-spacing="1.1" fill="${muted}">SONSUZLUK · ${closedTotal}/52 HALKA</text>`
    );
    out.push('</g>');

    return out.join('');
  }

  /* ========================================================================
     6. METRICS & ANALYTICS COMPUTATION
     ======================================================================== */
  function countClosedRings(chain) {
    let closed = 0;
    for (let i = 1; i <= 52; i++) {
      if (getWeekCount(chain, i) >= 4) closed++;
    }
    return closed;
  }

  function computeChainAnalytics(chain) {
    let closedRings = 0;
    let crownedRings = 0;
    let partialRings = 0;
    let activeWeekDays = 0;
    let crownRays = 0;
    let leftClosed = 0;   // W1..W27 (27 rings)
    let rightClosed = 0;  // W28..W52 (25 rings)

    const weekdayTotals = [0, 0, 0, 0, 0, 0, 0];
    let currentStreak = 0;
    let bestStreak = 0;
    let running = 0;
    let lastActiveWeek = 0;

    for (let i = 1; i <= 52; i++) {
      const rec = chain.weeks[String(i)];
      const cnt = getWeekCount(chain, i);
      activeWeekDays += cnt;

      if (cnt > 0) lastActiveWeek = i;

      if (rec && Array.isArray(rec.days)) {
        for (let d = 0; d < 7; d++) {
          if (rec.days[d]) weekdayTotals[d]++;
        }
      }

      if (cnt >= 4) {
        closedRings++;
        if (i <= 27) leftClosed++;
        else rightClosed++;

        running++;
        if (running > bestStreak) bestStreak = running;
      } else {
        if (cnt > 0) partialRings++;
        running = 0;
      }

      if (cnt >= 5) {
        crownedRings++;
        crownRays += cnt - 4; // 1, 2, or 3 rays
      }
    }

    // Prelude days (1-3 Jan 2027)
    let preludeCount = 0;
    PRELUDE_DATES.forEach((p) => {
      if (chain.prelude && chain.prelude[p.iso]) preludeCount++;
    });

    // Compute current active ring streak ending at latest touched/current week
    const clock = detectRealClockContext();
    const anchorWeek = clock.phase === 'active2027' ? clock.weekIndex : lastActiveWeek;
    if (anchorWeek >= 1) {
      let w = anchorWeek;
      // If current week is still in progress (<4 days), check streak up to previous week
      if (getWeekCount(chain, w) < 4 && clock.phase === 'active2027' && w > 1) {
        w -= 1;
      }
      while (w >= 1 && getWeekCount(chain, w) >= 4) {
        currentStreak++;
        w--;
      }
    }

    return {
      closedRings,
      crownedRings,
      partialRings,
      totalDays: activeWeekDays + preludeCount,
      preludeCount,
      crownRays,
      currentStreak,
      bestStreak,
      leftClosed,
      rightClosed,
      weekdayTotals
    };
  }

  /* ========================================================================
     7. CAMERA ANIMATION (SMOOTH SVG VIEWBOX INTERPOLATION)
     ======================================================================== */
  function getTargetViewBox(preset) {
    if (preset === 'left') return [32, 68, 716, 636];
    if (preset === 'right') return [652, 68, 716, 636];
    if (preset === 'focus') {
      const w = WEEKS_2027[ui.selectedWeek - 1] || WEEKS_2027[0];
      const vw = 460;
      const vh = 296;
      const vx = Math.max(10, Math.min(1400 - vw - 10, w.x - vw / 2));
      const vy = Math.max(10, Math.min(845 - vh - 10, w.y - vh / 2));
      return [vx, vy, vw, vh];
    }
    return [0, 0, 1400, 845];
  }

  function animateCameraTo(preset, immediate = false) {
    ui.cameraPreset = preset;
    document.querySelectorAll('[data-cam]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.cam === preset);
    });

    const svg = document.getElementById('infinitySvg');
    if (!svg) return;
    const target = getTargetViewBox(preset);

    if (ui.animFrame) cancelAnimationFrame(ui.animFrame);

    if (immediate) {
      ui.currentViewBox = [...target];
      svg.setAttribute('viewBox', target.map((v) => v.toFixed(1)).join(' '));
      return;
    }

    const start = [...ui.currentViewBox];
    const t0 = performance.now();
    const duration = 340;

    function step(now) {
      const p = Math.min(1, (now - t0) / duration);
      const ease = 1 - Math.pow(1 - p, 3);
      for (let i = 0; i < 4; i++) {
        ui.currentViewBox[i] = start[i] + (target[i] - start[i]) * ease;
      }
      svg.setAttribute('viewBox', ui.currentViewBox.map((v) => v.toFixed(1)).join(' '));
      if (p < 1) {
        ui.animFrame = requestAnimationFrame(step);
      }
    }

    ui.animFrame = requestAnimationFrame(step);
  }

  /* ========================================================================
     8. GOLDEN SHIMMER CELEBRATION ON RING CLOSE (DAY 4 & DAY 7)
     ======================================================================== */
  function spawnRingCelebration(weekIndex, isPerfectSeven = false) {
    const layer = document.getElementById('svgCelebrationLayer');
    if (!layer) return;
    const w = WEEKS_2027[weekIndex - 1];
    if (!w) return;
    const pig = getActivePigmentMeta(getActiveChain());

    const ringPulse = document.createElementNS(SVG_NS, 'circle');
    ringPulse.setAttribute('cx', w.x.toFixed(1));
    ringPulse.setAttribute('cy', w.y.toFixed(1));
    ringPulse.setAttribute('r', String(RING_RADIUS));
    ringPulse.setAttribute('fill', 'none');
    ringPulse.setAttribute('stroke', pig.main);
    ringPulse.setAttribute('stroke-width', isPerfectSeven ? '3.5' : '2.6');
    layer.appendChild(ringPulse);

    const particles = [];
    const count = isPerfectSeven ? 14 : 10;
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2;
      const dot = document.createElementNS(SVG_NS, 'circle');
      dot.setAttribute('cx', w.x.toFixed(1));
      dot.setAttribute('cy', w.y.toFixed(1));
      dot.setAttribute('r', isPerfectSeven ? '2.8' : '2.3');
      dot.setAttribute('fill', pig.main);
      layer.appendChild(dot);
      particles.push({ el: dot, ang, speed: 24 + (i % 3) * 8 });
    }

    const start = performance.now();
    const dur = 560;

    function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      ringPulse.setAttribute('r', (RING_RADIUS + ease * 22).toFixed(1));
      ringPulse.setAttribute('stroke-opacity', (1 - p).toFixed(2));

      particles.forEach((pt) => {
        const dist = RING_RADIUS * 0.7 + ease * pt.speed;
        pt.el.setAttribute('cx', (w.x + Math.cos(pt.ang) * dist).toFixed(1));
        pt.el.setAttribute('cy', (w.y + Math.sin(pt.ang) * dist).toFixed(1));
        pt.el.setAttribute('opacity', (1 - p).toFixed(2));
      });

      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        ringPulse.remove();
        particles.forEach((pt) => pt.el.remove());
      }
    }

    requestAnimationFrame(tick);
  }

  /* ========================================================================
     9. MUTATION ACTIONS (TOGGLE DAY, STEP RING, PRELUDE, VOWS)
     ======================================================================== */
  function playFeedbackForTransition(prevCount, nextCount, weekIndex) {
    if (nextCount > prevCount) {
      pulseHaptic(nextCount === 4 ? 26 : 12);
      if (nextCount === 4) {
        sound.playRingClosed();
        requestAnimationFrame(() => spawnRingCelebration(weekIndex, false));
        showToast(`${weekIndex}. Halka kapandı ve içi boyandı (4/4)`);
      } else if (nextCount >= 5) {
        sound.playCrownRay(nextCount);
        if (nextCount === 7) {
          requestAnimationFrame(() => spawnRingCelebration(weekIndex, true));
          showToast(`${weekIndex}. Halka tam taçlandı (7/7)`);
        }
      } else {
        sound.playInkStroke(nextCount);
      }
    } else if (nextCount < prevCount) {
      pulseHaptic(8);
      sound.playUndo();
    }
  }

  function toggleSpecificWeekday(weekIndex, dow) {
    stopSimulationIfRunning();
    const chain = getActiveChain();
    const rec = getWeekRecord(chain, weekIndex);
    const prevCount = getWeekCount(chain, weekIndex);
    rec.days[dow] = !rec.days[dow];
    const nextCount = getWeekCount(chain, weekIndex);

    saveState();
    renderAll();
    playFeedbackForTransition(prevCount, nextCount, weekIndex);
  }

  function stepWeekCount(weekIndex, delta, cycleOnMax = false) {
    stopSimulationIfRunning();
    const chain = getActiveChain();
    const rec = getWeekRecord(chain, weekIndex);
    const prevCount = getWeekCount(chain, weekIndex);

    if (delta > 0) {
      if (prevCount >= 7) {
        if (cycleOnMax) {
          rec.days = [false, false, false, false, false, false, false];
        } else {
          return;
        }
      } else {
        // Turn on first unchecked day of that week
        for (let i = 0; i < 7; i++) {
          if (!rec.days[i]) {
            rec.days[i] = true;
            break;
          }
        }
      }
    } else if (delta < 0 && prevCount > 0) {
      // Turn off last checked day of that week
      for (let i = 6; i >= 0; i--) {
        if (rec.days[i]) {
          rec.days[i] = false;
          break;
        }
      }
    }

    const nextCount = getWeekCount(chain, weekIndex);
    saveState();
    renderAll();
    playFeedbackForTransition(prevCount, nextCount, weekIndex);
  }

  function togglePreludeDay(iso) {
    stopSimulationIfRunning();
    const chain = getActiveChain();
    if (!chain.prelude) chain.prelude = {};
    chain.prelude[iso] = !chain.prelude[iso];
    if (chain.prelude[iso]) {
      sound.playInkStroke(2);
      pulseHaptic(12);
    } else {
      sound.playUndo();
    }
    saveState();
    renderAll();
  }

  /* ========================================================================
     10. UI RENDERING PIPELINE
     ======================================================================== */
  function renderChainSelector() {
    const sel = document.getElementById('chainSelect');
    if (!sel) return;
    sel.innerHTML = state.chains
      .map(
        (c) =>
          `<option value="${escapeXml(c.id)}"${c.id === state.activeChainId ? ' selected' : ''}>${escapeXml(c.name)}</option>`
      )
      .join('');
  }

  function renderRibbonAndMetrics() {
    const chain = getActiveChain();
    const stats = computeChainAnalytics(chain);
    const clock = detectRealClockContext();

    document.getElementById('statClosedRings').innerHTML = `${stats.closedRings}<span>/52</span>`;
    document.getElementById('statActiveDays').innerHTML = `${stats.totalDays}<span>/365</span>`;
    document.getElementById('statCrownRays').innerHTML = `${stats.crownRays}<span>/156</span>`;
    document.getElementById('statRingStreak').textContent = `${stats.currentStreak}`;

    const seal = document.getElementById('ribbonSeal');
    const headline = document.getElementById('ribbonHeadline');
    const sub = document.getElementById('ribbonSub');
    const stampBtn = document.getElementById('btnPrimaryStamp');
    const stampLbl = document.getElementById('btnPrimaryStampLabel');
    const vowsLbl = document.getElementById('btnVowsLabel');

    const hasBothVows = Boolean((chain.leftVow || '').trim() && (chain.rightVow || '').trim());
    vowsLbl.textContent = hasBothVows ? 'Niyeti Düzenle' : 'Niyet Yaz';

    if (ui.isSimulating) {
      seal.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
      headline.textContent = 'Canlı 2027 Sonsuzluk Simülasyonu Çalışıyor';
      sub.textContent = 'Gerçek kayıtların güvende. İstediğin an simülasyonu durdurup kendi posterine dönebilirsin.';
      stampBtn.classList.remove('is-done');
      stampLbl.textContent = 'Simülasyonu Bitir';
      return;
    }

    if (clock.phase === 'pre2027') {
      seal.textContent = `${clock.daysTo2027}G`;
      headline.textContent = `2027 Başlangıcına ${clock.daysTo2027} Gün · İlk Halkaya (4 Ocak) ${clock.daysToRing1} Gün`;
      sub.textContent = hasBothVows
        ? 'Niyet manifeston mühürlendi. Halkalara dokunarak sistemi şimdiden deneyebilirsin.'
        : 'Yeni yıl başlamadan sol ve sağ loptaki iki niyet cümleni mühürle veya halkaları özgürce dene.';

      const selWeek = WEEKS_2027[ui.selectedWeek - 1];
      const selCount = getWeekCount(chain, ui.selectedWeek);
      stampBtn.classList.toggle('is-done', selCount >= 4);
      stampLbl.textContent = selCount >= 7
        ? `${selWeek.index}. Halka Tamam (7/7)`
        : `${selWeek.index}. Halkaya +1 Gün (${selCount}/4)`;
    } else if (clock.phase === 'prelude') {
      const doneToday = Boolean(chain.prelude && chain.prelude[clock.todayISO]);
      seal.textContent = '1–3';
      headline.textContent = `Yılın İlk Nefesi · İlk Halkaya ${clock.daysToRing1} Gün`;
      sub.textContent = '4 Ocak Pazartesi 1. Halka açılmadan önceki 3 ısınma günündesin.';
      stampBtn.classList.toggle('is-done', doneToday);
      stampLbl.textContent = doneToday ? 'Bugün Mühürlendi' : 'Bugünü Mühürle';
    } else if (clock.phase === 'active2027') {
      const w = WEEKS_2027[clock.weekIndex - 1];
      const rec = getWeekRecord(chain, clock.weekIndex);
      const count = getWeekCount(chain, clock.weekIndex);
      const doneToday = Boolean(rec.days[clock.dow]);
      const remainingDaysInWeek = 7 - clock.dow - (doneToday ? 1 : 0);
      const neededForFour = Math.max(0, 4 - count);

      seal.textContent = `${w.index}`;
      headline.textContent = `${w.index}. Halka · ${w.rangeText}`;
      if (count >= 4) {
        sub.textContent = `Bu haftanın halkası kapandı ve boyandı (${count}/7). Fazladan her gün taç ışını ekler.`;
      } else if (neededForFour <= remainingDaysInWeek + (doneToday ? 0 : 1)) {
        sub.textContent = `4 gün eşiğine ${neededForFour} gün kaldı. Haftanın kapanmasına esnek payın var.`;
      } else {
        sub.textContent = 'Yarım kalan hafta yarım kalsın; her tekil gün değerlidir, sıradaki halkadan devam et.';
      }

      stampBtn.classList.toggle('is-done', doneToday);
      stampLbl.textContent = doneToday ? 'Bugün Mühürlendi' : 'Bugünü Mühürle';
    } else {
      seal.textContent = '27';
      headline.textContent = '2027 Sonsuzluk Arşivi';
      sub.textContent = `${stats.closedRings} kapanan halka ve ${stats.totalDays} eylem günü kaydedildi.`;
      stampBtn.classList.remove('is-done');
      stampLbl.textContent = `${ui.selectedWeek}. Halkaya +1 Gün`;
    }
  }

  function renderPosterCanvas() {
    const svg = document.getElementById('infinitySvg');
    if (!svg) return;
    svg.innerHTML = generatePosterSVGMarkup({ forExport: false });
    svg.setAttribute('viewBox', ui.currentViewBox.map((v) => v.toFixed(1)).join(' '));

    // Render 1-3 Jan Prelude Chips
    const chain = getActiveChain();
    const preludeBox = document.getElementById('preludeDaysContainer');
    if (preludeBox) {
      preludeBox.innerHTML = PRELUDE_DATES.map((p) => {
        const isDone = Boolean(chain.prelude && chain.prelude[p.iso]);
        return `<button type="button" class="prelude-chip${isDone ? ' is-done' : ''}" data-prelude="${p.iso}" aria-pressed="${isDone}">
          <span class="dot-check"></span>
          <span>${p.label}</span>
        </button>`;
      }).join('');
    }
  }

  function renderInspectorPanel() {
    const chain = getActiveChain();
    const surf = getCurrentSurfaceMeta();
    const pig = getActivePigmentMeta(chain);
    const clock = detectRealClockContext();
    const w = WEEKS_2027[ui.selectedWeek - 1] || WEEKS_2027[0];
    const rec = getWeekRecord(chain, w.index);
    const count = getWeekCount(chain, w.index);

    const lobeLabel = w.lobe === 'center'
      ? 'MERKEZ BAŞLANGIÇ'
      : w.lobe === 'left'
        ? 'SOL LOP · İLK YARI'
        : 'SAĞ LOP · İKİNCİ YARI';

    document.getElementById('inspKicker').textContent = `${w.index}. HALKA · ${lobeLabel}`;
    document.getElementById('inspTitle').textContent = w.rangeText;
    document.getElementById('inspSubtitle').textContent = chain.minRule
      ? `Minimum kıvılcım: ${chain.minRule}`
      : `${w.monthTitle} halkası · Haftada 4 gün halkayı kapatır`;

    // Hero Enlarged Ring SVG
    const heroBox = document.getElementById('inspHeroSvgBox');
    heroBox.innerHTML = `<svg viewBox="0 0 110 110" width="94" height="94" aria-hidden="true">
      <defs>
        <pattern id="heroHatchPattern" width="6.5" height="6.5" patternUnits="userSpaceOnUse" patternTransform="rotate(36)">
          <rect width="6.5" height="6.5" fill="${pig.wash}" fill-opacity="${state.surface === 'obsidian' ? '0.36' : '0.45'}" />
          <line x1="0" y1="0" x2="0" y2="6.5" stroke="${pig.hatch}" stroke-width="2.2" stroke-opacity="0.68" />
        </pattern>
      </defs>
      ${buildRingInnerMarkup({
        cx: 55,
        cy: 60,
        r: 31,
        count,
        nx: 0,
        ny: -1,
        label: w.mondayDay,
        hasNote: Boolean(rec.note && rec.note.trim()),
        inkColor: surf.inkHex,
        guideColor: surf.guideHex,
        paperColor: surf.paperHex,
        pigmentColor: pig.main,
        hatchId: 'heroHatchPattern',
        strokeScale: 1.22
      })}
    </svg>`;

    const badge = document.getElementById('inspStateBadge');
    const quote = document.getElementById('inspQuote');
    badge.className = 'ring-state-badge';

    if (count === 0) {
      badge.textContent = '0 / 4 Gün · Açık Halka';
      quote.textContent = 'İlk adımı attığında halkanın ilk çeyrek yayı mürekkeplenir.';
    } else if (count < 4) {
      const rem = 4 - count;
      badge.textContent = `${count} / 4 Gün · Çiziliyor`;
      quote.textContent = `Halkanın kapanıp içinin boyanmasına ${rem} gün kaldı. Geçmiş bir haftaysa yarım kalması da bütüne dahildir.`;
    } else if (count === 4) {
      badge.classList.add('is-closed');
      badge.textContent = '4 / 4 Gün · Halka Kapandı';
      quote.textContent = 'Haftalık hedef mühürlendi ve halka boyandı! Ekleyeceğin 5, 6 ve 7. günler taç ışını yakar.';
    } else {
      badge.classList.add('is-crowned');
      const rays = count - 4;
      badge.textContent = `${count} / 7 Gün · ${rays} Taç Işını`;
      quote.textContent = count === 7
        ? 'Kusursuz hafta! Halka kapandı ve üç taç ışınının tamamı parlıyor.'
        : 'Halka kapalı, üstelik fazladan taç ışınlarıyla parlıyor.';
    }

    document.getElementById('btnMinusDay').disabled = count === 0;
    document.getElementById('btnPlusDay').disabled = count >= 7;
    document.getElementById('inspCountHint').textContent = `${count} / 7 gün aktif`;

    // 7 Weekday Pills
    const grid = document.getElementById('inspWeekdayGrid');
    grid.innerHTML = w.days
      .map((d, idx) => {
        const active = Boolean(rec.days[idx]);
        const isToday = d.iso === clock.todayISO;
        return `<button type="button" class="day-pill${active ? ' is-active' : ''}${isToday ? ' is-today' : ''}" data-dow="${idx}" aria-pressed="${active}" title="${d.dayNum} ${TR_MONTHS_TITLE[d.month]} ${d.fullName}">
          <span class="day-pill-name">${d.shortName}</span>
          <span class="day-pill-num">${d.dayNum}</span>
          <span class="day-pill-mark"></span>
        </button>`;
      })
      .join('');

    // Depth Chips
    document.querySelectorAll('#inspDepthRow .depth-chip').forEach((chip) => {
      chip.classList.toggle('is-selected', (rec.depth || 'flow') === chip.dataset.depth);
    });

    // Note Textarea (avoid clobbering active typing cursor)
    const noteEl = document.getElementById('inspNoteInput');
    if (document.activeElement !== noteEl) {
      noteEl.value = rec.note || '';
    }
  }

  function renderLedgerView() {
    if (ui.activeView !== 'ledger') return;
    const chain = getActiveChain();
    const surf = getCurrentSurfaceMeta();
    const pig = getActivePigmentMeta(chain);
    const container = document.getElementById('monthsStreamGrid');
    if (!container) return;

    const query = ui.ledgerSearch.trim().toLocaleLowerCase('tr-TR');
    const byMonth = new Map();

    WEEKS_2027.forEach((w) => {
      const rec = getWeekRecord(chain, w.index);
      const cnt = getWeekCount(chain, w.index);
      const hasNote = Boolean(rec.note && rec.note.trim());

      if (ui.ledgerFilter === 'closed' && cnt < 4) return;
      if (ui.ledgerFilter === 'crowned' && cnt < 5) return;
      if (ui.ledgerFilter === 'partial' && (cnt < 1 || cnt >= 4)) return;
      if (ui.ledgerFilter === 'noted' && !hasNote) return;

      if (query) {
        const hay = `${w.index}. halka ${w.rangeText} ${w.monthTitle} ${rec.note || ''}`.toLocaleLowerCase('tr-TR');
        if (!hay.includes(query)) return;
      }

      if (!byMonth.has(w.month)) byMonth.set(w.month, []);
      byMonth.get(w.month).push({ w, rec, cnt });
    });

    if (byMonth.size === 0) {
      container.innerHTML = `<div class="insight-panel" style="grid-column: 1 / -1; text-align:center; padding: 36px;">
        <h3 class="panel-heading">Eşleşen Halka Bulunamadı</h3>
        <p class="panel-desc" style="margin-bottom:0">Filtreyi veya arama terimini temizleyerek tüm 52 halkayı görebilirsin.</p>
      </div>`;
      return;
    }

    const cards = [];
    for (const [monthNum, items] of byMonth.entries()) {
      const closedInMonth = items.filter((x) => x.cnt >= 4).length;
      const rowsHtml = items
        .map(({ w, rec, cnt }) => {
          const miniRing = `<svg class="ledger-mini-svg" viewBox="0 0 56 56" aria-hidden="true">
            ${buildRingInnerMarkup({
              cx: 28,
              cy: 30,
              r: 16.5,
              count: cnt,
              nx: 0,
              ny: -1,
              label: w.mondayDay,
              hasNote: Boolean(rec.note && rec.note.trim()),
              inkColor: surf.inkHex,
              guideColor: surf.guideHex,
              paperColor: surf.paperHex,
              pigmentColor: pig.main,
              hatchId: 'screenHatchPattern',
              strokeScale: 0.78
            })}
          </svg>`;

          const miniDays = w.days
            .map((d, dIdx) => {
              const on = Boolean(rec.days[dIdx]);
              return `<button type="button" class="mini-day-btn${on ? ' is-on' : ''}" data-ledger-week="${w.index}" data-ledger-dow="${dIdx}" title="${d.dayNum} ${TR_MONTHS_TITLE[d.month]} ${d.fullName}">${d.shortName[0]}</button>`;
            })
            .join('');

          const subLine = rec.note && rec.note.trim()
            ? escapeXml(rec.note.trim())
            : `${w.rangeText}`;

          return `<div class="ledger-week-row">
            <div class="ledger-week-left" data-jump-week="${w.index}" title="Poster üzerinde bu halkaya git">
              ${miniRing}
              <div class="ledger-week-meta">
                <div class="ledger-week-title">${w.index}. Halka · ${cnt}/7 Gün</div>
                <div class="ledger-week-note">${subLine}</div>
              </div>
            </div>
            <div class="ledger-mini-days">${miniDays}</div>
          </div>`;
        })
        .join('');

      cards.push(`<article class="month-card">
        <div class="month-card-head">
          <h3 class="month-name">${TR_MONTHS_UPPER[monthNum]}</h3>
          <span class="month-summary">${closedInMonth}/${items.length} Halka Kapandı</span>
        </div>
        <div class="week-rows">${rowsHtml}</div>
      </article>`);
    }

    container.innerHTML = cards.join('');
  }

  function renderInsightsView() {
    if (ui.activeView !== 'insights') return;
    const chain = getActiveChain();
    const s = computeChainAnalytics(chain);

    const closedPct = Math.round((s.closedRings / 52) * 100);
    const kpiHtml = `
      <div class="kpi-card">
        <div class="kpi-label">Kapanan Sonsuzluk Halkası</div>
        <div class="kpi-value">${s.closedRings} <small>/ 52 (%${closedPct})</small></div>
        <div class="kpi-foot">Haftada en az 4 günle içi boyanan halkalar</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Kesintisiz & En Uzun Akış</div>
        <div class="kpi-value">${s.currentStreak} <small>/ Rekor: ${s.bestStreak}</small></div>
        <div class="kpi-foot">Arka arkaya kapanan haftalık halka serisi</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Taçlanan Hafta & Işınlar</div>
        <div class="kpi-value">${s.crownedRings} <small>hafta · ${s.crownRays} ışın</small></div>
        <div class="kpi-foot">5, 6 ve 7. günlerde kazanılan dış taç çizgileri</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Toplam Eylem & Esnek İz</div>
        <div class="kpi-value">${s.totalDays} <small>gün</small></div>
        <div class="kpi-foot">${s.partialRings} yarım kalan hafta da toplam emeğine dahil</div>
      </div>
    `;
    document.getElementById('insightsKpiStrip').innerHTML = kpiHtml;

    // Weekday Bar Chart
    const maxW = Math.max(1, ...s.weekdayTotals);
    document.getElementById('insightsWeekdayBars').innerHTML = TR_WEEKDAYS_SHORT.map((dayName, idx) => {
      const val = s.weekdayTotals[idx];
      const pct = Math.max(4, Math.round((val / maxW) * 100));
      return `<div class="wbar-col">
        <span class="wbar-count">${val}</span>
        <div class="wbar-track">
          <div class="wbar-fill" style="height:${pct}%"></div>
        </div>
        <span class="wbar-day">${dayName}</span>
      </div>`;
    }).join('');

    // Left vs Right Lobe Symmetry
    const leftPct = Math.round((s.leftClosed / 27) * 100);
    const rightPct = Math.round((s.rightClosed / 25) * 100);
    document.getElementById('insightsLobeCompare').innerHTML = `
      <div class="lobe-row">
        <div class="lobe-row-top">
          <span class="lobe-title">Sol Lop · Ocak – Temmuz Başı (1–27. Halka)</span>
          <span class="lobe-score">${s.leftClosed} / 27 (%${leftPct})</span>
        </div>
        <div class="progress-rail"><div class="progress-fill" style="width:${leftPct}%"></div></div>
      </div>
      <div class="lobe-row">
        <div class="lobe-row-top">
          <span class="lobe-title">Sağ Lop · Temmuz – Aralık Sonu (28–52. Halka)</span>
          <span class="lobe-score">${s.rightClosed} / 25 (%${rightPct})</span>
        </div>
        <div class="progress-rail"><div class="progress-fill" style="width:${rightPct}%"></div></div>
      </div>
    `;

    // Personalized Anti-Perfectionism Narrative
    const rankedDays = s.weekdayTotals
      .map((cnt, idx) => ({ name: TR_WEEKDAYS_FULL[idx], cnt }))
      .sort((a, b) => b.cnt - a.cnt);

    const reportEl = document.getElementById('insightsPhilosophyReport');
    if (s.totalDays === 0) {
      reportEl.textContent =
        'Klasik 365 günlük zincirlerde tek bir hastalık, sınav veya yolculuk günü tüm yılı sıfırlamış hissi yaratır. Sonsuzluk 2027 tasarımında ise her hafta kendi başına yeni bir halkadır: haftada 4 gün halkayı kapatıp altın renkle boyamaya yeter; yarım kalan bir hafta ise silinmez, dürüst bir iz olarak kalır ve sıradaki halkadan devam edilir.';
    } else {
      const topTwo = `${rankedDays[0].name} ve ${rankedDays[1].name}`;
      reportEl.textContent =
        `Şimdiye kadar toplam ${s.totalDays} gün harekete geçtin ve ${s.closedRings} haftalık halkayı kapattın. ` +
        `Ritminde en güçlü omurga günlerin ${topTwo}. ` +
        (s.partialRings > 0
          ? `Ayrıca 4 güne ulaşamayan ${s.partialRings} haftada dahi zinciri tamamen bırakmayıp halkaya çizgi attın — “Yarım kalan hafta yarım kalsın, sıradaki halkadan devam et” ilkesinin tam karşılığı budur.`
          : `Kapattığın halkalar kesintisiz bir akış oluşturuyor; yoğun bir hafta geldiğinde bile 4 gün eşiğinin sana her hafta 3 günlük nefes payı tanıdığını hatırla.`);
    }
  }

  function renderSoundIcons() {
    const onIcon = document.getElementById('iconSoundOn');
    const offIcon = document.getElementById('iconSoundOff');
    const btn = document.getElementById('btnSoundToggle');
    if (!onIcon || !offIcon || !btn) return;
    onIcon.style.display = state.soundEnabled ? 'block' : 'none';
    offIcon.style.display = state.soundEnabled ? 'none' : 'block';
    btn.classList.toggle('is-muted-state', !state.soundEnabled);
  }

  function renderAll() {
    applyThemeVariables();
    renderChainSelector();
    renderSoundIcons();
    renderRibbonAndMetrics();
    renderPosterCanvas();
    renderInspectorPanel();
    renderLedgerView();
    renderInsightsView();
  }

  /* ========================================================================
     11. NON-DESTRUCTIVE 2027 TIME-TRAVEL SIMULATION
     ======================================================================== */
  function startSimulation() {
    if (ui.isSimulating) {
      stopSimulationIfRunning();
      renderAll();
      return;
    }

    const chain = getActiveChain();
    ui.isSimulating = true;
    ui.simBackupWeeks = JSON.parse(JSON.stringify(chain.weeks || {}));
    chain.weeks = {};

    const simBtn = document.getElementById('btnSimulate');
    const simLbl = document.getElementById('btnSimulateLabel');
    simBtn.classList.add('is-simulating');
    simLbl.textContent = 'Simülasyonu Durdur';

    // Realistic organic year pattern: mostly 4-7 days, occasional honest 2-3 day weeks
    const pattern = [
      5, 4, 6, 4, 3, 5, 7, 4, 5, 6, 4, 2, 5,
      6, 4, 7, 5, 4, 5, 3, 6, 4, 7, 5, 4, 6,
      5, 4, 6, 7, 4, 5, 2, 5, 6, 4, 5, 7, 4,
      6, 5, 4, 3, 6, 5, 7, 4, 6, 5, 7, 6, 7
    ];

    let stepWeek = 1;
    animateCameraTo('full');
    renderAll();

    ui.simTimer = setInterval(() => {
      if (!ui.isSimulating || stepWeek > 52) {
        clearInterval(ui.simTimer);
        ui.simTimer = null;
        if (ui.isSimulating) {
          showToast('52 haftalık Sonsuzluk önizlemesi tamamlandı — gerçek verine dönmek için Durdur’a dokun');
        }
        return;
      }

      const targetDays = pattern[stepWeek - 1];
      const daysArr = [false, false, false, false, false, false, false];
      const order = [0, 1, 3, 4, 2, 5, 6];
      for (let k = 0; k < targetDays; k++) daysArr[order[k]] = true;

      chain.weeks[String(stepWeek)] = {
        days: daysArr,
        note: '',
        depth: targetDays >= 6 ? 'peak' : 'flow'
      };
      ui.selectedWeek = stepWeek;

      if (stepWeek % 4 === 1 && targetDays >= 4) {
        sound.playInkStroke((stepWeek % 3) + 1);
      }
      if (stepWeek === 52) {
        sound.playRingClosed();
        spawnRingCelebration(1, true);
      }

      renderAll();
      stepWeek++;
    }, 95);
  }

  function stopSimulationIfRunning() {
    if (!ui.isSimulating) return;
    if (ui.simTimer) {
      clearInterval(ui.simTimer);
      ui.simTimer = null;
    }
    const chain = getActiveChain();
    chain.weeks = ui.simBackupWeeks || {};
    ui.simBackupWeeks = null;
    ui.isSimulating = false;

    const simBtn = document.getElementById('btnSimulate');
    const simLbl = document.getElementById('btnSimulateLabel');
    if (simBtn) simBtn.classList.remove('is-simulating');
    if (simLbl) simLbl.textContent = '2027 Önizle';
  }

  /* ========================================================================
     12. HIGH-RESOLUTION 300-DPI PNG, VECTOR SVG & JSON BACKUP EXPORTS
     ======================================================================== */
  function buildStandaloneExportSVGString() {
    const inner = generatePosterSVGMarkup({ forExport: true });
    return `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 845" width="3600" height="2173">` +
      inner +
      `</svg>`;
  }

  function triggerDownloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function slugifyTR(text) {
    return (text || 'sonsuzluk-2027')
      .toLocaleLowerCase('tr-TR')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'sonsuzluk-2027';
  }

  function downloadVectorSVG() {
    stopSimulationIfRunning();
    const chain = getActiveChain();
    const svgStr = buildStandaloneExportSVGString();
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    triggerDownloadBlob(blob, `zinciri-kirma-2027-${slugifyTR(chain.name)}.svg`);
    showToast('Vektör SVG poster indirildi');
  }

  function downloadHighResPNG() {
    stopSimulationIfRunning();
    const chain = getActiveChain();
    const svgStr = buildStandaloneExportSVGString();
    const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 3600;
      canvas.height = 2173;
      const ctx = canvas.getContext('2d');
      const surf = getCurrentSurfaceMeta();
      ctx.fillStyle = surf.paperHex;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);

      canvas.toBlob((pngBlob) => {
        if (!pngBlob) {
          showToast('PNG oluşturulamadı');
          return;
        }
        triggerDownloadBlob(pngBlob, `zinciri-kirma-2027-${slugifyTR(chain.name)}.png`);
        showToast('3600×2173 px yüksek çözünürlüklü PNG poster indirildi');
      }, 'image/png');
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      showToast('Görsel dışa aktarma sırasında bir hata oluştu');
    };
    img.src = url;
  }

  function exportBackupJSON() {
    stopSimulationIfRunning();
    const payload = {
      app: 'Zinciri Kırma 2027 · Sonsuzluk',
      version: 1,
      exportedAt: new Date().toISOString(),
      surface: state.surface,
      activeChainId: state.activeChainId,
      chains: state.chains
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    triggerDownloadBlob(blob, `zinciri-kirma-2027-yedek-${formatISO(new Date())}.json`);
    showToast('Tam veri yedeği (JSON) indirildi');
  }

  function importBackupJSON(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!parsed || !Array.isArray(parsed.chains) || parsed.chains.length === 0) {
          showToast('Geçersiz yedek dosyası');
          return;
        }
        stopSimulationIfRunning();
        state.chains = parsed.chains;
        state.activeChainId = parsed.chains.some((c) => c.id === parsed.activeChainId)
          ? parsed.activeChainId
          : parsed.chains[0].id;
        if (SURFACES.some((s) => s.id === parsed.surface)) {
          state.surface = parsed.surface;
        }
        saveState();
        renderAll();
        closeModal('modalExport');
        showToast(`${state.chains.length} zincir başarıyla geri yüklendi`);
      } catch (_) {
        showToast('JSON dosyası okunamadı');
      }
    };
    reader.readAsText(file);
  }

  /* ========================================================================
     13. MODALS & TOAST HELPERS
     ======================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toastShelf');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 2900);
  }

  function openVowsModal({ isNew = false, focusTarget = null } = {}) {
    stopSimulationIfRunning();
    ui.editingNewChain = isNew;
    const chain = isNew
      ? createBlankChain({ name: '', leftVow: '', rightVow: '', minRule: '', pigment: 'cobalt' })
      : getActiveChain();

    document.getElementById('modalVowsTitle').textContent = isNew
      ? 'Yeni 2027 Sonsuzluk Zinciri Aç'
      : 'Sonsuzluk Niyeti & Zincir Ayarları';

    document.getElementById('inputChainName').value = chain.name || '';
    document.getElementById('inputLeftVow').value = chain.leftVow || '';
    document.getElementById('inputRightVow').value = chain.rightVow || '';
    document.getElementById('inputMinRule').value = chain.minRule || '';

    document.querySelectorAll('#pigmentSwatches .swatch-btn').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.pigment === (chain.pigment || 'amber'));
    });

    const delBtn = document.getElementById('btnDeleteChain');
    delBtn.style.display = !isNew && state.chains.length > 1 ? 'inline-flex' : 'none';

    document.getElementById('modalVows').classList.add('is-open');

    setTimeout(() => {
      const targetId = focusTarget === 'left'
        ? 'inputLeftVow'
        : focusTarget === 'right'
          ? 'inputRightVow'
          : isNew
            ? 'inputChainName'
            : 'inputLeftVow';
      const input = document.getElementById(targetId);
      if (input) input.focus();
    }, 40);
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('is-open');
  }

  function switchView(viewName) {
    ui.activeView = viewName;
    document.querySelectorAll('.nav-tab').forEach((t) => {
      t.classList.toggle('is-active', t.dataset.view === viewName);
    });
    document.getElementById('viewPoster').classList.toggle('is-active', viewName === 'poster');
    document.getElementById('viewLedger').classList.toggle('is-active', viewName === 'ledger');
    document.getElementById('viewInsights').classList.toggle('is-active', viewName === 'insights');
    renderAll();
  }

  /* ========================================================================
     14. EVENT BINDINGS & KEYBOARD NAVIGATION
     ======================================================================== */
  function bindEvents() {
    // View Tabs
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    document.getElementById('brandHomeLink').addEventListener('click', (e) => {
      e.preventDefault();
      switchView('poster');
      animateCameraTo('full');
    });

    // Chain Switcher
    document.getElementById('chainSelect').addEventListener('change', (e) => {
      stopSimulationIfRunning();
      state.activeChainId = e.target.value;
      saveState();
      renderAll();
    });

    document.getElementById('btnEditChain').addEventListener('click', () => openVowsModal({ isNew: false }));
    document.getElementById('btnNewChain').addEventListener('click', () => openVowsModal({ isNew: true }));
    document.getElementById('btnOpenVows').addEventListener('click', () => openVowsModal({ isNew: false }));

    // Sound Toggle
    document.getElementById('btnSoundToggle').addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      sound.enabled = state.soundEnabled;
      if (state.soundEnabled) sound.playInkStroke(2);
      saveState();
      renderSoundIcons();
      showToast(state.soundEnabled ? 'Mürekkep ve çan sesleri açık' : 'Ses efektleri kapatıldı');
    });

    // Surface Cycle (Paper -> Parchment -> Obsidian)
    document.getElementById('btnSurfaceCycle').addEventListener('click', () => {
      const idx = SURFACES.findIndex((s) => s.id === state.surface);
      const next = SURFACES[(idx + 1) % SURFACES.length];
      state.surface = next.id;
      saveState();
      renderAll();
      showToast(`Yüzey: ${next.label}`);
    });

    // Simulation Toggle
    document.getElementById('btnSimulate').addEventListener('click', startSimulation);

    // Primary Ribbon Stamp Action
    document.getElementById('btnPrimaryStamp').addEventListener('click', () => {
      if (ui.isSimulating) {
        stopSimulationIfRunning();
        renderAll();
        return;
      }
      const clock = detectRealClockContext();
      if (clock.phase === 'prelude') {
        togglePreludeDay(clock.todayISO);
      } else if (clock.phase === 'active2027') {
        ui.selectedWeek = clock.weekIndex;
        toggleSpecificWeekday(clock.weekIndex, clock.dow);
      } else {
        stepWeekCount(ui.selectedWeek, +1, false);
      }
    });

    // Camera Presets
    document.querySelectorAll('[data-cam]').forEach((btn) => {
      btn.addEventListener('click', () => animateCameraTo(btn.dataset.cam));
    });

    // Touch Mode (Inspect vs Brush)
    document.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.touchMode = btn.dataset.mode;
        document.querySelectorAll('[data-mode]').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.mode === ui.touchMode);
        });
        showToast(
          ui.touchMode === 'brush'
            ? 'Fırça Modu aktif: Halkalara her dokunuş doğrudan +1 gün boyar'
            : 'İnceleme Modu aktif: Halkaya dokunarak 7 günü ve notunu yönet'
        );
      });
    });

    // Full Canvas Toggle
    document.getElementById('btnToggleFullCanvas').addEventListener('click', (e) => {
      ui.fullCanvas = !ui.fullCanvas;
      e.currentTarget.classList.toggle('is-active', ui.fullCanvas);
      document.getElementById('posterWorkspace').classList.toggle('is-full-canvas', ui.fullCanvas);
    });

    // Delegated Clicks Inside SVG Poster (Rings & Vows)
    const svg = document.getElementById('infinitySvg');
    svg.addEventListener('click', (e) => {
      const vowGroup = e.target.closest('.vow-hotspot');
      if (vowGroup) {
        openVowsModal({ isNew: false, focusTarget: vowGroup.dataset.vow });
        return;
      }

      const ringGroup = e.target.closest('.ring-node');
      if (ringGroup) {
        const wIdx = Number(ringGroup.dataset.week);
        if (!wIdx) return;
        const wasAlreadySelected = ui.selectedWeek === wIdx;
        ui.selectedWeek = wIdx;

        if (ui.touchMode === 'brush') {
          stepWeekCount(wIdx, +1, true);
        } else {
          renderPosterCanvas();
          renderInspectorPanel();
          renderRibbonAndMetrics();
          if (ui.cameraPreset === 'focus') animateCameraTo('focus');
          // On narrow mobile screens in inspect mode, if user taps an already-selected ring, gently scroll inspector into view
          if (wasAlreadySelected && window.innerWidth < 900) {
            document.getElementById('ringInspector').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }
      }
    });

    // Double-click any ring in Inspect mode to quickly paint +1 day
    svg.addEventListener('dblclick', (e) => {
      if (ui.touchMode === 'brush') return;
      const ringGroup = e.target.closest('.ring-node');
      if (!ringGroup) return;
      const wIdx = Number(ringGroup.dataset.week);
      if (wIdx) stepWeekCount(wIdx, +1, true);
    });

    // Prelude 1-3 Jan Chips
    document.getElementById('preludeDaysContainer').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-prelude]');
      if (chip) togglePreludeDay(chip.dataset.prelude);
    });

    // Inspector Controls
    document.getElementById('btnPrevWeek').addEventListener('click', () => {
      ui.selectedWeek = ui.selectedWeek <= 1 ? 52 : ui.selectedWeek - 1;
      renderAll();
      if (ui.cameraPreset === 'focus') animateCameraTo('focus');
    });

    document.getElementById('btnNextWeek').addEventListener('click', () => {
      ui.selectedWeek = ui.selectedWeek >= 52 ? 1 : ui.selectedWeek + 1;
      renderAll();
      if (ui.cameraPreset === 'focus') animateCameraTo('focus');
    });

    document.getElementById('btnPlusDay').addEventListener('click', () => stepWeekCount(ui.selectedWeek, +1, false));
    document.getElementById('btnMinusDay').addEventListener('click', () => stepWeekCount(ui.selectedWeek, -1, false));

    document.getElementById('inspWeekdayGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-dow]');
      if (!btn) return;
      toggleSpecificWeekday(ui.selectedWeek, Number(btn.dataset.dow));
    });

    document.getElementById('inspDepthRow').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-depth]');
      if (!chip) return;
      stopSimulationIfRunning();
      const rec = getWeekRecord(getActiveChain(), ui.selectedWeek);
      rec.depth = chip.dataset.depth;
      saveState();
      renderInspectorPanel();
    });

    let noteSaveTimeout = null;
    document.getElementById('inspNoteInput').addEventListener('input', (e) => {
      stopSimulationIfRunning();
      const rec = getWeekRecord(getActiveChain(), ui.selectedWeek);
      rec.note = e.target.value;
      saveState();

      const ind = document.getElementById('inspSavedIndicator');
      ind.textContent = 'Kaydedildi';
      if (noteSaveTimeout) clearTimeout(noteSaveTimeout);
      noteSaveTimeout = setTimeout(() => {
        ind.textContent = 'Otomatik kayıt';
      }, 1400);
      renderPosterCanvas();
    });

    // Ledger Filters, Search & Mini Day Buttons
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.ledgerFilter = btn.dataset.filter;
        document.querySelectorAll('[data-filter]').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.filter === ui.ledgerFilter);
        });
        renderLedgerView();
      });
    });

    document.getElementById('ledgerSearchInput').addEventListener('input', (e) => {
      ui.ledgerSearch = e.target.value;
      renderLedgerView();
    });

    document.getElementById('monthsStreamGrid').addEventListener('click', (e) => {
      const dayBtn = e.target.closest('[data-ledger-week]');
      if (dayBtn) {
        const wIdx = Number(dayBtn.dataset.ledgerWeek);
        const dow = Number(dayBtn.dataset.ledgerDow);
        ui.selectedWeek = wIdx;
        toggleSpecificWeekday(wIdx, dow);
        return;
      }

      const jump = e.target.closest('[data-jump-week]');
      if (jump) {
        ui.selectedWeek = Number(jump.dataset.jumpWeek);
        switchView('poster');
      }
    });

    // Vows Modal Events
    document.getElementById('btnCloseVows').addEventListener('click', () => closeModal('modalVows'));
    document.getElementById('btnCancelVows').addEventListener('click', () => closeModal('modalVows'));

    document.querySelectorAll('.prompt-suggestions').forEach((box) => {
      box.addEventListener('click', (e) => {
        const pill = e.target.closest('.suggestion-pill');
        if (!pill) return;
        const input = document.getElementById(box.dataset.target);
        if (input) {
          input.value = pill.textContent.trim();
          input.focus();
        }
      });
    });

    document.getElementById('pigmentSwatches').addEventListener('click', (e) => {
      const btn = e.target.closest('.swatch-btn');
      if (!btn) return;
      document.querySelectorAll('#pigmentSwatches .swatch-btn').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
    });

    document.getElementById('formVows').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inputChainName').value.trim() || 'Sonsuzluk Zincirim';
      const leftVow = document.getElementById('inputLeftVow').value.trim();
      const rightVow = document.getElementById('inputRightVow').value.trim();
      const minRule = document.getElementById('inputMinRule').value.trim();
      const selectedSwatch = document.querySelector('#pigmentSwatches .swatch-btn.is-selected');
      const pigment = selectedSwatch ? selectedSwatch.dataset.pigment : 'amber';

      if (ui.editingNewChain) {
        const created = createBlankChain({ name, leftVow, rightVow, minRule, pigment });
        state.chains.push(created);
        state.activeChainId = created.id;
        showToast(`“${name}” zinciri oluşturuldu`);
      } else {
        const chain = getActiveChain();
        chain.name = name;
        chain.leftVow = leftVow;
        chain.rightVow = rightVow;
        chain.minRule = minRule;
        chain.pigment = pigment;
        showToast('Niyet manifestosu postere mühürlendi');
      }

      sound.playRingClosed();
      saveState();
      closeModal('modalVows');
      renderAll();
    });

    document.getElementById('btnDeleteChain').addEventListener('click', () => {
      if (state.chains.length <= 1) return;
      const cur = getActiveChain();
      state.chains = state.chains.filter((c) => c.id !== cur.id);
      state.activeChainId = state.chains[0].id;
      saveState();
      closeModal('modalVows');
      renderAll();
      showToast('Zincir silindi');
    });

    // Export & Backup Modal Events
    document.getElementById('btnOpenExport').addEventListener('click', () => {
      stopSimulationIfRunning();
      renderAll();
      document.getElementById('modalExport').classList.add('is-open');
    });
    document.getElementById('btnCloseExport').addEventListener('click', () => closeModal('modalExport'));
    document.getElementById('btnDownloadPng').addEventListener('click', downloadHighResPNG);
    document.getElementById('btnDownloadSvg').addEventListener('click', downloadVectorSVG);
    document.getElementById('btnPrintPoster').addEventListener('click', () => {
      closeModal('modalExport');
      setTimeout(() => window.print(), 120);
    });
    document.getElementById('btnExportJson').addEventListener('click', exportBackupJSON);
    document.getElementById('btnTriggerImport').addEventListener('click', () => {
      document.getElementById('inputImportJson').click();
    });
    document.getElementById('inputImportJson').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) importBackupJSON(file);
      e.target.value = '';
    });

    document.getElementById('btnResetActiveMarks').addEventListener('click', () => {
      stopSimulationIfRunning();
      const chain = getActiveChain();
      chain.weeks = {};
      chain.prelude = {};
      saveState();
      closeModal('modalExport');
      renderAll();
      showToast('Bu zincirdeki tüm halka işaretleri temizlendi');
    });

    // Backdrop click & Escape to close modals
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.remove('is-open');
      });
    });

    // Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('modalVows');
        closeModal('modalExport');
        if (ui.isSimulating) {
          stopSimulationIfRunning();
          renderAll();
        }
        return;
      }

      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('.modal-backdrop.is-open')) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        ui.selectedWeek = ui.selectedWeek >= 52 ? 1 : ui.selectedWeek + 1;
        renderAll();
        if (ui.cameraPreset === 'focus') animateCameraTo('focus');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        ui.selectedWeek = ui.selectedWeek <= 1 ? 52 : ui.selectedWeek - 1;
        renderAll();
        if (ui.cameraPreset === 'focus') animateCameraTo('focus');
      } else if (e.key === '+' || e.key === '=' || e.key === ' ') {
        e.preventDefault();
        stepWeekCount(ui.selectedWeek, +1, false);
      } else if (e.key === '-' || e.key === 'Backspace') {
        e.preventDefault();
        stepWeekCount(ui.selectedWeek, -1, false);
      } else if (e.key >= '1' && e.key <= '7') {
        e.preventDefault();
        toggleSpecificWeekday(ui.selectedWeek, Number(e.key) - 1);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        document.getElementById(ui.touchMode === 'brush' ? 'modeInspect' : 'modeBrush').click();
      }
    });
  }

  /* ========================================================================
     15. BOOTSTRAP & SERVICE WORKER
     ======================================================================== */
  function init() {
    bindEvents();
    renderAll();

    if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js?v=3').then((reg) => reg.update()).catch(() => {});
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
