#!/usr/bin/env node
/**
 * Tamper-proof SFT packer: admits ONLY scenes in inbox/<dept>/<id>/ whose verdict.json has
 * pass === true AND whose live source_sha256 matches the verified hash byte-for-byte.
 *
 * Outputs:
 *   data/sft/sft_train.jsonl
 *   data/sft/sft_valid.jsonl
 *   data/sft/QUOTA_REPORT.json
 * Then automatically runs: python3 scripts/pre_gpu_eyeball_audit.py data/sft
 *
 * Usage:
 *   node scripts/pack_verified_sft.mjs [--valid-ratio 0.10]
 */

import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const INBOX_DIR = path.join(ROOT, 'inbox');
const OUT_DIR = path.join(ROOT, 'data', 'sft');
const LOCK = JSON.parse(fs.readFileSync(path.join(ROOT, 'SAKAE_ANIME_LOCK.json'), 'utf8'));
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
	return { sha256: hash.digest('hex'), files };
}

function formatAssistantResponse(meta, sceneDir, files) {
	const blocks = files.map((file) => {
		const rel = path.relative(sceneDir, file);
		const ext = path.extname(file).slice(1) || 'txt';
		const lang = ext === 'svelte' ? 'svelte' : ext === 'ts' ? 'ts' : ext === 'css' ? 'css' : ext;
		const code = fs.readFileSync(file, 'utf8').trimEnd();
		return `\`\`\`${lang} title="${rel}"\n${code}\n\`\`\``;
	});
	return `<think>\n${meta.think.trim()}\n</think>\n\n${blocks.join('\n\n')}`;
}

function main() {
	let validRatio = 0.1;
	const idx = process.argv.indexOf('--valid-ratio');
	if (idx !== -1 && process.argv[idx + 1]) {
		validRatio = Number(process.argv[idx + 1]);
	}

	const quotas = LOCK.dataset_targets.department_sft_quotas;
	const admitted = [];
	const skipped = [];

	for (const dept of Object.keys(quotas)) {
		const deptDir = path.join(INBOX_DIR, dept);
		if (!fs.existsSync(deptDir)) continue;
		for (const entry of fs.readdirSync(deptDir, { withFileTypes: true })) {
			if (!entry.isDirectory()) continue;
			const sceneDir = path.join(deptDir, entry.name);
			const metaPath = path.join(sceneDir, 'meta.json');
			const verdictPath = path.join(sceneDir, 'verdict.json');
			if (!fs.existsSync(metaPath) || !fs.existsSync(verdictPath)) {
				skipped.push({ scene: `${dept}/${entry.name}`, reason: 'missing meta.json or verdict.json' });
				continue;
			}
			const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
			const verdict = JSON.parse(fs.readFileSync(verdictPath, 'utf8'));
			if (!verdict.pass) {
				skipped.push({ scene: `${dept}/${entry.name}`, reason: 'verdict.pass is false' });
				continue;
			}
			const { sha256, files } = hashSourceTree(sceneDir);
			if (sha256 !== verdict.source_sha256) {
				skipped.push({
					scene: `${dept}/${entry.name}`,
					reason: 'source modified after verification (sha256 mismatch — re-run verify_scene.mjs)'
				});
				continue;
			}

			admitted.push({
				id: meta.id,
				domain: meta.department,
				department: meta.department,
				tier: meta.tier,
				visual_world: meta.visual_world,
				teacher_model: meta.teacher_model,
				brand: meta.brand || '',
				source_sha256: sha256,
				mode: 'think',
				messages: [
					{ role: 'user', content: meta.prompt.trim() },
					{ role: 'assistant', content: formatAssistantResponse(meta, sceneDir, files) }
				]
			});
		}
	}

	// Deterministic skeleton-grouped stratified split per department (0.0% train/valid skeleton cloning)
	function skelKey(row) {
		const txt = row.messages
			.filter((m) => m.role === 'assistant')
			.map((m) => String(m.content || ''))
			.join(' ');
		return txt
			.replace(/\b[A-Z][a-z]+(?: [A-Z][a-z]+){1,3}\b/g, '<ENT>')
			.replace(/`[^`]{1,40}`/g, '<CODE>')
			.replace(/\d+/g, '<N>')
			.slice(0, 350);
	}

	const byDept = new Map();
	for (const row of admitted) {
		if (!byDept.has(row.department)) byDept.set(row.department, []);
		byDept.get(row.department).push(row);
	}

	const train = [];
	const valid = [];
	for (const rows of byDept.values()) {
		const groups = new Map();
		for (const r of rows) {
			const k = skelKey(r);
			if (!groups.has(k)) groups.set(k, []);
			groups.get(k).push(r);
		}
		const sortedGroups = [...groups.values()]
			.map((g) => g.sort((a, b) => a.source_sha256.localeCompare(b.source_sha256)))
			.sort((a, b) => a[0].source_sha256.localeCompare(b[0].source_sha256));
		const targetValid = rows.length >= 2 ? Math.max(1, Math.round(rows.length * validRatio)) : 0;
		let vCount = 0;
		for (const g of sortedGroups) {
			// Put whole skeleton group in valid if we still need valid rows and wouldn't starve train
			if (vCount < targetValid && vCount + g.length <= Math.max(targetValid, Math.floor(rows.length * 0.25)) && rows.length - (vCount + g.length) >= 1) {
				valid.push(...g);
				vCount += g.length;
			} else {
				train.push(...g);
			}
		}
	}

	fs.mkdirSync(OUT_DIR, { recursive: true });
	fs.writeFileSync(
		path.join(OUT_DIR, 'sft_train.jsonl'),
		train.map((r) => JSON.stringify(r)).join('\n') + (train.length ? '\n' : ''),
		'utf8'
	);
	fs.writeFileSync(
		path.join(OUT_DIR, 'sft_valid.jsonl'),
		valid.map((r) => JSON.stringify(r)).join('\n') + (valid.length ? '\n' : ''),
		'utf8'
	);

	const quotaProgress = {};
	for (const [dept, target] of Object.entries(quotas)) {
		const count = (byDept.get(dept) || []).length;
		quotaProgress[dept] = { verified: count, target, remaining: Math.max(0, target - count) };
	}

	const report = {
		packed_at_utc: new Date().toISOString(),
		total_verified: admitted.length,
		total_target: LOCK.dataset_targets.sft_unique_rows_target,
		train_count: train.length,
		valid_count: valid.length,
		skipped_count: skipped.length,
		skipped,
		quota_progress: quotaProgress
	};
	fs.writeFileSync(path.join(OUT_DIR, 'QUOTA_REPORT.json'), JSON.stringify(report, null, 2) + '\n', 'utf8');

	console.log(`Packed verified SFT: total=${admitted.length} (train=${train.length}, valid=${valid.length}, skipped=${skipped.length})`);

	if (train.length > 0 && valid.length > 0) {
		const audit = spawnSync(
			'python3',
			['-B', path.join(ROOT, 'scripts', 'pre_gpu_eyeball_audit.py'), OUT_DIR],
			{ stdio: 'inherit' }
		);
		if (audit.status !== 0) {
			process.exit(audit.status ?? 1);
		}
	}
}

main();
