#!/usr/bin/env node
/**
 * Sakae-Anime Nuclear-Grade Automated Candidate Verifier (Dec 11, 2026 Standard)
 *
 * Verifies any candidate .svelte component or multi-file candidate directory against:
 *   1. Static Dec-11-2026 doc-leak & strict pnpm/vite-plus-only ban (zero npm/npx/yarn/bun)
 *   2. Real SvelteKit 3.5.2 + vite-plus 1.10.0 + TS 7.1.1-rc build pipeline:
 *      pnpm exec svelte-kit sync -> vp check --no-fmt src -> pnpm exec tsc --noEmit -> vp build
 *   3. Headless Playwright Chromium audit across ALL 3 locked viewports:
 *      - 390x844 (mobile-first base)
 *      - 768x1024 (tablet)
 *      - 1440x900 (standard enterprise desktop)
 *      Checking: 0 console/page/WebGL errors, 0px horizontal overflow at all 3 viewports,
 *      CLS <= 0.05, non-zero real motion delta across filmstrip/interaction,
 *      WebGL canvas coverage >= 60% & non-flat render (when --requires-webgl),
 *      prefers-reduced-motion settled frame, and 0 leaked RAF ticks after unmount.
 *
 * Usage:
 *   node verifiers/verify_candidate.mjs <candidate.svelte | candidate_dir> [--requires-webgl] [--save-renders <dir>]
 */

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const HARNESS_DIR = path.join(__dirname, 'harness');
const CANDIDATE_DIR = path.join(HARNESS_DIR, 'src', 'lib', 'candidate');
const BUILD_DIR = path.join(HARNESS_DIR, 'build');
const LOCK_FILE = path.join(HARNESS_DIR, '.verifier.lock');

function acquireHarnessLock(timeoutMs = 180000) {
	const deadline = Date.now() + timeoutMs;
	while (Date.now() < deadline) {
		try {
			const fd = fs.openSync(LOCK_FILE, 'wx');
			fs.writeFileSync(fd, JSON.stringify({ pid: process.pid, startedAt: Date.now() }));
			fs.closeSync(fd);
			return true;
		} catch (err) {
			if (err && err.code === 'EEXIST') {
				// Clean stale lock older than 3 minutes
				try {
					const st = fs.statSync(LOCK_FILE);
					if (Date.now() - st.mtimeMs > 180000) {
						fs.rmSync(LOCK_FILE, { force: true });
						continue;
					}
				} catch {
					// Lock disappeared between checks
				}
				Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250);
				continue;
			}
			throw err;
		}
	}
	throw new Error('Timed out waiting for verifier harness lock');
}

function releaseHarnessLock() {
	try {
		fs.rmSync(LOCK_FILE, { force: true });
	} catch {
		// Ignore
	}
}

const requireFromHarness = createRequire(path.join(HARNESS_DIR, 'package.json'));
const { chromium } = requireFromHarness('playwright-core');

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

