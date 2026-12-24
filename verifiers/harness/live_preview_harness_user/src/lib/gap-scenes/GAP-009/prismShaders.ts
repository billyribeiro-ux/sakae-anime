export const VERT_SHADER = `#version 300 es
precision highp float;
out vec2 vUv;
void main() {
	vec2 pos = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);
	vUv = pos * 0.5 + 0.5;
	gl_Position = vec4(pos, 0.0, 1.0);
}
`;

export const FRAG_SHADER = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
uniform int uMode;
uniform float uSymmetry;
uniform float uDispersion;
uniform mat4 uInvViewProj;
uniform vec3 uCamPos;

const float PI = 3.14159265359;

vec3 iridescence(float t) {
	vec3 a = vec3(0.52, 0.50, 0.56);
	vec3 b = vec3(0.46, 0.44, 0.48);
	vec3 c = vec3(1.0, 1.0, 1.0);
	vec3 d = vec3(0.02, 0.28, 0.56);
	return a + b * cos(6.28318 * (c * t + d));
}

float hash21(vec2 p) {
	p = fract(p * vec2(123.34, 456.21));
	p += dot(p, p + 45.32);
	return fract(p.x * p.y);
}

float noise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	float a = hash21(i);
	float b = hash21(i + vec2(1.0, 0.0));
	float c = hash21(i + vec2(0.0, 1.0));
	float d = hash21(i + vec2(1.0, 1.0));
	return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
	float v = 0.0;
	float a = 0.5;
	for (int i = 0; i < 4; i++) {
		v += a * noise(p);
		p = mat2(0.8, 0.6, -0.6, 0.8) * p * 2.02;
		a *= 0.5;
	}
	return v;
}

float smin(float a, float b, float k) {
	float h = max(k - abs(a - b), 0.0) / k;
	return min(a, b) - h * h * k * 0.25;
}

float mapMetaballs(vec3 p) {
	float t = uTime * 0.85;
	vec3 c1 = vec3(sin(t * 1.1) * 1.35, cos(t * 0.8) * 0.65, sin(t * 0.6) * 0.8);
	vec3 c2 = vec3(cos(t * 0.9) * 1.25, sin(t * 1.2) * 0.75, cos(t * 0.7) * 0.9);
	vec3 c3 = vec3(sin(t * 0.7 + 2.1) * 1.0, cos(t * 1.0 + 1.4) * 0.9, sin(t * 1.1) * 0.7);
	vec3 c4 = vec3(uPointer.x * 1.6, uPointer.y * 1.1, 0.0);

	float d = length(p - c1) - 0.78;
	d = smin(d, length(p - c2) - 0.72, 0.75);
	d = smin(d, length(p - c3) - 0.66, 0.75);
	d = smin(d, length(p - c4) - 0.58, 0.82);
	return d;
}

vec3 calcNormal(vec3 p) {
	vec2 e = vec2(0.002, 0.0);
	return normalize(vec3(
		mapMetaballs(p + e.xyy) - mapMetaballs(p - e.xyy),
		mapMetaballs(p + e.yxy) - mapMetaballs(p - e.yxy),
		mapMetaballs(p + e.yyx) - mapMetaballs(p - e.yyx)
	));
}

vec3 renderMetaballs(vec2 ndc) {
	vec4 farClip = uInvViewProj * vec4(ndc, 1.0, 1.0);
	vec3 worldFar = farClip.xyz / farClip.w;
	vec3 ro = uCamPos;
	vec3 rd = normalize(worldFar - ro);

	float t = 0.0;
	bool hit = false;
	for (int i = 0; i < 64; i++) {
		vec3 p = ro + rd * t;
		float d = mapMetaballs(p);
		if (d < 0.003) {
			hit = true;
			break;
		}
		if (t > 14.0) break;
		t += d;
	}

	vec3 bg = mix(vec3(0.03, 0.035, 0.06), vec3(0.08, 0.06, 0.13), vUv.y);
	if (!hit) {
		float halo = exp(-length(ndc) * 1.6) * 0.18;
		return bg + iridescence(uTime * 0.08 + length(ndc) * 0.4) * halo;
	}

	vec3 p = ro + rd * t;
	vec3 n = calcNormal(p);
	vec3 v = -rd;
	float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.8);
	vec3 lightDir = normalize(vec3(0.6, 0.85, 0.55));
	float diff = max(dot(n, lightDir), 0.0);
	float spec = pow(max(dot(reflect(-lightDir, n), v), 0.0), 36.0);

	vec3 thinFilm = iridescence(dot(n, v) * 1.4 + uTime * 0.12 + uDispersion * 0.35);
	vec3 col = mix(vec3(0.08, 0.09, 0.14), thinFilm, 0.45 + fresnel * 0.55);
	col *= 0.35 + 0.85 * diff;
	col += vec3(1.0, 0.96, 1.0) * spec * 0.95;
	col += thinFilm * fresnel * (0.65 + uDispersion * 0.35);
	return col;
}

