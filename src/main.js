import { createEngine } from './engine.js';
import { buildWorld } from './world.js';

const canvas = document.getElementById('game');
let world = null;
const engine = createEngine(canvas, () => {
  if (world) world.figure.rotation.y = Math.sin(Date.now() * 0.0003) * 0.15;
});
world = buildWorld(engine.scene);
