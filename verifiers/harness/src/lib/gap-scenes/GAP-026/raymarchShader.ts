export const VERT_SRC = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](
	vec2(-1.0, -1.0),
	vec2( 3.0, -1.0),
	vec2(-1.0,  3.0)
);
out vec2 vUv;
void main() {
	vec2 p = POS[gl_VertexID];
	vUv = p * 0.5 + 0.5;
	gl_Position = vec4(p, 0.0, 1.0);
}
`;

export const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
uniform float uForm;
uniform float uDispersion;
uniform float uDarkStudio;

const float PI = 3.14159265359;

mat2 rot(float a) {
	float c = cos(a);
	float s = sin(a);
	return mat2(c, -s, s, c);
}

float smin(float a, float b, float k) {
	float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
	return mix(b, a, h) - k * h * (1.0 - h);
}

float sdTorus(vec3 p, vec2 t) {
	vec2 q = vec2(length(p.xz) - t.x, p.y);
	return length(q) - t.y;
}

float sdSphere(vec3 p, float r) {
	return length(p) - r;
}

// Form 0: Twisted organic liquid torus with harmonic fluting
float formTorus(vec3 p, float t) {
	vec3 q = p;
	q.xy *= rot(t * 0.24);
	q.yz *= rot(0.55 + sin(t * 0.35) * 0.18);
	float angle = atan(q.z, q.x);
	float wave = 0.075 * sin(angle * 4.0 + t * 1.1) + 0.04 * cos(angle * 7.0 - t * 0.8);
	float d = sdTorus(q, vec2(1.02, 0.36 + wave));
	float core = sdSphere(q - vec3(sin(t * 0.7) * 0.28, cos(t * 0.55) * 0.22, 0.0), 0.42);
	return smin(d, core, 0.42);
}

// Form 1: Architectural minimal-surface gyroid bounded by smooth sphere
float formGyroid(vec3 p, float t) {
	vec3 q = p;
	q.xz *= rot(t * 0.28);
	q.xy *= rot(0.35 + cos(t * 0.22) * 0.2);
	float bound = sdSphere(q, 1.32);
	vec3 g = q * 3.15 + vec3(0.0, t * 0.35, 0.0);
	float gyroid = abs(dot(sin(g), cos(g.yzx))) / 3.15 - 0.095;
	return max(bound, -gyroid * 0.78) + 0.02 * sin(q.y * 5.0 + t);
}

// Form 2: Sculptural liquid-mercury metaball constellation
float formCluster(vec3 p, float t) {
	float d = sdSphere(p, 0.62);
	for (int i = 0; i < 6; i++) {
		float fi = float(i);
		float a = t * (0.45 + fi * 0.08) + fi * 1.0472;
		vec3 c = vec3(
			cos(a) * (0.78 + 0.22 * sin(t * 0.6 + fi)),
			sin(a * 1.3 + fi) * 0.58,
			sin(a) * 0.72
		);
		d = smin(d, sdSphere(p - c, 0.34 + 0.06 * sin(fi * 2.1 + t)), 0.44);
	}
	return d;
}

// Form 3: Fluted helical crystal monolith
float formHelix(vec3 p, float t) {
	vec3 q = p;
	q.xz *= rot(q.y * 1.35 + t * 0.42);
	q.xy *= rot(0.28 * sin(t * 0.3));
	float angle = atan(q.z, q.x);
	float flutes = 0.14 * cos(angle * 5.0) + 0.05 * sin(q.y * 4.5 - t);
	float col = length(q.xz) - (0.66 + flutes);
	float cap = abs(q.y) - 1.24;
	vec2 w = vec2(max(col, 0.0), max(cap, 0.0));
	return min(max(col, cap), 0.0) + length(w) - 0.08;
}

float mapScene(vec3 p) {
	// Pointer orbital tilt
	p.xz *= rot(uPointer.x * 0.65);
	p.yz *= rot(uPointer.y * 0.45);

	float t = uTime;
	if (uForm < 0.5) return formTorus(p, t);
	if (uForm < 1.5) return formGyroid(p, t);
	if (uForm < 2.5) return formCluster(p, t);
	return formHelix(p, t);
}

vec3 calcNormal(vec3 p) {
	const vec2 e = vec2(0.0014, -0.0014);
	return normalize(
		e.xyy * mapScene(p + e.xyy) +
		e.yyx * mapScene(p + e.yyx) +
		e.yxy * mapScene(p + e.yxy) +
		e.xxx * mapScene(p + e.xxx)
	);
}

// Physical thin-film spectral interference (soap/dichroic crystal coating)
vec3 thinFilmSpectrum(float cosTheta, float thickness) {
	float delta = 2.0 * 1.48 * thickness * sqrt(max(0.001, 1.0 - (1.0 - cosTheta * cosTheta) / (1.48 * 1.48)));
	vec3 wavelengths = vec3(0.650, 0.535, 0.455);
	vec3 phase = (2.0 * PI * delta) / wavelengths;
	return 0.5 + 0.5 * cos(phase);
}

// Studio cyclorama HDR softbox environment
vec3 sampleStudioEnv(vec3 dir, float darkMode) {
	// Vertical studio cyclorama gradient
	vec3 lightTop = vec3(0.95, 0.96, 0.98);
	vec3 lightBot = vec3(0.76, 0.78, 0.84);
	vec3 darkTop  = vec3(0.11, 0.14, 0.22);
	vec3 darkBot  = vec3(0.03, 0.04, 0.07);

	vec3 base = mix(
		mix(lightBot, lightTop, smoothstep(-0.6, 0.85, dir.y)),
		mix(darkBot, darkTop, smoothstep(-0.6, 0.85, dir.y)),
		darkMode
	);

	// Softbox key light (upper-left studio panel)
	float keyBox = smoothstep(0.68, 0.94, dot(dir, normalize(vec3(-0.55, 0.72, 0.42))));
	// Cool sapphire rim strip (right studio edge)
	float rimStrip = smoothstep(0.76, 0.96, dot(dir, normalize(vec3(0.82, 0.28, -0.35))));
	// Warm pearl floor bounce
	float floorBounce = smoothstep(0.4, 0.95, dot(dir, normalize(vec3(0.0, -0.88, 0.45))));

	vec3 col = base;
	col += vec3(1.15, 1.12, 1.08) * keyBox * mix(0.85, 1.35, darkMode);
	col += vec3(0.58, 0.76, 1.18) * rimStrip * mix(0.7, 1.25, darkMode);
	col += vec3(0.92, 0.86, 0.82) * floorBounce * mix(0.32, 0.16, darkMode);
	return col;
}

float calcAO(vec3 pos, vec3 nor) {
	float occ = 0.0;
	float sca = 1.0;
	for (int i = 0; i < 5; i++) {
		float h = 0.04 + 0.14 * float(i) / 4.0;
		float d = mapScene(pos + h * nor);
		occ += (h - d) * sca;
		sca *= 0.72;
	}
	return clamp(1.0 - 2.4 * occ, 0.0, 1.0);
}

void main() {
	vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);

	// Luminous gallery cyclorama background
	float radial = length(uv * vec2(0.82, 1.0));
	vec3 bgLight = mix(vec3(0.972, 0.968, 0.960), vec3(0.895, 0.902, 0.924), smoothstep(0.05, 1.15, radial));
	vec3 bgDark  = mix(vec3(0.078, 0.092, 0.132), vec3(0.028, 0.032, 0.052), smoothstep(0.05, 1.15, radial));
	vec3 bg = mix(bgLight, bgDark, uDarkStudio);

	// Camera framing (responsive portrait pullback)
	float aspect = uResolution.x / max(1.0, uResolution.y);
	float camZ = aspect < 0.85 ? 5.15 : 3.95;
	vec3 ro = vec3(0.0, 0.05, camZ);
	vec3 rd = normalize(vec3(uv, -1.65));

	float t = 0.0;
	float d = 0.0;
	bool hit = false;
	for (int i = 0; i < 84; i++) {
		vec3 p = ro + rd * t;
		d = mapScene(p);
		if (d < 0.0014) {
			hit = true;
			break;
		}
		if (t > 12.0) break;
		t += d * 0.92;
	}

	vec3 col = bg;

	if (hit) {
		vec3 pos = ro + rd * t;
		vec3 nor = calcNormal(pos);
		vec3 viewDir = -rd;
		float ndv = max(dot(nor, viewDir), 0.0);
		float fresnel = 0.06 + 0.94 * pow(1.0 - ndv, 3.6);
		float ao = calcAO(pos, nor);

		// Primary reflection + chromatic dispersion refraction
		vec3 reflDir = reflect(rd, nor);
		vec3 reflEnv = sampleStudioEnv(reflDir, uDarkStudio);

		float iorBase = 1.0 / 1.46;
		float spread = 0.038 * uDispersion;
		vec3 refrR = refract(rd, nor, iorBase - spread);
		vec3 refrG = refract(rd, nor, iorBase);
		vec3 refrB = refract(rd, nor, iorBase + spread);

		vec3 refrEnv = vec3(
			sampleStudioEnv(refrR, uDarkStudio).r,
			sampleStudioEnv(refrG, uDarkStudio).g,
			sampleStudioEnv(refrB, uDarkStudio).b
		);

		// Physical thin-film interference tint
		float thickness = 0.42 + 0.34 * sin(pos.x * 1.9 + pos.y * 2.1 + uTime * 0.35) + 0.16 * uDispersion;
		vec3 irid = thinFilmSpectrum(ndv, thickness);
		// Refine spectrum toward pearl, sapphire, orchid & rose-silver (never harsh neon)
		vec3 refinedIrid = mix(vec3(0.84, 0.88, 0.96), irid, 0.48 * uDispersion);

		// Body transmission + metallic specular reflection
		vec3 body = mix(refrEnv * refinedIrid, reflEnv * mix(vec3(1.0), refinedIrid, 0.42), fresnel);

		// Crisp studio specular highlight
		vec3 lightDir = normalize(vec3(-0.48, 0.78, 0.52));
		vec3 halfVec = normalize(lightDir + viewDir);
		float spec = pow(max(dot(nor, halfVec), 0.0), 96.0);
		body += vec3(1.0, 0.98, 0.96) * spec * 1.15;

		// Subtle subsurface depth tint
		vec3 innerTint = mix(vec3(0.92, 0.95, 1.0), vec3(0.42, 0.56, 0.88), uDarkStudio);
		body = mix(body * ao, body, 0.55) * mix(vec3(1.0), innerTint, (1.0 - ndv) * 0.25);

		// Atmospheric depth blend
		float fog = smoothstep(5.5, 10.5, t);
		col = mix(body, bg, fog * 0.35);
	}

	// Subtle filmic ACES tone curve + fine paper/sensor micro-grain
	col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
	float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
	col += grain * 0.014;

	fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;