vec3 renderKaleidoscope(vec2 p) {
	float segs = max(4.0, floor(uSymmetry));
	float r = length(p);
	float a = atan(p.y, p.x) + uTime * 0.22;
	float sector = (2.0 * PI) / segs;
	a = mod(a, sector);
	a = abs(a - sector * 0.5);
	vec2 kp = vec2(cos(a), sin(a)) * r;

	float f1 = fbm(kp * 3.8 + vec2(uTime * 0.35, -uTime * 0.24));
	float f2 = fbm(kp * 6.2 - vec2(f1 * 1.4, uTime * 0.3));
	float rings = sin(r * 14.0 - uTime * 2.2 + f2 * 4.0) * 0.5 + 0.5;
	vec3 col = iridescence(f2 * 1.3 + r * 0.45 + uDispersion * 0.3);
	col *= smoothstep(0.15, 0.9, rings * 0.65 + f1 * 0.55);
	col += iridescence(f1 + 0.35) * smoothstep(0.75, 0.98, f2) * 0.55;
	return col * exp(-r * 0.32);
}

vec3 renderTruchet(vec2 p) {
	float scale = 3.5 + uSymmetry * 0.55;
	vec2 gp = p * scale + vec2(uTime * 0.32, uTime * 0.18) + uPointer * 0.6;
	vec2 id = floor(gp);
	vec2 gv = fract(gp) - 0.5;
	float rnd = hash21(id);
	if (rnd < 0.5) gv.x = -gv.x;

	float d1 = abs(length(gv - 0.5) - 0.5);
	float d2 = abs(length(gv + 0.5) - 0.5);
	float d = min(d1, d2);

	float band = smoothstep(0.13, 0.04, d);
	float core = smoothstep(0.055, 0.015, d);
	float wave = sin((id.x + id.y) * 0.65 - uTime * 2.4) * 0.5 + 0.5;

	vec3 bg = vec3(0.04, 0.045, 0.075);
	vec3 tint = iridescence(rnd * 0.6 + wave * 0.35 + uDispersion * 0.4 + uTime * 0.06);
	vec3 col = mix(bg, tint * 0.9, band);
	col += vec3(0.95, 0.97, 1.0) * core * 0.65;
	return col;
}

vec3 renderFilmBurn(vec2 p) {
	float t = uTime * 0.65;
	float n1 = fbm(p * 2.2 + vec2(t * 0.4, -t * 0.25));
	float n2 = fbm(p * 4.5 - vec2(n1 * 1.8, t * 0.5));
	float sweep = sin(p.x * 1.4 - t * 1.1 + n1 * 2.4) * 0.5 + 0.5;
	float flare = smoothstep(0.28, 0.88, n2 * 0.72 + sweep * 0.48);

	vec3 ember = vec3(0.96, 0.34, 0.12);
	vec3 amber = vec3(0.99, 0.76, 0.28);
	vec3 magenta = vec3(0.76, 0.18, 0.52);
	vec3 base = vec3(0.05, 0.035, 0.045);

	vec3 burn = mix(base, magenta, smoothstep(0.18, 0.55, flare));
	burn = mix(burn, ember, smoothstep(0.45, 0.78, flare));
	burn = mix(burn, amber, smoothstep(0.72, 0.96, flare) * (0.7 + uDispersion * 0.3));
	float grain = (hash21(vUv * uResolution + fract(uTime) * 100.0) - 0.5) * 0.08;
	return max(vec3(0.0), burn + grain);
}

vec3 renderWaveDistortion(vec2 p) {
	float t = uTime * 1.15;
	vec2 q = p;
	float r = length(q - uPointer * 0.45);
	float ripple = sin(r * (8.0 + uSymmetry * 0.7) - t * 2.8) * exp(-r * 0.65);
	vec2 disp = normalize(q - uPointer * 0.45 + 1e-4) * ripple * (0.08 + uDispersion * 0.08);

	float chR = fbm((q + disp * 1.35) * 3.4 + vec2(t * 0.2, 0.0));
	float chG = fbm((q + disp * 1.00) * 3.4 + vec2(t * 0.2, 0.0));
	float chB = fbm((q + disp * 0.65) * 3.4 + vec2(t * 0.2, 0.0));

	vec3 caustic = vec3(
		smoothstep(0.28, 0.82, chR),
		smoothstep(0.26, 0.80, chG),
		smoothstep(0.24, 0.78, chB)
	);
	vec3 spec = iridescence(chG * 1.2 + ripple * 0.5 + uTime * 0.08);
	return mix(vec3(0.04, 0.05, 0.09), caustic * spec * 1.35, 0.85) + vec3(0.22, 0.32, 0.45) * max(ripple, 0.0);
}

void main() {
	vec2 ndc = vUv * 2.0 - 1.0;
	vec2 aspectP = vec2(ndc.x * (uResolution.x / max(uResolution.y, 1.0)), ndc.y);

	vec3 col;
	if (uMode == 0) {
		col = renderMetaballs(ndc);
	} else if (uMode == 1) {
		col = renderKaleidoscope(aspectP);
	} else if (uMode == 2) {
		col = renderTruchet(aspectP);
	} else if (uMode == 3) {
		col = renderFilmBurn(aspectP);
	} else {
		col = renderWaveDistortion(aspectP);
	}

	// Soft optical vignette
	float vig = 1.0 - dot(ndc * 0.52, ndc * 0.52);
	col *= clamp(vig, 0.25, 1.0);
	fragColor = vec4(pow(max(col, 0.0), vec3(0.92)), 1.0);
}
`;
