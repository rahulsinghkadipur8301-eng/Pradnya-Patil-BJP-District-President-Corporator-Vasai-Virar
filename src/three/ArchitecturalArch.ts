import * as THREE from "three";

export interface ArchitecturalArchResult {
  group: THREE.Group;
  dispose: () => void;
}

export function buildArchitecturalArch(): ArchitecturalArchResult {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const sandstoneMat = new THREE.MeshStandardMaterial({
    color: 0xd9c7ad,
    roughness: 0.72,
    metalness: 0.08,
  });

  const bronzeGoldMat = new THREE.MeshStandardMaterial({
    color: 0xb89455,
    roughness: 0.28,
    metalness: 0.85,
  });
  materials.push(sandstoneMat, bronzeGoldMat);

  // Turned Maharashtrian Pillars using LatheGeometry
  const lathePoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.36, 0.0),
    new THREE.Vector2(0.36, 0.25),
    new THREE.Vector2(0.24, 0.42),
    new THREE.Vector2(0.22, 2.75),
    new THREE.Vector2(0.32, 3.05),
    new THREE.Vector2(0.38, 3.25),
    new THREE.Vector2(0.0, 3.25),
  ];
  const pillarGeo = new THREE.LatheGeometry(lathePoints, 20);
  geometries.push(pillarGeo);

  const leftPillar = new THREE.Mesh(pillarGeo, sandstoneMat);
  leftPillar.position.set(-2.3, 0, -2.5);
  group.add(leftPillar);

  const rightPillar = new THREE.Mesh(pillarGeo, sandstoneMat);
  rightPillar.position.set(2.3, 0, -2.5);
  group.add(rightPillar);

  // Cusped arch crown (ExtrudeGeometry)
  const crownShape = new THREE.Shape();
  crownShape.moveTo(-2.65, 3.25);
  crownShape.lineTo(-2.65, 4.35);
  crownShape.lineTo(2.65, 4.35);
  crownShape.lineTo(2.65, 3.25);
  crownShape.lineTo(2.1, 3.25);
  crownShape.absarc(0, 3.25, 2.1, 0, Math.PI, false);
  crownShape.closePath();

  const crownGeo = new THREE.ExtrudeGeometry(crownShape, {
    depth: 0.45,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.04,
    bevelThickness: 0.04,
  });
  geometries.push(crownGeo);

  const crown = new THREE.Mesh(crownGeo, sandstoneMat);
  crown.position.set(0, 0, -2.72);
  group.add(crown);

  // Antique-gold inner arch ring accent
  const ringGeo = new THREE.TorusGeometry(2.12, 0.035, 10, 48, Math.PI);
  geometries.push(ringGeo);
  const ring = new THREE.Mesh(ringGeo, bronzeGoldMat);
  ring.position.set(0, 3.25, -2.24);
  group.add(ring);

  return {
    group,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
