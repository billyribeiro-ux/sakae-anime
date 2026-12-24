#!/usr/bin/env node
/**
 * Sakae-Anime Live Interactive Visual Review Gallery
 *
 * Runs an isolated Vite+ dev server (`verifiers/harness/live_preview_harness` on :4298) alongside the
 * Review Gallery UI (:4299) so you can PLAY EVERY SCENE LIVE (scroll, hover, click, drag, WebGL,
 * GSAP, Lenis) at 1440x900 Desktop, 768x1024 Tablet, and 390x844 Mobile — then Approve & Next or
 * Reject & Next in 1 click without ever colliding with background verify_scene.mjs runs.
 *
 * Usage:
 *   node /Users/billyribeiro/model-data-bank/projects/sakae-anime/scripts/review_gallery.mjs [--port 4299] [--live-port 4298]
 */

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const CORPUS_ROOT = '/Users/billyribeiro/sakae-anime-corpus';
const ANIME_ROOT = '/Users/billyribeiro/model-data-bank/projects/sakae-anime';
const READY_DIR = path.join(CORPUS_ROOT, 'ready_for_review');
const APPROVED_DIR = path.join(CORPUS_ROOT, 'approved');
const REJECTED_DIR = path.join(CORPUS_ROOT, 'rejected');
const PORTS_DIR = path.join(CORPUS_ROOT, 'ports');
const DOCTORING_DIR = path.join(CORPUS_ROOT, 'doctoring');
const INBOX_DIR = path.join(ANIME_ROOT, 'inbox');
const harnessIdx = process.argv.indexOf('--harness-dir');
const LIVE_HARNESS_DIR = harnessIdx !== -1 && process.argv[harnessIdx + 1]
	? path.resolve(process.argv[harnessIdx + 1])
	: path.join(ANIME_ROOT, 'verifiers', 'harness', 'live_preview_harness');
const LIVE_CANDIDATE_DIR = path.join(LIVE_HARNESS_DIR, 'src', 'lib', 'candidate');
const MIME_TYPES = {
	'.html': 'text/html; charset=utf-8',
	'.js': 'application/javascript; charset=utf-8',
	'.mjs': 'application/javascript; charset=utf-8',
	'.css': 'text/css; charset=utf-8',
	'.json': 'application/json; charset=utf-8',
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.webp': 'image/webp',
	'.gif': 'image/gif',
	'.woff': 'font/woff',
	'.woff2': 'font/woff2',
	'.ttf': 'font/ttf',
	'.otf': 'font/otf',
	'.glsl': 'text/plain; charset=utf-8',
	'.vert': 'text/plain; charset=utf-8',
	'.frag': 'text/plain; charset=utf-8',
	'.glb': 'model/gltf-binary',
	'.gltf': 'model/gltf+json',
	'.mp4': 'video/mp4',
	'.webm': 'video/webm',
	'.wasm': 'application/wasm',
	'.wgsl': 'text/plain; charset=utf-8',
	'.hdr': 'application/octet-stream',
	'.exr': 'application/octet-stream',
	'.bin': 'application/octet-stream',
	'.wav': 'audio/wav',
	'.mp3': 'audio/mpeg',
	'.ogg': 'audio/ogg',
	'.avif': 'image/avif',
	'.obj': 'text/plain; charset=utf-8',
	'.fbx': 'application/octet-stream',
	'.splat': 'application/octet-stream'
};
const SOURCE_EXTS = new Set([
	'.svelte',
	'.ts',
	'.js',
	'.css',
	'.glsl',
	'.vert',
	'.frag',
	'.json',
	'.svg',
	'.png',
	'.jpg',
	'.jpeg',
	'.webp',
	'.woff2',
	'.woff',
	'.otf',
	'.ttf',
	'.glb',
	'.gltf'
]);

for (const d of [READY_DIR, APPROVED_DIR, REJECTED_DIR, PORTS_DIR]) {
	fs.mkdirSync(d, { recursive: true });
}

const portIdx = process.argv.indexOf('--port');
const PORT = portIdx !== -1 && process.argv[portIdx + 1] ? Number(process.argv[portIdx + 1]) : 4299;
const liveIdx = process.argv.indexOf('--live-port');
const LIVE_PORT =
	liveIdx !== -1 && process.argv[liveIdx + 1] ? Number(process.argv[liveIdx + 1]) : 4298;

