import * as THREE from "three";

export function createStoneTextures(maxAnisotropy = 4): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 256;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext("2d")!;

  cCtx.fillStyle = "#C9B99F";
  cCtx.fillRect(0, 0, size, size);

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d")!;
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);

  // Subtle ashlar masonry courses (Vasai basalt/laterite warm stone)
  const rows = 8;
  const rowH = size / rows;
  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    const cols = 4;
    const colW = size / cols;
    const offset = r % 2 === 0 ? 0 : colW * 0.5;
    for (let c = -1; c <= cols; c++) {
      const x = c * colW + offset;
      const shade = 185 + ((r * 17 + c * 29) % 24) - 12;
      cCtx.fillStyle = `rgb(${shade}, ${shade - 14}, ${shade - 32})`;
      cCtx.fillRect(x + 2, y + 2, colW - 4, rowH - 4);

      bCtx.fillStyle = `rgb(${135 + ((r * 13 + c * 7) % 30)}, ${135 + ((r * 13 + c * 7) % 30)}, ${135 + ((r * 13 + c * 7) % 30)})`;
      bCtx.fillRect(x + 2, y + 2, colW - 4, rowH - 4);
    }
    cCtx.fillStyle = "rgba(85, 72, 56, 0.32)";
    cCtx.fillRect(0, y, size, 2);
    bCtx.fillStyle = "#3A3A3A";
    bCtx.fillRect(0, y, size, 2);
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 2);
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 2);
  bumpMap.anisotropy = maxAnisotropy;

  return {map, bumpMap};
}

export function createParticleSprite(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, "rgba(255, 244, 214, 0.95)");
  grad.addColorStop(0.4, "rgba(184, 148, 85, 0.45)");
  grad.addColorStop(1, "rgba(184, 148, 85, 0.0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
