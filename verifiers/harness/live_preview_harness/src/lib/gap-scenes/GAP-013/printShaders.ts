export const PRINT_VS = `#version 300 es
precision highp float;
out vec2 vUv;
void main() {
	vec2 pos = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);
	vUv = vec2(pos.x * 0.5 + 0.5, 1.0 - (pos.y * 0.5 + 0.5));
	gl_Position = vec4(pos, 0.0, 1.0);
}
`;

export const PRINT_FS = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uTex;
uniform vec2 uResolution;
uniform float uTime;
uniform int uMode;
uniform float uScale;
uniform float uContrast;
uniform float uReveal;

float luma(vec3 c) {
	return dot(c, vec3(0.299, 0.587, 0.114));
}

float hash21(vec2 p) {
	p = fract(p * vec2(123.34, 456.21));
	p += dot(p, p + 45.32);
	return fract(p.x * p.y);
}

// 0: Kuwahara Oil Paint (4-quadrant variance minimization)
vec3 filterKuwahara(vec2 uv, vec2 texel) {
	int r = int(clamp(round(uScale * 3.0), 2.0, 5.0));
	vec3 mean[4];
	vec3 sq[4];
	for (int k = 0; k < 4; k++) {
		mean[k] = vec3(0.0);
		sq[k] = vec3(0.0);
	}
	float n = float((r + 1) * (r + 1));
	for (int j = -5; j <= 0; j++) {
		if (j < -r) continue;
		for (int i = -5; i <= 0; i++) {
			if (i < -r) continue;
			vec3 c0 = texture(uTex, uv + vec2(float(i), float(j)) * texel).rgb;
			vec3 c1 = texture(uTex, uv + vec2(float(-i), float(j)) * texel).rgb;
			vec3 c2 = texture(uTex, uv + vec2(float(-i), float(-j)) * texel).rgb;
			vec3 c3 = texture(uTex, uv + vec2(float(i), float(-j)) * texel).rgb;
			mean[0] += c0; sq[0] += c0 * c0;
			mean[1] += c1; sq[1] += c1 * c1;
			mean[2] += c2; sq[2] += c2 * c2;
			mean[3] += c3; sq[3] += c3 * c3;
		}
	}
	float minVar = 1e9;
	vec3 best = vec3(0.0);
	for (int k = 0; k < 4; k++) {
		mean[k] /= n;
		vec3 v = abs(sq[k] / n - mean[k] * mean[k]);
		float sigma = v.r + v.g + v.b;
		if (sigma < minVar) {
			minVar = sigma;
			best = mean[k];
		}
	}
	// Subtle impasto sheen modulated by time
	float ridge = sin((uv.x * 24.0 + uv.y * 18.0) + uTime * 0.4) * 0.025;
	return clamp((best - 0.5) * (0.95 + uContrast * 0.25) + 0.5 + ridge, 0.0, 1.0);
}

// 1: Graphite Pencil Sketch (Sobel edge + diagonal cross-hatching)
vec3 filterPencil(vec2 uv, vec2 texel) {
	float tl = luma(texture(uTex, uv + vec2(-1.0, -1.0) * texel).rgb);
	float tc = luma(texture(uTex, uv + vec2( 0.0, -1.0) * texel).rgb);
	float tr = luma(texture(uTex, uv + vec2( 1.0, -1.0) * texel).rgb);
	float ml = luma(texture(uTex, uv + vec2(-1.0,  0.0) * texel).rgb);
	float mc = luma(texture(uTex, uv).rgb);
	float mr = luma(texture(uTex, uv + vec2( 1.0,  0.0) * texel).rgb);
	float bl = luma(texture(uTex, uv + vec2(-1.0,  1.0) * texel).rgb);
	float bc = luma(texture(uTex, uv + vec2( 0.0,  1.0) * texel).rgb);
	float br = luma(texture(uTex, uv + vec2( 1.0,  1.0) * texel).rgb);

	float gx = -tl - 2.0 * ml - bl + tr + 2.0 * mr + br;
	float gy = -tl - 2.0 * tc - tr + bl + 2.0 * bc + br;
	float edge = clamp(length(vec2(gx, gy)) * (1.8 + uContrast), 0.0, 1.0);

	float density = 95.0 + uScale * 40.0;
	float h1 = sin((uv.x + uv.y) * density + uTime * 0.25) * 0.5 + 0.5;
	float h2 = sin((uv.x - uv.y) * density) * 0.5 + 0.5;
	float shade = 1.0;
	if (mc < 0.65) shade *= mix(0.68, 1.0, smoothstep(0.25, 0.75, h1));
	if (mc < 0.38) shade *= mix(0.42, 1.0, smoothstep(0.25, 0.75, h2));

	float paper = 0.94 + (hash21(floor(uv * uResolution * 0.5)) - 0.5) * 0.06;
	float ink = clamp((1.0 - edge * 0.85) * shade, 0.08, 1.0);
	return vec3(0.95, 0.92, 0.86) * paper * ink;
}

