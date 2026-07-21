import { useEffect, useRef } from 'react';

// Simple RGB hex lerp so the canvas eases toward a new accent instead of snapping
function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16),
  };
}
function lerp(a, b, t) { return a + (b - a) * t; }
function rgbToStr({ r, g, b }, alpha = 1) { return `rgba(${r},${g},${b},${alpha})`; }

const ACCENT_HEX = {
  gold: '#daa520',
  purple: '#a855f7',
  cyan: '#22d3ee',
  red: '#f87171',
};

// Terminal readout lines used by the Cyber Cyan HUD overlay. Static
// content, dynamic values — keeps it feeling instrumented without
// needing to wire up real telemetry.
const HUD_LINES = ['SEC-7 LINK', 'PWR NOMINAL', 'ORBIT SYNC', 'TELEMETRY OK'];

export default function AnimatedBackground({ mode, accentKey }) {
  const canvasRef = useRef(null);
  const currentColor = useRef(hexToRgb(ACCENT_HEX[accentKey] || ACCENT_HEX.purple));
  const targetKeyRef = useRef(accentKey);

  useEffect(() => { targetKeyRef.current = accentKey; }, [accentKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let frameId;
    let t = 0;

    // ---------------------------------------------------------------
    // Shared particle-system state. Allocated once per mount (not per
    // frame) so the animation loop stays allocation-free — the only
    // thing that changes frame to frame is numbers inside these arrays.
    // ---------------------------------------------------------------

    // Gold: rising embers
    const embers = Array.from({ length: 40 }).map(() => ({
      x: Math.random(), y: Math.random(),
      r: 0.8 + Math.random() * 1.8,
      speed: 0.04 + Math.random() * 0.09,
      phase: Math.random() * Math.PI * 2,
    }));

    // Purple: digital rain columns + electric arcs (short-lived, reused pool)
    const rainCols = Array.from({ length: 12 }).map((_, i) => ({ i }));
    const arcs = Array.from({ length: 5 }).map(() => ({ life: 0, x: 0, y: 0, seed: 0 }));

    // Cyan: floating geometry nodes for the hologram
    const nodes = Array.from({ length: 6 }).map((_, i) => ({
      angle: (i / 6) * Math.PI * 2,
      radiusMul: 0.7 + (i % 3) * 0.15,
    }));

    // Red: smoke puffs + expanding alarm pulses (reused pool)
    const smoke = Array.from({ length: 14 }).map(() => ({
      x: Math.random(), y: Math.random(),
      r: 30 + Math.random() * 60,
      speed: 0.02 + Math.random() * 0.03,
      phase: Math.random() * Math.PI * 2,
    }));
    const pulses = Array.from({ length: 3 }).map((_, i) => ({ delay: i * 1.6 }));

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // ---------------------------------------------------------------
    // Shared helpers, reused with different parameters per theme so
    // each renderer stays visually distinct while sharing primitives.
    // ---------------------------------------------------------------

    function hexagon(cx, cy, r, rotation) {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = rotation + (i / 6) * Math.PI * 2;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
    }

    function radarSweep(cx, cy, radius, angle, color, alpha) {
      const grad = ctx.createConicGradient
        ? ctx.createConicGradient(angle - Math.PI / 2, cx, cy)
        : null;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, angle - 0.5, angle);
      ctx.closePath();
      if (grad) {
        grad.addColorStop(0, rgbToStr(color, 0));
        grad.addColorStop(0.92, rgbToStr(color, 0));
        grad.addColorStop(1, rgbToStr(color, alpha));
        ctx.fillStyle = grad;
      } else {
        ctx.fillStyle = rgbToStr(color, alpha * 0.3);
      }
      ctx.fill();
      ctx.restore();
    }

    // ---------------------------------------------------------------
    // Theme renderers — each one a deliberately different environment,
    // not a recolor of the same shapes.
    // ---------------------------------------------------------------

    function drawGold(w, h, color, dim) {
      // warm rays fanning from top, slowly swaying
      ctx.save();
      ctx.globalAlpha = dim * 0.06;
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI + Math.sin(t * 0.3) * 0.1;
        ctx.strokeStyle = rgbToStr(color);
        ctx.lineWidth = 40;
        ctx.beginPath();
        ctx.moveTo(w / 2, -50);
        ctx.lineTo(w / 2 + Math.cos(angle) * w, h * 0.8);
        ctx.stroke();
      }
      ctx.restore();

      // slow-rotating hex frame — a stylised "vault" motif, faint
      ctx.save();
      ctx.globalAlpha = dim * 0.05;
      ctx.strokeStyle = rgbToStr(color);
      ctx.lineWidth = 1.5;
      hexagon(w * 0.5, h * 0.42, Math.min(w, h) * 0.32, t * 0.05);
      ctx.stroke();
      hexagon(w * 0.5, h * 0.42, Math.min(w, h) * 0.24, -t * 0.04);
      ctx.stroke();
      ctx.restore();

      // metallic light beams from the corners, breathing
      const beamAlpha = (0.05 + Math.sin(t * 0.5) * 0.02) * dim;
      [0, w].forEach((x, i) => {
        const grad = ctx.createLinearGradient(x, 0, x + (i === 0 ? w * 0.4 : -w * 0.4), h);
        grad.addColorStop(0, rgbToStr(color, beamAlpha));
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      });

      // rising embers with warm glow
      embers.forEach(p => {
        const fade = 0.3 + Math.sin(t * p.speed * 18 + p.phase) * 0.25;
        const px = p.x * w;
        const py = ((p.y - t * p.speed * 0.6) % 1 + 1) % 1 * h;
        ctx.globalAlpha = Math.max(0, fade) * dim;
        ctx.beginPath();
        ctx.fillStyle = rgbToStr(color);
        ctx.shadowColor = rgbToStr(color);
        ctx.shadowBlur = 6;
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;
    }

    function drawPurple(w, h, color, dim) {
      // synthwave perspective grid floor
      const horizonY = h * 0.5;
      ctx.strokeStyle = rgbToStr(color);
      for (let i = 0; i < 14; i++) {
        const progress = ((i + (t * 8) % 1) / 14) % 1;
        const y = horizonY + Math.pow(progress, 2) * (h - horizonY);
        ctx.globalAlpha = (0.05 + progress * 0.2) * dim;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      // converging vertical grid lines toward the horizon
      ctx.globalAlpha = 0.07 * dim;
      for (let i = -6; i <= 6; i++) {
        ctx.beginPath();
        ctx.moveTo(w / 2 + i * (w / 12), h);
        ctx.lineTo(w / 2 + i * (w / 80), horizonY);
        ctx.stroke();
      }

      // drifting purple fog banks
      for (let i = 0; i < 3; i++) {
        const fx = w * (0.2 + i * 0.3) + Math.sin(t * 0.15 + i) * 60;
        const fy = horizonY - 20 + Math.cos(t * 0.1 + i) * 20;
        const grad = ctx.createRadialGradient(fx, fy, 0, fx, fy, w * 0.25);
        grad.addColorStop(0, rgbToStr(color, 0.05 * dim));
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // digital rain streaks
      rainCols.forEach(({ i }) => {
        const x = (i / 12) * w + Math.sin(t + i) * 10;
        const yOff = ((t * 200 + i * 137) % (h + 200)) - 200;
        ctx.globalAlpha = 0.15 * dim;
        ctx.fillStyle = rgbToStr(color);
        ctx.fillRect(x, yOff, 2, 60);
      });

      // scrolling waveform, like an audio visualizer skimming the base
      ctx.save();
      ctx.globalAlpha = 0.18 * dim;
      ctx.strokeStyle = rgbToStr(color);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 6) {
        const y = h * 0.92 + Math.sin(x * 0.04 + t * 2) * 8 * Math.sin(t * 0.4);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // occasional flickering electric arc
      arcs.forEach(a => {
        if (a.life <= 0 && Math.random() < 0.004) {
          a.life = 6;
          a.x = Math.random() * w;
          a.y = Math.random() * horizonY;
          a.seed = Math.random() * 1000;
        }
        if (a.life > 0) {
          ctx.save();
          ctx.globalAlpha = (a.life / 6) * 0.5 * dim;
          ctx.strokeStyle = rgbToStr(color);
          ctx.lineWidth = 1;
          ctx.beginPath();
          let x = a.x, y = a.y;
          ctx.moveTo(x, y);
          for (let s = 0; s < 5; s++) {
            x += (Math.sin(a.seed + s) - 0.5) * 30;
            y += 12;
            ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.restore();
          a.life--;
        }
      });
    }

    function drawCyan(w, h, color, dim) {
      // faint blueprint grid, base layer
      ctx.globalAlpha = 0.03 * dim;
      ctx.strokeStyle = rgbToStr(color);
      for (let x = 0; x < w; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

      // vertical scan sweep
      const scanY = ((t * 60) % (h + 100)) - 50;
      const grad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(0.5, rgbToStr(color, 0.15 * dim));
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, scanY - 40, w, 80);

      // rotating radar sweep, center-left HUD anchor
      const radarCx = w * 0.5, radarCy = h * 0.4, radarR = w * 0.22;
      radarSweep(radarCx, radarCy, radarR, t * 1.1, color, 0.18 * dim);
      ctx.save();
      ctx.globalAlpha = 0.1 * dim;
      ctx.strokeStyle = rgbToStr(color);
      ctx.lineWidth = 1;
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(radarCx, radarCy, (radarR / 3) * i, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // rotating hologram ring made of nodes + connecting lines
      ctx.save();
      ctx.globalAlpha = 0.16 * dim;
      ctx.strokeStyle = rgbToStr(color);
      ctx.lineWidth = 1;
      const pts = nodes.map(n => {
        const a = n.angle + t * 0.25;
        return {
          x: radarCx + Math.cos(a) * radarR * n.radiusMul,
          y: radarCy + Math.sin(a) * radarR * n.radiusMul * 0.4,
        };
      });
      pts.forEach((p, i) => {
        const next = pts[(i + 1) % pts.length];
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(next.x, next.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = rgbToStr(color, 0.5);
        ctx.fill();
      });
      ctx.restore();

      // terminal HUD readout, upper-right corner
      ctx.save();
      ctx.font = '9px "Courier New", monospace';
      ctx.textAlign = 'left';
      HUD_LINES.forEach((line, i) => {
        const flicker = 0.5 + Math.sin(t * 3 + i * 2) * 0.15;
        ctx.globalAlpha = flicker * 0.4 * dim;
        ctx.fillStyle = rgbToStr(color);
        ctx.fillText(`> ${line}`, w - 130, 24 + i * 14);
      });
      ctx.restore();
    }

    function drawRed(w, h, color, dim) {
      // subtle scanline flicker base
      ctx.globalAlpha = 0.04 * dim;
      ctx.fillStyle = rgbToStr(color);
      for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);

      // drifting red smoke — layered soft radial puffs instead of shadowBlur
      // particles, so it reads as haze rather than glowing dots
      smoke.forEach(p => {
        const px = p.x * w + Math.sin(t * p.speed * 6 + p.phase) * 20;
        const py = ((p.y - t * p.speed * 0.3) % 1.2 + 1.2) % 1.2 * h - h * 0.1;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, p.r);
        grad.addColorStop(0, rgbToStr(color, 0.07 * dim));
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(px - p.r, py - p.r, p.r * 2, p.r * 2);
      });

      // rotating warning rings
      ctx.save();
      ctx.translate(w * 0.5, h * 0.45);
      ctx.rotate(t * 0.4);
      for (let i = 0; i < 2; i++) {
        ctx.globalAlpha = 0.1 * dim;
        ctx.strokeStyle = rgbToStr(color);
        ctx.lineWidth = 3;
        ctx.setLineDash([20, 14]);
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.18 + i * 40, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
      ctx.setLineDash([]);

      // expanding alarm pulses from center, staggered
      pulses.forEach(p => {
        const cycle = (t - p.delay) % 4.8;
        if (cycle < 0) return;
        const progress = cycle / 4.8;
        const r = progress * w * 0.5;
        ctx.globalAlpha = (1 - progress) * 0.14 * dim;
        ctx.strokeStyle = rgbToStr(color);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.45, r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // occasional spark flash
      if (Math.sin(t * 3.7) > 0.985) {
        ctx.globalAlpha = 0.3 * dim;
        ctx.fillStyle = rgbToStr(color);
        ctx.fillRect(0, 0, w, h);
      }

      // occasional glitch bar — a thin horizontal strip nudged sideways,
      // cheap to fake without touching pixel data
      if (Math.sin(t * 5.3) > 0.992) {
        const gy = Math.random() * h;
        const gh = 3 + Math.random() * 10;
        const shift = (Math.random() - 0.5) * 30;
        ctx.globalAlpha = 0.25 * dim;
        ctx.fillStyle = rgbToStr(color);
        ctx.fillRect(shift, gy, w, gh);
      }
    }

    const RENDERERS = { gold: drawGold, purple: drawPurple, cyan: drawCyan, red: drawRed };

    function draw() {
      const w = canvas.width, h = canvas.height;
      t += 0.008;

      // ease current color toward whatever accent is active now. Note:
      // this smooths the *color*, not the *structure* — swapping from
      // e.g. Cyan's radar to Red's smoke still happens on the frame the
      // theme changes, since these are deliberately different scenes,
      // not the same scene recolored. A cross-fade between renderers
      // (offscreen buffer + alpha blend) is Phase 5 (Theme Engine)
      // territory, not this pass.
      const targetRgb = hexToRgb(ACCENT_HEX[targetKeyRef.current] || ACCENT_HEX.purple);
      currentColor.current = {
        r: lerp(currentColor.current.r, targetRgb.r, 0.03),
        g: lerp(currentColor.current.g, targetRgb.g, 0.03),
        b: lerp(currentColor.current.b, targetRgb.b, 0.03),
      };
      const color = {
        r: Math.round(currentColor.current.r),
        g: Math.round(currentColor.current.g),
        b: Math.round(currentColor.current.b),
      };

      const isLight = mode === 'light';
      const dim = isLight ? 0.55 : 1;

      ctx.clearRect(0, 0, w, h);
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      if (isLight) {
        bg.addColorStop(0, '#f6f6f8');
        bg.addColorStop(1, '#ececf1');
      } else {
        bg.addColorStop(0, '#050505');
        bg.addColorStop(1, '#0d0d0d');
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const renderer = RENDERERS[targetKeyRef.current] || drawPurple;
      renderer(w, h, color, dim);

      ctx.globalAlpha = 1;
      const vignette = ctx.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, h * 0.85);
      vignette.addColorStop(0, 'transparent');
      vignette.addColorStop(1, isLight ? 'rgba(0,0,0,0.06)' : 'rgba(0,0,0,0.6)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);

      frameId = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, [mode]);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full z-0" />;
}