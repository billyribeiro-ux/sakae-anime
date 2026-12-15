# Motion atlas · Volume III

400 standalone studies in 12 collections. Use a local Vite+ preview from the repository root.

```sh
cd verifiers/harness
vp preview ../../exports/motion-atlas --outDir site --host 127.0.0.1 --port 4316 --strictPort
```

Open [the atlas](http://127.0.0.1:4316/) or [browser evidence](http://127.0.0.1:4316/evidence.html). Open a work to play it. Arrow keys navigate, Escape returns and mobile controls follow each work. Use Inspect to see the component and official frames. Media studies use an offline plate.ts containing the encoded asset. Exclude those asset bytes from any training text. Source details appear in credits.html and the individual metadata.

The departmental inbox and site/scenes contain identical source, metadata, verdict and PNG files. No training split or promotion is included. Scene files share some art and interaction families. Similarity and source counts help with review and do not imply independent artistic judgments.

The review directory archives the player and local measurement scripts for inspection. They reference temporary worker paths from this run. For repeatable individual verification, use the project verifier against a scene folder from the repository root.

```sh
node scripts/verify_scene.mjs inbox/04_3d_worlds_camera_flights_postprocessing/SFT-04-O401
```

A new verification replaces that scene's render captures and verdict in the inbox. The static gallery remains a snapshot.
