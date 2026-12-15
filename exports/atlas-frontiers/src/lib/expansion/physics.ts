// Dimensionless simulation units. Integrate at 60 Hz independent of display cadence.
type V = { x: number; y: number; vx: number; vy: number; r: number };
type Drawing = CanvasRenderingContext2D;
type World = (advance: boolean, energy: number, time: number, cursor: V) => void;
const { cos, sin, PI, sqrt, hypot, floor, abs, max, min } = Math,
  tau = PI * 2;
const point = (x: number, y: number, vx = 0, vy = 0, r = 1): V => ({ x, y, vx, vy, r });
const list = <T>(n: number, fn: (i: number) => T) => Array.from({ length: n }, (_, i) => fn(i));
const clamp = (v: number, lo: number, hi: number) => min(hi, max(lo, v));
function paint(ctx: Drawing, ink: string) {
  const paper = "#fffcec";
  function circle(x: number, y: number, r: number, color: string | CanvasGradient = ink) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    ctx.fillStyle = color;
    ctx.fill();
  }
  function link(a: V, b: V, color = paper, width = 1) {
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  function curve(p: V[], color = paper, width = 1) {
    ctx.beginPath();
    ctx.moveTo(p[0].x, p[0].y);
    for (let i = 1; i < p.length; i++) ctx.lineTo(p[i].x, p[i].y);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  return { curve, circle, link, paper };
}
function createWorld(ctx: Drawing, k: number, v: number, ink: string): World {
  const { curve, circle, link, paper } = paint(ctx, ink);
  let seed = 401 + (v + 1) * 71;
  const rand = () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296;
  // Position-based constraints for the woven surface and hanging cables.
  if (k === 0 || k === 5) {
    const silk = k === 0,
      n = silk ? 35 : 43,
      rows = silk ? 23 : 8 + (v % 4),
      dx = silk ? 18 : 22;
    const grid = list(rows, (y) =>
      list(n, (x) =>
        point(
          silk ? 105 + 18 * x : 74 + (x * 752) / (n - 1),
          silk ? 94 + y * 18 : 46 + y * 24 + 248 * sin((PI * x) / (n - 1)),
        ),
      ),
    );
    for (const row of grid)
      for (const p of row) {
        p.vx = p.x;
        p.vy = p.y;
      }
    function pinned(x: number, _y: number) {
      return silk ? x === 0 : x === 0 || x === n - 1;
    }
    function relax(a: V, b: V, length: number, one: boolean, two: boolean) {
      const x = b.x - a.x,
        y = b.y - a.y,
        d = hypot(x, y) || 1,
        w = (d - length) / (d * (one || two ? 1 : 2));
      if (!one) {
        a.x += x * w;
        a.y += y * w;
      }
      if (!two) {
        b.x -= x * w;
        b.y -= y * w;
      }
    }
    return (advance, f, t, c) => {
      if (advance) {
        grid.forEach((row, y) =>
          row.forEach((p, x) => {
            if (pinned(x, y)) return;
            const a = p.x,
              b = p.y;
            const gust = sin(t * 2.1 - x * 0.32 + v * 0.42 + y * 0.075);
            const u = c.x - p.x,
              w = c.y - p.y,
              pull = c.r * max(0, 1 - hypot(u, w) / 172) * 0.048;
            p.x += (p.x - p.vx) * 0.966 + (silk ? 0.18 + 0.14 * f : 0.12 * f * gust) + u * pull;
            p.y +=
              (p.y - p.vy) * 0.966 +
              (silk ? 0.018 + 0.89 * min(1.4, f) * gust : 0.38 + f * 0.28 * gust) +
              w * pull;
            p.vx = a;
            p.vy = b;
          }),
        );
        for (let pass = 0; pass < 7; pass++) {
          for (let y = 0; y < rows; y++)
            for (let x = 0; x < n; x++) {
              const p = grid[y][x];
              if (x > 0) relax(grid[y][x - 1], p, dx, pinned(x - 1, y), pinned(x, y));
              if (silk && y > 0 && x > 0) relax(grid[y - 1][x], p, 18, false, false);
              if (silk && x > 0 && y > 0) relax(grid[y - 1][x - 1], p, 25.46, x === 1, false);
            }
        }
      }
      for (let j = 0; j < rows; j++) {
        const row = grid[j];
        if (silk && j < rows - 1) {
          for (let i = 0; i < n - 1; i++) {
            const a = row[i],
              b = row[i + 1],
              d = grid[j + 1][i],
              e = grid[j + 1][i + 1];
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.lineTo(e.x, e.y);
            ctx.lineTo(d.x, d.y);
            ctx.closePath();
            ctx.fillStyle = (j + v) % 7 === 0 ? paper : ink;
            ctx.globalAlpha = clamp(0.58 + 0.1 * (b.y - a.y), 0.13, 0.98);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        }
        curve(row, j % 3 ? paper : ink, silk ? 1 : 2);
        row.forEach((p, i) => {
          if (!silk) circle(p.x, p.y, i % 4 ? 4 : 8, j % 3 ? ink : paper);
          if (silk && j > 0) link(grid[j - 1][i], p, "#ffeecc95", 0.85);
        });
      }
    };
  }
  // A damped finite difference wave equation. Each strip has a phase-shifted driver.
  if (k === 1) {
    const layers = list(25, (j) =>
      list(147, (i) => point(32 + i * 5.7, 44 * sin(i * 0.119 + j * 0.31 + v))),
    );
    return (advance, f, t, c) => {
      layers.forEach((line, j) => {
        const base = 129 + j * 15;
        if (advance) {
          for (let i = 1; i < line.length - 1; i++) {
            const p = line[i];
            p.vy = (p.vy + 0.42 * (line[i - 1].y + line[i + 1].y - 2 * p.y) - p.y * 0.001) * 0.994;
            if (c.r && abs(c.x - p.x) < 5 && abs(c.y - base) < 80)
              p.vy += clamp((c.y - base - p.y) * 0.04, -3, 3);
          }
          for (const p of line) p.y = clamp(p.y + p.vy, -115, 115);
          line[0].y = f * 49 * sin(t * (4 + v * 0.19) + j * 0.29);
          line[146].y = f * 34 * cos(t * 3.5 + j * 0.31);
        }
        ctx.save();
        ctx.translate(0, base);
        curve(line, j % 4 === 0 ? paper : ink, j % 4 === 0 ? 3.6 : 1.6);
        const sample = line[(j * 17) % 147];
        circle(sample.x, sample.y, 4, paper);
        ctx.restore();
      });
    };
  }
  if (k === 2 || k === 8) {
    const n = k === 2 ? 270 : 440;
    function spawn(i: number) {
      const a = rand() * tau,
        r = 88 + rand() * 200,
        velocity = sqrt(3600 / r);
      return k === 2
        ? point(
            450 + cos(a) * r,
            320 + sin(a) * r,
            -sin(a) * velocity,
            cos(a) * velocity,
            rand() * 3 + 0.7,
          )
        : point(
            180 + rand() * 460,
            122 + rand() * 370,
            4 + rand() * 4,
            cos(i) * 4,
            0.7 + rand() * 2,
          );
    }
    const dots = list(n, spawn);
    const trails = dots.map((p) => [point(p.x, p.y)]);
    return (advance, f, t, c) => {
      const centre = c.r ? c : point(450 + sin(t * 0.42) * 28, 320 + 22 * cos(t * 0.59));
      const source = point(154, 320 + sin(t) * 59),
        sink = c.r ? c : point(723, 320 + cos(t) * 92);
      if (k === 2) {
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.arc(centre.x, centre.y, 22 + i * 76, 0, tau);
          ctx.strokeStyle = "#ffffee44";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        circle(centre.x, centre.y, 24, paper);
      } else {
        circle(source.x, source.y, 21, paper);
        circle(sink.x, sink.y, 21, ink);
      }
      dots.forEach((p, i) => {
        const history = trails[i];
        if (advance) {
          if (k === 2) {
            const dx = centre.x - p.x,
              dy = centre.y - p.y;
            const g =
              ((3100 + v * 60) * (0.72 + 0.35 * f)) / Math.pow(dx * dx + dy * dy + 800, 1.5);
            p.vx += dx * g;
            p.vy += dy * g;
          } else {
            for (const charge of [source, sink]) {
              const dx = charge.x - p.x,
                dy = charge.y - p.y;
              const a =
                ((charge === source ? -1 : 1) * (0.42 + f * 0.35)) /
                Math.pow(dx * dx + dy * dy + 400, 0.74);
              p.vx += dx * a;
              p.vy += dy * a;
            }
            const omega = 0.035 * sin(t * 0.84 + v + i * 0.02) * f;
            const x = p.vx;
            p.vx += p.vy * omega;
            p.vy -= x * omega;
          }
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 8 || p.x > 892 || p.y < 8 || p.y > 632 || hypot(p.vx, p.vy) > 16) {
            Object.assign(p, spawn(i));
            history.length = 0;
          }
          history.push(point(p.x, p.y));
          if (history.length > 18 + v * 2) history.shift();
        }
        const color = i % 3 === 0 ? paper : ink;
        if (history.length) curve(history, color, k === 2 ? 0.86 : 1.25);
        circle(p.x, p.y, p.r, color);
      });
    };
  }
  if (k === 3) {
    const balls = list(26 + v, (i) =>
      point(
        96 + (i % 7) * 110,
        86 + floor(i / 7) * 101,
        rand() * 6 - 3,
        rand() * 6 - 3,
        18 + rand() * 25,
      ),
    );
    return (advance, f, t, c) => {
      if (advance) {
        for (let i = 0; i < balls.length; i++) {
          const a = balls[i];
          for (let j = 0; j < i; j++) {
            const b = balls[j],
              dx = b.x - a.x,
              dy = b.y - a.y,
              d = hypot(dx, dy) || 1,
              overlap = a.r + b.r - d;
            if (overlap <= 0) continue;
            const x = dx / d,
              y = dy / d,
              impulse = max(0, (a.vx - b.vx) * x + (a.vy - b.vy) * y) * 0.968;
            a.x -= x * overlap * 0.5;
            a.y -= y * overlap * 0.5;
            b.x += x * overlap * 0.5;
            b.y += y * overlap * 0.5;
            a.vx -= x * impulse;
            a.vy -= y * impulse;
            b.vx += x * impulse;
            b.vy += y * impulse;
          }
          a.vx += 0.091 * f * cos(t * 0.66);
          a.vy += 0.14 * f * sin(t * 0.69);
          if (c.r && hypot(c.x - a.x, c.y - a.y) < 100) {
            a.vx += (a.x - c.x) * 0.03;
            a.vy += (a.y - c.y) * 0.03;
          }
          a.x += clamp(a.vx, -11, 11);
          a.y += clamp(a.vy, -11, 11);
          if (a.x < a.r + 18 || a.x > 882 - a.r) {
            a.vx *= -0.95;
            a.x = clamp(a.x, a.r + 18, 882 - a.r);
          }
          if (a.y < a.r + 18 || a.y > 622 - a.r) {
            a.vy *= -0.95;
            a.y = clamp(a.y, a.r + 18, 622 - a.r);
          }
        }
      }
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#ffffff65";
      ctx.strokeRect(18, 18, 864, 604);
      balls.forEach((b, j) => {
        circle(b.x, b.y, b.r, j % 3 === 0 ? paper : ink);
        const g = ctx.createRadialGradient(b.x - b.r * 0.4, b.y - b.r * 0.5, 0, b.x, b.y, b.r);
        g.addColorStop(0, "#fff");
        g.addColorStop(0.23, "#ffffff10");
        g.addColorStop(0.82, "#07070987");
        g.addColorStop(1, "#0002");
        circle(b.x, b.y, b.r, g);
      });
    };
  }
  if (k === 4) {
    const springs = list(29, (j) => point(58 + j * 28, 320 + 130 * cos(j * 0.28)));
    return (advance, f, t, c) => {
      springs.forEach((p, j) => {
        if (advance) {
          const target =
            c.r && abs(c.x - p.x) < 116 ? c.y : 320 + sin(t * 3 + j * 0.36 + v * 0.68) * 123 * f;
          p.vy += (target - p.y) * 0.034 - p.vy * 0.068;
          p.y = clamp(p.y + p.vy, 60, 565);
        }
        const color = j % 4 ? paper : ink;
        ctx.beginPath();
        ctx.moveTo(p.x, 29);
        for (let i = 1; i < 56; i++)
          ctx.lineTo(p.x + sin(i * 1.57) * 10, 29 + ((p.y - 29) * i) / 56);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        circle(p.x, p.y, 13, color);
      });
      curve(springs, ink, 3);
    };
  }
  if (k === 6) {
    const flock = list(140, (j) =>
      point(110 + rand() * 680, 142 + rand() * 394, 4 * cos(j), 4 * sin(j), 3 + rand() * 6),
    );
    return (advance, f, t, c) => {
      const target = c.r ? c : point(450 + 240 * sin(t * 0.89), 320 + 173 * cos(t + v * 0.45));
      flock.forEach((p, j) => {
        if (advance) {
          let x = 0,
            y = 0,
            count = 0;
          for (const q of flock) {
            if (q === p) continue;
            const dx = q.x - p.x,
              dy = q.y - p.y,
              d = dx * dx + dy * dy;
            if (d > 13000) continue;
            const weight = d < 2500 ? -0.097 : 0.0008;
            x += dx * weight + 0.06 * (q.vx - p.vx);
            y += dy * weight + 0.06 * (q.vy - p.vy);
            count++;
          }
          p.vx += x / max(1, count) + (target.x - p.x) * 0.00045 * f;
          p.vy += y / max(1, count) + (target.y - p.y) * 0.00045 * f;
          const speed = max(1, hypot(p.vx, p.vy) / (2 + 2.6 * f));
          p.vx /= speed;
          p.vy /= speed;
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 12 || p.x > 888) p.vx *= -1;
          if (p.y < 12 || p.y > 628) p.vy *= -1;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.atan2(p.vy, p.vx));
        const wing = p.r * (1.32 + 0.7 * cos(j + t * 7));
        ctx.fillStyle = j % 3 ? paper : ink;
        ctx.beginPath();
        ctx.moveTo(-p.r, -wing);
        ctx.lineTo(p.r, 0);
        ctx.lineTo(-p.r, wing);
        ctx.lineTo(-p.r * 0.3, 0);
        ctx.fill();
        ctx.restore();
      });
    };
  }
  if (k === 7) {
    const cols = 178,
      rows = 124;
    const board = new Uint8Array(cols * rows);
    for (let i = 0; i < cols; i++) {
      const h = 27 + 12 * cos(i * 0.08 + v) + 8 * sin(i * 0.154 + v);
      for (let j = 1; j < h; j++) board[(rows - j) * cols + i] = 1 + (floor(j / 6) % 3);
    }
    return (advance, f, t, c) => {
      if (advance) {
        for (let n = 0; n < 12 * f; n++) {
          const col = clamp(
            floor((c.r ? c.x / 5 : 89 + 60 * cos(t * 1.5)) + (rand() - 0.5) * 7),
            1,
            cols - 2,
          );
          board[col + cols * floor(rand() * 3)] = 1 + (floor(t * 1.5) % 3);
        }
        for (let y = rows - 2; y >= 0; y--)
          for (let x = 1; x < cols - 1; x++) {
            const i = x + cols * y;
            if (!board[i]) continue;
            const dx = rand() < 0.5 ? 1 : -1,
              b = i + cols;
            const dest = !board[b] ? b : !board[b + dx] ? b + dx : !board[b - dx] ? b - dx : i;
            if (dest !== i) {
              board[dest] = board[i];
              board[i] = 0;
            }
          }
        if (board[cols * 7 + 89] || (t > 1 && t % 19 < 0.017)) {
          board.copyWithin(17 * cols, 0, (rows - 17) * cols);
          board.fill(0, 0, 17 * cols);
        }
      }
      const colors = ["", paper, ink, "#d99659"];
      for (let i = 0; i < board.length; i++)
        if (board[i]) {
          ctx.fillStyle = colors[board[i]];
          ctx.fillRect((i % cols) * 5 + 5, floor(i / cols) * 5 + 10, 4.6, 4.6);
        }
    };
  }
  const arms = list(16, (j) => point(160 + j * 21, -0.64 + 0.05 * cos(v + j * 0.13)));
  return (advance, f, t, c) => {
    arms.forEach((p, j) => {
      if (advance) {
        p.vy += (-0.66 / p.x) * sin(p.y) - 0.004 * p.vy + 0.00073 * f * sin(t * 2 + j * 0.18);
        if (c.r) p.vy += (Math.atan2(c.x - 450, c.y - 80) - p.y) * 0.0014;
        p.y = clamp(p.y + p.vy, -1.37, 1.37);
      }
      const peg = point(450, 80),
        end = point(450 + p.x * sin(p.y), 80 + p.x * cos(p.y));
      link(peg, end, "#fffbe0aa", 1.5);
      circle(end.x, end.y, 10, j % 3 ? paper : ink);
    });
    circle(450, 80, 14, ink);
  };
}

