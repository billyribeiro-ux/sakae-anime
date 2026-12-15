# Longform · Motion Atlas 07

Open the [420 new sites](http://127.0.0.1:4330/) or the [review table](http://127.0.0.1:4330/results.html). Every title has an independent address under /sites, a small preview and a full-page capture. Use the industry, art direction, number of sections and wave filters together. For example, [Finance](http://127.0.0.1:4330/?industry=Finance) shows 20 pages, and [wave one](http://127.0.0.1:4330/?wave=1) shows five in every industry.

Each edition interprets a brief using a shared Svelte player, one of 20 visual directions and one of 20 interactive tools. The 21 opening briefs use the eight planned chapter names. The other stories use a combination of selection, film, close reading, interactive editing, proof and export sections. Some controls model the activity in simplified form. The photographs and silent reference films are from earlier volumes. See sources.json for photo URLs. The film may illustrate the subject generally rather than document a particular event. The drum loops are synthesized. The schedules, account balances and performance comparisons are fictional examples. No orders, account changes or reservations are submitted.

## Using the sites

Scroll down and back up to draw and reverse the opening illustration. Each of the three captions follows a choice in the page. Continue to the film to move through it using the scroll position. Using the video controls gives you manual playback until you choose Sync film to scroll. Open the top right menu to jump directly to a section.

[Compare ten original and revised pages](http://127.0.0.1:4330/comparison/) at matching scroll distances. The review table links a mid-scroll frame for each site.

Change the selection, work with the editor and save at the bottom of the page. Reset removes the saved selection for that page. Save uses this browser's local storage. Download exports the current study in JSON, PNG, SVG or CSV depending on the tool. Use sample details only. Keyboard users can navigate with Tab, change a slider with the arrow keys and close the menu with Escape. Reduced motion also skips pinned scenes, film scrubbing and smooth jumps. The audio tool starts on request.

## Preview

In the extracted Longform directory with Vite+ available, run the following command.

```sh
EDITION=site vp preview --config preview.ts --host 127.0.0.1 --port 4330 --strictPort --bypass-lock
```

From the original exports/atlas-frontiers workspace, use this command instead.

```sh
EDITION=audit/flagship/dist vp preview --config preview.ts --host 127.0.0.1 --port 4330 --strictPort --bypass-lock
```

The ZIP contains the static website and a source snapshot. The ZIP download link is available on the workspace preview. The original 4,000 sites remain in their own galleries. The combined CSV lists those addresses and requires their original servers on ports 4325, 4326, 4328 and 4329.

## Reproduction in the original workspace

This build uses the approved planning directory, the original media directories, the existing Rive runtime and the current frontiers dependencies. Keep them in their original locations. No model training or data promotion is involved.

```sh
pnpm exec svelte-kit sync
vp check
pnpm exec tsc --noEmit
vp test run
vp build --config flagship.config.ts
python3 flagship/make.py
```

Start the workspace preview, point PLAYWRIGHT_BROWSERS_PATH at the local Chromium installation, set SVELTE_MCP to the installed official Svelte MCP executable, and run the following.

```sh
python3 flagship/autofix.py
node flagship/check.cjs all
node flagship/transitions.cjs
node flagship/compare.cjs after
node flagship/interaction.cjs
node flagship/frames.cjs
python3 flagship/release.py --preview
node flagship/gallery.cjs
python3 flagship/release.py
```

The page checks use reduced motion for stable preview captures. The movement run compares illustration pixels at three scroll positions and on reversal, measures pin drift, and checks caption order and video time in both directions at three viewport sizes. The boundary count describes geometry only. A separate desktop run samples 25 illustration positions and compares three decoded video frames on the first site in each industry. The wheel and manual playback test uses Night endurance. The before captures in site/comparison are archival. Preserve them when regenerating the revised captures. These checks do not assign visual scores or establish frame rate on every device.
