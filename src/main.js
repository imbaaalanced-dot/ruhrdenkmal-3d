import { createEngine } from './engine.js';
import { buildWorld } from './world.js';
import { tryLoadMonument } from './loader.js';

const canvas = document.getElementById('game');
let world = null;
const engine = createEngine(canvas, () => {
  if (world) world.top.rotation.y += 0.01;
});
world = buildWorld(engine.scene);
tryLoadMonument(engine.scene, world.monument);
