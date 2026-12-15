#!/usr/bin/env node
/**
 * Mount any inbox scene folder into the SvelteKit 3.5.2 + vite-plus verifier harness
 * and start a live local dev server so you can interact with it in your browser
 * (at 1440x900 desktop or 390x844 mobile DevTools). Restores harness cleanly on Ctrl+C.
 *
 * Usage:
 *   node scripts/preview_scene.mjs inbox/01_kinetic_typography/SFT-01-0001
 */

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const HARNESS_DIR = path.join(ROOT, 'verifiers', 'harness');
const CANDIDATE_DIR = path.join(HARNESS_DIR, 'src', 'lib', 'candidate');
const SOURCE_EXTS = new Set(['.svelte', '.ts', '.js', '.css', '.glsl', '.vert', '.frag']);

const PLACEHOLDER_SCENE = `<main class="placeholder">
\t<h1>Sakae-Anime Verifier Harness Ready</h1>
</main>

<style>
\t.placeholder {
\t\tmin-height: 100dvh;
\t\tdisplay: grid;
\t\tplace-items: center;
\t\tpadding: 1.5rem;
\t}
</style>
`;

function restore() {
	fs.rmSync(CANDIDATE_DIR, { recursive: true, force: true });
	fs.mkdirSync(CANDIDATE_DIR, { recursive: true });
	fs.writeFileSync(path.join(CANDIDATE_DIR, 'CandidateScene.svelte'), PLACEHOLDER_SCENE, 'utf8');
}

function copySources(srcDir, dstDir) {
	for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
		if (entry.name === 'renders' || entry.name === 'verdict.json' || entry.name === 'meta.json') {
			continue;
		}
		const src = path.join(srcDir, entry.name);
		const dst = path.join(dstDir, entry.name);
		if (entry.isDirectory()) {
			fs.mkdirSync(dst, { recursive: true });
			copySources(src, dst);
		} else if (SOURCE_EXTS.has(path.extname(entry.name).toLowerCase())) {
			fs.copyFileSync(src, dst);
		}
	}
}

const targetArg = process.argv[2];
if (!targetArg) {
	console.error('Usage: node scripts/preview_scene.mjs <inbox/<dept>/<id> | path/to/Scene.svelte>');
	process.exit(2);
}

const targetPath = path.resolve(targetArg);
if (!fs.existsSync(targetPath) ||
	(fs.statSync(targetPath).isDirectory() && !fs.existsSync(path.join(targetPath, 'CandidateScene.svelte')))) {
	console.error('Scene not found:', targetPath);
	process.exit(2);
}
const entry = path.join(CANDIDATE_DIR, 'CandidateScene.svelte');
if (fs.existsSync(CANDIDATE_DIR) && fs.readdirSync(CANDIDATE_DIR).length &&
	(fs.readdirSync(CANDIDATE_DIR).length !== 1 || !fs.existsSync(entry) ||
		fs.readFileSync(entry, 'utf8') !== PLACEHOLDER_SCENE)) {
	console.error('The harness already contains a candidate. Stop the active preview or verifier first.');
	process.exit(1);
}
fs.rmSync(CANDIDATE_DIR, { recursive: true, force: true });
fs.mkdirSync(CANDIDATE_DIR, { recursive: true });

if (fs.statSync(targetPath).isFile()) {
	fs.copyFileSync(targetPath, path.join(CANDIDATE_DIR, 'CandidateScene.svelte'));
} else {
	copySources(targetPath, CANDIDATE_DIR);
}

console.log(`Mounted ${targetPath} -> starting vp dev (press Ctrl+C to stop & restore harness)...`);
const child = spawn('vp', ['dev', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], {
	cwd: HARNESS_DIR,
	stdio: 'inherit',
	env: {
		...process.env,
		PATH: `${process.env.HOME}/.local/share/vite-plus/bin:${process.env.PATH}`
	}
});

let stopping = false;
function stop() {
	stopping = true;
	child.kill('SIGTERM');
}
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
child.on('error', (error) => console.error('Preview process failed:', error.message));
child.once('close', (code, signal) => {
	restore();
	process.exitCode = stopping ? 0 : (code ?? 1);
	if (process.exitCode) console.error('Preview server exited:', signal ?? code);
});