const STATIC_LEAK_RULES = {
	plain_vite: /defineConfig[^;\n]*from\s+['"]vite['"]/,
	plain_vitest: /from\s+['"]vitest['"]/,
	old_app_env: /\$app\/environment/,
	old_app_stores: /\$app\/stores/,
	old_lib: /\$lib\//,
	old_at_const: /\{@const\b/,
	svelte4_slot: /<slot[\s>]/,
	svelte4_on: /\bon:click\b/,
	svelte4_export_let: /\bexport\s+let\s+/,
	svelte_config: /svelte\.config\.(?:js|ts)/,
	tailwind: /tailwindcss|@tailwindcss/,
	lucide: /lucide-svelte|@lucide/,
	svelte_check: /"svelte-check"/,
	banned_npm_cli:
		/\b(?:npm\s+(?:install|i|ci|run|exec|create|init|add|remove|uninstall|update|test|start|build|pkg|publish)|npx\s+|yarn\s+(?:add|install|run|dlx|create|dev|build)|bun\s+(?:add|install|run|x|create|dev|build))\b/,
	banned_lockfile: /\b(?:package-lock\.json|yarn\.lock|bun\.lockb?)\b/
};

const MIME_TYPES = {
	'.html': 'text/html; charset=utf-8',
	'.js': 'application/javascript; charset=utf-8',
	'.mjs': 'application/javascript; charset=utf-8',
	'.css': 'text/css; charset=utf-8',
	'.json': 'application/json; charset=utf-8',
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.webp': 'image/webp',
	'.woff2': 'font/woff2',
	'.wasm': 'application/wasm'
};

function parseArgs(argv) {
	const args = { target: null, requiresWebgl: false, saveRenders: null };
	for (let i = 0; i < argv.length; i++) {
		const a = argv[i];
		if (a === '--requires-webgl') {
			args.requiresWebgl = true;
		} else if (a === '--save-renders') {
			args.saveRenders = argv[++i] ?? null;
		} else if (!a.startsWith('-') && !args.target) {
			args.target = a;
		}
	}
	return args;
}

function collectFiles(dir) {
	const out = [];
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			out.push(...collectFiles(full));
		} else {
			out.push(full);
		}
	}
	return out;
}

function runStaticScan(targetPath) {
	const files = fs.statSync(targetPath).isDirectory() ? collectFiles(targetPath) : [targetPath];
	const leaks = [];
	for (const file of files) {
		const content = fs.readFileSync(file, 'utf8');
		for (const [rule, regex] of Object.entries(STATIC_LEAK_RULES)) {
			if (regex.test(content)) {
				leaks.push({ file: path.basename(file), rule });
			}
		}
	}
	return leaks;
}

function mountCandidate(targetPath) {
	fs.rmSync(CANDIDATE_DIR, { recursive: true, force: true });
	fs.mkdirSync(CANDIDATE_DIR, { recursive: true });
	const stat = fs.statSync(targetPath);
	if (stat.isFile()) {
		fs.copyFileSync(targetPath, path.join(CANDIDATE_DIR, 'CandidateScene.svelte'));
	} else {
		fs.cpSync(targetPath, CANDIDATE_DIR, { recursive: true });
		if (!fs.existsSync(path.join(CANDIDATE_DIR, 'CandidateScene.svelte'))) {
			throw new Error(`Candidate directory must contain CandidateScene.svelte: ${targetPath}`);
		}
	}
}

function restorePlaceholder() {
	fs.rmSync(CANDIDATE_DIR, { recursive: true, force: true });
	fs.mkdirSync(CANDIDATE_DIR, { recursive: true });
	fs.writeFileSync(path.join(CANDIDATE_DIR, 'CandidateScene.svelte'), PLACEHOLDER_SCENE, 'utf8');
}

function runCmd(cmd, args, cwd) {
	const res = spawnSync(cmd, args, {
		cwd,
		encoding: 'utf8',
		env: {
			...process.env,
			PATH: `${process.env.HOME}/.local/share/vite-plus/bin:${process.env.PATH}`
		}
	});
	return {
		ok: res.status === 0,
		status: res.status ?? 1,
		stdout: (res.stdout || '').trim(),
		stderr: (res.stderr || '').trim()
	};
}

const VIRTUAL_ORIGIN = 'http://verifier.local';

function resolveStaticFile(buildDir, pathname) {
	const safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
	let filePath = path.join(buildDir, safePath === '/' ? 'index.html' : safePath);
	if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
		const withHtml = `${filePath}.html`;
		const indexHtml = path.join(filePath, 'index.html');
		if (fs.existsSync(withHtml)) filePath = withHtml;
		else if (fs.existsSync(indexHtml)) filePath = indexHtml;
		else filePath = path.join(buildDir, '200.html');
	}
	return filePath;
}

async function attachVirtualBuildRoute(context, buildDir) {
	await context.route(`${VIRTUAL_ORIGIN}/**`, async (route) => {
		const reqUrl = new URL(route.request().url());
		const filePath = resolveStaticFile(buildDir, reqUrl.pathname);
		const ext = path.extname(filePath).toLowerCase();
		await route.fulfill({
			status: 200,
			contentType: MIME_TYPES[ext] || 'application/octet-stream',
			body: fs.readFileSync(filePath)
		});
	});
}

