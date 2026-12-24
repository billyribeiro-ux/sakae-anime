#!/usr/bin/env node
/**
 * Live Reference Auditor — Preview all newly downloaded repos & every variation LIVE
 * before porting them. Saves Keep/Skip decisions to AUDITED_PICKS.json.
 *
 * Usage:
 *   node /Users/billyribeiro/model-data-bank/projects/sakae-anime/scripts/ref_auditor.mjs --port 4599
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execSync } from 'node:child_process';

const REFS_ROOT = '/Users/billyribeiro/sakae-anime-corpus/references';
const PICKS_FILE = path.join(REFS_ROOT, 'AUDITED_PICKS.json');
const catIdx = process.argv.indexOf('--cat');
const CATEGORIES = catIdx !== -1 && process.argv[catIdx + 1]
	? process.argv[catIdx + 1].split(',')
	: [
		'wave3_obys_awwwards_codrops',
		'codrops_guest_and_diamonds_2025_2026',
		'codrops_2023_2026'
	];

const portIdx = process.argv.indexOf('--port');
const PORT = portIdx !== -1 ? Number(process.argv[portIdx + 1]) : 4599;
const DEV_PORT = PORT - 1; // 4598 for on-demand bundler previews

const MIME = {
	'.html': 'text/html; charset=utf-8',
	'.htm': 'text/html; charset=utf-8',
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
	'.mp4': 'video/mp4',
	'.webm': 'video/webm',
	'.woff': 'font/woff',
	'.woff2': 'font/woff2',
	'.ttf': 'font/ttf',
	'.otf': 'font/otf',
	'.glsl': 'text/plain; charset=utf-8',
	'.wgsl': 'text/plain; charset=utf-8',
	'.vert': 'text/plain; charset=utf-8',
	'.frag': 'text/plain; charset=utf-8',
	'.glb': 'model/gltf-binary',
	'.gltf': 'model/gltf+json',
	'.hdr': 'application/octet-stream',
	'.wasm': 'application/wasm',
	'.ico': 'image/x-icon'
};

function loadPicks() {
	try {
		return JSON.parse(fs.readFileSync(PICKS_FILE, 'utf8'));
	} catch {
		return {};
	}
}

function savePicks(picks) {
	fs.writeFileSync(PICKS_FILE, JSON.stringify(picks, null, 2));
}

function extractDemoUrl(repoDir) {
	for (const fn of ['README.md', 'readme.md', 'package.json']) {
		const fp = path.join(repoDir, fn);
		if (!fs.existsSync(fp)) continue;
		const txt = fs.readFileSync(fp, 'utf8');
		const m =
			txt.match(/https?:\/\/tympanus\.net\/(?:Demos|Development)\/[^\s)"'<>]+/i) ||
			txt.match(/https?:\/\/[a-z0-9-]+\.(?:vercel\.app|netlify\.app|github\.io|pages\.dev)[^\s)"'<>]*/i);
		if (m) return m[0];
	}
	return null;
}

