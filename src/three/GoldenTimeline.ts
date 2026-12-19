import * as THREE from "three";

export interface GoldenTimelineResult {
  group: THREE.Group;
  updateProgress: (scrollProgress: number) => void;
  dispose: () => void;
}

export function buildGoldenTimeline(): GoldenTimelineResult {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.6, 0.35, -1.0),
    new THREE.Vector3(-0.8, 0.75, -2.2),
    new THREE.Vector3(1.1, 1.1, -2.8),
    new THREE.Vector3(2.4, 1.45, -1.6),
    new THREE.Vector3(0.4, 1.85, -3.5),
  ]);

  const tubeGeo = new THREE.TubeGeometry(curve, 64, 0.028, 8, false);
  geometries.push(tubeGeo);

  const tubeMat = new THREE.MeshStandardMaterial({
    color: 0xb89455,
    emissive: 0xf47b20,
    emissiveIntensity: 0.25,
    roughness: 0.28,
    metalness: 0.85,
    transparent: true,
    opacity: 0.85,
  });
  materials.push(tubeMat);

  const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
  group.add(tubeMesh);

  const nodeGeo = new THREE.OctahedronGeometry(0.09, 1);
  geometries.push(nodeGeo);
  const nodeMat = new THREE.MeshStandardMaterial({
    color: 0xf47b20,
    emissive: 0xb89455,
    emissiveIntensity: 0.5,
    roughness: 0.2,
    metalness: 0.9,
  });
  materials.push(nodeMat);

  [0.15, 0.4, 0.68, 0.92].forEach((t) => {
    const pt = curve.getPointAt(t);
    const node = new THREE.Mesh(nodeGeo, nodeMat);
    node.position.copy(pt);
    group.add(node);
  });

  return {
    group,
    updateProgress: (p: number) => {
      const journeyActive = THREE.MathUtils.smoothstep(p, 0.38, 0.66) * (1 - THREE.MathUtils.smoothstep(p, 0.68, 0.82));
      group.visible = journeyActive > 0.02;
      tubeMat.opacity = 0.85 * journeyActive;
      tubeMat.emissiveIntensity = 0.2 + 0.55 * journeyActive;
    },
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
