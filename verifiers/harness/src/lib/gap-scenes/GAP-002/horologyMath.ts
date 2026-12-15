/**
 * Precision horological geometry generators (pure math, zero external deps).
 * Generates involute-style toothed gears, rose-engine guilloché rosettes,
 * Archimedean Breguet hairsprings, and matched-point morphable bridge silhouettes.
 */

export interface Point2D {
	x: number;
	y: number;
}

const TAU = Math.PI * 2;

function fmt(n: number): string {
	return n.toFixed(2);
}

/** Generate a precision toothed horological wheel centered at (cx, cy). */
export function buildGearPath(
	cx: number,
	cy: number,
	teeth: number,
	outerR: number,
	rootR: number
): string {
	const pts: string[] = [];
	const step = TAU / teeth;
	for (let i = 0; i < teeth; i++) {
		const base = i * step;
		const a0 = base;
		const a1 = base + step * 0.22;
		const a2 = base + step * 0.34;
		const a3 = base + step * 0.62;
		const a4 = base + step * 0.74;

		const p0x = cx + Math.cos(a0) * rootR;
		const p0y = cy + Math.sin(a0) * rootR;
		const p1x = cx + Math.cos(a1) * rootR;
		const p1y = cy + Math.sin(a1) * rootR;
		const p2x = cx + Math.cos(a2) * outerR;
		const p2y = cy + Math.sin(a2) * outerR;
		const p3x = cx + Math.cos(a3) * outerR;
		const p3y = cy + Math.sin(a3) * outerR;
		const p4x = cx + Math.cos(a4) * rootR;
		const p4y = cy + Math.sin(a4) * rootR;

		pts.push(
			`${i === 0 ? 'M' : 'L'}${fmt(p0x)},${fmt(p0y)} L${fmt(p1x)},${fmt(p1y)} L${fmt(p2x)},${fmt(p2y)} L${fmt(p3x)},${fmt(p3y)} L${fmt(p4x)},${fmt(p4y)}`
		);
	}
	return `${pts.join(' ')} Z`;
}

/** Generate classic 5-spoke hollowed wheel crossings for watchmaking authenticity. */
export function buildWheelCrossings(
	cx: number,
	cy: number,
	spokes: number,
	innerR: number,
	outerR: number,
	spokeHalfAngle = 0.09
): string[] {
	const paths: string[] = [];
	const step = TAU / spokes;
	for (let i = 0; i < spokes; i++) {
		const aStart = i * step + spokeHalfAngle;
		const aEnd = (i + 1) * step - spokeHalfAngle;
		const x1 = cx + Math.cos(aStart) * innerR;
		const y1 = cy + Math.sin(aStart) * innerR;
		const x2 = cx + Math.cos(aStart) * outerR;
		const y2 = cy + Math.sin(aStart) * outerR;
		const x3 = cx + Math.cos(aEnd) * outerR;
		const y3 = cy + Math.sin(aEnd) * outerR;
		const x4 = cx + Math.cos(aEnd) * innerR;
		const y4 = cy + Math.sin(aEnd) * innerR;
		paths.push(
			`M${fmt(x1)},${fmt(y1)} L${fmt(x2)},${fmt(y2)} A${fmt(outerR)},${fmt(outerR)} 0 0 1 ${fmt(x3)},${fmt(y3)} L${fmt(x4)},${fmt(y4)} A${fmt(innerR)},${fmt(innerR)} 0 0 0 ${fmt(x1)},${fmt(y1)} Z`
		);
	}
	return paths;
}

/** Generate concentric engine-turned rose guilloché rings. */
export function buildGuillocheRings(
	cx: number,
	cy: number,
	ringRadii: readonly number[],
	petals: number,
	amplitude: number
): string[] {
	const samples = 240;
	return ringRadii.map((baseR, idx) => {
		const phase = idx % 2 === 0 ? 0 : Math.PI / petals;
		const segs: string[] = [];
		for (let i = 0; i <= samples; i++) {
			const t = (i / samples) * TAU;
			const r = baseR + Math.sin(t * petals + phase) * amplitude;
			const x = cx + Math.cos(t) * r;
			const y = cy + Math.sin(t) * r;
			segs.push(`${i === 0 ? 'M' : 'L'}${fmt(x)},${fmt(y)}`);
		}
		return `${segs.join(' ')} Z`;
	});
}

