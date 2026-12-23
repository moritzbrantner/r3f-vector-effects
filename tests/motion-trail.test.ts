import { act, createRoot, extend } from "@react-three/fiber";
import * as React from "react";
import * as THREE from "three";
import { expect, it } from "vitest";
import { MotionTrail } from "../src/react";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

extend({ Mesh: THREE.Mesh });

const renderer = {
  render() {},
  setPixelRatio() {},
  setSize() {},
  dispose() {},
  forceContextLoss() {},
  shadowMap: {},
  xr: { addEventListener() {}, removeEventListener() {} },
} as unknown as THREE.WebGLRenderer;

it("extends the trail geometry as the target moves and caps it at maxPoints", async () => {
  const canvas = { width: 10, height: 10, style: {} } as unknown as HTMLCanvasElement;
  const root = createRoot(canvas);
  const target = new THREE.Object3D();
  const trail = React.createRef<THREE.Mesh>();

  await act(async () => {
    await root.configure({
      gl: renderer,
      frameloop: "never",
      size: { width: 10, height: 10, top: 0, left: 0 },
    });
  });
  const store = await act(async () =>
    root.render(
      React.createElement(MotionTrail, {
        ref: trail,
        targetRef: { current: target },
        maxPoints: 4,
        updateEvery: 0,
      }),
    ),
  );

  const moveTo = async (x: number, time: number) => {
    target.position.x = x;
    await act(async () => store.getState().advance(time));
  };
  const extent = () => {
    const box = trail.current?.geometry.boundingBox;
    return [box?.min.x, box?.max.x];
  };

  for (let x = 0; x <= 3; x += 1) {
    await moveTo(x, x + 1);
  }
  expect(extent()).toEqual([0, 3]);

  await moveTo(4, 5);
  expect(extent()).toEqual([1, 4]);

  await act(async () => root.unmount());
});
