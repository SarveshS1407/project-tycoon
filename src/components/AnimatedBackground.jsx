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
  gold: '#ffd700',
  purple: '#a855f7',
  cyan: '#22d3ee',
  red: '#f87171',
};

const HUD_LINES = ['SEC-7 LINK OK', 'POWER NOMINAL', 'ORBITAL SYNC', 'TELEMETRY LIVE', 'QUANTUM ENGINES ACTIVE'];

export default function AnimatedBackground({ mode = 'dark', accentKey = 'purple' }) {
  const canvasRef = useRef(null);
  const currentColor = useRef(hexToRgb(ACCENT_HEX[accentKey] || ACCENT_HEX.purple));
  const targetKeyRef = useRef(accentKey);

  useEffect(() => { targetKeyRef.current = accentKey; }, [accentKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let frameId;
    let t = 0;

    // ---------------------------------------------------------------
    // Shared particle-system state pool (allocation-free per frame)
    // ---------------------------------------------------------------

    // Gold: rising embers
    const embers = Array.from({ length: 55 }).map(() => ({
      x: Math.random(), y: Math.random(),
      r: 1.5 + Math.random() * 3.5,
      speed: 0.05 + Math.random() * 0.12,
      phase: Math.random() * Math.PI * 2,
    }));

    // Purple: digital rain columns + electric arcs
    const rainCols = Array.from({ length: 18 }).map((_, i) => ({ i }));
    const arcs = Array.from({ length: 8 }).map(() => ({ life: 0, x: 0, y: 0, seed: 0 }));

    // Cyan: floating geometry nodes for the hologram
    const nodes = Array.from({ length: 8 }).map((_, i) => ({
      angle: (i / 8) * Math.PI * 2,
      radiusMul: 0.6 + (i % 4) * 0.15,
    }));

    // Red: smoke puffs + expanding alarm pulses
    const smoke = Array.from({ length: 20 }).map(() => ({
      x: Math.random(), y: Math.random(),
      r: 40 + Math.random() * 90,
      speed: 0.02 + Math.random() * 0.04,
      phase: Math.random() * Math.PI * 2,
    }));
    const pulses = Array.from({ length: 4 }).map((_, i) => ({ delay: i * 1.2 }));

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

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
      ctx.arc(cx, cy, radius, angle - 0.6, angle);
      ctx.closePath();
      if (grad) {
        grad.addColorStop(0, rgbToStr(color, 0));
        grad.addColorStop(0.85, rgbToStr(color, 0));
        grad.addColorStop(1, rgbToStr(color, alpha));
        ctx.fillStyle = grad;
      } else {
        ctx.fillStyle = rgbToStr(color, alpha * 0.5);
      }
      ctx.fill();
      ctx.restore();
    }

    // ---------------------------------------------------------------
    // Vivid & Clearly Visible Theme Renderers
    // ---------------------------------------------------------------

    function drawGold(w, h, color, dim) {
      // 1. Vibrant warm light rays from top
      ctx.save();
      for (let i = 0; i < 7; i++) {
        const angle = (i / 7) * Math.PI + Math.sin(t * 0.4 + i) * 0.12;
        ctx.strokeStyle = rgbToStr(color, 0.18 * dim);
        ctx.lineWidth = 55;
        ctx.beginPath();
        ctx.moveTo(w / 2, -60);
        ctx.lineTo(w / 2 + Math.cos(angle) * w * 1.2, h * 0.9);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Bold rotating golden vault hex frames
      ctx.save();
      ctx.strokeStyle = rgbToStr(color, 0.25 * dim);
      ctx.lineWidth = 2.5;
      hexagon(w * 0.5, h * 0.45, Math.min(w, h) * 0.35, t * 0.08);
      ctx.stroke();
      hexagon(w * 0.5, h * 0.45, Math.min(w, h) * 0.25, -t * 0.06);
      ctx.stroke();
      ctx.restore();

      // 3. Metallic light beams from corners
      [0, w].forEach((x, i) => {
        const grad = ctx.createLinearGradient(x, 0, x + (i === 0 ? w * 0.5 : -w * 0.5), h);
        grad.addColorStop(0, rgbToStr(color, 0.22 * dim));
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      });

      // 4. Clearly visible rising embers with intense glow
      embers.forEach(p => {
        const fade = 0.4 + Math.sin(t * p.speed * 20 + p.phase) * 0.35;
        const px = p.x * w;
        const py = ((p.y - t * p.speed * 0.7) % 1 + 1) % 1 * h;
        ctx.save();
        ctx.globalAlpha = Math.max(0, fade) * dim;
        ctx.beginPath();
        ctx.fillStyle = rgbToStr(color);
        ctx.shadowColor = rgbToStr(color);
        ctx.shadowBlur = 12;
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }

    function drawPurple(w, h, color, dim) {
      const horizonY = h * 0.52;
      ctx.strokeStyle = rgbToStr(color);

      // 1. Synthwave perspective grid lines
      for (let i = 0; i < 16; i++) {
        const progress = ((i + (t * 9) % 1) / 16) % 1;
        const y = horizonY + Math.pow(progress, 2.2) * (h - horizonY);
        ctx.globalAlpha = (0.15 + progress * 0.45) * dim;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // 2. Converging vertical perspective grid lines
      ctx.globalAlpha = 0.25 * dim;
      ctx.lineWidth = 1.5;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(w / 2 + i * (w / 14), h);
        ctx.lineTo(w / 2 + i * (w / 90), horizonY);
        ctx.stroke();
      }

      // 3. Floating purple fog energy banks
      for (let i = 0; i < 4; i++) {
        const fx = w * (0.15 + i * 0.25) + Math.sin(t * 0.2 + i) * 80;
        const fy = horizonY - 30 + Math.cos(t * 0.15 + i) * 30;
        const grad = ctx.createRadialGradient(fx, fy, 0, fx, fy, w * 0.3);
        grad.addColorStop(0, rgbToStr(color, 0.18 * dim));
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // 4. Bright digital rain streaks
      rainCols.forEach(({ i }) => {
        const x = (i / 18) * w + Math.sin(t * 1.5 + i) * 15;
        const yOff = ((t * 260 + i * 147) % (h + 250)) - 250;
        ctx.globalAlpha = 0.40 * dim;
        ctx.fillStyle = rgbToStr(color);
        ctx.fillRect(x, yOff, 3, 75);
      });

      // 5. Electric arcs
      arcs.forEach(a => {
        if (a.life <= 0 && Math.random() < 0.01) {
          a.life = 8;
          a.x = Math.random() * w;
          a.y = Math.random() * horizonY;
          a.seed = Math.random() * 1000;
        }
        if (a.life > 0) {
          ctx.save();
          ctx.globalAlpha = (a.life / 8) * 0.85 * dim;
          ctx.strokeStyle = rgbToStr(color);
          ctx.lineWidth = 2;
          ctx.beginPath();
          let x = a.x, y = a.y;
          ctx.moveTo(x, y);
          for (let s = 0; s < 6; s++) {
            x += (Math.sin(a.seed + s) - 0.5) * 40;
            y += 16;
            ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.restore();
          a.life--;
        }
      });
    }

    function drawCyan(w, h, color, dim) {
      // 1. Blueprint grid base
      ctx.globalAlpha = 0.12 * dim;
      ctx.strokeStyle = rgbToStr(color);
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 50) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += 50) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

      // 2. Vertical scan sweep beam
      const scanY = ((t * 90) % (h + 160)) - 80;
      const grad = ctx.createLinearGradient(0, scanY - 60, 0, scanY + 60);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(0.5, rgbToStr(color, 0.40 * dim));
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, scanY - 60, w, 120);

      // 3. Rotating radar sweep
      const radarCx = w * 0.5, radarCy = h * 0.42, radarR = w * 0.28;
      radarSweep(radarCx, radarCy, radarR, t * 1.3, color, 0.45 * dim);
      ctx.save();
      ctx.globalAlpha = 0.25 * dim;
      ctx.strokeStyle = rgbToStr(color);
      ctx.lineWidth = 1.5;
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(radarCx, radarCy, (radarR / 3) * i, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // 4. Rotating hologram ring with connected nodes
      ctx.save();
      ctx.globalAlpha = 0.38 * dim;
      ctx.strokeStyle = rgbToStr(color);
      ctx.lineWidth = 1.5;
      const pts = nodes.map(n => {
        const a = n.angle + t * 0.35;
        return {
          x: radarCx + Math.cos(a) * radarR * n.radiusMul,
          y: radarCy + Math.sin(a) * radarR * n.radiusMul * 0.45,
        };
      });
      pts.forEach((p, i) => {
        const next = pts[(i + 1) % pts.length];
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(next.x, next.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = rgbToStr(color, 0.9);
        ctx.fill();
      });
      ctx.restore();

      // 5. Terminal HUD readout text
      ctx.save();
      ctx.font = 'bold 11px "Courier New", monospace';
      ctx.textAlign = 'left';
      HUD_LINES.forEach((line, i) => {
        const flicker = 0.6 + Math.sin(t * 4 + i * 2) * 0.3;
        ctx.globalAlpha = flicker * 0.75 * dim;
        ctx.fillStyle = rgbToStr(color);
        ctx.fillText(`> ${line}`, w - 180, 30 + i * 18);
      });
      ctx.restore();
    }

    function drawRed(w, h, color, dim) {
      // 1. Red warning scanlines
      ctx.globalAlpha = 0.15 * dim;
      ctx.fillStyle = rgbToStr(color);
      for (let y = 0; y < h; y += 5) ctx.fillRect(0, y, w, 1.5);

      // 2. Drifting red smoke haze
      smoke.forEach(p => {
        const px = p.x * w + Math.sin(t * p.speed * 8 + p.phase) * 35;
        const py = ((p.y - t * p.speed * 0.4) % 1.2 + 1.2) % 1.2 * h - h * 0.1;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, p.r);
        grad.addColorStop(0, rgbToStr(color, 0.22 * dim));
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(px - p.r, py - p.r, p.r * 2, p.r * 2);
      });

      // 3. Rotating dashed warning rings
      ctx.save();
      ctx.translate(w * 0.5, h * 0.45);
      ctx.rotate(t * 0.5);
      for (let i = 0; i < 2; i++) {
        ctx.globalAlpha = 0.30 * dim;
        ctx.strokeStyle = rgbToStr(color);
        ctx.lineWidth = 3.5;
        ctx.setLineDash([24, 16]);
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.2 + i * 50, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
      ctx.setLineDash([]);

      // 4. Expanding alarm pulse waves
      pulses.forEach(p => {
        const cycle = (t - p.delay) % 4.2;
        if (cycle < 0) return;
        const progress = cycle / 4.2;
        const r = progress * w * 0.55;
        ctx.globalAlpha = (1 - progress) * 0.45 * dim;
        ctx.strokeStyle = rgbToStr(color);
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.45, r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // 5. Spark flashes & glitch bars
      if (Math.sin(t * 4.2) > 0.97) {
        ctx.globalAlpha = 0.35 * dim;
        ctx.fillStyle = rgbToStr(color);
        ctx.fillRect(0, 0, w, h);
      }

      if (Math.sin(t * 6.1) > 0.98) {
        const gy = Math.random() * h;
        const gh = 6 + Math.random() * 14;
        const shift = (Math.random() - 0.5) * 45;
        ctx.globalAlpha = 0.50 * dim;
        ctx.fillStyle = rgbToStr(color);
        ctx.fillRect(shift, gy, w, gh);
      }
    }

    const RENDERERS = { gold: drawGold, purple: drawPurple, cyan: drawCyan, red: drawRed };

    function draw() {
      if (!canvas) return;
      const w = canvas.width, h = canvas.height;
      t += 0.01;

      const targetRgb = hexToRgb(ACCENT_HEX[targetKeyRef.current] || ACCENT_HEX.purple);
      currentColor.current = {
        r: lerp(currentColor.current.r, targetRgb.r, 0.05),
        g: lerp(currentColor.current.g, targetRgb.g, 0.05),
        b: lerp(currentColor.current.b, targetRgb.b, 0.05),
      };
      const color = {
        r: Math.round(currentColor.current.r),
        g: Math.round(currentColor.current.g),
        b: Math.round(currentColor.current.b),
      };

      const dim = 1; // full rich opacity for dark mode

      ctx.clearRect(0, 0, w, h);
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#050505');
      bg.addColorStop(1, '#0d0d0d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const renderer = RENDERERS[targetKeyRef.current] || drawPurple;
      renderer(w, h, color, dim);

      ctx.globalAlpha = 1;
      const vignette = ctx.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, h * 0.85);
      vignette.addColorStop(0, 'transparent');
      vignette.addColorStop(1, 'rgba(0,0,0,0.55)');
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

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full z-0 pointer-events-none" />;
}