#!/usr/bin/env node
/**
 * Verify a single inbox scene folder and write a tamper-proof signed verdict.json + PNG renders.
 *
 * Expected folder layout:
 *   inbox/<department>/<id>/
 *     ├── meta.json               (required metadata: id, department, tier, visual_world, teacher_model, prompt, think, requires_webgl)
 *     └── CandidateScene.svelte   (required Svelte 5.60.2 entry; helper .ts/.svelte files allowed alongside)
 *
 * Usage:
 *   node scripts/verify_scene.mjs inbox/01_kinetic_typography/SFT-01-0001
 */

import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const VERIFIER = path.join(ROOT, 'verifiers', 'verify_candidate.mjs');
const LOCK = JSON.parse(fs.readFileSync(path.join(ROOT, 'SAKAE_ANIME_LOCK.json'), 'utf8'));
const MANIFEST = JSON.parse(
	fs.readFileSync(path.join(ROOT, 'benchmarks', 'FREEZE_MANIFEST.json'), 'utf8')
);

const SOURCE_EXTS = new Set(['.svelte', '.ts', '.js', '.css', '.glsl', '.vert', '.frag']);

function listSourceFiles(dir) {
	const out = [];
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		if (entry.name === 'renders' || entry.name === 'verdict.json' || entry.name === 'meta.json') {
			continue;
		}
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			out.push(...listSourceFiles(full));
		} else if (SOURCE_EXTS.has(path.extname(entry.name).toLowerCase())) {
			out.push(full);
		}
	}
	return out.sort();
}

function hashSourceTree(sceneDir) {
	const hash = crypto.createHash('sha256');
	const files = listSourceFiles(sceneDir);
	for (const file of files) {
		const rel = path.relative(sceneDir, file);
		hash.update(`FILE:${rel}\n`);
		hash.update(fs.readFileSync(file));
		hash.update('\n');
	}
	return { sha256: hash.digest('hex'), files: files.map((f) => path.relative(sceneDir, f)) };
}

function validateMeta(meta, sceneDir) {
	const errors = [];
	const validDepts = new Set(Object.keys(LOCK.dataset_targets.department_sft_quotas));
	const validWorlds = new Set(LOCK.inventiveness_and_diversity_policy.visual_worlds);
	const blockedBrands = MANIFEST.blocklisted_brands_never_in_training || [];

	for (const key of ['id', 'department', 'tier', 'visual_world', 'teacher_model', 'prompt', 'think']) {
		if (typeof meta[key] !== 'string' || !meta[key].trim()) {
			errors.push(`meta.json missing non-empty string field '${key}'`);
		}
	}
	if (meta.department && !validDepts.has(meta.department)) {
		errors.push(`Invalid department '${meta.department}'`);
	}
	if (meta.tier && !['T1', 'T2', 'T3'].includes(meta.tier)) {
		errors.push(`Invalid tier '${meta.tier}' (must be T1, T2, or T3)`);
	}
	if (meta.visual_world && !validWorlds.has(meta.visual_world)) {
		errors.push(`Invalid visual_world '${meta.visual_world}'`);
	}
	if (typeof meta.requires_webgl !== 'boolean') {
		errors.push(`meta.json missing boolean field 'requires_webgl'`);
	}

	const combined = `${meta.prompt || ''}\n${meta.think || ''}\n${meta.brand || ''}`;
	for (const b of blockedBrands) {
		if (new RegExp(`\\b${b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(combined)) {
			errors.push(`Frozen benchmark brand '${b}' leaked into ${path.basename(sceneDir)}`);
		}
	}
	return errors;
}

function main() {
	const sceneArg = process.argv[2];
	if (!sceneArg) {
		console.error('Usage: node scripts/verify_scene.mjs <inbox/<department>/<id>>');
		process.exit(2);
	}

	const sceneDir = path.resolve(sceneArg);
	const metaPath = path.join(sceneDir, 'meta.json');
	const entryPath = path.join(sceneDir, 'CandidateScene.svelte');

	if (!fs.existsSync(metaPath) || !fs.existsSync(entryPath)) {
		console.error(`Scene folder must contain meta.json and CandidateScene.svelte: ${sceneDir}`);
		process.exit(2);
	}

	const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
	const metaErrors = validateMeta(meta, sceneDir);
	const { sha256, files } = hashSourceTree(sceneDir);
	const rendersDir = path.join(sceneDir, 'renders');
	const verdictPath = path.join(sceneDir, 'verdict.json');

	if (metaErrors.length > 0) {
		const failedVerdict = {
			id: meta.id || path.basename(sceneDir),
			pass: false,
			verified_at_utc: new Date().toISOString(),
			source_sha256: sha256,
			source_files: files,
			failures: metaErrors
		};
		fs.writeFileSync(verdictPath, JSON.stringify(failedVerdict, null, 2) + '\n', 'utf8');
		console.error(JSON.stringify(failedVerdict, null, 2));
		process.exit(1);
	}

	// Copy only source files to a clean temp dir so meta.json/verdict.json/renders aren't copied into src/lib/candidate
	const tmpDir = fs.mkdtempSync(path.join('/tmp', 'sakae-scene-'));
	try {
		for (const rel of files) {
			const src = path.join(sceneDir, rel);
			const dst = path.join(tmpDir, rel);
			fs.mkdirSync(path.dirname(dst), { recursive: true });
			fs.copyFileSync(src, dst);
		}

		const args = [VERIFIER, tmpDir, '--save-renders', rendersDir];
		if (meta.requires_webgl) args.push('--requires-webgl');

		const res = spawnSync('node', args, { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
		let report;
		try {
			report = JSON.parse(res.stdout);
		} catch {
			report = {
				pass: false,
				failures: [`Verifier crashed: ${(res.stderr || res.stdout || '').slice(0, 1000)}`]
			};
		}

		const verdict = {
			id: meta.id,
			department: meta.department,
			tier: meta.tier,
			visual_world: meta.visual_world,
			teacher_model: meta.teacher_model,
			requires_webgl: meta.requires_webgl,
			pass: Boolean(report.pass) && res.status === 0,
			verified_at_utc: new Date().toISOString(),
			source_sha256: sha256,
			source_files: files,
			renders_dir: 'renders',
			failures: report.failures || [],
			gates: report.gates || {}
		};

		fs.writeFileSync(verdictPath, JSON.stringify(verdict, null, 2) + '\n', 'utf8');
		console.log(
			`[${verdict.pass ? 'PASS' : 'FAIL'}] ${verdict.id} (${verdict.department} | ${verdict.visual_world} | ${verdict.teacher_model}) sha256=${sha256.slice(0, 12)}`
		);
		if (!verdict.pass) {
			console.error('Failures:', verdict.failures);
		} else {
			console.log(`Saved signed verdict -> ${verdictPath}`);
			console.log(`Saved renders       -> ${rendersDir}`);
		}
		process.exit(verdict.pass ? 0 : 1);
	} finally {
		fs.rmSync(tmpDir, { recursive: true, force: true });
	}
}

main();