function telemetryInitScript() {
	const origRaf = window.requestAnimationFrame.bind(window);
	const origCaf = window.cancelAnimationFrame.bind(window);
	const activeRafs = new Set();
	let postUnmountArmed = false;
	let rafTicksAfterUnmount = 0;

	window.__verifierStats = {
		getActiveRafCount: () => activeRafs.size,
		armPostUnmountCounter: () => {
			rafTicksAfterUnmount = 0;
			postUnmountArmed = true;
		},
		getRafTicksAfterUnmount: () => rafTicksAfterUnmount,
		cls: 0,
		webglContexts: 0,
		webglErrors: []
	};

	window.requestAnimationFrame = (cb) => {
		const id = origRaf((ts) => {
			activeRafs.delete(id);
			if (postUnmountArmed) {
				rafTicksAfterUnmount += 1;
			}
			return cb(ts);
		});
		activeRafs.add(id);
		return id;
	};

	window.cancelAnimationFrame = (id) => {
		activeRafs.delete(id);
		return origCaf(id);
	};

	try {
		const po = new PerformanceObserver((list) => {
			for (const entry of list.getEntries()) {
				if (!entry.hadRecentInput) {
					window.__verifierStats.cls += entry.value;
				}
			}
		});
		po.observe({ type: 'layout-shift', buffered: true });
	} catch {
		// Ignore if unsupported
	}

	const origGetContext = HTMLCanvasElement.prototype.getContext;
	HTMLCanvasElement.prototype.getContext = function (type, attrs) {
		const ctx = origGetContext.call(this, type, attrs);
		if (ctx && (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl')) {
			window.__verifierStats.webglContexts += 1;
			this.addEventListener('webglcontextcreationerror', (ev) => {
				window.__verifierStats.webglErrors.push(ev.statusMessage || 'webglcontextcreationerror');
			});
		}
		return ctx;
	};
}

function buffersDiffer(bufA, bufB) {
	if (!bufA || !bufB) return false;
	if (bufA.length !== bufB.length) return true;
	return !bufA.equals(bufB);
}

async function auditViewport(browser, url, vpConfig, opts) {
	const context = await browser.newContext({
		viewport: { width: vpConfig.width, height: vpConfig.height },
		hasTouch: vpConfig.hasTouch,
		isMobile: vpConfig.isMobile,
		reducedMotion: opts.reducedMotion || 'no-preference'
	});
	await attachVirtualBuildRoute(context, BUILD_DIR);
	const page = await context.newPage();
	await page.addInitScript(telemetryInitScript);

	const consoleErrors = [];
	const pageErrors = [];
	page.on('console', (msg) => {
		if (msg.type() === 'error') consoleErrors.push(msg.text());
	});
	page.on('pageerror', (err) => {
		pageErrors.push(String(err));
	});

	await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 });
	await page.waitForTimeout(150);

	let frame0 = null;
	let frame500 = null;
	let frame1500 = null;
	let frameInteract = null;

	if (opts.captureFilmstrip) {
		frame0 = await page.screenshot({ type: 'png' });
		await page.waitForTimeout(500);
		frame500 = await page.screenshot({ type: 'png' });
		await page.waitForTimeout(1000);
		frame1500 = await page.screenshot({ type: 'png' });

		// Probe scroll + pointer sweep for interactive/scroll-driven scenes
		await page.evaluate(() => {
			const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
			if (maxY > 10) window.scrollTo(0, Math.round(maxY * 0.5));
		});
		if (!vpConfig.hasTouch) {
			await page.mouse.move(vpConfig.width * 0.25, vpConfig.height * 0.35);
			await page.mouse.move(vpConfig.width * 0.72, vpConfig.height * 0.55, { steps: 6 });
		}
		await page.waitForTimeout(350);
		frameInteract = await page.screenshot({ type: 'png' });

		if (opts.saveRendersDir) {
			fs.mkdirSync(opts.saveRendersDir, { recursive: true });
			const tag = `${vpConfig.name}_${vpConfig.width}x${vpConfig.height}`;
			fs.writeFileSync(path.join(opts.saveRendersDir, `${tag}_t0.png`), frame0);
			fs.writeFileSync(path.join(opts.saveRendersDir, `${tag}_t1500.png`), frame1500);
		}
	} else {
		await page.waitForTimeout(600);
		if (opts.saveRendersDir && vpConfig.name === 'mobile') {
			fs.mkdirSync(opts.saveRendersDir, { recursive: true });
			const buf = await page.screenshot({ type: 'png' });
			fs.writeFileSync(
				path.join(opts.saveRendersDir, `mobile_${vpConfig.width}x${vpConfig.height}_t600.png`),
				buf
			);
		}
	}

	const metrics = await page.evaluate(() => {
		const overflowPx = Math.max(
			0,
			Math.ceil(document.documentElement.scrollWidth - window.innerWidth)
		);
		const cls = Number((window.__verifierStats?.cls || 0).toFixed(4));
		const webglErrors = window.__verifierStats?.webglErrors || [];
		const webglContexts = window.__verifierStats?.webglContexts || 0;

		const canvases = [...document.querySelectorAll('canvas')].map((c) => {
			const r = c.getBoundingClientRect();
			const parentRect = (c.parentElement || document.documentElement).getBoundingClientRect();
			const canvasArea = Math.max(0, r.width * r.height);
			const hostArea = Math.max(1, parentRect.width * parentRect.height);
			return {
				width: Math.round(r.width),
				height: Math.round(r.height),
				hostRatio: Number((canvasArea / hostArea).toFixed(3))
			};
		});

		const smallTapTargets = [];
		for (const el of document.querySelectorAll('button, a[href], [role="button"]')) {
			const style = window.getComputedStyle(el);
			if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0)
				continue;
			const r = el.getBoundingClientRect();
			if (r.width === 0 || r.height === 0) continue;
			if (r.width < 44 || r.height < 44) {
				smallTapTargets.push({
					tag: el.tagName.toLowerCase(),
					text: (el.textContent || '').trim().slice(0, 30),
					w: Math.round(r.width),
					h: Math.round(r.height)
				});
			}
		}

		return {
			overflowPx,
			cls,
			webglContexts,
			webglErrors,
			canvases,
			smallTapTargets,
			bodyTextLen: (document.body.innerText || '').trim().length
		};
	});

	let motionDeltaDetected = null;
	let canvasPixelAudit = null;
	if (opts.captureFilmstrip) {
		motionDeltaDetected =
			buffersDiffer(frame0, frame500) ||
			buffersDiffer(frame500, frame1500) ||
			buffersDiffer(frame0, frame1500) ||
			buffersDiffer(frame1500, frameInteract);

		if (frame1500 && metrics.canvases.length > 0) {
			const pngBase64 = frame1500.toString('base64');
			canvasPixelAudit = await page.evaluate(async (b64) => {
				const canvases = [...document.querySelectorAll('canvas')];
				let bestRect = null;
				let bestArea = 0;
				for (const c of canvases) {
					const r = c.getBoundingClientRect();
					const x0 = Math.max(0, r.left);
					const y0 = Math.max(0, r.top);
					const x1 = Math.min(window.innerWidth, r.right);
					const y1 = Math.min(window.innerHeight, r.bottom);
					const area = Math.max(0, x1 - x0) * Math.max(0, y1 - y0);
					if (area > bestArea) {
						bestArea = area;
						bestRect = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
					}
				}
				if (!bestRect || bestRect.w < 16 || bestRect.h < 16) {
					return { visibleInViewport: false, nonFlat: null, stdDev: null, distinctBuckets: null };
				}
				const img = new Image();
				img.src = `data:image/png;base64,${b64}`;
				await img.decode();
				const scaleX = img.naturalWidth / Math.max(1, window.innerWidth);
				const scaleY = img.naturalHeight / Math.max(1, window.innerHeight);
				const sampleW = 48;
				const sampleH = 32;
				const off = document.createElement('canvas');
				off.width = sampleW;
				off.height = sampleH;
				const ctx = off.getContext('2d');
				if (!ctx) return { visibleInViewport: true, nonFlat: null, stdDev: null, distinctBuckets: null };
				ctx.drawImage(
					img,
					bestRect.x * scaleX,
					bestRect.y * scaleY,
					bestRect.w * scaleX,
					bestRect.h * scaleY,
					0,
					0,
					sampleW,
					sampleH
				);
				const data = ctx.getImageData(0, 0, sampleW, sampleH).data;
				const n = sampleW * sampleH;
				let sum = 0;
				let sumSq = 0;
				const buckets = new Set();
				for (let i = 0; i < data.length; i += 4) {
					const r = data[i];
					const g = data[i + 1];
					const b = data[i + 2];
					const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
					sum += lum;
					sumSq += lum * lum;
					buckets.add(((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4));
				}
				const mean = sum / n;
				const stdDev = Math.sqrt(Math.max(0, sumSq / n - mean * mean));
				return {
					visibleInViewport: true,
					nonFlat: stdDev >= 1.5 || buckets.size >= 3,
					stdDev: Number(stdDev.toFixed(2)),
					distinctBuckets: buckets.size
				};
			}, pngBase64);
		}
	}

	let unmountLeakAudit = null;
	if (opts.testUnmount) {
		await page.evaluate(() => {
			window.postMessage('verifier:unmount', '*');
		});
		await page.waitForSelector('[data-verifier-unmounted="true"]', {
			state: 'attached',
			timeout: 5000
		});
		// Let Svelte cleanup & any final frame settle before arming leak counter
		await page.waitForTimeout(350);
		await page.evaluate(() => {
			window.__verifierStats.armPostUnmountCounter();
		});
		await page.waitForTimeout(550);
		unmountLeakAudit = await page.evaluate(() => ({
			rafTicksAfterUnmount: window.__verifierStats.getRafTicksAfterUnmount(),
			activeRafsAfterUnmount: window.__verifierStats.getActiveRafCount()
		}));
	}

	await context.close();

	return {
		viewport: `${vpConfig.width}x${vpConfig.height}`,
		name: vpConfig.name,
		reducedMotion: opts.reducedMotion || 'no-preference',
		consoleErrors,
		pageErrors,
		...metrics,
		motionDeltaDetected,
		canvasPixelAudit,
		unmountLeakAudit
	};
}

