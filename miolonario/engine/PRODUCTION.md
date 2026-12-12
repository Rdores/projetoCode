# Production contract
Read only relevant style guide, this file and needed API. Episode 001 LEARNINGS.md is evidence, not a mandatory reread.
1. Lock approved audio and visual shot plan. Each shot: start/end, narration anchor, didactic purpose, composition, palette, camera, assets, support/lane/occlusion, initial/final poses, motion beats, captions, SFX, acceptance criteria.
2. Build integrated static frames before animation. Check feet, bases, doors, scale, silhouettes, typography and foreground/background. Flat frontal cartoon is default for 2D Rig; volume only when requested.
3. Run node --test miolonario/engine/*.test.mjs. Test one short representative HyperFrames scene including selectors and timeline seeking before batch production.
4. Animate in bounded batches. Check motion extremes, support and obstacle paths, cuts and actual rendered frames. Do not equate passing lint with visual approval.
5. Render final, verify format/audio and inspect. Report limitations of continuous playback. Preserve approved assets and classroom outro. Commit explicit files only.
flat-kit.mjs provides experimental frontal house, tree, floor and table with local anchors. scene2d.mjs handles static logical lanes and horizontal obstacle preflight; no live physics or automatic GSAP integration. Do not claim visual approval until inspected. Use environment.mjs only when parallel projection is appropriate.