// 2: Wet-Edge Watercolor (pigment wobble + granulation + dark edge pooling)
vec3 filterWatercolor(vec2 uv, vec2 texel) {
	vec2 wobble = vec2(
		sin(uv.y * 18.0 + uTime * 0.6) + cos(uv.x * 11.0),
		cos(uv.x * 16.0 - uTime * 0.5) + sin(uv.y * 13.0)
	) * 0.0028 * uScale;
	vec3 c = texture(uTex, clamp(uv + wobble, 0.002, 0.998)).rgb;
	vec3 cBlur = (
		texture(uTex, clamp(uv + wobble + vec2(3.0, 0.0) * texel, 0.0, 1.0)).rgb +
		texture(uTex, clamp(uv + wobble - vec2(3.0, 0.0) * texel, 0.0, 1.0)).rgb +
		texture(uTex, clamp(uv + wobble + vec2(0.0, 3.0) * texel, 0.0, 1.0)).rgb +
		texture(uTex, clamp(uv + wobble - vec2(0.0, 3.0) * texel, 0.0, 1.0)).rgb
	) * 0.25;

	float edgePool = clamp(length(c - cBlur) * 4.5 * uContrast, 0.0, 0.45);
	float paperGrain = 0.96 + (hash21(floor(uv * 420.0)) - 0.5) * 0.08;
	vec3 pigment = mix(cBlur, c, 0.55) * (1.0 - edgePool);
	return mix(vec3(0.96, 0.94, 0.89), pigment, 0.86) * paperGrain;
}

// 3: Angled Halftone Print Screen
vec3 filterHalftone(vec2 uv) {
	float freq = 52.0 + (2.0 - uScale) * 28.0;
	float angle = 0.42 + sin(uTime * 0.35) * 0.06;
	mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
	vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
	vec2 rUv = rot * (uv * aspect * freq);
	vec2 cell = fract(rUv) - 0.5;
	vec3 col = texture(uTex, uv).rgb;
	float lum = luma(col);
	float radius = clamp((1.0 - lum) * 0.62 * (0.75 + uContrast * 0.35), 0.05, 0.52);
	float dotMask = smoothstep(radius + 0.06, radius - 0.06, length(cell));
	vec3 paper = vec3(0.95, 0.92, 0.86);
	vec3 ink = mix(vec3(0.14, 0.16, 0.22), col * 0.65, 0.55);
	return mix(paper, ink, dotMask);
}

// 4: Procedural 5x5 ASCII Glyph Matrix
float asciiGlyph(float lum, vec2 gv) {
	vec2 p = floor(gv * 5.0);
	float cx = abs(p.x - 2.0);
	float cy = abs(p.y - 2.0);
	if (lum > 0.82) return 0.0;
	if (lum > 0.66) return (cx == 0.0 && cy == 0.0) ? 1.0 : 0.0; // .
	if (lum > 0.50) return (cx == 0.0 || cy == 0.0) ? 1.0 : 0.0; // +
	if (lum > 0.34) return (cx == cy || cx == 0.0) ? 1.0 : 0.0;  // *
	return (cx <= 1.0 || cy <= 1.0) ? 1.0 : 0.0;                 // #
}

vec3 filterAscii(vec2 uv) {
	float cols = 64.0 + (2.0 - uScale) * 32.0;
	vec2 grid = vec2(cols, cols * (uResolution.y / max(uResolution.x, 1.0)));
	vec2 cellUv = (floor(uv * grid) + 0.5) / grid;
	vec2 localUv = fract(uv * grid);
	vec3 col = texture(uTex, cellUv).rgb;
	float lum = clamp(luma(col) * (1.15 - uContrast * 0.2), 0.0, 1.0);
	float g = asciiGlyph(lum, localUv);
	vec3 paper = vec3(0.13, 0.14, 0.15);
	vec3 glyphCol = mix(vec3(0.84, 0.78, 0.66), col * 1.35, 0.55);
	float scan = 0.94 + 0.06 * sin(uv.y * 200.0 + uTime * 3.0);
	return mix(paper, glyphCol, g) * scan;
}

// 5: Pixelate-to-Sharp Reveal
vec3 filterPixelate(vec2 uv) {
	float wave = clamp(uReveal, 0.0, 1.0);
	float cells = mix(14.0, 320.0, wave * wave);
	vec2 grid = vec2(cells, cells * (uResolution.y / max(uResolution.x, 1.0)));
	vec2 pUv = (floor(uv * grid) + 0.5) / grid;
	vec3 pix = texture(uTex, pUv).rgb;
	vec3 sharp = texture(uTex, uv).rgb;
	return mix(pix, sharp, smoothstep(0.82, 1.0, wave));
}

vec2 coverUv(vec2 uv, vec2 viewRes, vec2 texRes) {
	float viewAspect = viewRes.x / max(viewRes.y, 1.0);
	float texAspect = texRes.x / max(texRes.y, 1.0);
	vec2 scale = (viewAspect > texAspect)
		? vec2(1.0, texAspect / viewAspect)
		: vec2(viewAspect / texAspect, 1.0);
	return (uv - 0.5) * scale + 0.5;
}

void main() {
	vec2 uv = coverUv(vUv, uResolution, vec2(1024.0, 640.0));
	vec2 texel = 1.0 / max(uResolution, vec2(1.0));
	vec3 col;
	if (uMode == 0) {
		col = filterKuwahara(uv, texel);
	} else if (uMode == 1) {
		col = filterPencil(uv, texel);
	} else if (uMode == 2) {
		col = filterWatercolor(uv, texel);
	} else if (uMode == 3) {
		col = filterHalftone(uv);
	} else if (uMode == 4) {
		col = filterAscii(uv);
	} else {
		col = filterPixelate(uv);
	}
	fragColor = vec4(col, 1.0);
}
`;
