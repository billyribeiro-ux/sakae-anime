export const FULLSCREEN_VS = `#version 300 es
precision highp float;
out vec2 vUv;
void main() {
	vec2 pos = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);
	vUv = pos * 0.5 + 0.5;
	gl_Position = vec4(pos, 0.0, 1.0);
}
`;

// Ping-pong Gray-Scott Reaction-Diffusion step
export const RD_STEP_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFeed;
uniform float uKill;
uniform vec2 uPointer;
uniform float uPointerDown;

void main() {
	vec2 ab = texture(uState, vUv).rg;
	float a = ab.x;
	float b = ab.y;

	vec2 lap = -ab;
	lap += texture(uState, vUv + vec2( uTexel.x, 0.0)).rg * 0.2;
	lap += texture(uState, vUv + vec2(-uTexel.x, 0.0)).rg * 0.2;
	lap += texture(uState, vUv + vec2(0.0,  uTexel.y)).rg * 0.2;
	lap += texture(uState, vUv + vec2(0.0, -uTexel.y)).rg * 0.2;
	lap += texture(uState, vUv + vec2( uTexel.x,  uTexel.y)).rg * 0.05;
	lap += texture(uState, vUv + vec2(-uTexel.x,  uTexel.y)).rg * 0.05;
	lap += texture(uState, vUv + vec2( uTexel.x, -uTexel.y)).rg * 0.05;
	lap += texture(uState, vUv + vec2(-uTexel.x, -uTexel.y)).rg * 0.05;

	float reaction = a * b * b;
	float nextA = a + (1.0 * lap.x - reaction + uFeed * (1.0 - a));
	float nextB = b + (0.5 * lap.y + reaction - (uKill + uFeed) * b);

	if (uPointerDown > 0.5) {
		float d = length(vUv - uPointer);
		if (d < 0.048) {
			nextB = 0.92;
		}
	}

	fragColor = vec4(clamp(nextA, 0.0, 1.0), clamp(nextB, 0.0, 1.0), 0.0, 1.0);
}
`;

// Ping-pong Conway's Game of Life with bioluminescent decay trail
export const GOL_STEP_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uState;
uniform vec2 uTexel;
uniform vec2 uPointer;
uniform float uPointerDown;

void main() {
	vec2 cur = texture(uState, vUv).rg;
	float alive = step(0.5, cur.r);
	float trail = cur.g;

	float neighbors = 0.0;
	for (int y = -1; y <= 1; y++) {
		for (int x = -1; x <= 1; x++) {
			if (x == 0 && y == 0) continue;
			vec2 off = vec2(float(x), float(y)) * uTexel;
			neighbors += step(0.5, texture(uState, fract(vUv + off)).r);
		}
	}

	float nextAlive = 0.0;
	if (alive > 0.5) {
		nextAlive = (neighbors >= 1.5 && neighbors <= 3.5) ? 1.0 : 0.0;
	} else {
		nextAlive = (neighbors >= 2.5 && neighbors <= 3.5) ? 1.0 : 0.0;
	}

	if (uPointerDown > 0.5 && length(vUv - uPointer) < 0.035) {
		nextAlive = 1.0;
	}

	float nextTrail = max(nextAlive, trail * 0.9);
	fragColor = vec4(nextAlive, nextTrail, 0.0, 1.0);
}
`;

// Display compositor: 3D Normal-Mapped Specular Bioluminescent Coral Morphogenesis, Plankton Colony & Pelagic Swell
export const DISPLAY_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uRdTex;
uniform sampler2D uGolTex;
uniform vec2 uResolution;
uniform vec2 uSimTexel;
uniform float uTime;
uniform int uMode;
uniform int uWipeType;
uniform float uWipeProgress;

float hash21(vec2 p) {
	p = fract(p * vec2(234.34, 435.345));
	p += dot(p, p + 34.23);
	return fract(p.x * p.y);
}

// Smooth height sample for sculptural normal reconstruction
float sampleHeight(vec2 uv) {
	vec2 t = uSimTexel * 1.15;
	float c  = texture(uRdTex, uv).g;
	float l  = texture(uRdTex, uv - vec2(t.x, 0.0)).g;
	float r  = texture(uRdTex, uv + vec2(t.x, 0.0)).g;
	float d  = texture(uRdTex, uv - vec2(0.0, t.y)).g;
	float u  = texture(uRdTex, uv + vec2(0.0, t.y)).g;
	float smoothed = c * 0.44 + (l + r + d + u) * 0.14;
	return smoothstep(0.06, 0.44, smoothed);
}

