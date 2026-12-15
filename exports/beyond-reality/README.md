# Sakae Anime · Scene Library

Open [all 4,800 scenes](http://127.0.0.1:4320/), [New Frontiers](http://127.0.0.1:4320/?volume=14), the [64 new collections](http://127.0.0.1:4320/frontiers/collections.html) or the [balance audit](http://127.0.0.1:4320/frontiers/evidence.html). The original 3,200 are available [together](http://127.0.0.1:4320/?volume=15) and as volumes I through IX.

Start the local server from the project root if needed.

```sh
cd verifiers/harness
vp preview ../../exports/beyond-reality --outDir site --host 127.0.0.1 --port 4320 --strictPort
```

Select a scene to play it. Use the arrow keys to move between scenes and Escape to return. Touch controls follow each work. Inspect shows the brief, source, and recorded frames. The browser keeps stars at this local address. Clear filters resets your view.

## Volumes X through XIII

The four volumes add 1,600 works in 64 collections of 25. For the before-and-after audit, choose Original, Added or Final on the balance page. Each count opens the matching scenes. All 12 populated departments have 400 scenes, each of the 10 assigned visual worlds has 480 and each intersection has 40. Department 14 already had 400 and needed no additions. Departments 12 and 13 have separate training formats outside this gallery.

Technique counts use source patterns and can overlap. Visual worlds use the assigned metadata. The collections share some rendering and interaction code. The similarity check compares two captured views per scene. The browser measurements and visual comparisons do not establish artistic quality, physical device performance or human preference.

The site/frontiers/scenes directory mirrors the 1,600 new departmental inbox folders. Each folder includes the source files, metadata, three PNG captures and the individual verification result. The site/frontiers directory also contains phone and desktop thumbnails, tablet previews, six-frame phone strips and JSON evidence. Older works stay under site/scenes and site/archive/scenes. No training split or model was changed.

Review files in review/frontiers include the gallery inputs, verification tooling and logs. Build and review scripts reference temporary worker paths from this run. For individual verification use the project script from the repository root.

```sh
node scripts/verify_scene.mjs inbox/04_3d_worlds_camera_flights_postprocessing/SFT-04-O1001
```

Reverification replaces the selected inbox folder's captures and verdict. The static gallery remains a snapshot.
