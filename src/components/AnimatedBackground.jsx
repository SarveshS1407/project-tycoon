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

    const particles = Array.from({ length: 40 }).map(() => ({
      x: Math.random(), y: Math.random(),
      r: 0.8 + Math.random() * 1.8,
      speed: 0.04 + Math.random() * 0.09,
      phase: Math.random() * Math.PI * 2,
    }));

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function drawGold(w, h, color, dim) {
      // warm rays from top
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
      // golden dust particles, slow upward drift
      particles.forEach(p => {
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
      // cyberpunk grid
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
      // digital rain streaks
      for (let i = 0; i < 12; i++) {
        const x = (i / 12) * w + Math.sin(t + i) * 10;
        const yOff = ((t * 200 + i * 137) % (h + 200)) - 200;
        ctx.globalAlpha = 0.15 * dim;
        ctx.fillStyle = rgbToStr(color);
        ctx.fillRect(x, yOff, 2, 60);
      }
    }

    function drawCyan(w, h, color, dim) {
      // scan line sweep
      const scanY = ((t * 60) % (h + 100)) - 50;
      const grad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(0.5, rgbToStr(color, 0.15 * dim));
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, scanY - 40, w, 80);

      // holographic concentric circles
      for (let i = 0; i < 3; i++) {
        const r = w * 0.12 + i * w * 0.1 + Math.sin(t * 0.6) * 10;
        ctx.globalAlpha = (0.08 - i * 0.02) * dim;
        ctx.strokeStyle = rgbToStr(color);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.4, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      // faint blueprint grid
      ctx.globalAlpha = 0.03 * dim;
      ctx.strokeStyle = rgbToStr(color);
      for (let x = 0; x < w; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    }

    function drawRed(w, h, color, dim) {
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

      // occasional spark flash
      if (Math.sin(t * 3.7) > 0.985) {
        ctx.globalAlpha = 0.3 * dim;
        ctx.fillStyle = rgbToStr(color);
        ctx.fillRect(0, 0, w, h);
      }
      // subtle scanline flicker
      ctx.globalAlpha = 0.04 * dim;
      ctx.fillStyle = rgbToStr(color);
      for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
    }

    const RENDERERS = { gold: drawGold, purple: drawPurple, cyan: drawCyan, red: drawRed };

    function draw() {
      const w = canvas.width, h = canvas.height;
      t += 0.008;

      // ease current color toward whatever accent is active now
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