function readJsonSafe(p) {
	try {
		return JSON.parse(fs.readFileSync(p, 'utf8'));
	} catch {
		return null;
	}
}

function copySources(srcDir, dstDir) {
	for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
		if (
			entry.name === 'renders' ||
			entry.name === 'verdict.json' ||
			entry.name === 'meta.json' ||
			entry.name === '.DS_Store' ||
			entry.name === 'node_modules'
		) {
			continue;
		}
		const src = path.join(srcDir, entry.name);
		const dst = path.join(dstDir, entry.name);
		if (entry.isDirectory()) {
			fs.mkdirSync(dst, { recursive: true });
			copySources(src, dst);
		} else if (entry.isFile()) {
			// Write in-place so existing inodes emit a clean update; copy ALL asset types (.wasm, .wgsl, .hdr, .mp4, .wav, .bin, etc.)
			fs.writeFileSync(dst, fs.readFileSync(src));
		}
	}
}

function mountLiveScene(sceneDir) {
	if (!isAllowedScenePath(sceneDir) || !fs.existsSync(sceneDir)) {
		throw new Error('Invalid scene path');
	}
	const sveltekitSub = path.join(sceneDir, 'sveltekit');
	const srcRoot = fs.existsSync(path.join(sveltekitSub, 'CandidateScene.svelte'))
		? sveltekitSub
		: sceneDir;
	// Validate BEFORE touching LIVE_CANDIDATE_DIR so invalid/non-Svelte folders never wipe the live mount
	if (!fs.existsSync(path.join(srcRoot, 'CandidateScene.svelte'))) {
		throw new Error(`Missing CandidateScene.svelte in ${srcRoot}`);
	}
	fs.mkdirSync(LIVE_CANDIDATE_DIR, { recursive: true });
	// Clear stale children in-place without deleting LIVE_CANDIDATE_DIR itself (preserves macOS fs.watch inode)
	for (const entry of fs.readdirSync(LIVE_CANDIDATE_DIR, { withFileTypes: true })) {
		if (entry.name === 'CandidateScene.svelte') continue;
		fs.rmSync(path.join(LIVE_CANDIDATE_DIR, entry.name), { recursive: true, force: true });
	}
	copySources(srcRoot, LIVE_CANDIDATE_DIR);
}

function scanScene(sceneDir, bucket) {
	const meta = readJsonSafe(path.join(sceneDir, 'meta.json')) || {};
	const verdict = readJsonSafe(path.join(sceneDir, 'verdict.json')) || {};
	const rendersDir = path.join(sceneDir, 'renders');
	const nativeDir = path.join(sceneDir, 'native');
	const hasNative = fs.existsSync(nativeDir) && fs.statSync(nativeDir).isDirectory();
	return {
		key: Buffer.from(sceneDir).toString('base64url'),
		folder: path.basename(sceneDir),
		path: sceneDir,
		bucket,
		id: meta.id || path.basename(sceneDir),
		department: meta.department || verdict.department || 'unknown',
		tier: meta.tier || verdict.tier || '',
		visual_world: meta.visual_world || verdict.visual_world || '',
		teacher_model: meta.teacher_model || verdict.teacher_model || '',
		brand: meta.brand || '',
		requires_webgl: Boolean(meta.requires_webgl ?? verdict.requires_webgl),
		pass: Boolean(verdict.pass),
		human_approved: Boolean(verdict.human_approved || bucket === 'approved'),
		hasNative,
		nativeEntry: meta.native_entry || 'index.html',
		hasDesktop: fs.existsSync(path.join(rendersDir, 'enterprise_desktop_1440x900_t1500.png')),
		hasMobile: fs.existsSync(path.join(rendersDir, 'mobile_390x844_t600.png'))
	};
}

