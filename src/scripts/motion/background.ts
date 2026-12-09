import { gsap } from 'gsap';

type Rgb = [number, number, number];
const PALETTE: Rgb[] = [
  [39, 158, 104], // hoja
  [64, 173, 126],
  [5, 151, 150], // teal
  [5, 122, 152], // río
  [43, 159, 170],
];
const GOLD: Rgb = [233, 185, 73];

/**
 * Ríos de líneas que ondulan (bandas de seno superpuestas) y nodos de circuito
 * que viajan por ellas. `state` (0 → 1) cambia la paleta y la amplitud al hacer
 * scroll, como el initialState/secondState del shader de la referencia.
 */
export function initBackground(reduced: boolean) {
  const canvas = document.querySelector<HTMLCanvasElement>('.bg__canvas');
  if (!canvas) return { setState: () => {}, setPaused: () => {} };
  const ctx = canvas.getContext('2d')!;

  let w = 0;
  let h = 0;
  let dpr = 1;
  const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  const state = { v: 0 };
  let paused = reduced;
  let visible = true;
  let t = 0;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(); // estático si está en pausa
  };

  const RIVERS = 5;
  const LINES = 7;

  function riverY(r: number, x: number, time: number) {
    const base = h * (0.18 + r * 0.17);
    const amp = h * (0.05 + 0.04 * state.v) * (1 + (r % 2) * 0.4);
    const f1 = 1.6 + r * 0.35;
    const f2 = 3.1 - r * 0.2;
    const pull = (mouse.y - 0.5) * h * 0.06 * Math.exp(-(((x / w - mouse.x) * 3) ** 2));
    return (
      base +
      Math.sin((x / w) * f1 * Math.PI + time * (0.35 + r * 0.05) + r) * amp +
      Math.sin((x / w) * f2 * Math.PI - time * 0.22 + r * 2.1) * amp * 0.35 +
      pull
    );
  }

  function mix(a: Rgb, b: Rgb, k: number): Rgb {
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  }

  function draw() {
    if (!w) return;
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = 'round';
    const step = Math.max(12, w / 90);

    for (let r = 0; r < RIVERS; r++) {
      const col = mix(PALETTE[r % PALETTE.length], GOLD, state.v * (r === 2 ? 0.8 : 0.15));
      for (let l = 0; l < LINES; l++) {
        const offset = (l - LINES / 2) * (6 + r * 1.5);
        const alpha = (0.05 + 0.13 * (1 - Math.abs(l - LINES / 2) / (LINES / 2))) * (0.7 + 0.3 * Math.sin(t * 0.5 + r));
        ctx.strokeStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${alpha})`;
        ctx.lineWidth = l === Math.floor(LINES / 2) ? 1.6 : 1;
        ctx.beginPath();
        for (let x = -step; x <= w + step; x += step) {
          const y = riverY(r, x, t + l * 0.04) + offset;
          x === -step ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // nodos de circuito (anillos del isotipo) que viajan por el río
      for (let n = 0; n < 2; n++) {
        const px = ((t * (0.025 + r * 0.006) + n * 0.5 + r * 0.17) % 1) * (w + 80) - 40;
        const py = riverY(r, px, t + 0.12);
        ctx.strokeStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},0.75)`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, py, 5 + (r % 3), 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(243,247,242,0.85)';
        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const tick = (_time: number, delta: number) => {
    if (paused || !visible) return;
    t += Math.min(delta, 50) / 1000;
    mouse.x += (mouse.tx - mouse.x) * 0.04;
    mouse.y += (mouse.ty - mouse.y) * 0.04;
    draw();
  };

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (e) => {
    mouse.tx = e.clientX / w;
    mouse.ty = e.clientY / h;
  });
  gsap.ticker.add(tick);

  // Solo dibujar cuando el fondo se ve (hero y respiros)
  const windows = document.querySelectorAll('[data-bg-window]');
  const seen = new Set<Element>();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
    visible = seen.size > 0;
  });
  windows.forEach((el) => io.observe(el));

  return {
    setState(v: number) {
      gsap.to(state, { v, duration: 1.6, ease: 'power2.out', onUpdate: () => paused && draw() });
    },
    setPaused(p: boolean) {
      paused = p;
    },
  };
}