function scanRepos() {
	const picks = loadPicks();
	const items = [];
	for (const cat of CATEGORIES) {
		const cp = path.join(REFS_ROOT, cat);
		if (!fs.existsSync(cp)) continue;
		for (const name of fs.readdirSync(cp).sort()) {
			const rp = path.join(cp, name);
			if (!fs.statSync(rp).isDirectory()) continue;

			const rootHtmls = fs
				.readdirSync(rp)
				.filter((f) => f.endsWith('.html') && fs.statSync(path.join(rp, f)).isFile())
				.sort();
			const srcDir = path.join(rp, 'src');
			const srcHtmls =
				fs.existsSync(srcDir) && fs.statSync(srcDir).isDirectory()
					? fs
							.readdirSync(srcDir)
							.filter((f) => f.endsWith('.html') && fs.statSync(path.join(srcDir, f)).isFile())
							.map((f) => `src/${f}`)
							.sort()
					: [];

			let bundler = null;
			let devCmd = null;
			const pkgPath = path.join(rp, 'package.json');
			if (fs.existsSync(pkgPath)) {
				try {
					const pj = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
					const deps = { ...(pj.dependencies || {}), ...(pj.devDependencies || {}) };
					for (const b of ['vite', 'next', 'nuxt', 'astro', 'parcel', 'parcel-bundler', 'webpack', 'react-scripts']) {
						if (deps[b]) {
							bundler = b;
							break;
						}
					}
					if (pj.scripts?.dev) devCmd = 'dev';
					else if (pj.scripts?.start) devCmd = 'start';
				} catch {}
			}

			const subHtmls = [];
			for (const sub of ['example', 'examples', 'docs', 'demo', 'demos']) {
				const sd = path.join(rp, sub);
				if (!fs.existsSync(sd) || !fs.statSync(sd).isDirectory()) continue;
				for (const ent of fs.readdirSync(sd).sort()) {
					const ep = path.join(sd, ent);
					if (fs.statSync(ep).isDirectory() && fs.existsSync(path.join(ep, 'index.html'))) {
						subHtmls.push(`${sub}/${ent}/index.html`);
					} else if (ent.endsWith('.html') && fs.statSync(ep).isFile()) {
						subHtmls.push(`${sub}/${ent}`);
					}
				}
			}

			const isInstantStatic = (rootHtmls.length > 0 && !bundler) || (subHtmls.length > 0 && !bundler);
			const variations = isInstantStatic ? (rootHtmls.length ? rootHtmls : subHtmls) : [...rootHtmls, ...srcHtmls, ...subHtmls];
			const id = `${cat}/${name}`;
			items.push({
				id,
				category: cat,
				name,
				path: rp,
				key: Buffer.from(rp).toString('base64url'),
				mode: isInstantStatic ? 'static' : 'bundler',
				bundler,
				devCmd,
				variations: variations.length ? variations : ['index.html'],
				demoUrl: extractDemoUrl(rp),
				githubUrl: name.includes('__') ? `https://github.com/${name.replace('__', '/')}` : null,
				status: picks[id] || 'pending'
			});
		}
	}
	return items;
}

// Single on-demand dev server for bundler repos on DEV_PORT
let activeDevProc = null;
let activeDevRepo = null;

function stopDevProc() {
	if (activeDevProc) {
		try {
			if (activeDevProc.pid && activeDevProc.pid !== process.pid) {
				process.kill(-activeDevProc.pid, 'SIGTERM');
			}
		} catch {
			try {
				activeDevProc.kill('SIGTERM');
			} catch {}
		}
		activeDevProc = null;
		activeDevRepo = null;
	}
	try {
		const pids = execSync(`lsof -ti :${DEV_PORT} 2>/dev/null || true`, { encoding: 'utf8' })
			.split(/\s+/)
			.map((x) => Number(x.trim()))
			.filter((n) => Number.isFinite(n) && n > 0 && n !== process.pid);
		for (const pid of pids) {
			try {
				process.kill(pid, 'SIGKILL');
			} catch {}
		}
	} catch {}
}

async function waitForPort(port, timeoutMs = 45000) {
	const start = Date.now();
	while (Date.now() - start < timeoutMs) {
		try {
			const res = await fetch(`http://127.0.0.1:${port}/`);
			if (res.status < 500) return true;
		} catch {}
		await new Promise((r) => setTimeout(r, 400));
	}
	return false;
}

const VP_BIN = '/Users/billyribeiro/.local/share/vite-plus/bin/vp';
const VP_ENV = {
	...process.env,
	PATH: `/Users/billyribeiro/.local/share/vite-plus/bin:${process.env.PATH || ''}`,
	PORT: String(DEV_PORT),
	HOST: '127.0.0.1',
	BROWSER: 'none'
};