function listAllScenes() {
	const out = [];
	for (const [bucket, base] of [
		['ports', PORTS_DIR],
		['ready_for_review', READY_DIR],
		['approved', APPROVED_DIR],
		['rejected', REJECTED_DIR]
	]) {
		if (!fs.existsSync(base)) continue;
		for (const e of fs.readdirSync(base, { withFileTypes: true })) {
			if (e.isDirectory()) out.push(scanScene(path.join(base, e.name), bucket));
		}
	}
	if (fs.existsSync(INBOX_DIR)) {
		for (const dept of fs.readdirSync(INBOX_DIR, { withFileTypes: true })) {
			if (!dept.isDirectory() || dept.name.startsWith('_')) continue;
			const deptPath = path.join(INBOX_DIR, dept.name);
			for (const s of fs.readdirSync(deptPath, { withFileTypes: true })) {
				if (s.isDirectory()) out.push(scanScene(path.join(deptPath, s.name), 'inbox'));
			}
		}
	}
	if (fs.existsSync(DOCTORING_DIR)) {
		for (const sub of fs.readdirSync(DOCTORING_DIR, { withFileTypes: true })) {
			if (!sub.isDirectory() || sub.name.startsWith('.') || sub.name.startsWith('_')) continue;
			const subPath = path.join(DOCTORING_DIR, sub.name);
			for (const e of fs.readdirSync(subPath, { withFileTypes: true })) {
				if (!e.isDirectory() || e.name.startsWith('.') || e.name.startsWith('_')) continue;
				const ep = path.join(subPath, e.name);
				if (fs.existsSync(path.join(ep, 'CandidateScene.svelte')) || fs.existsSync(path.join(ep, 'meta.json'))) {
					out.push(scanScene(ep, 'doctoring'));
				} else {
					for (const nested of fs.readdirSync(ep, { withFileTypes: true })) {
						if (!nested.isDirectory() || nested.name.startsWith('.') || nested.name.startsWith('_')) continue;
						const np = path.join(ep, nested.name);
						if (fs.existsSync(path.join(np, 'CandidateScene.svelte')) || fs.existsSync(path.join(np, 'meta.json'))) {
							out.push(scanScene(np, 'doctoring'));
						}
					}
				}
			}
		}
	}
	return out.sort((a, b) => a.id.localeCompare(b.id));
}

function isAllowedScenePath(p) {
	const resolved = path.resolve(p);
	return (
		resolved.startsWith(PORTS_DIR + path.sep) ||
		resolved.startsWith(READY_DIR + path.sep) ||
		resolved.startsWith(APPROVED_DIR + path.sep) ||
		resolved.startsWith(REJECTED_DIR + path.sep) ||
		resolved.startsWith(DOCTORING_DIR + path.sep) ||
		resolved.startsWith(INBOX_DIR + path.sep)
	);
}

function moveScene(scenePath, action) {
	if (!isAllowedScenePath(scenePath) || !fs.existsSync(scenePath)) {
		throw new Error('Invalid scene path');
	}
	const folder = path.basename(scenePath);
	const verdictPath = path.join(scenePath, 'verdict.json');
	const verdict = readJsonSafe(verdictPath) || {};

	if (action === 'approve') {
		verdict.human_approved = true;
		verdict.human_reviewed_at_utc = new Date().toISOString();
		fs.writeFileSync(verdictPath, JSON.stringify(verdict, null, 2) + '\n', 'utf8');
		if (
			scenePath.startsWith(READY_DIR + path.sep) ||
			scenePath.startsWith(PORTS_DIR + path.sep)
		) {
			const dst = path.join(APPROVED_DIR, folder);
			fs.renameSync(scenePath, dst);
			return { status: 'approved', path: dst };
		}
		return { status: 'approved', path: scenePath };
	}

	if (action === 'reject') {
		verdict.human_approved = false;
		verdict.human_reviewed_at_utc = new Date().toISOString();
		fs.writeFileSync(verdictPath, JSON.stringify(verdict, null, 2) + '\n', 'utf8');
		const dst = path.join(REJECTED_DIR, `${Date.now()}_${folder}`);
		fs.renameSync(scenePath, dst);
		return { status: 'rejected', path: dst };
	}

	throw new Error('Unknown action');
}

let viteProc = null;