vec3 renderRD(vec2 uv) {
	vec2 e = uSimTexel * 1.35;
	float hC = sampleHeight(uv);
	float hL = sampleHeight(uv - vec2(e.x, 0.0));
	float hR = sampleHeight(uv + vec2(e.x, 0.0));
	float hD = sampleHeight(uv - vec2(0.0, e.y));
	float hU = sampleHeight(uv + vec2(0.0, e.y));

	// Finite-difference 3D surface normal
	vec3 normal = normalize(vec3((hL - hR) * 3.4, (hD - hU) * 3.4, 0.62));

	// Slowly drifting deep-sea key light + opposing bioluminescent rim light
	vec3 keyDir = normalize(vec3(0.55 + sin(uTime * 0.25) * 0.12, 0.68, 0.65));
	vec3 rimDir = normalize(vec3(-0.7, -0.45, 0.48));
	vec3 viewDir = vec3(0.0, 0.0, 1.0);

	float diff = max(dot(normal, keyDir), 0.0);
	float wrapDiff = max((dot(normal, keyDir) + 0.45) / 1.45, 0.0);
	float spec = pow(max(dot(reflect(-keyDir, normal), viewDir), 0.0), 36.0);
	float rim = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.6);
	float rimLight = max(dot(normal, rimDir), 0.0) * rim;

	// Crevice ambient occlusion & subsurface coral translucency
	float ao = smoothstep(0.02, 0.55, hC);
	float sss = smoothstep(0.18, 0.52, hC) * (1.0 - smoothstep(0.52, 0.92, hC));

	// Pelagic mineral-to-pearl color ramp
	vec3 abyss     = vec3(0.018, 0.048, 0.068);
	vec3 deepTeal  = vec3(0.045, 0.21, 0.24);
	vec3 reefJade  = vec3(0.12, 0.46, 0.44);
	vec3 warmPearl = vec3(0.86, 0.89, 0.80);
	vec3 bioCyan   = vec3(0.32, 0.86, 0.78);

	vec3 baseCol = mix(abyss, deepTeal, smoothstep(0.0, 0.35, hC));
	baseCol = mix(baseCol, reefJade, smoothstep(0.28, 0.68, hC));
	baseCol = mix(baseCol, warmPearl, smoothstep(0.62, 0.96, hC));

	vec3 col = baseCol * (0.28 + 0.85 * wrapDiff) * (0.45 + 0.55 * ao);
	// Subsurface scatter along translucent coral ridges
	col += bioCyan * sss * 0.34;
	// Wet mineral specular glint
	col += vec3(0.92, 0.98, 0.94) * spec * (0.35 + 0.55 * hC);
	// Cool bioluminescent edge rim
	col += vec3(0.22, 0.78, 0.76) * rimLight * 0.65;

	// Subtle darkroom vignette + fine organic sensor grain
	vec2 centered = uv - 0.5;
	float vig = 1.0 - dot(centered, centered) * 0.65;
	float grain = (hash21(uv * uResolution * 0.5 + fract(uTime)) - 0.5) * 0.022;
	return max(col * vig + grain, 0.0);
}

vec3 renderGOL(vec2 uv) {
	vec2 st = texture(uGolTex, uv).rg;
	vec2 t = uSimTexel * 1.4;
	float halo = (
		texture(uGolTex, uv + vec2(t.x, 0.0)).g +
		texture(uGolTex, uv - vec2(t.x, 0.0)).g +
		texture(uGolTex, uv + vec2(0.0, t.y)).g +
		texture(uGolTex, uv - vec2(0.0, t.y)).g
	) * 0.25;

	vec3 abyss = vec3(0.018, 0.045, 0.064);
	vec3 wake = vec3(0.08, 0.44, 0.46) * (st.g * 0.72 + halo * 0.48);
	vec3 bloom = vec3(0.32, 0.88, 0.78) * pow(st.g, 2.0) * 0.55;
	vec3 nucleus = vec3(0.90, 0.97, 0.88) * st.r;

	vec2 centered = uv - 0.5;
	float vig = 1.0 - dot(centered, centered) * 0.6;
	return (abyss + wake + bloom + nucleus) * vig;
}

vec3 renderOcean(vec2 uv) {
	vec2 p = (uv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0) * 6.2;
	float t = uTime * 1.05;
	float h = 0.0;
	vec2 grad = vec2(0.0);
	for (int i = 0; i < 6; i++) {
		float fi = float(i) + 1.0;
		float ang = fi * 1.18 + 0.3;
		vec2 dir = vec2(cos(ang), sin(ang));
		float freq = 0.85 + fi * 0.62;
		float phase = dot(p, dir) * freq + t * (0.75 + fi * 0.32);
		float amp = 0.34 / fi;
		h += sin(phase) * amp;
		grad += dir * cos(phase) * freq * amp;
	}
	vec3 n = normalize(vec3(-grad.x, -grad.y, 1.35));
	vec3 lightDir = normalize(vec3(0.42, 0.68, 0.62));
	vec3 viewDir = vec3(0.0, 0.0, 1.0);
	float diff = max(dot(n, lightDir), 0.0);
	float spec = pow(max(dot(reflect(-lightDir, n), viewDir), 0.0), 54.0);
	float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 3.2);

	vec3 abyss = vec3(0.016, 0.062, 0.095);
	vec3 shallow = vec3(0.075, 0.36, 0.40);
	vec3 foam = vec3(0.84, 0.94, 0.90);
	vec3 col = mix(abyss, shallow, clamp(h * 0.6 + 0.5, 0.0, 1.0));
	col *= 0.48 + 0.68 * diff;
	col += vec3(0.28, 0.72, 0.76) * fresnel * 0.58;
	col += foam * spec * 0.92;
	return col;
}

void main() {
	vec3 targetCol;
	if (uMode == 0) {
		targetCol = renderRD(vUv);
	} else if (uMode == 1) {
		targetCol = renderGOL(vUv);
	} else {
		targetCol = renderOcean(vUv);
	}

	// Cellular or Lattice wipe transition
	if (uWipeProgress < 0.999) {
		vec2 grid = vec2(16.0, 10.0);
		vec2 cell = floor(vUv * grid);
		float threshold;
		if (uWipeType == 0) {
			threshold = hash21(cell);
		} else {
			float checker = mod(cell.x + cell.y, 2.0) * 0.45;
			threshold = checker + (cell.x / grid.x) * 0.55;
		}
		float reveal = smoothstep(threshold - 0.08, threshold + 0.08, uWipeProgress * 1.16 - 0.08);
		vec3 curtain = vec3(0.018, 0.048, 0.068);
		targetCol = mix(curtain, targetCol, reveal);
	}

	fragColor = vec4(targetCol, 1.0);
}
`;
