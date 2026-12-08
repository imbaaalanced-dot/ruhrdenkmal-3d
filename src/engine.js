import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function createEngine(canvas, onFrame) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1a0c10);
  scene.fog = new THREE.Fog(0x1a0c10, 40, 90);

  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  const viewSize = 14;
  const azimuth = Math.PI / 4;
  camera.position.set(20 * Math.cos(azimuth), 20, 20 * Math.sin(azimuth));

  const hemi = new THREE.HemisphereLight(0x8a7a8a, 0x1a0c10, 0.9);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xe8c66a, 1.2);
  sun.position.set(12, 20, 8);
  scene.add(sun);

  const controls = new OrbitControls(camera, canvas);
  controls.target.set(0, 3, 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minZoom = 0.5;
  controls.maxZoom = 4;

  function resize() {
    const aspect = window.innerWidth / window.innerHeight;
    camera.left = -viewSize * aspect;
    camera.right = viewSize * aspect;
    camera.top = viewSize;
    camera.bottom = -viewSize;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  }
  window.addEventListener('resize', resize);
  resize();

  let running = true;
  function loop() {
    if (!running) return;
    if (onFrame) onFrame();
    controls.update();
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }
  loop();

  return {
    renderer,
    scene,
    camera,
    controls,
    stop() { running = false; }
  };
}