function startViteLiveServer() {
	viteProc = spawn(
		'vp',
		['dev', '--host', '127.0.0.1', '--port', String(LIVE_PORT), '--strictPort', '--bypass-lock'],
		{
			cwd: LIVE_HARNESS_DIR,
			stdio: 'ignore',
			env: {
				...process.env,
				PATH: `${process.env.HOME}/.local/share/vite-plus/bin:${process.env.PATH}`
			}
		}
	);
}

const shutdown = () => {
	viteProc?.kill('SIGTERM');
	process.exit(0);
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

const HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Sakae-Anime Live Interactive Review</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #0a0b0e; color: #f2f3f5; }
  header { position: sticky; top: 0; z-index: 20; background: #12141a; border-bottom: 1px solid #262936; padding: 12px 18px; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between; }
  h1 { margin: 0; font-size: 15px; letter-spacing: 0.05em; text-transform: uppercase; }
  .controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
  select, input { background: #191c25; color: #f2f3f5; border: 1px solid #2f3445; border-radius: 6px; padding: 7px 10px; font-size: 13px; }
  .stats { font-size: 12px; color: #9ea6bd; margin-top: 2px; }
  main { padding: 18px; display: grid; grid-template-columns: repeat(auto-fill, minmax(380px, 1fr)); gap: 14px; }
  .card { background: #14161e; border: 1px solid #262a38; border-radius: 10px; overflow: hidden; display: flex; flex-direction: column; }
  .card-head { padding: 10px 14px; display: flex; flex-wrap: wrap; gap: 6px; align-items: center; justify-content: space-between; border-bottom: 1px solid #222634; }
  .meta { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; font-size: 12px; }
  .badge { padding: 2px 7px; border-radius: 999px; font-size: 10px; font-weight: 600; background: #222634; color: #c9d1e4; }
  .badge.pass { background: #133524; color: #6ef0a8; }
  .badge.fail { background: #3b171b; color: #ff808b; }
  .badge.approved { background: #193152; color: #7cc0ff; }
  .thumb { position: relative; cursor: pointer; background: #090a0d; aspect-ratio: 16 / 10; overflow: hidden; }
  .thumb img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .25s ease; }
  .thumb:hover img { transform: scale(1.02); }
  .play-pill { position: absolute; inset: auto 12px 12px auto; background: rgba(15, 23, 42, 0.88); border: 1px solid rgba(255,255,255,0.22); color: #fff; padding: 7px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; }
  .card-foot { padding: 10px 14px; display: flex; gap: 8px; justify-content: space-between; align-items: center; }
  button { cursor: pointer; border: 0; border-radius: 6px; padding: 7px 12px; font-size: 12px; font-weight: 600; }
  .btn-play { background: #2563eb; color: #fff; }
  .btn-play:hover { background: #3b82f6; }
  .btn-approve { background: #1d7a4c; color: #fff; }
  .btn-approve:hover { background: #23945c; }
  .btn-reject { background: #8f242c; color: #fff; }
  .btn-reject:hover { background: #b32d37; }
  .btn-ghost { background: #262b3b; color: #dfe4f2; }
  .btn-ghost.active { background: #3b82f6; color: #fff; }

  /* Fullscreen Live Interactive Player Modal */
  #modal { position: fixed; inset: 0; z-index: 100; background: #07080b; display: none; flex-direction: column; }
  #modal.open { display: flex; }
  .modal-bar { background: #12141a; border-bottom: 1px solid #262936; padding: 10px 16px; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between; }
  .modal-stage { flex: 1; overflow: auto; display: flex; gap: 14px; justify-content: center; align-items: flex-start; padding: 12px; background: #050608; }
  .frame-wrap { display: flex; flex-direction: column; gap: 6px; align-items: stretch; }
  .frame-wrap.hidden { display: none; }
  .frame-label { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #93c5fd; padding: 2px 6px; }
  .frame-label.native { color: #fcd34d; }
  #liveFrame, #nativeFrame { border: 1px solid #2c3142; border-radius: 8px; background: #000; box-shadow: 0 20px 60px rgba(0,0,0,0.6); }
</style>
</head>
<body>
<header>
  <div>
    <h1>Sakae-Anime Live Interactive Review</h1>
    <div class="stats" id="stats">Loading...</div>
  </div>
  <div class="controls">
    <select id="bucketFilter">
      <option value="ports">ports (Native + SvelteKit)</option>
      <option value="approved">approved</option>
      <option value="doctoring">doctoring (agent-created)</option>
      <option value="ready_for_review">ready_for_review</option>
      <option value="rejected">rejected</option>
      <option value="all">all</option>
    </select>
    <select id="deptFilter"><option value="">All departments</option></select>
    <input id="search" placeholder="Filter ID / brand / world..." />
  </div>
</header>
<main id="grid"></main>

<div id="modal">
  <div class="modal-bar">
    <div class="meta" id="modalMeta"></div>
    <div class="controls">
      <span id="viewModeGroup" style="display:none;gap:4px;">
        <button class="btn-ghost" data-vm="side" onclick="setViewMode('side',this)">Side-by-Side</button>
        <button class="btn-ghost active" data-vm="sveltekit" onclick="setViewMode('sveltekit',this)">SvelteKit</button>
        <button class="btn-ghost" data-vm="native" onclick="setViewMode('native',this)">Native</button>
      </span>
      <button class="btn-ghost active" data-vp="1440x900" onclick="setVp(1440,900,this)">1440×900</button>
      <button class="btn-ghost" data-vp="768x1024" onclick="setVp(768,1024,this)">768×1024</button>
      <button class="btn-ghost" data-vp="390x844" onclick="setVp(390,844,this)">390×844</button>
      <button class="btn-ghost" data-vp="full" onclick="setVp(0,0,this)">Full Fit</button>
      <a id="newTabLink" href="http://127.0.0.1:${LIVE_PORT}/" target="_blank" style="color:#93c5fd;font-size:12px;text-decoration:none;padding:0 6px;">New Tab ↗</a>
      <button class="btn-ghost" onclick="reloadLive()">↻ Reload</button>
      <button class="btn-ghost" onclick="stepScene(-1)">← Prev</button>
      <button class="btn-ghost" onclick="stepScene(1)">Next →</button>
      <button class="btn-approve" onclick="modalAct('approve')">Approve & Next</button>
      <button class="btn-reject" onclick="modalAct('reject')">Reject & Next</button>
      <button class="btn-ghost" onclick="closeModal()">✕ Close</button>
    </div>
  </div>
  <div class="modal-stage">
    <div id="nativeWrap" class="frame-wrap hidden">
      <div class="frame-label native">Native Original</div>
      <iframe id="nativeFrame" style="width:1440px;height:900px;" allow="autoplay; fullscreen"></iframe>
    </div>
    <div id="liveWrap" class="frame-wrap">
      <div class="frame-label" id="liveLabel" style="display:none;">Svelte 5 / SvelteKit Port</div>
      <iframe id="liveFrame" style="width:1440px;height:900px;" allow="autoplay; fullscreen"></iframe>
    </div>
  </div>
</div>

<script>
const LIVE_URL = 'http://127.0.0.1:${LIVE_PORT}/';
let scenes = [];
let filtered = [];
let activeIdx = -1;
let viewMode = 'sveltekit';

const bucketEl = document.getElementById('bucketFilter');
const deptEl = document.getElementById('deptFilter');
const searchEl = document.getElementById('search');
const gridEl = document.getElementById('grid');
const statsEl = document.getElementById('stats');
const modalEl = document.getElementById('modal');
const modalMetaEl = document.getElementById('modalMeta');
const liveFrame = document.getElementById('liveFrame');
const nativeFrame = document.getElementById('nativeFrame');
const liveWrap = document.getElementById('liveWrap');
const nativeWrap = document.getElementById('nativeWrap');
const liveLabel = document.getElementById('liveLabel');
const viewModeGroup = document.getElementById('viewModeGroup');

async function load() {
  const res = await fetch('/api/scenes');
  scenes = await res.json();
  if (!window.__initBucketDone) {
    window.__initBucketDone = true;
    bucketEl.value = 'ports';
  }
  const depts = [...new Set(scenes.map(s => s.department))].sort();
  const curDept = deptEl.value;
  deptEl.innerHTML = '<option value="">All departments</option>' + depts.map(d => '<option value="' + d + '">' + d + '</option>').join('');
  deptEl.value = curDept;
  render();
}

function render() {
  const b = bucketEl.value;
  const d = deptEl.value;
  const q = searchEl.value.trim().toLowerCase();
  filtered = scenes.filter(s => {
    const cleanName = (s.folder || '').replace(/^\\d{12,}_/, '');
    const isRepoPort = s.bucket === 'ports' || s.hasNative || cleanName.includes('codrops_lookbook');
    const isSynth = /^(DISTILL|GAP|SFT)/.test(cleanName);
    const isDrop = /fd27b|fmc/.test(cleanName);
    const bucketOk =
      b === 'all' ? true :
      b === 'agent_all' ? !isRepoPort :
      b === 'synth_only' ? (!isRepoPort && isSynth) :
      b === 'drops_only' ? (!isRepoPort && isDrop) :
      s.bucket === b;
    return bucketOk &&
      (!d || s.department === d) &&
      (!q || (s.id + ' ' + s.brand + ' ' + s.visual_world + ' ' + s.teacher_model + ' ' + s.folder).toLowerCase().includes(q));
  });
  const cPorts = scenes.filter(s => s.bucket === 'ports').length;
  const cReady = scenes.filter(s => s.bucket === 'ready_for_review').length;
  const cInbox = scenes.filter(s => s.bucket === 'inbox').length;
  const cApp = scenes.filter(s => s.bucket === 'approved').length;
  const cRej = scenes.filter(s => s.bucket === 'rejected').length;
  statsEl.textContent = \`Showing \${filtered.length} | agent-created: \${cReady + cInbox + cApp + cRej} (ready: \${cReady}, approved: \${cApp}, inbox: \${cInbox}, rejected: \${cRej}) | ports: \${cPorts}\`;
  gridEl.innerHTML = filtered.map((s, idx) => \`
    <article class="card">
      <div class="card-head">
        <div class="meta">
          <strong>\${s.id}</strong>
          <span class="badge \${s.pass ? 'pass' : 'fail'}">\${s.pass ? 'PASS' : 'FAIL'}</span>
          \${s.human_approved ? '<span class="badge approved">APPROVED</span>' : ''}
          <span class="badge">\${s.department}</span>
          \${s.visual_world ? '<span class="badge">' + s.visual_world + '</span>' : ''}
        </div>
      </div>
      <div class="thumb" onclick="openLive(\${idx})">
        \${s.hasDesktop ? '<img loading="lazy" src="/api/render/' + s.key + '/desktop" />' : '<div style="padding:24px;color:#888">Click to Play Live</div>'}
        <span class="play-pill">▶ Play Live Interactive</span>
      </div>
      <div class="card-foot">
        <button class="btn-play" onclick="openLive(\${idx})">▶ Play Live</button>
        <div style="display:flex;gap:6px;">
          <button class="btn-approve" onclick="quickAct('\${s.key}', 'approve')">Approve</button>
          <button class="btn-reject" onclick="quickAct('\${s.key}', 'reject')">Reject</button>
        </div>
      </div>
    </article>
  \`).join('');
}

async function openLive(idx) {
  if (idx < 0 || idx >= filtered.length) return;
  activeIdx = idx;
  const s = filtered[idx];
  modalMetaEl.innerHTML = \`<strong>\${s.id}</strong> <span class="badge">\${s.department}</span> <span class="badge">\${s.visual_world || ''}</span> <span class="badge">\${s.brand || ''}</span> \${s.hasNative ? '<span class="badge pass">NATIVE + SVELTEKIT</span>' : ''} <span class="badge">\${idx + 1} / \${filtered.length}</span>\`;
  modalEl.classList.add('open');
  liveFrame.src = 'about:blank';
  nativeFrame.src = 'about:blank';
  viewModeGroup.style.display = s.hasNative ? 'inline-flex' : 'none';
  setViewMode(s.hasNative ? 'side' : 'sveltekit');
  if (s.hasNative) {
    nativeFrame.src = '/native/' + s.key + '/' + s.nativeEntry;
  }
  const r = await fetch('/api/live', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ key: s.key })
  });
  if (!r.ok) {
    alert('Failed to mount scene: ' + await r.text());
    return;
  }
  liveFrame.src = LIVE_URL + '?scene=' + encodeURIComponent(s.id) + '&t=' + Date.now();
}

async function reloadLive() {
  if (activeIdx < 0 || activeIdx >= filtered.length) return;
  const s = filtered[activeIdx];
  liveFrame.src = 'about:blank';
  const r = await fetch('/api/live', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ key: s.key })
  });
  if (!r.ok) {
    alert('Failed to reload scene: ' + await r.text());
    return;
  }
  liveFrame.src = LIVE_URL + '?scene=' + encodeURIComponent(s.id) + '&t=' + Date.now();
  if (s.hasNative) {
    nativeFrame.src = '/native/' + s.key + '/' + s.nativeEntry + '?t=' + Date.now();
  }
}

function setViewMode(mode, btn) {
  viewMode = mode;
  document.querySelectorAll('[data-vm]').forEach(b => b.classList.toggle('active', b.dataset.vm === mode));
  if (mode === 'side') {
    nativeWrap.classList.remove('hidden');
    liveWrap.classList.remove('hidden');
    liveLabel.style.display = 'block';
    nativeFrame.style.width = '700px';
    nativeFrame.style.height = '820px';
    liveFrame.style.width = '700px';
    liveFrame.style.height = '820px';
  } else if (mode === 'native') {
    nativeWrap.classList.remove('hidden');
    liveWrap.classList.add('hidden');
    liveLabel.style.display = 'none';
    nativeFrame.style.width = '1440px';
    nativeFrame.style.height = '900px';
  } else {
    nativeWrap.classList.add('hidden');
    liveWrap.classList.remove('hidden');
    liveLabel.style.display = 'none';
    liveFrame.style.width = '1440px';
    liveFrame.style.height = '900px';
  }
}

function setVp(w, h, btn) {
  document.querySelectorAll('[data-vp]').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const frames = viewMode === 'side' ? [nativeFrame, liveFrame] : (viewMode === 'native' ? [nativeFrame] : [liveFrame]);
  for (const f of frames) {
    if (w === 0) {
      f.style.width = viewMode === 'side' ? '48vw' : '100%';
      f.style.height = '82vh';
    } else {
      f.style.width = (viewMode === 'side' ? Math.min(w, 700) : w) + 'px';
      f.style.height = h + 'px';
    }
  }
}

function stepScene(delta) {
  const next = activeIdx + delta;
  if (next >= 0 && next < filtered.length) openLive(next);
}

async function modalAct(action) {
  if (activeIdx < 0 || activeIdx >= filtered.length) return;
  const s = filtered[activeIdx];
  await fetch('/api/action', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ key: s.key, action })
  });
  await load();
  if (activeIdx < filtered.length) {
    openLive(activeIdx);
  } else if (filtered.length > 0) {
    openLive(filtered.length - 1);
  } else {
    closeModal();
  }
}

async function quickAct(key, action) {
  await fetch('/api/action', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ key, action })
  });
  await load();
}

function closeModal() {
  modalEl.classList.remove('open');
  liveFrame.src = 'about:blank';
  nativeFrame.src = 'about:blank';
}

document.addEventListener('keydown', (e) => {
  if (!modalEl.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
});

bucketEl.onchange = render;
deptEl.onchange = render;
searchEl.oninput = render;
load();
</script>
</body>
</html>`;

const server = http.createServer((req, res) => {
	const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
	if (url.pathname === '/favicon.ico') {
		res.writeHead(204);
		return res.end();
	}
	if (url.pathname === '/') {
		res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
		return res.end(HTML);
	}
	if (url.pathname === '/api/scenes') {
		res.writeHead(200, { 'Content-Type': 'application/json' });
		return res.end(JSON.stringify(listAllScenes()));
	}
	if (url.pathname.startsWith('/native/')) {
		const rest = url.pathname.slice('/native/'.length);
		const slashIdx = rest.indexOf('/');
		const key = slashIdx === -1 ? rest : rest.slice(0, slashIdx);
		const relPath = slashIdx === -1 ? 'index.html' : decodeURIComponent(rest.slice(slashIdx + 1) || 'index.html');
		const scenePath = Buffer.from(key, 'base64url').toString('utf8');
		if (!isAllowedScenePath(scenePath)) {
			res.writeHead(403);
			return res.end('Forbidden');
		}
		const nativeRoot = path.resolve(scenePath, 'native');
		let filePath = path.resolve(nativeRoot, relPath);
		if (!filePath.startsWith(nativeRoot + path.sep) && filePath !== nativeRoot) {
			res.writeHead(403);
			return res.end('Forbidden');
		}
		if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
			filePath = path.join(filePath, 'index.html');
		}
		if (!fs.existsSync(filePath)) {
			res.writeHead(404);
			return res.end('Not found');
		}
		const ext = path.extname(filePath).toLowerCase();
		res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
		return fs.createReadStream(filePath).pipe(res);
	}
	if (url.pathname.startsWith('/api/render/')) {
		const parts = url.pathname.split('/');
		const key = parts[3];
		const kind = parts[4];
		const scenePath = Buffer.from(key, 'base64url').toString('utf8');
		if (!isAllowedScenePath(scenePath)) {
			res.writeHead(403);
			return res.end('Forbidden');
		}
		const fname =
			kind === 'mobile'
				? 'mobile_390x844_t600.png'
				: 'enterprise_desktop_1440x900_t1500.png';
		const imgPath = path.join(scenePath, 'renders', fname);
		if (!fs.existsSync(imgPath)) {
			res.writeHead(404);
			return res.end('Not found');
		}
		res.writeHead(200, { 'Content-Type': 'image/png' });
		return fs.createReadStream(imgPath).pipe(res);
	}
	if (url.pathname === '/api/live' && req.method === 'POST') {
		let body = '';
		req.on('data', (chunk) => (body += chunk));
		req.on('end', async () => {
			try {
				const { key } = JSON.parse(body);
				const scenePath = Buffer.from(key, 'base64url').toString('utf8');
				mountLiveScene(scenePath);
				// Atomically invalidate Vite+'s entire module graph so zero stale JS/CSS/shaders survive scene swaps
				try {
					await fetch(`http://127.0.0.1:${LIVE_PORT}/__invalidate_candidate`, { method: 'POST' });
				} catch {}
				const probeUrl = `http://127.0.0.1:${LIVE_PORT}/src/lib/candidate/CandidateScene.svelte`;
				for (let attempt = 0; attempt < 25; attempt++) {
					try {
						const r = await fetch(probeUrl);
						if (r.ok) break;
					} catch {}
					await new Promise((r) => setTimeout(r, 150));
				}
				// Also warm root HTML so SvelteKit client entry + deps are settled
				try {
					await fetch(`http://127.0.0.1:${LIVE_PORT}/`);
				} catch {}
				res.writeHead(200, { 'Content-Type': 'application/json' });
				res.end(JSON.stringify({ ok: true, liveUrl: `http://127.0.0.1:${LIVE_PORT}/` }));
			} catch (err) {
				res.writeHead(400, { 'Content-Type': 'application/json' });
				res.end(JSON.stringify({ error: String(err) }));
			}
		});
		return;
	}
	if (url.pathname === '/api/action' && req.method === 'POST') {
		let body = '';
		req.on('data', (chunk) => (body += chunk));
		req.on('end', () => {
			try {
				const { key, action } = JSON.parse(body);
				const scenePath = Buffer.from(key, 'base64url').toString('utf8');
				const result = moveScene(scenePath, action);
				res.writeHead(200, { 'Content-Type': 'application/json' });
				res.end(JSON.stringify(result));
			} catch (err) {
				res.writeHead(400, { 'Content-Type': 'application/json' });
				res.end(JSON.stringify({ error: String(err) }));
			}
		});
		return;
	}
	res.writeHead(404);
	res.end('Not found');
});

server.listen(PORT, '127.0.0.1', () => {
	startViteLiveServer();
	console.log(`Sakae-Anime Live Interactive Review Gallery -> http://127.0.0.1:${PORT}`);
	console.log(`Isolated Live Vite+ Player                  -> http://127.0.0.1:${LIVE_PORT}`);
});
