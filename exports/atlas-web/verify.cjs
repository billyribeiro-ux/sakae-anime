const fs = require("node:fs"),
  { chromium } = require("playwright-core");
const origin = "http://127.0.0.1:4325";
const sizes = [
  [1440, 900],
  [390, 844],
  [768, 1024],
];
function setup() {
  window.shifts = 0;
  window.framesPending = new Set();
  const raf = window.requestAnimationFrame.bind(window),
    caf = window.cancelAnimationFrame.bind(window);
  window.requestAnimationFrame = (cb) => {
    const id = raf((now) => {
      framesPending.delete(id);
      cb(now);
    });
    framesPending.add(id);
    return id;
  };
  window.cancelAnimationFrame = (id) => {
    framesPending.delete(id);
    caf(id);
  };
  new PerformanceObserver((l) =>
    l.getEntries().forEach((e) => {
      if (!e.hadRecentInput) window.shifts += e.value;
    }),
  ).observe({ type: "layout-shift", buffered: true });
  const select = (s) => document.querySelector(s);
  const pixels = (source) => {
    const c = document.createElement("canvas");
    c.width = 48;
    c.height = 32;
    const ctx = c.getContext("2d");
    ctx.drawImage(source, 0, 0, 48, 32);
    return ctx.getImageData(0, 0, 48, 32).data;
  };
  const diff = (a, b) =>
    Math.round(
      (100 * Array.from(a).reduce((sum, x, i) => sum + Math.abs(x - b[i]), 0)) / a.length,
    ) / 100;
  window.layout = () => {
    const small = [...document.querySelectorAll("button,a,input,select")]
      .filter((e) => {
        const r = e.getBoundingClientRect();
        return r.width * r.height && (r.width < 43.95 || r.height < 43.95);
      })
      .map((e) => [e.outerHTML.slice(0, 55), e.offsetWidth, e.offsetHeight]);
    const h = select("h1"),
      r = document.createRange();
    if (h) r.selectNodeContents(h);
    const edge = [...r.getClientRects()]
      .filter((b) => b.width > 1 && (b.left < -3 || b.right > innerWidth + 3))
      .map((b) => [Math.round(b.left), Math.round(b.right)]);
    return {
      overflow: document.documentElement.scrollWidth - innerWidth,
      small,
      edge,
      cls: +shifts.toFixed(5),
    };
  };
  window.begin = () => {
    const c = (window.hero = select("[data-gl]")),
      menu = select(".switcher canvas");
    window.gl = c.getContext("webgl");
    window.old = pixels(c);
    window.mark = pixels(menu);
    const dim = [...old].filter((_, i) => i % 4 !== 3);
    const animations = document.getAnimations();
    const r = c.getBoundingClientRect();
    const property = animations.find((a) => a.id === "headline-arrival");
    window.views = animations
      .filter((a) => a.timeline instanceof ViewTimeline)
      .map((a) => [a, a.currentTime?.value ?? null]);
    const src = getComputedStyle(c).backgroundImage.split('"')[1];
    return {
      glRange: Math.max(...dim) - Math.min(...dim),
      glError: gl.getError(),
      coverage: +((c.width * c.height) / (devicePixelRatio ** 2 * r.width * r.height)).toFixed(3),
      photo: new URL(src).pathname,
      photoBytes: performance.getEntriesByName(src).at(-1)?.decodedBodySize || 0,
      dom: property?.effect.getTiming().duration || 0,
      xy: [
        Math.max(2, Math.min(innerWidth - 2, r.left + r.width * 0.64)),
        Math.max(2, Math.min(innerHeight - 2, r.top + r.height * 0.6)),
      ],
      views: views.length,
    };
  };
  window.checkMotion = () => ({
    glDelta: diff(old, pixels(hero)),
    riveDelta: diff(mark, pixels(select(".switcher canvas"))),
  });
  window.checkScroll = () => {
    const f = (window.film = select("[data-film]"));
    window.still = pixels(f);
    return {
      time: f.currentTime,
      viewsChanged: views.filter(
        ([a, p]) => a.currentTime?.value != null && a.currentTime.value !== p,
      ).length,
      scrolled: scrollY,
      scale: new DOMMatrix(getComputedStyle(select(".progress")).transform).a,
    };
  };
  window.checkFilm = () => ({
    videoDelta: diff(still, pixels(film)),
    endTime: film.currentTime,
    decoded: film.getVideoPlaybackQuality().totalVideoFrames,
  });
  window.readStory = () => {
    const vt = document.getAnimations().find((a) => a.animationName === "arrive");
    return {
      transition: vt?.effect.getTiming().duration || 0,
      retired: !hero.isConnected && gl.isContextLost() && film.paused,
      story: location.search,
    };
  };
}
(async () => {
  const sites = (
    await Promise.all(
      ["racing", "field", "object", "culture", "encore"].map(
        async (k) => (await import("./src/lib/" + k + "/sites.ts")).sites,
      ),
    )
  ).flat();
  fs.mkdirSync("audit/runs", { recursive: true });
  fs.mkdirSync("static/frames", { recursive: true });
  fs.writeFileSync("audit/catalog.json", JSON.stringify(sites));
  const b = await chromium.launch({
    args: [
      "--enable-unsafe-swiftshader",
      "--ignore-gpu-blocklist",
      "--disable-renderer-backgrounding",
      "--disable-background-timer-throttling",
      "--disable-backgrounding-occluded-windows",
    ],
  });
  const jobs = sizes
    .flatMap(([width, height]) =>
      sites.toSorted((a, b) => a.variant - b.variant).map((s) => ({ s, width, height })),
    )
    .filter(
      ({ s, width }) =>
        (!process.env.MATCH || new RegExp(process.env.MATCH).test(s.slug + "-" + width)) &&
        (!process.env.SAMPLE || s.variant === 0),
    );
  let n = 0,
    done = 0;
  async function worker() {
    const p = await b.newPage({ deviceScaleFactor: 0.6, viewport: { width: 1440, height: 900 } });
    p.setDefaultTimeout(12500);
    await p.addInitScript(setup);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (e) => {
      if (e.type() === "error") errors.push(e.text());
    });
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.status() + " " + r.url());
    });
    while (n < jobs.length) {
      const { s, width, height } = jobs[n++];
      const id = s.slug + "-" + width,
        out = "audit/runs/" + id + ".json";
      if (process.env.RESUME && fs.existsSync(out)) continue;
      const result = {
        id,
        width,
        height,
        slug: s.slug,
        group: s.group,
        engine: b.version(),
        errors,
      };
      errors.length = 0;
      try {
        await p.setViewportSize({ width, height });
        await p.goto(origin + "/?site=" + s.slug, { waitUntil: "domcontentloaded" });
        await p.waitForSelector("[data-gl][data-ready]");
        await p.waitForSelector('[data-rive="ready"]');
        Object.assign(result, await p.evaluate(() => begin()));
        result.photoSize = await p.evaluate(async (src) => {
          const im = new Image();
          im.src = src;
          await im.decode();
          return [im.naturalWidth, im.naturalHeight];
        }, result.photo);
        await p.mouse.move(...result.xy);
        await p.locator(".switcher button").click();
        await p.waitForSelector('[data-rive="open"]');
        Object.assign(result, await p.evaluate(() => checkMotion()));
        await p.keyboard.press("Escape");
        await p.waitForSelector('[data-rive="closed"]');
        await p.evaluate(() => document.fonts.ready);
        await p.evaluate(() => document.activeElement?.blur());
        result.home = await p.evaluate(() => layout());
        const img = await p.screenshot({ type: "jpeg", quality: 87 });
        if (width === 1440) {
          for (const dir of ["static/covers", "build/covers"])
            fs.writeFileSync(dir + "/" + s.slug + ".jpg", img);
        } else fs.writeFileSync("static/frames/" + id + ".jpg", img);
        await p.evaluate(() =>
          document.querySelector("video").scrollIntoView({ block: "center", behavior: "instant" }),
        );
        await p.waitForFunction(() => {
          const v = document.querySelector("video");
          return v.readyState >= 2 && v.currentTime > 0 && !v.paused;
        });
        Object.assign(result, await p.evaluate(() => checkScroll()));
        if (width === 1440)
          await p.screenshot({ path: "static/frames/" + id + "-film.jpg", quality: 80 });
        // Sample a later frame presented by the browser, even when the compositor is busy.
        await p.evaluate(
          () =>
            new Promise((resolve, reject) => {
              const stop = setTimeout(
                () => reject(new Error("Video stopped presenting frames")),
                3000,
              );
              const v = document.querySelector("video");
              const initial = v.currentTime;
              function later(now, meta) {
                if (meta.mediaTime - initial >= 0.24 || meta.mediaTime < initial - 0.5) {
                  clearTimeout(stop);
                  resolve();
                } else v.requestVideoFrameCallback(later);
              }
              v.requestVideoFrameCallback(later);
            }),
        );
        Object.assign(result, await p.evaluate(() => checkFilm()));
        await p.locator("[data-story]").first().click();
        await p.waitForSelector("[data-back]");
        await p.waitForFunction(
          () => document.getAnimations().some((a) => a.animationName === "arrive"),
          undefined,
          { timeout: 2000 },
        );
        Object.assign(result, await p.evaluate(() => readStory()));
        await p.evaluate(() => document.fonts.ready);
        result.detail = await p.evaluate(() => layout());
        result.framesAfterExit = await p.evaluate(async () => {
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          return framesPending.size;
        });
        if (width === 1440) {
          await p.evaluate(() =>
            Promise.all(
              document
                .getAnimations()
                .filter((a) => a.animationName === "arrive" || a.id === "headline-arrival")
                .map((a) => a.finished.catch(() => {})),
            ),
          );
          await p.screenshot({ path: "static/frames/" + id + "-story.jpg", quality: 80 });
        }
      } catch (e) {
        result.failure = e.message.slice(0, 240);
      }
      result.ok = !!(
        !result.failure &&
        !errors.length &&
        result.glRange > 10 &&
        !result.glError &&
        result.glDelta > 0 &&
        result.riveDelta > 0 &&
        result.dom > 0 &&
        result.photoSize[0] > 0 &&
        result.viewsChanged > 0 &&
        result.scale > 0 &&
        result.videoDelta > 0 &&
        result.transition &&
        result.framesAfterExit === 0 &&
        result.retired &&
        [result.home, result.detail].every(
          (x) => !x.overflow && !x.small.length && !x.edge.length && x.cls <= 0.05,
        )
      );
      fs.writeFileSync(out, JSON.stringify(result));
      if (!result.ok) console.log(id, JSON.stringify(result).slice(-700));
      if (++done % 16 === 0) console.log(done, jobs.length, new Date().toISOString());
    }
    await p.close();
  }
  await Promise.all(Array.from({ length: +process.env.JOBS || 7 }, worker));
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