async function launchBundlerPreview(repoPath, bundler, devCmd) {
	if (activeDevRepo === repoPath && activeDevProc) {
		const ok = await waitForPort(DEV_PORT, 3000);
		if (ok) return { ok: true, url: `http://127.0.0.1:${DEV_PORT}/` };
	}
	stopDevProc();

	// Install node_modules if missing (using Vite+ `vp i`)
	if (!fs.existsSync(path.join(repoPath, 'node_modules'))) {
		await new Promise((resolve, reject) => {
			const inst = spawn(VP_BIN, ['i'], {
				cwd: repoPath,
				stdio: 'ignore',
				env: VP_ENV
			});
			inst.on('error', reject);
			inst.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`vp i exited ${code}`))));
		});
	}

	// Detect monorepo showcase subfolder (apps/www, docs, examples/uikit) when root has no direct vite/next/astro/nuxt bundler
	let runDir = repoPath;
	let runBundler = bundler;
	let runDevCmd = devCmd;
	if (!runBundler || runBundler === 'none' || !runDevCmd) {
		for (const sub of ['apps/www', 'apps/web', 'docs', 'examples/uikit', 'examples/card']) {
			const sp = path.join(repoPath, sub, 'package.json');
			if (!fs.existsSync(sp)) continue;
			try {
				const spj = JSON.parse(fs.readFileSync(sp, 'utf8'));
				const sdeps = { ...(spj.dependencies || {}), ...(spj.devDependencies || {}) };
				const sb = ['next', 'vite', 'astro', 'nuxt'].find((k) => sdeps[k]);
				if (sb && (spj.scripts?.dev || spj.scripts?.start)) {
					runDir = path.join(repoPath, sub);
					runBundler = sb;
					runDevCmd = spj.scripts?.dev ? 'dev' : 'start';
					break;
				}
			} catch {}
		}
	}

	let args;
	if (runBundler === 'vite') {
		args = ['run', runDevCmd || 'dev', '--host', '127.0.0.1', '--port', String(DEV_PORT), '--strictPort'];
	} else if (runBundler === 'next') {
		args = ['run', runDevCmd || 'dev', '-H', '127.0.0.1', '-p', String(DEV_PORT)];
	} else if (runBundler === 'astro') {
		args = ['run', runDevCmd || 'dev', '--host', '127.0.0.1', '--port', String(DEV_PORT)];
	} else if (runBundler === 'nuxt') {
		args = ['run', runDevCmd || 'dev', '--host', '127.0.0.1', '--port', String(DEV_PORT)];
	} else if (runBundler === 'parcel' || runBundler === 'parcel-bundler') {
		args = ['exec', 'parcel', 'src/index.html', '--port', String(DEV_PORT)];
	} else {
		args = ['run', runDevCmd || 'dev'];
	}

	const proc = spawn(VP_BIN, args, {
		cwd: runDir,
		detached: true,
		stdio: 'ignore',
		env: VP_ENV
	});
	proc.on('error', () => {});
	activeDevProc = proc;
	activeDevRepo = repoPath;

	const ready = await waitForPort(DEV_PORT, 45000);
	if (!ready) {
		stopDevProc();
		return { ok: false, error: `Dev server did not start on :${DEV_PORT} within 45s` };
	}
	return { ok: true, url: `http://127.0.0.1:${DEV_PORT}/` };
}

function readBody(req) {
	return new Promise((resolve) => {
		let data = '';
		req.on('data', (c) => (data += c));
		req.on('end', () => {
			try {
				resolve(JSON.parse(data || '{}'));
			} catch {
				resolve({});
			}
		});
	});
}

