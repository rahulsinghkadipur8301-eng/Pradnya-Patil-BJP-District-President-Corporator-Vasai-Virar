import * as THREE from "three";

export interface VasaiFortResult {
  group: THREE.Group;
  dispose: () => void;
}

export function buildVasaiFort(stoneTextures: {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}): VasaiFortResult {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: stoneTextures.map,
    bumpMap: stoneTextures.bumpMap,
    bumpScale: 0.08,
    roughness: 0.88,
    metalness: 0.04,
  });
  materials.push(stoneMat);

  const goldLineMat = new THREE.MeshStandardMaterial({
    color: 0xb89455,
    roughness: 0.35,
    metalness: 0.72,
    transparent: true,
    opacity: 0.85,
  });
  materials.push(goldLineMat);

  const foliageMat = new THREE.MeshStandardMaterial({
    color: 0x174c3c,
    roughness: 0.82,
    metalness: 0.02,
  });
  materials.push(foliageMat);

  // 1. Primary Fort Bastion Base & Rampart Wall
  const baseGeo = new THREE.BoxGeometry(11.5, 1.4, 2.2);
  geometries.push(baseGeo);
  const baseMesh = new THREE.Mesh(baseGeo, stoneMat);
  baseMesh.position.set(0, 0.7, -5.2);
  baseMesh.receiveShadow = true;
  baseMesh.castShadow = true;
  group.add(baseMesh);

  // 2. Arched Vasai Gateway (ExtrudeGeometry with arched cutout)
  const archShape = new THREE.Shape();
  archShape.moveTo(-2.4, 0);
  archShape.lineTo(-2.4, 3.2);
  archShape.lineTo(2.4, 3.2);
  archShape.lineTo(2.4, 0);
  archShape.lineTo(1.15, 0);
  archShape.lineTo(1.15, 1.55);
  archShape.absarc(0, 1.55, 1.15, 0, Math.PI, false);
  archShape.lineTo(-1.15, 0);
  archShape.closePath();

  const archGeo = new THREE.ExtrudeGeometry(archShape, {
    depth: 0.9,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.05,
    bevelThickness: 0.05,
  });
  geometries.push(archGeo);
  const gateway = new THREE.Mesh(archGeo, stoneMat);
  gateway.position.set(-2.5, 1.35, -5.4);
  gateway.castShadow = true;
  gateway.receiveShadow = true;
  group.add(gateway);

  // 3. Flanking Watchtowers (Bastion turrets)
  const towerGeo = new THREE.CylinderGeometry(0.95, 1.15, 4.2, 18);
  geometries.push(towerGeo);
  const leftTower = new THREE.Mesh(towerGeo, stoneMat);
  leftTower.position.set(-6.2, 2.1, -5.0);
  leftTower.castShadow = true;
  group.add(leftTower);

  const rightTower = new THREE.Mesh(towerGeo, stoneMat);
  rightTower.position.set(5.4, 2.0, -5.5);
  rightTower.castShadow = true;
  group.add(rightTower);

  // 4. Battlement Merlons (Crenellations along rampart)
  const merlonGeo = new THREE.BoxGeometry(0.55, 0.45, 0.5);
  geometries.push(merlonGeo);
  for (let i = -5; i <= 4; i++) {
    const m = new THREE.Mesh(merlonGeo, stoneMat);
    m.position.set(i * 1.05, 1.62, -4.35);
    group.add(m);
  }

  // 5. Fine Antique-Gold Architectural Linework Frame
  const archLinePoints: THREE.Vector3[] = [];
  for (let i = 0; i <= 24; i++) {
    const angle = (i / 24) * Math.PI;
    archLinePoints.push(
      new THREE.Vector3(Math.cos(angle) * 1.25 - 2.5, 2.9 + Math.sin(angle) * 1.25, -4.42)
    );
  }
  const lineGeo = new THREE.BufferGeometry().setFromPoints(archLinePoints);
  geometries.push(lineGeo);
  const lineMat = new THREE.LineBasicMaterial({color: 0xb89455, transparent: true, opacity: 0.72});
  materials.push(lineMat);
  group.add(new THREE.Line(lineGeo, lineMat));

  const goldTrimGeo = new THREE.BoxGeometry(11.6, 0.05, 0.06);
  geometries.push(goldTrimGeo);
  const goldTrim = new THREE.Mesh(goldTrimGeo, goldLineMat);
  goldTrim.position.set(0, 1.41, -4.08);
  group.add(goldTrim);

  // 6. Distant Coastal Palm Silhouettes (Multi-part trunk + fronds)
  const trunkGeo = new THREE.CylinderGeometry(0.06, 0.13, 3.6, 8);
  const frondGeo = new THREE.ConeGeometry(0.75, 1.4, 5);
  geometries.push(trunkGeo, frondGeo);

  const palmCoords = [
    [-7.6, -6.2, 0.1],
    [6.8, -6.8, -0.08],
    [8.2, -7.5, 0.12],
  ];
  palmCoords.forEach(([px, pz, tilt]) => {
    const palm = new THREE.Group();
    const trunk = new THREE.Mesh(trunkGeo, foliageMat);
    trunk.position.y = 1.8;
    trunk.rotation.z = tilt;
    palm.add(trunk);

    for (let f = 0; f < 5; f++) {
      const frond = new THREE.Mesh(frondGeo, foliageMat);
      frond.position.set(-tilt * 1.4, 3.5, 0);
      frond.rotation.z = Math.PI * 0.42;
      frond.rotation.y = (f / 5) * Math.PI * 2;
      palm.add(frond);
    }
    palm.position.set(px, 0, pz);
    group.add(palm);
  });

  return {
    group,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