export function simulate(canvas: HTMLCanvasElement, style: number, variant: number, ink: string) {
  const ctx = canvas.getContext("2d")!;
  const cursor = point(0, 0, 0, 0, 0);
  const sim = createWorld(ctx, style, variant, ink);
  let boosted = false,
    energy = 58,
    t = 0,
    frame = 0,
    last = 0,
    visible = false;
  const quiet = matchMedia("(prefers-reduced-motion: reduce)");
  function draw(steps: number) {
    const f = (0.3 + energy * 0.011) * (boosted ? 1.52 : 1);
    for (let j = 0; j < max(1, steps); j++) {
      ctx.clearRect(0, 0, 900, 640);
      if (steps) t += 1 / 60;
      sim(steps > 0, f, t, cursor);
    }
    canvas.dataset.ready = "ready";
  }
  function tick(now: number) {
    frame = 0;
    if (!visible || quiet.matches || document.hidden) return;
    const steps = floor((now - last) * 0.06);
    if (steps > 0) {
      last += steps / 0.06;
      draw(min(steps, 2));
    }
    frame = requestAnimationFrame(tick);
  }
  function resume() {
    cancelAnimationFrame(frame);
    if (visible && !quiet.matches && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function move(e: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    cursor.x = ((e.clientX - rect.left) / rect.width) * 900;
    cursor.y = ((e.clientY - rect.top) / rect.height) * 640;
    cursor.r = 1;
    if (quiet.matches && e.type === "pointerdown") draw(8);
  }
  function leave() {
    cursor.r = 0;
  }
  function update(enabled: boolean, level: number) {
    boosted = enabled;
    energy = level;
    canvas.dataset.boost = String(enabled);
    canvas.dataset.energy = String(level);
    draw(quiet.matches ? 6 : 1);
  }
  const observer = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    resume();
  });
  quiet.addEventListener("change", resume);
  document.addEventListener("visibilitychange", resume);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerdown", move);
  canvas.addEventListener("pointerleave", leave);
  canvas.addEventListener("pointercancel", leave);
  observer.observe(canvas);
  draw(style === 2 || style === 8 ? 13 : 3);
  return {
    update,
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      quiet.removeEventListener("change", resume);
      document.removeEventListener("visibilitychange", resume);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
    },
  };
}