const HTML_UI = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Reference Animation Auditor (:4599)</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>" />
<style>
  * { box-sizing: border-box; }
  body { margin: 0; background: #0b0d11; color: #e8ecf2; font: 13px/1.45 -apple-system, BlinkMacSystemFont, 'Inter', sans-serif; }
  header { position: sticky; top: 0; z-index: 20; background: #11151d; border-bottom: 1px solid #232a37; padding: 12px 18px; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
  h1 { margin: 0; font-size: 15px; font-weight: 600; margin-right: 12px; }
  select, input { background: #181e2a; color: #e8ecf2; border: 1px solid #2c3547; border-radius: 6px; padding: 6px 10px; font-size: 12px; }
  .stats { margin-left: auto; color: #9aa7bd; font-size: 12px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 12px; padding: 16px 18px; }
  .card { background: #131822; border: 1px solid #232a37; border-radius: 10px; padding: 12px; display: flex; flex-direction: column; gap: 8px; }
  .card.keep { border-color: #22c55e; background: #0f1f17; }
  .card.skip { opacity: 0.45; border-color: #3a2328; }
  .card-title { font-weight: 600; font-size: 13px; word-break: break-all; }
  .meta { display: flex; gap: 6px; flex-wrap: wrap; font-size: 11px; color: #94a3b8; }
  .badge { padding: 2px 6px; border-radius: 4px; background: #1e2636; color: #cbd5e1; }
  .badge.static { background: #133128; color: #4ade80; }
  .badge.bundler { background: #2c2112; color: #fbbf24; }
  .vars { display: flex; flex-wrap: wrap; gap: 4px; }
  .var-btn { background: #1c2434; color: #93c5fd; border: 1px solid #2d3b54; border-radius: 5px; padding: 3px 7px; font-size: 11px; cursor: pointer; }
  .var-btn:hover { background: #2563eb; color: #fff; }
  .actions { display: flex; gap: 6px; margin-top: auto; padding-top: 6px; }
  button { cursor: pointer; border-radius: 6px; border: 1px solid #2c3547; background: #1a2130; color: #e8ecf2; padding: 6px 10px; font-size: 12px; }
  button.play { background: #2563eb; border-color: #3b82f6; color: #fff; font-weight: 600; flex: 1; }
  button.keep-btn { background: #14532d; border-color: #22c55e; color: #bbf7d0; }
  button.skip-btn { background: #451a22; border-color: #ef4444; color: #fecaca; }
  a.ext { color: #93c5fd; font-size: 11px; text-decoration: none; }
  .modal { position: fixed; inset: 0; z-index: 50; background: #07090d; display: none; flex-direction: column; }
  .modal.open { display: flex; }
  .modal-bar { background: #11151d; border-bottom: 1px solid #232a37; padding: 8px 14px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .modal-title { font-weight: 600; font-size: 13px; margin-right: auto; }
  iframe { flex: 1; width: 100%; border: 0; background: #000; }
  .msg { padding: 40px; text-align: center; color: #94a3b8; font-size: 14px; }
</style>
</head>
<body>
<header>
  <h1>Reference Animation Auditor</h1>
  <select id="cat">
    <option value="all">All Loaded Waves</option>
  </select>
  <select id="mode">
    <option value="all">All (Static + Bundler)</option>
    <option value="static">Instant Static Only (59)</option>
    <option value="bundler">Bundler Only (38)</option>
  </select>
  <select id="status">
    <option value="all">All Status</option>
    <option value="pending">Pending</option>
    <option value="keep">Kept (Approved)</option>
    <option value="skip">Skipped</option>
  </select>
  <input id="q" placeholder="Filter by name..." />
  <div class="stats" id="stats">Loading...</div>
</header>
<div class="grid" id="grid"></div>

<div class="modal" id="modal">
  <div class="modal-bar">
    <div class="modal-title" id="m-title"></div>
    <div id="m-vars" class="vars"></div>
    <button class="keep-btn" id="m-keep">✓ Keep</button>
    <button class="skip-btn" id="m-skip">✕ Skip</button>
    <button id="m-prev">← Prev</button>
    <button id="m-next">Next →</button>
    <button id="m-close">Close (Esc)</button>
  </div>
  <div id="m-status" class="msg" style="display:none"></div>
  <iframe id="m-frame"></iframe>
</div>

<script>
let items = [];
let filtered = [];
let curIdx = -1;

async function load() {
  items = await (await fetch('/api/repos')).json();
  const catSel = document.getElementById('cat');
  const cats = [...new Set(items.map(x => x.category))];
  catSel.innerHTML = \`<option value="all">All (\${items.length} repos)</option>\` +
    cats.map(c => \`<option value="\${c}">\${c} (\${items.filter(x => x.category === c).length})</option>\`).join('');
  render();
}

function render() {
  const cat = document.getElementById('cat').value;
  const mode = document.getElementById('mode').value;
  const st = document.getElementById('status').value;
  const q = document.getElementById('q').value.trim().toLowerCase();

  filtered = items.filter(x =>
    (cat === 'all' || x.category === cat) &&
    (mode === 'all' || x.mode === mode) &&
    (st === 'all' || x.status === st) &&
    (!q || x.name.toLowerCase().includes(q))
  );

  const kept = items.filter(x => x.status === 'keep').length;
  const skipped = items.filter(x => x.status === 'skip').length;
  const totalVars = filtered.reduce((a, b) => a + b.variations.length, 0);
  document.getElementById('stats').textContent =
    \`Showing \${filtered.length} repos (\${totalVars} variations) | Kept: \${kept} | Skipped: \${skipped}\`;

  const grid = document.getElementById('grid');
  grid.innerHTML = filtered.map((x, idx) => \`
    <div class="card \${x.status}">
      <div class="card-title">\${x.name}</div>
      <div class="meta">
        <span class="badge \${x.mode}">\${x.mode === 'static' ? '⚡ Instant Live' : '⚙ ' + (x.bundler || 'bundler')}</span>
        <span class="badge">\${x.variations.length} var\${x.variations.length > 1 ? 's' : ''}</span>
        \${x.demoUrl ? \`<a class="ext" href="\${x.demoUrl}" target="_blank">Official Demo ↗</a>\` : ''}
        \${x.githubUrl ? \`<a class="ext" href="\${x.githubUrl}" target="_blank">GitHub ↗</a>\` : ''}
      </div>
      \${x.mode === 'static' && x.variations.length > 1 ? \`
        <div class="vars">
          \${x.variations.slice(0, 14).map(v => \`<button class="var-btn" onclick="openItem(\${idx}, '\${v}')">\${v.replace('.html','')}</button>\`).join('')}
        </div>
      \` : ''}
      <div class="actions">
        <button class="play" onclick="openItem(\${idx}, '\${x.variations[0]}')">▶ Play Live</button>
        <button class="keep-btn" onclick="setStatus('\${x.id}', 'keep')">✓</button>
        <button class="skip-btn" onclick="setStatus('\${x.id}', 'skip')">✕</button>
      </div>
    </div>
  \`).join('');
}

async function setStatus(id, status) {
  await fetch('/api/pick', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, status })
  });
  const it = items.find(x => x.id === id);
  if (it) it.status = status;
  render();
}

async function openItem(idx, varFile) {
  curIdx = idx;
  const x = filtered[idx];
  if (!x) return;
  const modal = document.getElementById('modal');
  const frame = document.getElementById('m-frame');
  const mStatus = document.getElementById('m-status');
  modal.classList.add('open');
  document.getElementById('m-title').textContent = \`\${x.name} — \${varFile || x.variations[0]} [\${x.status}]\`;

  const mVars = document.getElementById('m-vars');
  mVars.innerHTML = x.mode === 'static' && x.variations.length > 1
    ? x.variations.map(v => \`<button class="var-btn" onclick="openItem(\${idx}, '\${v}')">\${v.replace('.html','')}</button>\`).join('')
    : '';

  if (x.mode === 'static') {
    mStatus.style.display = 'none';
    frame.style.display = 'block';
    frame.src = \`/raw/\${x.key}/\${varFile || x.variations[0]}\`;
  } else {
    frame.style.display = 'none';
    frame.src = 'about:blank';
    mStatus.style.display = 'block';
    mStatus.innerHTML = \`Installing & starting \${x.bundler || 'dev'} server for <b>\${x.name}</b> on :${DEV_PORT}... (first launch takes ~10-25s)\${x.demoUrl ? \`<br><br><a class="ext" style="font-size:13px" href="\${x.demoUrl}" target="_blank">Or open Official Live Demo ↗</a>\` : ''}\`;
    const res = await fetch('/api/dev', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: x.key, bundler: x.bundler, devCmd: x.devCmd })
    });
    const j = await res.json();
    if (j.ok) {
      mStatus.style.display = 'none';
      frame.style.display = 'block';
      frame.src = j.url + '?t=' + Date.now();
    } else {
      mStatus.innerHTML = \`Could not start local dev server: \${j.error}\${x.demoUrl ? \`<br><br><a class="ext" style="font-size:14px" href="\${x.demoUrl}" target="_blank">Open Official Live Demo ↗</a>\` : ''}\`;
    }
  }
}

document.getElementById('m-close').onclick = () => {
  document.getElementById('modal').classList.remove('open');
  document.getElementById('m-frame').src = 'about:blank';
};
document.getElementById('m-keep').onclick = async () => {
  const x = filtered[curIdx];
  if (!x) return;
  await setStatus(x.id, 'keep');
  if (curIdx + 1 < filtered.length) openItem(curIdx + 1, filtered[curIdx + 1].variations[0]);
};
document.getElementById('m-skip').onclick = async () => {
  const x = filtered[curIdx];
  if (!x) return;
  await setStatus(x.id, 'skip');
  if (curIdx + 1 < filtered.length) openItem(curIdx + 1, filtered[curIdx + 1].variations[0]);
};
document.getElementById('m-prev').onclick = () => {
  if (curIdx > 0) openItem(curIdx - 1, filtered[curIdx - 1].variations[0]);
};
document.getElementById('m-next').onclick = () => {
  if (curIdx + 1 < filtered.length) openItem(curIdx + 1, filtered[curIdx + 1].variations[0]);
};
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.getElementById('m-close').click();
});
['cat', 'mode', 'status', 'q'].forEach(id => document.getElementById(id).addEventListener('input', render));
load();
</script>
</body>
</html>`;

const server = http.createServer(async (req, res) => {
	const u = new URL(req.url, `http://127.0.0.1:${PORT}`);
	if (u.pathname === '/' || u.pathname === '/index.html') {
		res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
		res.end(HTML_UI);
		return;
	}
	if (u.pathname === '/api/repos') {
		res.writeHead(200, { 'Content-Type': 'application/json' });
		res.end(JSON.stringify(scanRepos()));
		return;
	}
	if (u.pathname === '/api/pick' && req.method === 'POST') {
		const body = await readBody(req);
		const picks = loadPicks();
		if (body.id) {
			picks[body.id] = body.status || 'pending';
			savePicks(picks);
		}
		res.writeHead(200, { 'Content-Type': 'application/json' });
		res.end(JSON.stringify({ ok: true }));
		return;
	}
	if (u.pathname === '/api/dev' && req.method === 'POST') {
		const body = await readBody(req);
		try {
			const repoPath = Buffer.from(body.key, 'base64url').toString('utf8');
			if (!repoPath.startsWith(REFS_ROOT + path.sep)) {
				res.writeHead(403, { 'Content-Type': 'application/json' });
				res.end(JSON.stringify({ ok: false, error: 'Forbidden' }));
				return;
			}
			const result = await launchBundlerPreview(repoPath, body.bundler, body.devCmd);
			res.writeHead(200, { 'Content-Type': 'application/json' });
			res.end(JSON.stringify(result));
		} catch (err) {
			res.writeHead(500, { 'Content-Type': 'application/json' });
			res.end(JSON.stringify({ ok: false, error: String(err.message || err) }));
		}
		return;
	}
	if (u.pathname.startsWith('/raw/')) {
		const parts = u.pathname.slice(5).split('/');
		const key = parts.shift();
		const rel = decodeURIComponent(parts.join('/') || 'index.html');
		try {
			const baseDir = Buffer.from(key, 'base64url').toString('utf8');
			if (!baseDir.startsWith(REFS_ROOT + path.sep)) {
				res.writeHead(403);
				res.end('Forbidden');
				return;
			}
			let target = path.resolve(baseDir, rel);
			if (!target.startsWith(baseDir)) {
				res.writeHead(403);
				res.end('Forbidden');
				return;
			}
			if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
				target = path.join(target, 'index.html');
			}
			if (!fs.existsSync(target)) {
				res.writeHead(404);
				res.end('Not Found');
				return;
			}
			const ext = path.extname(target).toLowerCase();
			res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
			fs.createReadStream(target).pipe(res);
		} catch {
			res.writeHead(400);
			res.end('Bad Request');
		}
		return;
	}
	res.writeHead(404);
	res.end('Not Found');
});

process.on('SIGINT', () => {
	stopDevProc();
	process.exit(0);
});
process.on('SIGTERM', () => {
	stopDevProc();
	process.exit(0);
});

server.listen(PORT, '127.0.0.1', () => {
	console.log(`Reference Animation Auditor -> http://127.0.0.1:${PORT}`);
});
