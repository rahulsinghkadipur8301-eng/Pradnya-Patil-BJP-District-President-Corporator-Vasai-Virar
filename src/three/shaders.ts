export const oceanVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uWaveScale;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float wave1 = sin(pos.x * 0.45 + uTime * 0.75) * cos(pos.y * 0.35 + uTime * 0.55) * 0.14;
    float wave2 = sin(pos.x * 1.15 - uTime * 0.9 + pos.y * 0.65) * 0.05;
    float elev = (wave1 + wave2) * uWaveScale;

    pos.z += elev;
    vElevation = elev;

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const oceanFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uWarmth;
  uniform vec3 uSunDir;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying float vElevation;

  void main() {
    vec3 deepMorning = vec3(0.08, 0.21, 0.34);
    vec3 shallowMorning = vec3(0.24, 0.46, 0.58);
    vec3 sunsetDeep = vec3(0.11, 0.17, 0.29);
    vec3 sunsetHighlight = vec3(0.95, 0.56, 0.24);

    vec3 baseDeep = mix(deepMorning, sunsetDeep, uWarmth);
    vec3 baseShallow = mix(shallowMorning, vec3(0.68, 0.44, 0.28), uWarmth);

    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    vec3 approxNormal = normalize(vec3(-vElevation * 1.4, 1.0, -vElevation * 1.1));
    float fresnel = pow(1.0 - max(dot(viewDir, approxNormal), 0.0), 3.2);

    vec3 halfVec = normalize(normalize(uSunDir) + viewDir);
    float spec = pow(max(dot(approxNormal, halfVec), 0.0), 48.0);

    vec3 color = mix(baseDeep, baseShallow, clamp(vElevation * 2.5 + 0.5, 0.0, 1.0));
    vec3 skyReflect = mix(vec3(0.98, 0.96, 0.92), sunsetHighlight, uWarmth);
    color = mix(color, skyReflect, fresnel * 0.55);
    color += mix(vec3(1.0, 0.95, 0.85), vec3(1.0, 0.65, 0.3), uWarmth) * spec * 0.7;

    float distFade = smoothstep(45.0, 12.0, length(vWorldPos.xz));
    gl_FragColor = vec4(color, 0.88 * distFade);
  }
`;

export const fabricVertexShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float waveA = sin(pos.x * 1.4 + uTime * 1.1) * 0.24;
    float waveB = cos(pos.x * 2.8 - uTime * 0.85 + pos.y * 1.5) * 0.10;
    float waveC = sin(pos.y * 3.0 + uTime * 1.3) * 0.06;

    pos.z += (waveA + waveB) * smoothstep(0.0, 0.35, uv.x);
    pos.y += waveC * 0.5;
    vWave = waveA + waveB;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const fabricFragmentShader = /* glsl */ `
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vec3 saffron = vec3(0.957, 0.482, 0.125);
    vec3 antiqueGold = vec3(0.76, 0.59, 0.34);
    vec3 warmCream = vec3(0.98, 0.86, 0.70);

    float fold = clamp(vWave * 1.8 + 0.5, 0.0, 1.0);
    vec3 color = mix(saffron, antiqueGold, fold * 0.38);
    float edgeHighlight = pow(1.0 - abs(vUv.y - 0.5) * 2.0, 0.65);
    color = mix(warmCream, color, 0.6 + 0.4 * edgeHighlight);

    float alphaMask = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x)
                    * smoothstep(0.0, 0.15, vUv.y) * smoothstep(1.0, 0.85, vUv.y);

    gl_FragColor = vec4(color, alphaMask * uOpacity * 0.44);
  }
`;