async function main() {
	const args = parseArgs(process.argv.slice(2));
	if (!args.target) {
		console.error(
			'Usage: node verifiers/verify_candidate.mjs <candidate.svelte | candidate_dir> [--requires-webgl] [--save-renders <dir>]'
		);
		process.exit(2);
	}

	const targetPath = path.resolve(args.target);
	if (!fs.existsSync(targetPath)) {
		console.error(`Target not found: ${targetPath}`);
		process.exit(2);
	}

	const report = {
		target: targetPath,
		requiresWebgl: args.requiresWebgl,
		gates: {},
		failures: [],
		pass: false
	};

	// Gate 1: Static leak & npm ban scan
	const leaks = runStaticScan(targetPath);
	report.gates.staticScan = { pass: leaks.length === 0, leaks };
	if (leaks.length > 0) {
		report.failures.push(`static_doc_or_npm_leaks: ${JSON.stringify(leaks)}`);
	}

	let browser = null;
	let lockHeld = false;

	try {
		if (report.failures.length === 0) {
			lockHeld = acquireHarnessLock();
			mountCandidate(targetPath);

			// Gate 2: Real pnpm + vite-plus build pipeline
			const syncRes = runCmd('pnpm', ['exec', 'svelte-kit', 'sync'], HARNESS_DIR);
			report.gates.svelteKitSync = { ok: syncRes.ok, stderr: syncRes.stderr.slice(0, 600) };
			if (!syncRes.ok) report.failures.push(`svelte-kit sync failed: ${syncRes.stderr || syncRes.stdout}`);

			if (report.failures.length === 0) {
				const lintRes = runCmd('vp', ['check', '--no-fmt', 'src'], HARNESS_DIR);
				report.gates.vpCheck = { ok: lintRes.ok, stderr: lintRes.stderr.slice(0, 600) };
				if (!lintRes.ok) report.failures.push(`vp check failed: ${lintRes.stderr || lintRes.stdout}`);
			}

			if (report.failures.length === 0) {
				const tscRes = runCmd('pnpm', ['exec', 'tsc', '--noEmit'], HARNESS_DIR);
				report.gates.tscNoEmit = { ok: tscRes.ok, stderr: tscRes.stderr.slice(0, 600) };
				if (!tscRes.ok) report.failures.push(`tsc --noEmit failed: ${tscRes.stderr || tscRes.stdout}`);
			}

			if (report.failures.length === 0) {
				const buildRes = runCmd('vp', ['build'], HARNESS_DIR);
				report.gates.vpBuild = { ok: buildRes.ok, stderr: buildRes.stderr.slice(0, 600) };
				if (!buildRes.ok) report.failures.push(`vp build failed: ${buildRes.stderr || buildRes.stdout}`);
			}
		}

		// Gate 3: Multi-viewport Playwright Chromium kinematic, WebGL, responsive & unmount leak audit (zero TCP sockets)
		if (report.failures.length === 0) {
			const url = `${VIRTUAL_ORIGIN}/`;
			browser = await chromium.launch({
				headless: true,
				args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist']
			});

			const viewports = [
				{ name: 'mobile', width: 390, height: 844, hasTouch: true, isMobile: true },
				{ name: 'tablet', width: 768, height: 1024, hasTouch: true, isMobile: false },
				{ name: 'enterprise_desktop', width: 1440, height: 900, hasTouch: false, isMobile: false }
			];

			const browserResults = [];
			for (const vp of viewports) {
				const isDesktop = vp.name === 'enterprise_desktop';
				const res = await auditViewport(browser, url, vp, {
					captureFilmstrip: isDesktop,
					testUnmount: isDesktop,
					saveRendersDir: args.saveRenders
				});
				browserResults.push(res);

				if (res.consoleErrors.length > 0)
					report.failures.push(`${res.viewport} consoleErrors=${res.consoleErrors.join('; ')}`);
				if (res.pageErrors.length > 0)
					report.failures.push(`${res.viewport} pageErrors=${res.pageErrors.join('; ')}`);
				if (res.webglErrors.length > 0)
					report.failures.push(`${res.viewport} webglErrors=${res.webglErrors.join('; ')}`);
				if (res.overflowPx > 0)
					report.failures.push(`${res.viewport} horizontalOverflowPx=${res.overflowPx} (> 0)`);
				if (res.cls > 0.05) report.failures.push(`${res.viewport} CLS=${res.cls} (> 0.05)`);
				if (vp.name === 'mobile' && res.smallTapTargets.length > 0) {
					report.failures.push(
						`390x844 mobile tap targets < 44x44px: ${JSON.stringify(res.smallTapTargets)}`
					);
				}

				if (isDesktop) {
					if (!res.motionDeltaDetected) {
						report.failures.push('1440x900 motionDeltaDetected=false (static/frozen render)');
					}
					if (args.requiresWebgl) {
						const maxRatio = res.canvases.reduce((m, c) => Math.max(m, c.hostRatio), 0);
						if (res.webglContexts < 1 || res.canvases.length < 1 || maxRatio < 0.6) {
							report.failures.push(
								`WebGL gate failed: contexts=${res.webglContexts}, canvases=${JSON.stringify(res.canvases)} (need hostRatio >= 0.60)`
							);
						}
						if (res.canvasPixelAudit?.visibleInViewport && res.canvasPixelAudit.nonFlat === false) {
							report.failures.push(
								`WebGL flat/blank canvas detected: ${JSON.stringify(res.canvasPixelAudit)}`
							);
						}
					}
					if (
						!res.unmountLeakAudit ||
						res.unmountLeakAudit.rafTicksAfterUnmount > 0 ||
						res.unmountLeakAudit.activeRafsAfterUnmount > 0
					) {
						report.failures.push(
							`Unmount RAF leak detected: ${JSON.stringify(res.unmountLeakAudit)}`
						);
					}
				}
			}

			// Reduced-motion check at 1440x900
			const rmRes = await auditViewport(
				browser,
				url,
				{ name: 'reduced_motion', width: 1440, height: 900, hasTouch: false, isMobile: false },
				{ captureFilmstrip: false, testUnmount: false, reducedMotion: 'reduce' }
			);
			browserResults.push(rmRes);
			if (rmRes.consoleErrors.length > 0 || rmRes.pageErrors.length > 0 || rmRes.overflowPx > 0) {
				report.failures.push(
					`reduced-motion check failed: console=${rmRes.consoleErrors.length}, page=${rmRes.pageErrors.length}, overflow=${rmRes.overflowPx}`
				);
			}

			report.gates.chromium = browserResults;
		}
	} finally {
		if (browser) await browser.close();
		if (lockHeld) {
			restorePlaceholder();
			releaseHarnessLock();
		}
	}

	report.pass = report.failures.length === 0;
	console.log(JSON.stringify(report, null, 2));
	process.exit(report.pass ? 0 : 1);
}

main().catch((err) => {
	restorePlaceholder();
	console.error(err);
	process.exit(1);
});
