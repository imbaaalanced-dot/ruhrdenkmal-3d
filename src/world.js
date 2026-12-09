import * as THREE from 'three';

function makeStoneTexture(baseColor = '#7a7268', mortarColor = '#5a544a', rows = 6, cols = 8) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = mortarColor;
  ctx.fillRect(0, 0, 512, 512);
  const rowH = 512 / rows;
  const colW = 512 / cols;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * colW * 0.5;
    for (let c = -1; c < cols + 1; c++) {
      const x = c * colW + offset + 3;
      const y = r * rowH + 3;
      const w = colW - 6;
      const h = rowH - 6;
      const shade = 0.85 + Math.random() * 0.3;
      const rC = Math.floor(parseInt(baseColor.slice(1, 3), 16) * shade);
      const gC = Math.floor(parseInt(baseColor.slice(3, 5), 16) * shade);
      const bC = Math.floor(parseInt(baseColor.slice(5, 7), 16) * shade);
      ctx.fillStyle = `rgb(${rC},${gC},${bC})`;
      ctx.fillRect(x, y, w, h);
      if (Math.random() > 0.7) {
        ctx.fillStyle = 'rgba(40,50,35,0.25)';
        ctx.beginPath();
        ctx.arc(x + Math.random() * w, y + Math.random() * h, 4 + Math.random() * 10, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function makeTextTexture(text, width = 512, height = 128, fontSize = 42) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#6a6258';
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#d8cfc0';
  ctx.font = `bold ${fontSize}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height / 2);
  return new THREE.CanvasTexture(canvas);
}

function stoneMat(texture, repeatX = 1, repeatY = 1) {
  const t = texture.clone();
  t.repeat.set(repeatX, repeatY);
  t.needsUpdate = true;
  return new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, metalness: 0.05 });
}

export function buildWorld(scene) {
  const stoneTex = makeStoneTexture();

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(40, 48),
    new THREE.MeshStandardMaterial({ color: 0x2a2018, roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  const paveTex = makeStoneTexture('#4a443c', '#38342c', 10, 10);
  const pave = new THREE.Mesh(
    new THREE.CircleGeometry(9, 32),
    stoneMat(paveTex, 3, 3)
  );
  pave.rotation.x = -Math.PI / 2;
  pave.position.y = 0.02;
  scene.add(pave);

  const monument = new THREE.Group();

  const stepMat = stoneMat(stoneTex, 2, 0.5);
  const steps = [];
  for (let i = 0; i < 3; i++) {
    const w = 10 - i * 1.6;
    const d = 7 - i * 1.2;
    const step = new THREE.Mesh(new THREE.BoxGeometry(w, 0.35, d), stepMat);
    step.position.set(0, 0.175 + i * 0.35, 0);
    steps.push(step);
    monument.add(step);
  }
  const platformTop = 3 * 0.35;

  const wallMat = stoneMat(stoneTex, 2, 2);
  const wallGroup = new THREE.Group();
  wallGroup.position.set(0, platformTop, -1.2);

  const wallWidth = 6;
  const wallHeight = 5.5;
  const wallDepth = 0.7;
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(wallWidth, wallHeight, wallDepth), wallMat);
  backWall.position.set(0, wallHeight / 2, 0);
  wallGroup.add(backWall);

  const gableHeight = 2.2;
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-wallWidth / 2, 0);
  gableShape.lineTo(wallWidth / 2, 0);
  gableShape.lineTo(0, gableHeight);
  gableShape.lineTo(-wallWidth / 2, 0);
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: wallDepth, bevelEnabled: false });
  const gable = new THREE.Mesh(gableGeo, wallMat);
  gable.position.set(0, wallHeight, -wallDepth / 2);
  wallGroup.add(gable);

  const columnMat = stoneMat(stoneTex, 1, 3);
  const colH = 6.5;
  for (const side of [-1, 1]) {
    const col = new THREE.Group();
    col.position.set(side * (wallWidth / 2 + 0.9), 0, -1.2);

    const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.6, 1.1), stoneMat(stoneTex, 1, 0.3));
    base.position.y = 0.3;
    col.add(base);

    const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.7, colH, 0.7), columnMat);
    shaft.position.y = 0.6 + colH / 2;
    col.add(shaft);

    for (let i = 0; i < 4; i++) {
      const groove = new THREE.Mesh(
        new THREE.BoxGeometry(0.74, 0.08, 0.74),
        new THREE.MeshStandardMaterial({ color: 0x4a443c, roughness: 1 })
      );
      groove.position.y = 1.2 + i * 1.4;
      col.add(groove);
    }

    const capital = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.5, 1.0), stoneMat(stoneTex, 1, 0.3));
    capital.position.y = 0.6 + colH + 0.25;
    col.add(capital);

    const topBlock = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.35, 0.8), stoneMat(stoneTex, 1, 0.2));
    topBlock.position.y = 0.6 + colH + 0.68;
    col.add(topBlock);

    monument.add(col);
  }

  monument.add(wallGroup);

  const pedestalGroup = new THREE.Group();
  pedestalGroup.position.set(0, platformTop, 2.2);

  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.6, 1.6), stoneMat(stoneTex, 1, 1));
  pedestal.position.y = 0.8;
  pedestalGroup.add(pedestal);

  const inscription1 = new THREE.Mesh(
    new THREE.PlaneGeometry(2.0, 0.4),
    new THREE.MeshStandardMaterial({ map: makeTextTexture('DEUTSCHLAND FÜR DICH', 512, 96, 36), roughness: 0.9 })
  );
  inscription1.position.set(0, 1.1, 0.82);
  pedestalGroup.add(inscription1);

  const inscription2 = new THREE.Mesh(
    new THREE.PlaneGeometry(1.6, 0.35),
    new THREE.MeshStandardMaterial({ map: makeTextTexture('FELDKANONE', 512, 96, 40), roughness: 0.9 })
  );
  inscription2.position.set(0, 0.6, 0.82);
  pedestalGroup.add(inscription2);

  monument.add(pedestalGroup);

  const figure = new THREE.Group();
  figure.position.set(0, platformTop + 1.6, 2.2);

  const figMat = new THREE.MeshStandardMaterial({ color: 0x8a8278, roughness: 0.85 });

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 0.9, 10), figMat);
  torso.position.y = 0.75;
  torso.rotation.x = -0.15;
  figure.add(torso);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), figMat);
  head.position.set(0, 1.35, 0.05);
  figure.add(head);

  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2.2), figMat);
  helmet.position.set(0, 1.38, 0.05);
  figure.add(helmet);

  const helmetRim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.05, 8, 16), figMat);
  helmetRim.position.set(0, 1.38, 0.05);
  helmetRim.rotation.x = Math.PI / 2;
  figure.add(helmetRim);

  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.7, 8), figMat);
    leg.position.set(side * 0.18, 0.35, 0.15);
    leg.rotation.x = 1.2;
    figure.add(leg);

    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.65, 8), figMat);
    arm.position.set(side * 0.42, 0.85, 0.1);
    arm.rotation.x = -0.5;
    arm.rotation.z = side * 0.3;
    figure.add(arm);
  }

  const cloak = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.3, 8, 1, true), new THREE.MeshStandardMaterial({ color: 0x6a6258, roughness: 1, side: THREE.DoubleSide }));
  cloak.position.set(0, 0.7, -0.15);
  cloak.rotation.x = 0.2;
  figure.add(cloak);

  monument.add(figure);

  scene.add(monument);

  const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x3a2a1a, roughness: 1 });
  const crownMaterial = new THREE.MeshStandardMaterial({ color: 0x2a3a20, roughness: 1 });
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 + 0.3;
    const radius = 14 + (i % 3) * 4;
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 1.5, 8), trunkMaterial);
    trunk.position.y = 0.75;
    const crown = new THREE.Mesh(new THREE.ConeGeometry(1.3, 3.0, 8), crownMaterial);
    crown.position.y = 2.8;
    tree.add(trunk, crown);
    tree.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
    scene.add(tree);
  }

  return { monument, figure };
}