/** Generate an Archimedean Breguet overcoil hairspring spiral. */
export function buildHairspringPath(
	cx: number,
	cy: number,
	turns: number,
	innerR: number,
	outerR: number
): string {
	const samples = turns * 44;
	const segs: string[] = [];
	for (let i = 0; i <= samples; i++) {
		const u = i / samples;
		const theta = u * turns * TAU;
		const r = innerR + (outerR - innerR) * u;
		const x = cx + Math.cos(theta) * r;
		const y = cy + Math.sin(theta) * r;
		segs.push(`${i === 0 ? 'M' : 'L'}${fmt(x)},${fmt(y)}`);
	}
	return segs.join(' ');
}

/** Generate 60 precision chapter-ring graduation ticks. */
export function buildChapterTicks(
	cx: number,
	cy: number,
	outerR: number
): Array<{ x1: number; y1: number; x2: number; y2: number; major: boolean; cardinal: boolean }> {
	const ticks: Array<{ x1: number; y1: number; x2: number; y2: number; major: boolean; cardinal: boolean }> = [];
	for (let i = 0; i < 60; i++) {
		const a = (i / 60) * TAU - Math.PI / 2;
		const cardinal = i % 15 === 0;
		const major = i % 5 === 0;
		const len = cardinal ? 18 : major ? 12 : 5.5;
		const r1 = outerR - len;
		ticks.push({
			x1: cx + Math.cos(a) * r1,
			y1: cy + Math.sin(a) * r1,
			x2: cx + Math.cos(a) * outerR,
			y2: cy + Math.sin(a) * outerR,
			major,
			cardinal
		});
	}
	return ticks;
}

/**
 * Generate 4 high-precision horological bridge silhouettes with smooth
 * cubic curves centered at (cx, cy) for MorphSVGPlugin transitions.
 */
export function buildCaliberBridgePath(
	cx: number,
	cy: number,
	variant: 'lyre' | 'maltese' | 'chronometer' | 'perpetual',
	scale = 128
): string {
	const samples = 96;
	const pts: Point2D[] = [];
	for (let i = 0; i < samples; i++) {
		const t = (i / samples) * TAU - Math.PI / 2;
		let r = scale;
		if (variant === 'lyre') {
			// Classic 3-arm Geneva tourbillon lyre carriage
			r = scale * (0.78 + 0.22 * Math.cos(3 * t) + 0.06 * Math.cos(6 * t));
		} else if (variant === 'maltese') {
			// Geneva Maltese cross stop-work geometry
			r = scale * (0.74 + 0.25 * Math.cos(4 * t) - 0.08 * Math.cos(8 * t));
		} else if (variant === 'chronometer') {
			// Elongated marine chronometer double-cock bridge
			r = scale * (0.64 + 0.36 * Math.cos(2 * t) + 0.09 * Math.cos(4 * t));
		} else {
			// 5-petal perpetual calendar cam
			r = scale * (0.81 + 0.16 * Math.cos(5 * t) + 0.05 * Math.sin(10 * t));
		}
		pts.push({
			x: cx + Math.cos(t) * r,
			y: cy + Math.sin(t) * r
		});
	}

	const cmds: string[] = [`M${fmt(pts[0].x)},${fmt(pts[0].y)}`];
	for (let i = 0; i < samples; i++) {
		const p0 = pts[(i - 1 + samples) % samples];
		const p1 = pts[i];
		const p2 = pts[(i + 1) % samples];
		const p3 = pts[(i + 2) % samples];
		const c1x = p1.x + (p2.x - p0.x) / 6;
		const c1y = p1.y + (p2.y - p0.y) / 6;
		const c2x = p2.x - (p3.x - p1.x) / 6;
		const c2y = p2.y - (p3.y - p1.y) / 6;
		cmds.push(`C${fmt(c1x)},${fmt(c1y)} ${fmt(c2x)},${fmt(c2y)} ${fmt(p2.x)},${fmt(p2.y)}`);
	}
	return `${cmds.join(' ')} Z`;
}
