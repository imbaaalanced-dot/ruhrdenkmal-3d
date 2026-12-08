import * as THREE from 'three';

export function createEngine(canvas, onFrame) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1a0c10);
  scene.fog = new THREE.Fog(0x1a0c10, 40, 90);

  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  const azimuth = Math.PI / 4;

  function placeCamera() {
    const aspect = window.innerWidth / window.innerHeight;
    const viewSize = 14;
    camera.left = -viewSize * aspect;
    camera.right = viewSize * aspect;
    camera.top = viewSize;
    camera.bottom = -viewSize;
    camera.position.set(20 * Math.cos(azimuth), 20, 20 * Math.sin(azimuth));
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }

  const hemi = new THREE.HemisphereLight(0x8a7a8a, 0x1a0c10, 0.9);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xe8c66a, 1.2);
  sun.position.set(12, 20, 8);
  scene.add(sun);

  function resize() {
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    placeCamera();
  }
  window.addEventListener('resize', resize);
  resize();

  let running = true;
  function loop() {
    if (!running) return;
    if (onFrame) onFrame();
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }
  loop();

  return {
    renderer,
    scene,
    camera,
    stop() { running = false; }
  };
}
