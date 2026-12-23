# r3f-vector-effects

React Three Fiber components for vector-like effects in 3D: ribbons, neon curves, trails, dashes, soft panels.

## Boundaries

- `src/geometry` samples paths and builds buffers without React. `src/materials` owns the shaders. `src/components` connects both to React and the frame loop.
- Everything runs on ordinary `BufferGeometry` and WebGL `ShaderMaterial`. Nothing may require WebGPU.
- `react`, `three` and `@react-three/fiber` are peer dependencies. `@react-three/drei` is only for the examples.
- `src/experimental` may change. Everything else that `src/index.ts` exports is public API; record changes in `CHANGELOG.md`.
- Components dispose of the geometry and materials they create, and do not allocate in the frame loop.

## Checks

`bun run check`. Before a release `bun run pack:check` (see `RELEASING.md`; publishing is an owner action). Unit tests do not show how an effect looks: check visual changes in `bun run demo`.
