// Project each crease from rigid folded paper. Rotation does not change the
// distances between the nose, keel and either wingtip in object space.
export function glider(c: CanvasRenderingContext2D, phase: number, bank: number, ink: string) {
  const { sin, cos } = Math;
  const roll = 0.55 + 0.22 * sin(phase) + bank * 0.42;
  const yaw = 0.35 + 0.18 * cos(phase * 0.75);
  const project = (x: number, y: number, z: number) => {
    const up = y * cos(roll) + z * sin(roll),
      d = z * cos(roll) - y * sin(roll);
    const scale = 450 / (450 + d * cos(yaw) - x * sin(yaw));
    return [(x * cos(yaw) + d * sin(yaw)) * scale, up * scale] as const;
  };
  type P = ReturnType<typeof project>;
  const N = project(70, 0, 0),
    K = project(-39, 0, 0),
    A = project(-56, -8, -54),
    B = project(-56, -8, 54),
    F = project(-28, 17, 0);
  const face = (top: string, base: string, ...points: P[]) => {
    const g = c.createLinearGradient(-10, -32, 15, 29);
    g.addColorStop(0, top);
    g.addColorStop(1, base);
    c.beginPath();
    points.forEach(([x, y]) => c.lineTo(x, y));
    c.closePath();
    c.fillStyle = g;
    c.fill();
    c.strokeStyle = "#fff9d899";
    c.lineWidth = 0.55;
    c.stroke();
  };
  const along = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  c.save();
  c.rotate(-0.065 + 0.048 * sin(phase * 0.75) - bank * 0.085);
  for (const [x, y] of [A, B]) {
    for (let i = 0; i < 3; i++) {
      const g = c.createLinearGradient(x - 88, y, x, y);
      g.addColorStop(0, "#fffbd700");
      g.addColorStop(1, i ? "#ffe9ac66" : "#fff3bfed");
      c.beginPath();
      for (let j = 0; j <= 42; j++)
        c.lineTo(x - j * 2.1, y + j * 0.09 + j * 0.13 * sin(j * 0.12 + phase * 0.75 + i * 0.41));
      c.lineWidth = 0.55;
      c.strokeStyle = g;
      c.stroke();
    }
  }
  face("#fffde9", "#ffa067", N, K, A);
  face("#ff8058", ink, along(K, A, 0.3), along(K, A, 0.5), along(N, A, 0.1));
  face("#8d5780", "#301c4c", K, N, F);
  face("#ffc79e", "#fffced", N, K, B);
  face(ink, "#ff654c", along(K, B, 0.56), along(K, B, 0.77), along(N, B, 0.13));
  face("#ffedba", "#bd7982", along(K, B, 0.04), K, N);
  c.restore();
}
