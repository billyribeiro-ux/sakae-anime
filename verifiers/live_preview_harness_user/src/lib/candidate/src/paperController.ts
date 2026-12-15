import Lenis from 'lenis';
import './paper.css';
import hostGroteskRegularUrl from '../assets/fonts/HostGrotesk-Regular.woff2?url';
import hostGroteskMediumUrl from '../assets/fonts/HostGrotesk-Medium.woff2?url';
import sometypeMonoRegularUrl from '../assets/fonts/SometypeMono-Regular.woff2?url';
import { paperMarkup } from './markup';
import { Spring } from './motion/index.js';
import { snappy } from './snappy';
import { WARP_EPOCH, paperWarp, paperSheet } from './shaders/paper';

export const PAPER_SHADERS = { WARP_EPOCH, paperWarp, paperSheet };

const imgModules = import.meta.glob<string>('../assets/img/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

function resolveImageUrl(path: string): string {
  const filename = path.split('/').pop() ?? '';
  const key = Object.keys(imgModules).find((k) => k.endsWith('/' + filename));
  return key ? imgModules[key]! : path;
}

function hydrateImages(root: HTMLElement): void {
  root.querySelectorAll<HTMLImageElement>('img').forEach((img) => {
    const src = img.getAttribute('src');
    if (src && src.includes('img/')) {
      img.setAttribute('src', resolveImageUrl(src));
    }
    const srcset = img.getAttribute('srcset');
    if (srcset && srcset.includes('img/')) {
      const rewritten = srcset
        .split(',')
        .map((part) => {
          const trimmed = part.trim();
          const [url, desc] = trimmed.split(/\s+/);
          if (!url) return trimmed;
          const resolved = resolveImageUrl(url);
          return desc ? `${resolved} ${desc}` : resolved;
        })
        .join(', ');
      img.setAttribute('srcset', rewritten);
    }
  });
}

export function attachPaperSite(root: HTMLElement): () => void {
  if (typeof FontFace !== 'undefined' && document.fonts) {
    const defs: Array<[string, string, FontFaceDescriptors]> = [
      ['Host Grotesk', hostGroteskRegularUrl, { weight: '400', style: 'normal', display: 'block' }],
      ['Host Grotesk', hostGroteskMediumUrl, { weight: '500', style: 'normal', display: 'block' }],
      ['Sometype Mono', sometypeMonoRegularUrl, { weight: '400', style: 'normal', display: 'block' }],
    ];
    for (const [family, url, desc] of defs) {
      try {
        const face = new FontFace(family, `url(${url}) format("woff2")`, desc);
        document.fonts.add(face);
        void face.load().catch(() => {});
      } catch {
        // Ignore duplicate or unsupported FontFace errors
      }
    }
  }
  const html = document.documentElement;
  const hadMouse = html.classList.contains('mouse');
  const hadTouch = html.classList.contains('touch');
  const isMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  html.classList.add(isMouse ? 'mouse' : 'touch');

  root.innerHTML = paperMarkup;
  hydrateImages(root);

  const ac = new AbortController();
  const { signal } = ac;
  let destroyed = false;
  let rafId = 0;

  // Lift curtain once fonts & eager images are ready (or after 600ms cap)
  const curtain = root.querySelector<HTMLElement>('[data-curtain]');
  if (curtain) curtain.classList.add('armed');
  const liftCurtain = () => {
    if (destroyed || !curtain) return;
    curtain.classList.remove('opacity-100');
    curtain.classList.add('opacity-0');
    curtain.style.opacity = '0';
  };
  const curtainCap = window.setTimeout(liftCurtain, 600);
  Promise.all([
    document.fonts?.ready ?? Promise.resolve(),
    ...Array.from(root.querySelectorAll<HTMLImageElement>('img'))
      .filter((img) => img.loading !== 'lazy')
      .map((img) => img.decode().catch(() => {})),
  ]).then(() => {
    clearTimeout(curtainCap);
    liftCurtain();
  });

  // Lenis smooth scroll
  const lenis = isMouse ? new Lenis({ lerp: 0.11 }) : null;
  if (lenis) {
    (lenis as unknown as { updateClassName: () => void }).updateClassName = () => {};
  }

  // Pointer spring physics (@domgl/motion)
  const HAND = { response: 0.28, dampingRatio: 1 };
  const sx = new Spring(0, HAND);
  const sy = new Spring(0, HAND);
  const spull = new Spring(0, { response: 0.35, dampingRatio: 1 });
  let primed = false;

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    if (!primed) {
      sx.snap(e.clientX);
      sy.snap(e.clientY);
      primed = true;
    }
    sx.setTarget(e.clientX);
    sy.setTarget(e.clientY);
    spull.setTarget(1);
  };
  const onPointerLeave = () => spull.setTarget(0);

  window.addEventListener('pointermove', onPointerMove, { passive: true, signal });
  document.documentElement.addEventListener('pointerleave', onPointerLeave, { signal });

  // Smooth anchor scrolling
  root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    link.addEventListener(
      'click',
      (e) => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;
        const target = root.querySelector<HTMLElement>(href);
        if (!target) return;
        e.preventDefault();
        if (lenis) {
          lenis.scrollTo(target, { duration: 1, easing: snappy });
        } else {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      },
      { signal }
    );
  });

  // Interactive hover lens coordinates on featured cards
  root.querySelectorAll<HTMLElement>('article, .group').forEach((card) => {
    card.addEventListener(
      'pointermove',
      (e) => {
        const r = card.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) return;
        card.style.setProperty('--gl-mx', String((e.clientX - r.left) / r.width));
        card.style.setProperty('--gl-my', String((e.clientY - r.top) / r.height));
        card.style.setProperty('--gl-hover', '1');
      },
      { passive: true, signal }
    );
    card.addEventListener(
      'pointerleave',
      () => {
        card.style.setProperty('--gl-hover', '0');
      },
      { passive: true, signal }
    );
  });

  // Single deterministic RAF loop
  const MAX_RATIO = 4;
  let prev = 0;
  const mainEl = root.querySelector<HTMLElement>('main');

  const frame = (time: number) => {
    if (destroyed) return;
    rafId = requestAnimationFrame(frame);
    const ratio = prev ? Math.min((time - prev) / (1000 / 60), MAX_RATIO) : 1;
    prev = time;

    lenis?.raf(time);

    if (!sx.sleeping || !sy.sleeping || !spull.sleeping) {
      const dt = Math.max(ratio, 0.25) / 60;
      sx.step(dt);
      sy.step(dt);
      spull.step(dt);
      if (mainEl) {
        mainEl.style.setProperty('--gl-px', `${sx.value.toFixed(1)}px`);
        mainEl.style.setProperty('--gl-py', `${sy.value.toFixed(1)}px`);
        mainEl.style.setProperty('--gl-pull', spull.value.toFixed(3));
      }
    }
  };
  rafId = requestAnimationFrame(frame);

  return () => {
    destroyed = true;
    cancelAnimationFrame(rafId);
    clearTimeout(curtainCap);
    ac.abort();
    lenis?.destroy();
    if (!hadMouse) html.classList.remove('mouse');
    if (!hadTouch) html.classList.remove('touch');
    root.innerHTML = '';
  };
}
