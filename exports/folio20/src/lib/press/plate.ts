import rough from "roughjs";
type Score = {
  subject: number;
  style: number;
  mat: number;
  seed: number;
  phase: number;
  zoom: number;
  pitch: number;
  pigment: string[];
  sites: number[][];
};
export function plate(c: HTMLCanvasElement, s: Score) {
  const g = c.getContext("2d", { willReadFrequently: true })!;
  const { subject: a, style: b, phase, sites, pitch } = s;
  const [k, p, m, t, d] = s.pigment;
  let seed = s.seed;
  const r = () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296;
  const { sin, cos, PI } = Math,
    tau = 2 * PI;
  c.width = c.height = b === 17 ? 160 : 960;
  g.scale(c.width / 960, c.width / 960);
  g.lineJoin = "round";
  g.lineCap = "round";
  const rougher = [7, 13].includes(b) ? rough.canvas(c) : null;
  function ink(path: Path2D, color: string, w = 0) {
    if (!w) {
      g.fillStyle = color;
      g.fill(path);
    }
    if (w || [1, 10, 11, 16].includes(b)) {
      g.lineWidth = w || (b === 16 ? 8 : b === 10 ? 1 : 3);
      g.strokeStyle = w ? color : b === 10 ? p : k;
      g.stroke(path);
    }
  }
  function shape(path: string, color: string, w = 0) {
    ink(new Path2D(path), color, w);
    if (rougher && !w && path.length < 240) {
      rougher.path(path, {
        seed: (seed % 18999) + 1,
        stroke: k,
        strokeWidth: 1.4,
        fill: color === k ? p : k,
        fillStyle: b === 13 ? "cross-hatch" : "hachure",
        fillWeight: 0.9,
        hachureGap: 11,
        roughness: 2,
      });
    }
  }
  function oval(x: number, y: number, w: number, h: number, color: string, theta = 0, width = 0) {
    const path = new Path2D();
    path.ellipse(x, y, w, h, theta, 0, tau);
    ink(path, color, width);
  }
  function line(x: number, y: number, j: number, l: number, col: string, w = 1.5) {
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(j, l);
    g.lineWidth = w;
    g.strokeStyle = col;
    g.stroke();
  }
  function local(x: number, y: number, f: number, theta: number, fn: () => void) {
    g.save();
    g.translate(x, y);
    g.rotate(theta);
    g.scale(f, f);
    fn();
    g.restore();
  }
  function wash(color: string) {
    g.fillStyle = color;
    g.fillRect(-300, -300, 1560, 1560);
  }
  function crescent(x: number, y: number, R: number, col: string) {
    oval(x, y, R, R, col);
    for (let j = 1; j < 7; j++) oval(x, y, R + j * 9, R + j * 9, col, 0, 1.4);
  }
  function ray(x: number, y: number, N: number) {
    for (let j = 0; j < N; j++) {
      let A = (tau * j) / N + pitch,
        u = 200 + 180 * r();
      line(x + cos(A) * u, y + sin(A) * u, x + cos(A) * 890, y + sin(A) * 890, k, r() * 3);
    }
  }
  function twig(x: number, y: number, S: number, A: number) {
    local(x, y, S, A, () => {
      shape("M0 0 Q-42 -164 0 -360", k, 4);
      for (let j = 0; j < 9; j++) {
        const f = j % 2 ? 1 : -1,
          v = j * 37;
        oval(-15 + f * (65 - j * 4), -45 - v, 78 - j * 4, 24 - j * 1.6, j % 3 ? k : d, -f * 0.65);
        line(-15, -5 - v, -13 + f * (110 - j * 6), -81 - v, p);
      }
    });
  }
  const base = [p, m, d, k, p][s.mat];
  wash(base);
  const sunX = 230 + phase * 500,
    sunY = 170 + r() * 205;
  function terrain() {
    wash([m, p, m, d, m][s.mat]);
    crescent(sunX, sunY, 105 + 75 * r(), a === 1 ? k : t);
    for (let i = 0; i < 10; i++) {
      let y = r() * 350 + 22,
        x = r() * 1160 - 110;
      line(x, y, x + 100 + r() * 180, y, p, 3 + r() * 5);
    }
    if (a === 1 || a === 3) {
      for (let i = 0; i < 7; i++) {
        const y = 405 + i * 96;
        const col = [t, d, p, m, t, d, k][i];
        const h = r() * 420 - 210;
        const wave = (y: number) => "M-100 " + y + " Q240 " + (y + h) + " 550 " + y + " T1120 " + y;
        shape(wave(y) + " V1200 H-100Z", col);
        for (let j = 1; j < 10; j++) shape(wave(y + j * (j + 2)), j === 1 ? p : k, 1);
        if (a === 3)
          for (let j = 0; j < 6; j++) {
            const x = 80 + r() * 800;
            line(x, y + 65, x + 7, y - 58, k, 8);
            oval(x + 6, y - 52, 53, 77, j % 2 ? d : k);
            for (let l = 0; l < 12; l++) oval(x - 31 + r() * 66, y - r() * 84, 6, 6, t);
          }
      }
    } else {
      for (let i = 0; i < 3; i++) {
        let x = -70,
          y = 485 + i * 108;
        for (let j = 0; j < 10; j++) {
          const px = x + 67,
            py = y - 110 - r() * 158;
          shape(
            "M" +
              (x - 150) +
              " " +
              (y + 110) +
              " L" +
              px +
              " " +
              py +
              "L" +
              (x + 269) +
              " " +
              (y + 133) +
              " V1100H" +
              (x - 150) +
              "Z",
            [p, d, k][i],
          );
          for (let l = 0; l < 20; l++)
            line(
              px + l * 2.6,
              py + l * 7,
              px + 10 + (l - 13) * 6,
              py + l * 11 + 90,
              [m, p, d][i],
              l % 4 === 0 ? 6 : 1.6,
            );
          x += 132;
        }
      }
      if (a !== 0) {
        g.fillStyle = d;
        g.fillRect(-80, 610, 1200, 470);
        for (let i = 0; i < 310; i++) {
          let y = 610 + r() * 425,
            x = r() * 1120 - 65;
          line(x, y, x + r() * 102, y, Math.abs(x - sunX) < 120 * r() ? t : i % 3 ? k : p, r() * 4);
        }
        if (a === 4)
          for (let f of [0, 1]) {
            local(f ? 970 : -10, 0, 1, 0, () => {
              if (f) g.scale(-1, 1);
              shape("M0 1050L0 89L235 288L254 515L134 762L336 923L280 1000Z", k);
              for (let j = 0; j < 23; j++) line(j * 9, 220 + j * 8, j * 6, 620 + j * 9, d, 3);
            });
          }
      }
    }
    for (let j = 0; j < 7; j++)
      local(270 + r() * 450, 150 + r() * 155, 0.45 + r(), pitch, () =>
        shape("M-29 -11 Q-2 -11 0 8 Q7 -11 36 -15 Q14 -7 0 15 Q-9 -6 -29 -11", k),
      );
    if (a !== 4)
      for (let i = 0; i < 4; i++)
        twig(i % 2 ? 940 : 50, 1170, 0.9 + r(), (i % 2 ? -1 : 1) * (0.25 + i * 0.16));
  }
  function animal() {
    wash([d, p, m, k, p][s.mat]);
    crescent(sunX, sunY + 126, 224 + 96 * r(), s.mat === 3 ? m : t);
    if (a === 5 || a === 9) {
      for (let j = 0; j < 23; j++)
        oval(480, 480, 190 + j * 24, 165 + j * 21, s.mat === 3 ? p : k, pitch, 1.5);
      for (const [x, y, z] of sites) oval(480 + x * 520, 960 * y, z * 24, z * 24, p, 0, 3);
    } else
      for (let i = 0; i < 7; i++)
        twig(i % 2 ? 1020 : -60, 1120, 0.9 + r(), (i % 2 ? -1 : 1) * (0.26 + i * 0.12));
    local(474, 476, 1 + pitch * 0.26, pitch, () => {
      if (a === 5)
        for (let f of [0, 1])
          local(0, 0, 1, f * PI + 0.55, () => {
            shape(
              "M-100 -15Q-425 -65 -274 -311Q-155 -462 69 -209Q161 -112 261 -207Q238 -325 390 -355Q290 -261 337 -128Q292 -123 248 -166Q125 -29 2 -136Q-124 -239 -100 -15Z",
              f ? p : k,
            );
            shape("M-236 -204 Q-292 -36 -78 -46 Q-115 -229 -236 -204", t);
            oval(-199, -96, 16, 16, f ? k : p);
            oval(-196, -100, 5, 5, d);
            for (let i = 0; i < 58; i++)
              oval(-194 + r() * 134, -317 + r() * 110, 12, 15, f ? k : p, 0, 2);
            shape("M-157 -241Q-31 -65 74 -111Q-32 -127 -50 -236Z", t);
          });
      if (a === 6) {
        for (let f of [-1, 1]) {
          g.save();
          g.scale(f, 1);
          shape(
            "M0 8C72 -185 280 -363 388 -307Q470 -181 220 -6C411 111 137 420 108 324Q7 214 0 8Z",
            k,
          );
          for (let i = 0; i < 9; i++) {
            const u = i / 9;
            shape(
              "M34 0 Q" +
                (190 - 77 * u) +
                " " +
                (-250 + 220 * u) +
                " " +
                (370 - 140 * u) +
                " " +
                (-281 + 293 * u) +
                "Q" +
                (330 - 118 * u) +
                " " +
                (-210 + 212 * u) +
                " 34 0",
              i % 3 ? m : t,
            );
          }
          for (let j = 0; j < 12; j++) oval(140 + j * 9, 284 - j * 19, 6, 9, p, 0.6);
          for (let j = 0; j < 5; j++)
            oval(140, 116, 82 - 16 * j, 89 - 16 * j, [d, p, t, k, p][j], 0.28);
          shape("M0 0Q-18 -164 68 -197", k, 5);
          oval(68, -197, 8, 8, k);
          g.restore();
        }
        oval(0, 0, 24, 171, k);
        for (let i = 0; i < 10; i++) line(-11, -94 + i * 20, 11, -92 + i * 20, p, 3);
      }
      if (a === 7) {
        shape(
          "M-205 90Q-468 -137 -395 -398Q-255 -197 -59 -127Q51 -245 290 -348Q142 -149 117 -64Q257 -107 291 -29L369 -14L293 6Q225 121 3 131L-288 350L-170 152L-431 201Z",
          k,
        );
        shape("M-192 96Q142 71 262 0Q249 111 -21 104L-226 287Z", p);
        for (let i = 0; i < 14; i++)
          line(-351 + i * 12, -285 + i * 21, -121 + i * 7, 32, m, i % 3 === 0 ? 6 : 2);
        oval(220, -23, 36, 26, t);
        oval(241, -28, 10, 10, p);
        oval(244, -29, 6, 6, k);
      }
      if (a === 8) {
        shape("M79 46C448 -141 544 433 -45 374Q-579 343 -348 -83Q-131 31 79 46", t);
        shape(
          "M-315 -396L-75 -240L114 -237L327 -386L268 -130L356 -12Q103 58 0 226Q-112 29 -356 -12L-259 -125Z",
          t,
        );
        for (let f of [-1, 1]) {
          g.save();
          g.scale(f, 1);
          shape("M154 -221L288 -333L236 -103Z", k);
          shape("M18 182Q59 -69 259 -97L339 -23Q132 30 18 182Z", p);
          shape("M68 -48L227 -99Q129 -13 68 -48Z", k);
          oval(136, -58, 10, 11, m);
          for (let j = 0; j < 8; j++) line(229, -64 + j * 10, 373, -53 + j * 16, k, 1.6);
          g.restore();
        }
        oval(0, 176, 36, 27, k);
        shape(
          "M-349 155Q-279 330 -161 306L-180 267L-109 241L-145 193L-16 142Q-116 37 -349 155Z",
          p,
        );
      }
      if (a === 9) {
        shape(
          "M-326 -53Q-194 -171 76 -112Q193 -75 297 -189Q258 -349 130 -305Q284 -363 315 -261Q385 -363 434 -323Q356 -255 347 -194Q244 161 -113 205Q-478 251 -326 -53Z",
          k,
        );
        shape("M-363 75 Q-61 198 261 1 Q170 138 -91 192Q-338 244 -363 75Z", p);
        for (let j = 0; j < 24; j++)
          line(-321 + j * 17, 119 + j * 1.2, -241 + j * 18, 196 - j * 1.9, d, 3);
        shape("M-91 89Q31 236 183 271Q51 133 49 54Z", d);
        oval(-170, 31, 14, 14, m);
        oval(-166, 31, 8, 8, k);
        for (let j = 0; j < 6; j++)
          shape("M-166 -112Q-171 " + (-421 + j * 41) + " " + (-373 + j * 79) + " -216", p, 8);
      }
    });
  }

  function garden() {
    wash(s.mat === 0 ? k : base);
    for (let i = 0; i < 11; i++) twig(120 + r() * 750, 1030, 1 + r() * 1.3, r() * 2 - 1);
    const js = [0, 1, 2, 3, 4].map((j) => [180 + 650 * r(), 234 + r() * 490, 0.38 + j * 0.127]);
    js.push([440 + pitch * 295, 428, 1.43]);
    js.forEach(([x, y, size], i) => {
      const n = [6, 3, 9, 24, 6][a - 10];
      const col = i % 2 ? t : p;
      line(x, y, 488, 1000, d, 14);
      local(x, y, size, pitch, () => {
        for (let j = 0; j < n; j++)
          local(0, 0, 0.91 + r() * 0.15, (j * tau) / n, () => {
            const petal = [
              "M0 0 Q-130 -71 -113 -168 Q-93 -237 -54 -199 Q-33 -245 0 -218 Q109 -271 114 -135 Q74 -43 0 0Z",
              "M0 0 Q-206 -141 -109 -186C-13 -289 -23 -90 0 -76 Q82 -223 67 -19Z",
              "M0 0 Q-113 -95 -14 -209 Q77 -143 0 0Z",
              "M0 0 Q-55 -206 12 -226 Q50 -136 0 0Z",
              "M0 0 Q-103 -104 -41 -204 Q132 -87 0 0Z",
            ][a - 10];
            shape(petal, j % 5 === 2 ? m : col);
            for (let q = 0; q < 6; q++) {
              const u = r() * 38 - 19;
              shape(
                "M0 0 Q" + u + " -104 " + u * 1.3 + " " + (-65 - r() * 100),
                j % 5 === 2 ? k : d,
                1.2,
              );
            }
          });
        const R = a === 13 ? 89 : 32;
        oval(0, 0, R, R, k);
        for (let j = 0; j < 144; j++) {
          const A = j * 2.39996,
            W = R * Math.sqrt(j / 144);
          oval(W * cos(A), W * sin(A), R / 21, R / 16, j % 2 ? m : p, A);
        }
      });
    });
  }
  function blocks() {
    wash([p, m, p, d, t][s.mat]);
    const N = [6, 7, 5, 8, 4][a - 15];
    const U = 380 / N;
    function block(x: number, y: number, h: number, w = U) {
      local(x, y, 1, 0, () => {
        const V = w * 0.53;
        const face = (x: number, y: number) => x + " " + y + " ";
        shape("M0 0L" + face(-w, -V) + face(-w, -V - h) + face(0, -h) + "Z", d);
        shape("M0 0L" + face(w, -V) + face(w, -V - h) + face(0, -h) + "Z", k);
        shape("M0 " + -h + "L" + face(w, -V - h) + face(0, -2 * V - h) + face(-w, -V - h) + "Z", p);
        for (let j = 0; j + 32 < h; j += 24) {
          for (let f of [-1, 1])
            for (let q = 0; q < 3; q++) {
              const xx = ((q + 0.32) * w) / 3,
                yy = -j - 22 - xx * 0.53;
              line(f * xx, yy, f * xx, yy + 10, r() > 0.6 ? t : m, 6);
            }
        }
      });
    }
    crescent(sunX, 185, 93, t);
    for (let j = 0; j < 14; j++) line(0, 161 + j * 49, 960, 161 + j * 49, p, 1);
    if (a === 18)
      for (let j = 0; j < 320; j++) {
        let x = r() * 960,
          y = 340 + r() * 620;
        line(x, y, x + 40 * r(), y, d, 2);
      }
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        let x = 480 + (i - j) * U,
          y = 480 + (i + j) * U * 0.53,
          H = 0;
        if (a === 15) H = r() * 306 + 40;
        if (a === 16) H = (N - Math.max(i, j)) * 52;
        if (a === 17) H = i * j === 0 || i === N - 1 || j === N - 1 ? r() * 135 + 113 : 26;
        if (a === 18) {
          if (i > 1 && j % 3 !== 0) continue;
          H = i > 1 ? 20 : r() * 184 + 51;
        }
        if (a === 19) H = i % 2 === 0 ? 210 + j * 26 : r() * 76 + 30;
        block(x, y, H);
        if (H > 100 && r() > 0.45) block(x, y - H - 0.35 * U, r() * 73 + 12, U * 0.42);
        if (H < 56 && a !== 18) {
          line(x, y - H - 32, x, y - H - 99, k, 6);
          oval(x, y - H - 89, 24, 35, t);
        }
      }
  }
  function still() {
    wash(base);
    shape("M-60 618 L1010 505 L1060 1033 H-60Z", d);
    for (let j = 0; j < 18; j++) line(0, 621 + j * 22, 1010, 508 + j * 22, m);
    oval(540, 713, 391, 89, k, -0.048);
    local(460, 450, 1, pitch, () => {
      if (a === 20) {
        shape(
          "M-105 -203C-112 -342 115 -326 121 -186C132 -60 329 -8 261 181C205 379 -165 328 -243 199C-354 9 -129 -58 -105 -203",
          m,
        );
        shape("M0 -247Q-63 -409 97 -386", k, 17);
        oval(112, -333, 115, 45, d, 0.22);
        oval(-88, 113, 88, 122, p, 0.42);
        for (const [x, y] of sites) oval(x * 125, y * 290 - 133, 6, 8, t);
      }
      if (a === 21) {
        twig(-210, 100, 1.3, 0.47);
        twig(230, 120, 1.3, -0.24);
        oval(0, 68, 350, 254, p);
        oval(0, 68, 310, 220, d);
        for (let j = 0; j < 7; j++) {
          const x = cos(j * 2.399) * j * 43,
            y = sin(j * 2.399) * j * 33,
            A = r() * PI;
          oval(x, y, 111, 87, t, A);
          oval(x - 28, y - 37, 53, 17, m, A);
          if (j % 2 === 0) {
            oval(x, y, 79, 79, m, 0, 12);
            for (let n = 0; n < 10; n++)
              line(x, y, x + cos((n * tau) / 10) * 75, y + sin((n * tau) / 10) * 75, p, 4);
          }
        }
      }
      if (a === 22) {
        oval(0, 174, 351, 120, m);
        oval(230, 56, 94, 89, t, 0, 49);
        shape("M-225 -77Q-229 223 0 209Q212 197 216 -77Z", t);
        oval(-5, -77, 222, 76, p);
        oval(-5, -77, 203, 66, k);
        for (let j = 1; j < 9; j++) oval(0, -71, j * 16, j * 5, m, 0, 2);
        for (let j = 0; j < 6; j++)
          shape("M" + (-71 + j * 28) + " -138q57 -69 0 -127t0 -120", p, 4);
      }
      if (a === 23) {
        g.rotate(0.69);
        for (let f of [-1, 1]) {
          g.save();
          g.scale(f, 1);
          shape(
            "M-2 -163C111 -203 186 -144 131 -53C70 24 123 89 169 112C338 355 104 376 -2 359",
            t,
          );
          shape("M77 34Q121 23 107 72T81 163", k, 9);
          g.restore();
        }
        g.fillStyle = k;
        g.fillRect(-36, -391, 72, 446);
        oval(0, -362, 46, 63, k);
        for (let j = -2; j <= 2; j++) line(j * 7, -383, j * 13, 311, p, 2);
        line(-69, 99, 69, 99, k, 13);
        line(-331, 238, 226, -302, p, 12);
      }
      if (a === 24) {
        g.fillStyle = m;
        g.fillRect(-382, -307, 770, 636);
        oval(-51, 0, 296, 296, k);
        for (let j = 0; j < 49; j++) oval(-51, 0, 118 + j * 3.5, 118 + j * 3.5, d, 0, 1.7);
        oval(-51, 0, 104, 104, t);
        oval(-51, 0, 11, 11, p);
        oval(290, -227, 58, 58, k);
        shape("M290 -222V140L147 215", p, 24);
        line(144, 210, 116, 230, k, 38);
        for (let j = 0; j < 4; j++) oval(-336 + j * 34, 276, 11, 11, t);
      }
    });
  }
  if (a < 5) terrain();
  else if (a < 10) animal();
  else if (a < 15) garden();
  else if (a < 20) blocks();
  else still();
  if (b === 1) ray(438, 476, 120);
  if (b === 0 || b === 15 || b === 14) {
    g.save();
    g.globalAlpha = 0.36;
    for (let j = -960; j < 1620; j += b === 15 ? 9 : 5) {
      g.setLineDash(b === 14 ? [7, 6] : []);
      const x = b === 0 ? j : j + 756;
      line(j, 0, x, 960, p, 1.5);
      if (b === 14) line(j, 960, x, 0, k, 1.3);
    }
    g.restore();
  }
  if (b === 9) {
    const grad = g.createRadialGradient(sunX, 383, 47, 474, 471, 537);
    grad.addColorStop(0, "#ffda6922");
    grad.addColorStop(1, "#08070af8");
    g.fillStyle = grad;
    g.fillRect(0, 0, 960, 960);
  }
  if (b === 10) {
    g.globalAlpha = 0.84;
    for (let i = 0; i < 48; i++) {
      const x = i % 2 ? r() * 151 : 960 - r() * 150,
        y = r() * 930;
      local(x, y, 1, pitch + r(), () => {
        g.fillStyle = i % 2 ? t : k;
        g.fillRect(-70, -24, 147, 41);
        for (let j = 0; j < 6; j++) line(-61, j * 5 - 18, 61, j * 5 - 18, p, 1);
      });
    }
    g.globalAlpha = 1;
  }
  if ([2, 4, 5, 8].includes(b)) {
    const data = g.getImageData(0, 0, 960, 960).data;
    if (b === 2) wash(p);
    g.globalAlpha = b === 2 || b === 4 ? 1 : 0.62;
    const count = [0, 0, 0, 0, 37000, 11400, 0, 0, 16500][b] || 9216;
    for (let i = 0; i < count; i++) {
      let x = b === 2 ? (i % 96) * 10 : r() * 960,
        y = b === 2 ? ((i / 96) | 0) * 10 : r() * 960;
      const off = ((y | 0) * 960 + (x | 0)) * 4;
      const red = data[off],
        green = data[off + 1],
        blue = data[off + 2];
      const R = b === 2 ? 6 - (red + green + blue) * 0.006 : b === 4 ? 1 + r() * 4 : 5 + 14 * r();
      oval(
        x,
        y,
        R,
        b === 2 || b === 4 ? R : b === 5 ? 6 : 2,
        "rgb(" + red + "," + green + "," + blue + ")",
        sin(x * 0.01) + cos(y * 0.025) + r() * 0.44,
      );
    }
    g.globalAlpha = 1;
  }
  if (b === 3) {
    const src = g.getImageData(0, 0, 960, 960),
      pix = src.data;
    for (let i = 0; i < pix.length - 28; i += 4) pix[i] = pix[i + 28];
    g.putImageData(src, 0, 0);
  }
}
