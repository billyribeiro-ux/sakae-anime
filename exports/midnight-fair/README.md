# The Midnight Fair · Volume VIII

400 standalone studies in 16 collections. Use a local Vite+ preview from the repository root.

```sh
cd verifiers/harness
vp preview ../../exports/midnight-fair --outDir site --host 127.0.0.1 --port 4319 --strictPort
```

Open [the Highlights tour](http://127.0.0.1:4319/?volume=9), [the gallery](http://127.0.0.1:4319/) or [browser evidence](http://127.0.0.1:4319/evidence.html). Open a work to play it. Arrow keys navigate, Escape returns and mobile controls follow each work. Use Inspect to see the component and official frames. Stars are stored in this browser at this local address. Choose All 400 to search across the fair.

The departmental inbox and site/scenes contain identical source, metadata, verdict and PNG files. No training split or promotion is included. Scene files share some art and interaction families. Similarity and source counts help with review and do not imply independent artistic judgments.

The review directory archives the player and local measurement scripts for inspection. They reference temporary worker paths from this run. For repeatable individual verification, use the project verifier against a scene folder from the repository root.

```sh
node scripts/verify_scene.mjs inbox/04_3d_worlds_camera_flights_postprocessing/SFT-04-O901
```

A new verification replaces that scene's render captures and verdict in the inbox. The static gallery remains a snapshot.
