import * as THREE from 'three';

export function buildWorld(scene) {
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(30, 48),
    new THREE.MeshStandardMaterial({ color: 0x2a1a16, roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  const monument = new THREE.Group();

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(2.2, 2.6, 0.8, 24),
    new THREE.MeshStandardMaterial({ color: 0x6a6a72, roughness: 0.8 })
  );
  base.position.y = 0.4;
  monument.add(base);

  const pillar = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 5, 1.2),
    new THREE.MeshStandardMaterial({ color: 0x8a8a94, roughness: 0.7 })
  );
  pillar.position.y = 3.3;
  monument.add(pillar);

  const top = new THREE.Mesh(
    new THREE.ConeGeometry(1.4, 2.2, 4),
    new THREE.MeshStandardMaterial({ color: 0xc9864a, roughness: 0.5 })
  );
  top.position.y = 6.7;
  top.rotation.y = Math.PI / 4;
  monument.add(top);

  scene.add(monument);

  const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x3a2a1a, roughness: 1 });
  const crownMaterial = new THREE.MeshStandardMaterial({ color: 0x24402a, roughness: 1 });
  for (let i = 0; i < 10; i++) {
    const angle = (i / 10) * Math.PI * 2 + 0.35;
    const radius = 12 + (i % 3) * 3;
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.2, 8), trunkMaterial);
    trunk.position.y = 0.6;
    const crown = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.6, 8), crownMaterial);
    crown.position.y = 2.4;
    tree.add(trunk, crown);
    tree.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
    scene.add(tree);
  }

  return { monument, top };
}
