# Rushes · Motion Atlas 05

## View locally

The active gallery is [Rushes](http://127.0.0.1:4328/). The older galleries remain on ports 4325 and 4326. Inside this workspace run the following from exports/atlas-frontiers if the server has stopped.

```sh
EDITION=audit/after/dist vp preview --config preview.ts --host 127.0.0.1 --port 4328 --strictPort
```

The downloadable archive contains the rendered site directory and selected source files. After extraction, run this from the rushes directory with Vite Plus installed. Use a free local port if the workspace preview is running.

```sh
EDITION=site vp preview --config preview.ts --host 127.0.0.1 --port 4330 --strictPort
```

Use the root URL. The app loads fonts, media and modules from the server root. The Earlier sites link requires the original local gallery. Each file under records has a distinct score and uses shared artwork modules. Keep the site directory together.

## Use the collection

Choose Websites or Projects. Search a title, family or ID, including F12000 or W00501. Select any card. Scroll in either direction to scrub, use the time slider or use Left and Right for shot changes. Space toggles playback when a form control is not focused. Studio opens the live monitor, shot list and specialized controls. Save records settings and time in that browser, and Remove save forgets them. Audio is opt-in. A reduced motion preference pauses autoplay.

Open Results in the gallery footer for methodology and browser evidence. The collection is an exhibition and creative tool. No training datasets or models were modified.

## Workspace reproduction

From the original atlas-frontiers workspace use the pinned packages. The new score modules live in static/after. The source snapshot in the archive supplements the served site, and does not include the entire previous gallery or its dependencies.

```sh
pnpm exec svelte-kit sync
vp check
pnpm exec tsc --noEmit
vp test run
vp build
vp build --config after.config.ts
mkdir -p audit/after/dist/records audit/after/dist/thumb
node after_make.mjs
```

While the Rushes preview runs, use the installed Playwright engines. The rendering harness loads /probe.html from the workspace preview. Run the legacy probes with the updated original application on port 4326.

```sh
export PLAYWRIGHT_BROWSERS_PATH="$(cd ../atlas-web/audit/engines && pwd)"
node after_render.cjs
node after_visit.cjs
node audit/after/studio.cjs
node audit/after/routes.cjs
node audit/after/pace.cjs
node audit/after/example.cjs
node audit/after/navigation.cjs
node audit/after/navigation.cjs --motion
python3 after_release.py
```

The ZIP check and SHA-256 are written after all report assertions pass. The download link requires the original local server since the archive excludes itself.
