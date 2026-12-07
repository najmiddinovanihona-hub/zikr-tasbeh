// Realistik 3D sahna (Three.js): siz olov ustidagi ingichka ko'prikda turibsiz.
// Har bir zikrda keyingi toshga sakraysiz; maqsadga yetganda nurli darvozadan jannatga kirasiz.
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { Sky } from "three/addons/objects/Sky.js";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";

const canvas = document.getElementById("scene");
const flash = document.getElementById("flash");
const bless = document.getElementById("bless");

// Telefon/zaif qurilma: yengil rejim (bloom yo'q, kam zarra, 30 fps)
const LITE = matchMedia("(pointer: coarse)").matches || Math.min(screen.width, screen.height) < 600 ||
  (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !LITE, powerPreference: "high-performance" });
let quality = LITE ? Math.min(1, window.devicePixelRatio || 1) : Math.min(1.5, window.devicePixelRatio || 1);
let useBloom = !LITE;
const FRAME_MIN = LITE ? 1000 / 31 : 0;
renderer.setPixelRatio(quality);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const camera = new THREE.PerspectiveCamera(65, 1, 0.05, 2000);
const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(new THREE.Scene(), camera);
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.6, 0.4, 0.85);
composer.addPass(renderPass);
composer.addPass(bloom);
composer.addPass(new OutputPass());

let lastW = 0, lastH = 0, pScale = 1;
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  lastW = w; lastH = h;
  renderer.setSize(w, h, false);
  composer.setPixelRatio(renderer.getPixelRatio());
  composer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  pScale = (h * renderer.getPixelRatio()) / 600;
}

// ---------- yordamchilar ----------
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
const n3 = (x, y, z) =>
  Math.sin(x * 1.7 + y * 3.1) * Math.sin(y * 2.3 + z * 1.3) * Math.sin(z * 2.9 + x * 0.7) +
  0.5 * Math.sin(x * 4.1 + z * 3.7 + y * 1.9) * Math.sin(y * 5.3 - x * 2.2);

// Silliq (burchaksiz) tosh/barg geometriyasi: uchlar birlashtiriladi, normal'lar silliq hisoblanadi
function rockGeo(seed, detail, amp, shadeAmp = 0.25) {
  let g = new THREE.IcosahedronGeometry(1, detail);
  g.deleteAttribute("normal");
  g.deleteAttribute("uv");
  g = mergeVertices(g);
  const p = g.attributes.position, v = new THREE.Vector3();
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const big = n3(v.x * 1.3 + seed, v.y * 1.3 + seed * 2, v.z * 1.3 - seed);
    const fine = n3(v.x * 4.1 - seed, v.y * 3.7 + seed, v.z * 4.3 + seed * 0.5);
    v.multiplyScalar(1 + amp * (big + 0.25 * fine));
    p.setXYZ(i, v.x, v.y, v.z);
    const sh = 1 + shadeAmp * (0.6 * fine + 0.4 * big);
    col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = sh;
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

const NOISE_GLSL = `
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float v=0., a=.5; mat2 r=mat2(1.6,1.2,-1.2,1.6);
  for(int i=0;i<5;i++){ v+=a*noise(p); p=r*p; a*=.5; } return v; }
`;

// =====================================================================
//                               DO'ZAX
// =====================================================================
const D = 1.6; // toshlar orasidagi masofa
const hell = new THREE.Scene();
const HELL_FOG = new THREE.Color(0x2a0703);
hell.background = (() => {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 256;
  const g = c.getContext("2d");
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, "#050101"); gr.addColorStop(0.55, "#1e0603"); gr.addColorStop(0.62, "#3a0b04"); gr.addColorStop(1, "#3a0b04");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 70; i++) {
    const x = Math.random() * 256, y = 40 + Math.random() * 110, r = 15 + Math.random() * 40;
    const sm = g.createRadialGradient(x, y, 0, x, y, r);
    sm.addColorStop(0, `rgba(${90 + Math.random() * 60},25,10,.18)`); sm.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = sm; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
})();
hell.fog = new THREE.FogExp2(HELL_FOG, 0.028);
hell.add(new THREE.HemisphereLight(0x8a3a20, 0xff4a10, 1.8));
const headLight = new THREE.PointLight(0xffb070, 8, 12, 2);
hell.add(headLight);
const underLight = new THREE.PointLight(0xff5a1a, 90, 0, 2);
hell.add(underLight);
const gateLight = new THREE.PointLight(0xffe2a0, 40, 25, 2);
hell.add(gateLight);

// harakatlanuvchi lava
const lavaMat = new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uFog: { value: HELL_FOG } },
  vertexShader: `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader: NOISE_GLSL + `
    uniform float uTime; uniform vec3 uFog; varying vec3 vW;
    void main(){
      vec2 p=vW.xz*0.18; float t=uTime*0.04;
      vec2 q=vec2(fbm(p+vec2(t,0.)), fbm(p+vec2(5.2,1.3)-t));
      float n=fbm(p+1.8*q+vec2(0.,t*2.));
      float hot=smoothstep(0.42,0.62,n);
      vec3 crust=vec3(0.035,0.012,0.008)*(0.5+fbm(p*5.));
      vec3 glow=mix(vec3(0.9,0.12,0.01), vec3(1.0,0.72,0.22), smoothstep(0.6,0.82,n));
      float pulse=0.8+0.2*sin(uTime*1.5+n*10.);
      vec3 col=mix(crust, glow*4.*pulse, hot);
      float d=length(vW.xz-cameraPosition.xz);
      col=mix(col, uFog, 1.-exp(-d*0.02));
      gl_FragColor=vec4(col,1.);
    }`,
});
const lava = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), lavaMat);
lava.position.y = -8;
hell.add(lava);

// qoya ustunlari
const rockMat = new THREE.MeshStandardMaterial({ color: 0x2b1d18, roughness: 0.95, vertexColors: true });
const RD = LITE ? 3 : 4;
const spireGeos = [0, 1, 2, 3].map((i) => rockGeo(i * 3.7, RD, 0.35, 0.5));
const SPIRE_SPAN = 140;
const spires = [];
for (let i = 0; i < 44; i++) {
  const m = new THREE.Mesh(spireGeos[i % 4], rockMat);
  const side = i % 2 ? 1 : -1;
  const h = 3 + rnd(i + 9) * 5;
  m.scale.set(1.2 + rnd(i + 3) * 2, h, 1.2 + rnd(i + 5) * 2);
  m.position.set(side * (6 + rnd(i) * 26), -8 + h * 0.25, -rnd(i + 7) * SPIRE_SPAN);
  m.rotation.y = rnd(i) * 6;
  hell.add(m);
  spires.push(m);
}

// uzoqdagi kanyon devorlari
const walls = [];
for (const side of [-1, 1]) {
  const w = new THREE.Mesh(rockGeo(side * 9.1, RD, 0.3, 0.5), rockMat);
  w.scale.set(12, 30, 120);
  w.position.set(side * 48, -6, 0);
  hell.add(w); walls.push(w);
}

// ko'prik: toshlar, taxta, raqamlar
const stoneMat = new THREE.MeshStandardMaterial({ color: 0x9a8d82, roughness: 0.85, vertexColors: true });
const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4a62a, metalness: 0.9, roughness: 0.3, emissive: 0x442200 });
const beamMat = new THREE.MeshStandardMaterial({ color: 0x6a4a34, roughness: 1 });
const stoneGeos = [0, 1, 2, 3, 4].map((i) => rockGeo(10 + i * 2.1, RD, 0.2, 0.45));
const beamGeo = new THREE.CylinderGeometry(0.035, 0.035, D, 12).rotateX(Math.PI / 2);
const labelGeo = new THREE.PlaneGeometry(0.42, 0.42).rotateX(-Math.PI / 2);
const numTex = new Map();
function getNumTex(k) {
  let t = numTex.get(k);
  if (t) return t;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  g.font = "bold 70px system-ui, sans-serif";
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = "#fff";
  g.fillText(String(k), 64, 68);
  t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  numTex.set(k, t);
  return t;
}
const POOL = 34;
const stones = [], labels = [], beams = [];
const PASSED = new THREE.Color(3, 2, 0.6), AHEAD = new THREE.Color(0x3a1a0c);
for (let i = 0; i < POOL; i++) {
  const s = new THREE.Mesh(stoneGeos[0], stoneMat);
  s.scale.set(0.5, 0.17, 0.45);
  hell.add(s); stones.push(s);
  const l = new THREE.Mesh(labelGeo, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }));
  hell.add(l); labels.push(l);
  const b = new THREE.Mesh(beamGeo, beamMat);
  hell.add(b); beams.push(b);
}

// jannat darvozasi
const gate = new THREE.Group();
const pillarGeo = new THREE.CylinderGeometry(0.07, 0.09, 2.0, 24);
[-0.85, 0.85].forEach((x) => { const p = new THREE.Mesh(pillarGeo, goldMat); p.position.set(x, 1.15, 0); gate.add(p); });
const arch = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.07, 20, 64, Math.PI), goldMat);
arch.position.y = 2.15; gate.add(arch);
const base = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.12, 0.6), goldMat);
base.position.y = 0.1; gate.add(base);
const portalRT = new THREE.WebGLRenderTarget(LITE ? 192 : 384, LITE ? 256 : 512);
const portalCam = new THREE.PerspectiveCamera(55, 1.7 / 2.85, 0.05, 2000);
const portalMat = new THREE.MeshBasicMaterial({ map: portalRT.texture, color: 0xffffff });
const portalShape = new THREE.Shape();
portalShape.moveTo(-0.85, 0);
portalShape.lineTo(-0.85, 2.0);
portalShape.absarc(0, 2.0, 0.85, Math.PI, 0, true);
portalShape.lineTo(0.85, 0);
portalShape.closePath();
const portalGeo = new THREE.ShapeGeometry(portalShape, 24);
{
  const pp = portalGeo.attributes.position, uv = portalGeo.attributes.uv;
  for (let i = 0; i < pp.count; i++) uv.setXY(i, (pp.getX(i) + 0.85) / 1.7, pp.getY(i) / 2.85);
}
const portal = new THREE.Mesh(portalGeo, portalMat);
portal.position.y = 0.15;
gate.add(portal);
hell.add(gate);

// olov zarrachalari
const FIRE = LITE ? 700 : 2200;
const fGeo = new THREE.BufferGeometry();
const fPos = new Float32Array(FIRE * 3), fVel = new Float32Array(FIRE * 3);
const fLife = new Float32Array(FIRE), fSize = new Float32Array(FIRE), fRate = new Float32Array(FIRE);
fGeo.setAttribute("position", new THREE.BufferAttribute(fPos, 3));
fGeo.setAttribute("aLife", new THREE.BufferAttribute(fLife, 1));
fGeo.setAttribute("aSize", new THREE.BufferAttribute(fSize, 1));
const fireMat = new THREE.ShaderMaterial({
  uniforms: { uScale: { value: 1 } },
  vertexShader: `attribute float aLife; attribute float aSize; varying float vLife; uniform float uScale;
    void main(){ vLife=aLife; vec4 mv=modelViewMatrix*vec4(position,1.);
      gl_PointSize=aSize*uScale*(140./-mv.z)*(0.35+0.65*aLife); gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `varying float vLife;
    void main(){ float d=length(gl_PointCoord-0.5); if(d>0.5) discard;
      float a=pow(1.-d*2.,1.6)*smoothstep(0.,0.25,vLife);
      vec3 c=mix(vec3(0.6,0.05,0.0), vec3(1.0,0.5,0.08), smoothstep(0.2,0.6,vLife));
      c=mix(c, vec3(1.0,0.92,0.65), smoothstep(0.78,1.0,vLife));
      gl_FragColor=vec4(c*a*0.7, a); }`,
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
});
let fireCount = FIRE;
const fire = new THREE.Points(fGeo, fireMat);
fire.frustumCulled = false;
hell.add(fire);

const VENT_SPAN = 60;
const vents = [];
for (let i = 0; i < 46; i++) {
  const side = i % 2 ? 1 : -1;
  vents.push({ x: side * (3.2 + Math.pow(rnd(i + 31), 1.3) * 16), z: -rnd(i + 57) * VENT_SPAN });
}
function spawn(i, camZ, init) {
  const ember = Math.random() < 0.18;
  const v = vents[(Math.random() * vents.length) | 0];
  const j = i * 3;
  fPos[j] = v.x + (Math.random() - 0.5) * 1.2;
  fPos[j + 1] = -8 + Math.random() * 0.5;
  fPos[j + 2] = v.z + (Math.random() - 0.5) * 1.2;
  fVel[j] = (Math.random() - 0.5) * (ember ? 1.5 : 0.4);
  fVel[j + 1] = ember ? 4 + Math.random() * 4 : 2.5 + Math.random() * 3;
  fVel[j + 2] = (Math.random() - 0.5) * (ember ? 1.5 : 0.4);
  fSize[i] = ember ? 0.12 + Math.random() * 0.12 : 1.4 + Math.random() * 2.2;
  fRate[i] = 1 / (ember ? 2.5 + Math.random() * 1.5 : 1.4 + Math.random() * 1.2);
  fLife[i] = init ? Math.random() : 1;
}
for (let i = 0; i < FIRE; i++) spawn(i, 0, true);

function updateFire(dt, t, camZ) {
  for (const v of vents) {
    if (v.z > camZ + 8) v.z -= VENT_SPAN;
    else if (v.z < camZ - VENT_SPAN + 8) v.z += VENT_SPAN;
  }
  for (let i = 0; i < fireCount; i++) {
    fLife[i] -= fRate[i] * dt;
    if (fLife[i] <= 0) { spawn(i, camZ, false); continue; }
    const j = i * 3;
    fPos[j] += (fVel[j] + Math.sin(t * 3 + fPos[j + 1]) * 0.3) * dt;
    fPos[j + 1] += fVel[j + 1] * dt;
    fPos[j + 2] += fVel[j + 2] * dt;
  }
  fGeo.attributes.position.needsUpdate = true;
  fGeo.attributes.aLife.needsUpdate = true;
  fGeo.attributes.aSize.needsUpdate = true;
}

// =====================================================================
//                               JANNAT
// =====================================================================
const para = new THREE.Scene();
const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(76), THREE.MathUtils.degToRad(160));
function makeSky() {
  const s = new Sky();
  s.scale.setScalar(10000);
  const u = s.material.uniforms;
  u.turbidity.value = 3; u.rayleigh.value = 1.2; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.85;
  u.sunPosition.value.copy(sunDir);
  return s;
}
para.add(makeSky());
const envScene = new THREE.Scene();
envScene.add(makeSky());
para.environment = new THREE.PMREMGenerator(renderer).fromScene(envScene).texture;
para.fog = new THREE.Fog(0xcfe3ee, 60, 380);

const sun = new THREE.DirectionalLight(0xfff1d6, 4);
sun.position.copy(sunDir).multiplyScalar(100);
para.add(sun);
para.add(new THREE.HemisphereLight(0xbfdfff, 0x4a6b2a, 1.6));

// o'tloq teksturasi
function grassTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#3f7d2a"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 5000; i++) {
    const l = 25 + Math.random() * 25;
    g.strokeStyle = `hsl(${85 + Math.random() * 30},55%,${l}%)`;
    const x = Math.random() * 256, y = Math.random() * 256;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (Math.random() - 0.5) * 3, y - 3 - Math.random() * 5); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(150, 150);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(800, 800).rotateX(-Math.PI / 2),
  new THREE.MeshStandardMaterial({ map: grassTexture(), roughness: 1 })
);
ground.position.z = -300;
para.add(ground);

// yo'lak
const path = new THREE.Mesh(
  new THREE.PlaneGeometry(1.4, 600).rotateX(-Math.PI / 2),
  new THREE.MeshStandardMaterial({ color: 0xe8d9a8, roughness: 1 })
);
path.position.set(0, 0.01, -250);
para.add(path);

// daryo (osmonni aks ettiradi)
function waterNormals() {
  const N = 128, c = document.createElement("canvas");
  c.width = c.height = N;
  const g = c.getContext("2d"), img = g.createImageData(N, N);
  const h = (x, y) => Math.sin((x / N) * Math.PI * 6 + Math.sin((y / N) * Math.PI * 4) * 2) +
    0.6 * Math.sin((y / N) * Math.PI * 10 + (x / N) * Math.PI * 4) + 0.3 * Math.sin(((x + y) / N) * Math.PI * 16);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = h(x + 1, y) - h(x - 1, y), dy = h(x, y + 1) - h(x, y - 1);
    const l = Math.hypot(dx, dy, 2);
    const k = (y * N + x) * 4;
    img.data[k] = ((-dx / l) * 0.5 + 0.5) * 255;
    img.data[k + 1] = ((-dy / l) * 0.5 + 0.5) * 255;
    img.data[k + 2] = ((2 / l) * 0.5 + 0.5) * 255;
    img.data[k + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 120);
  return t;
}
const waterMat = new THREE.MeshStandardMaterial({
  color: 0x2a7fb8, metalness: 0.15, roughness: 0.06, normalMap: waterNormals(), envMapIntensity: 1.3,
});
waterMat.normalScale.set(0.6, 0.6);
const river = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 600).rotateX(-Math.PI / 2), waterMat);
river.position.set(4.3, 0.03, -250);
para.add(river);

// shamolda tebranadigan o'tlar
const windTime = { value: 0 };
const PERIOD = 30, COPIES = 7;
function inFreeZone(x) { return Math.abs(x) < 0.8 || (x > 2.9 && x < 5.7); }
{
  const bladeGeo = new THREE.PlaneGeometry(0.06, 0.5, 1, 4);
  bladeGeo.translate(0, 0.25, 0);
  const bp = bladeGeo.attributes.position;
  const cols = new Float32Array(bp.count * 3);
  const c0 = new THREE.Color(0x2d5a1b), c1 = new THREE.Color(0x9fd65a), cc = new THREE.Color();
  for (let i = 0; i < bp.count; i++) {
    const y = bp.getY(i) / 0.5;
    bp.setX(i, bp.getX(i) * (1 - y * 0.9));
    cc.copy(c0).lerp(c1, y);
    cols[i * 3] = cc.r; cols[i * 3 + 1] = cc.g; cols[i * 3 + 2] = cc.b;
  }
  bladeGeo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
  const bladeMat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 });
  bladeMat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = windTime;
    sh.vertexShader = "uniform float uTime;\n" + sh.vertexShader.replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
       vec4 ip = instanceMatrix[3];
       float hh = position.y / 0.5;
       transformed.x += sin(uTime*1.6 + ip.x*0.7 + ip.z*0.5) * 0.12 * hh * hh;
       transformed.z += cos(uTime*1.3 + ip.x*0.4) * 0.06 * hh * hh;`
    );
  };
  const PER = LITE ? 1100 : 3200;
  const im = new THREE.InstancedMesh(bladeGeo, bladeMat, PER * COPIES);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), e = new THREE.Euler(), col = new THREE.Color();
  let n = 0;
  for (let i = 0; i < PER; i++) {
    let x;
    do { x = (Math.random() - 0.5) * 28; } while (inFreeZone(x));
    const z = -Math.random() * PERIOD, ry = Math.random() * Math.PI, sc = 0.6 + Math.random() * 0.9, tint = 0.75 + Math.random() * 0.4;
    for (let c = 0; c < COPIES; c++) {
      p.set(x, 0, z - c * PERIOD);
      q.setFromEuler(e.set((Math.random() - 0.5) * 0.3, ry, 0));
      s.set(1, sc, 1);
      im.setMatrixAt(n, m.compose(p, q, s));
      im.setColorAt(n, col.setRGB(tint, tint, tint));
      n++;
    }
  }
  para.add(im);
}

// gullar
{
  const geo = new THREE.SphereGeometry(0.05, 10, 8);
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.6 });
  const PER = LITE ? 120 : 260;
  const im = new THREE.InstancedMesh(geo, mat, PER * COPIES);
  const palette = [0xff6b9a, 0xffd166, 0xffffff, 0xc77dff, 0xff8c42].map((c) => new THREE.Color(c));
  const m = new THREE.Matrix4();
  let n = 0;
  for (let i = 0; i < PER; i++) {
    let x;
    do { x = (Math.random() - 0.5) * 24; } while (inFreeZone(x));
    const z = -Math.random() * PERIOD, y = 0.25 + Math.random() * 0.25;
    for (let c = 0; c < COPIES; c++) {
      im.setMatrixAt(n, m.makeTranslation(x, y, z - c * PERIOD));
      im.setColorAt(n, palette[i % palette.length]);
      n++;
    }
  }
  para.add(im);
}

// mevali daraxtlar (instancing bilan)
function makeTreeTemplate(seed) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.24, 2.4, 20, 6).translate(0, 1.2, 0),
    new THREE.MeshStandardMaterial({ color: 0x5a3b22, roughness: 1 })
  );
  g.add(trunk);
  const leafMat = new THREE.MeshStandardMaterial({ color: [0x2f7a2f, 0x3b8f35, 0x4a9e3c][seed % 3], roughness: 0.8, vertexColors: true });
  const fruitMat = new THREE.MeshStandardMaterial({ color: seed % 2 ? 0xe63946 : 0xffb703, roughness: 0.4, emissive: seed % 2 ? 0x300000 : 0x302000 });
  const leafGeo = rockGeo(20 + seed, RD, 0.3, 0.6);
  const fruitGeo = new THREE.SphereGeometry(0.08, 16, 12);
  const clusters = 6;
  for (let i = 0; i < clusters; i++) {
    const a = (i / clusters) * Math.PI * 2 + seed;
    const r = i === 0 ? 0 : 0.55 + rnd(seed * 10 + i) * 0.35;
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    const sc = 0.7 + rnd(seed * 7 + i) * 0.4;
    leaf.scale.setScalar(sc);
    leaf.position.set(Math.cos(a) * r, 2.6 + rnd(seed + i * 3) * 0.8 + (i === 0 ? 0.6 : 0), Math.sin(a) * r);
    g.add(leaf);
    for (let f = 0; f < 2; f++) {
      const fr = new THREE.Mesh(fruitGeo, fruitMat);
      const b = a + f * 1.3;
      fr.position.copy(leaf.position).add(new THREE.Vector3(Math.cos(b) * sc * 0.95, -0.2 - f * 0.2, Math.sin(b) * sc * 0.95));
      g.add(fr);
    }
  }
  return g;
}
function instanceTemplate(template, matrices) {
  template.updateMatrixWorld(true);
  const m = new THREE.Matrix4();
  template.traverse((o) => {
    if (!o.isMesh) return;
    const im = new THREE.InstancedMesh(o.geometry, o.material, matrices.length);
    matrices.forEach((M, i) => im.setMatrixAt(i, m.multiplyMatrices(M, o.matrixWorld)));
    para.add(im);
  });
}
{
  const per = [[], [], []];
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < 9; i++) {
    const left = i % 2 === 0;
    const x = left ? -(1.8 + rnd(i + 1) * 8) : 6.6 + rnd(i + 2) * 7;
    const z = -(i / 9) * PERIOD - rnd(i + 3) * 2;
    const sc = 0.85 + rnd(i + 4) * 0.5;
    for (let c = 0; c < COPIES; c++) {
      p.set(x, 0, z - c * PERIOD);
      q.setFromAxisAngle(up, rnd(i + c) * 6);
      s.setScalar(sc);
      per[i % 3].push(new THREE.Matrix4().compose(p, q, s));
    }
  }
  per.forEach((list, k) => instanceTemplate(makeTreeTemplate(k + 1), list));
}

// uzoqdagi saroy va tepaliklar
const far = new THREE.Group();
{
  const white = new THREE.MeshStandardMaterial({ color: 0xf3ece0, roughness: 0.55 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xe6b84a, metalness: 1, roughness: 0.22 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(34, 9, 12), white); body.position.y = 4.5; far.add(body);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, 4, 32), white); drum.position.y = 11; far.add(drum);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(6.6, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), gold); dome.position.y = 13; far.add(dome);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.5, 3, 12), gold); tip.position.y = 21; far.add(tip);
  [[-15, 4], [15, 4], [-15, -4], [15, -4]].forEach(([x, z]) => {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.1, 24, 16), white); t.position.set(x, 12, z); far.add(t);
    const d = new THREE.Mesh(new THREE.SphereGeometry(1.3, 16, 10), gold); d.position.set(x, 24.5, z); far.add(d);
  });
  const hillMat = new THREE.MeshStandardMaterial({ color: 0x5f9e45, roughness: 1 });
  for (let i = 0; i < 9; i++) {
    const h = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), hillMat);
    h.scale.set(40 + rnd(i) * 50, 8 + rnd(i + 1) * 14, 30);
    h.position.set((i - 4) * 45 + (i === 4 ? 200 : 0), -2, -30 - rnd(i + 2) * 40);
    far.add(h);
  }
}
para.add(far);

// nurli zarrachalar
const MOTES = LITE ? 80 : 220;
const mGeo = new THREE.BufferGeometry();
const mPos = new Float32Array(MOTES * 3);
for (let i = 0; i < MOTES; i++) {
  mPos[i * 3] = (Math.random() - 0.5) * 16; mPos[i * 3 + 1] = 0.3 + Math.random() * 3.5; mPos[i * 3 + 2] = -Math.random() * PERIOD * 2;
}
mGeo.setAttribute("position", new THREE.BufferAttribute(mPos, 3));
const motes = new THREE.Points(mGeo, new THREE.PointsMaterial({
  color: new THREE.Color(1.6, 1.4, 0.8), size: 0.06, transparent: true, opacity: 0.9,
  blending: THREE.AdditiveBlending, depthWrite: false,
}));
para.add(motes);

// =====================================================================
//                           Holat va animatsiya
// =====================================================================
const JUMP_MS = 380;
const S = { from: 0, to: 0, target: 33, jumpAt: -1, paradise: 0, paradiseGoal: 0 };

function update(shown, target, animate) {
  const now = performance.now();
  const wrap = animate && target === S.target && S.to === S.target && shown === 1;
  if (!animate || target !== S.target || (!wrap && Math.abs(shown - S.to) > 1)) {
    S.target = target; S.from = S.to = shown; S.jumpAt = -1;
  } else if (wrap) {
    S.from = 0; S.to = 1; S.jumpAt = now;
  } else if (shown !== S.to) {
    S.from = S.to; S.to = shown; S.jumpAt = now;
  }
  S.paradiseGoal = shown === target && shown > 0 ? 1 : 0;
  if (!animate) S.paradise = S.paradiseGoal;
}

let portalTick = 0;
function updateHell(t, dt, pos, lift) {
  const camZ = -pos * D + 1.0;
  camera.position.set(Math.sin(t * 1.1) * 0.03 + Math.sin(t * 23) * 0.004, 0.85 + lift + Math.sin(t * 2) * 0.01, camZ);
  camera.lookAt(0, 0.1 + lift * 0.4, camZ - 8);

  lavaMat.uniforms.uTime.value = t;
  lava.position.x = 0; lava.position.z = camZ - 100;
  underLight.position.set(0, -2.5, camZ - 4);
  headLight.position.set(0, 1.6, camZ - 2.5);
  underLight.intensity = 90 * (0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 5.3));

  for (const w of walls) w.position.z = camZ - 60;
  for (const m of spires) {
    if (m.position.z > camZ + 15) m.position.z -= SPIRE_SPAN;
    else if (m.position.z < camZ - SPIRE_SPAN + 15) m.position.z += SPIRE_SPAN;
  }

  const kBase = Math.max(1, Math.floor(pos) - 1);
  for (let i = 0; i < POOL; i++) {
    const k = kBase + i;
    const s = stones[i], l = labels[i], b = beams[i];
    const on = k <= S.target;
    s.visible = l.visible = on;
    if (on) {
      s.geometry = stoneGeos[k % 5];
      s.material = k === S.target ? goldMat : stoneMat;
      s.position.set((rnd(k) - 0.5) * 0.06, 0, -k * D);
      s.rotation.y = rnd(k + 1) * 6;
      l.visible = k !== S.target;
      l.position.set(s.position.x, 0.205, s.position.z);
      const tex = getNumTex(k);
      if (l.material.map !== tex) { l.material.map = tex; l.material.needsUpdate = true; }
      l.material.color.copy(k <= S.to ? PASSED : AHEAD);
      l.material.opacity = k <= S.to ? 1 : 0.85;
    }
    const bk = kBase - 1 + i;
    b.visible = bk >= 0 && bk < S.target;
    if (b.visible) b.position.set(0, 0.0, -(bk + 0.5) * D);
  }

  const gz = -S.target * D;
  gate.position.set(0, 0.05, gz);
  gate.visible = gz > camZ - 90;
  gateLight.position.set(0, 1.4, gz + 0.6);
  const gd = Math.max(0, camZ - gz);
  if (gate.visible && gd < 45 && (!LITE || (portalTick++ & 1) === 0)) {
    // darvoza ichida jannat ko'rinadi
    portalCam.position.set((camera.position.x) * 2, 1.5, 4 + Math.min(gd, 20) * 0.3);
    portalCam.lookAt(0, 1.3, -10);
    windTime.value = t;
    renderer.setRenderTarget(portalRT);
    renderer.render(para, portalCam);
    renderer.setRenderTarget(null);
  }
  portalMat.color.setScalar(0.75 + 0.08 * Math.sin(t * 2));
  bloom.strength = 0.45 + Math.min(0.25, gd * 0.01);

  fireMat.uniforms.uScale.value = pScale;
  updateFire(dt, t, camZ);
}

function updateParadise(t, dt) {
  const pz = 2 - ((t * 0.6) % PERIOD);
  camera.position.set(Math.sin(t * 0.3) * 0.1, 1.6 + Math.sin(t * 1.2) * 0.02, pz);
  camera.lookAt(0, 1.25, pz - 10);
  far.position.z = pz - 150;
  windTime.value = t;
  waterMat.normalMap.offset.y -= dt * 0.25;
  for (let i = 0; i < MOTES; i++) {
    mPos[i * 3 + 1] += Math.sin(t + i) * 0.003;
    if (mPos[i * 3 + 2] > pz + 2) mPos[i * 3 + 2] -= PERIOD * 2;
    if (mPos[i * 3 + 2] < pz - PERIOD * 2 + 2) mPos[i * 3 + 2] += PERIOD * 2;
  }
  mGeo.attributes.position.needsUpdate = true;
}

// Sekin qurilmalarda sifatni avtomatik pasaytirish
let perfAcc = 0, perfN = 0;
function adaptQuality(rawDt) {
  if (document.hidden || rawDt > 0.5) return;
  perfAcc += rawDt; perfN++;
  if (perfAcc < 2) return;
  const fps = perfN / perfAcc;
  perfAcc = 0; perfN = 0;
  if (fps < (LITE ? 24 : 40) && useBloom) { useBloom = false; return; }
  if (fps < (LITE ? 24 : 40) && quality > 0.6) {
    quality = Math.max(0.6, quality * 0.8);
    renderer.setPixelRatio(quality);
    lastW = 0; // keyingi kadrda o'lchamlarni qayta hisoblash
    fireCount = Math.max(300, Math.round(fireCount * 0.75));
    fGeo.setDrawRange(0, fireCount);
  }
}

let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  if (!canvas.offsetParent) { last = now; return; } // sahifa yashirin — chizmaymiz
  if (FRAME_MIN && now - last < FRAME_MIN) return; // telefonda ~30 fps
  if (canvas.clientWidth !== lastW || canvas.clientHeight !== lastH) resize();
  const rawDt = (now - last) / 1000;
  const dt = Math.min(0.25, rawDt);
  last = now;
  const t = now / 1000;

  let jp = S.jumpAt < 0 ? -1 : (now - S.jumpAt) / JUMP_MS;
  if (jp >= 1) { jp = -1; S.jumpAt = -1; S.from = S.to; }
  const pos = S.from + (S.to - S.from) * (jp < 0 ? 1 : ease(jp));
  const lift = jp < 0 ? 0 : Math.sin(Math.PI * jp) * 0.4;

  const goal = S.paradiseGoal && jp >= 0 ? S.paradise : S.paradiseGoal;
  const speed = goal > S.paradise ? 0.9 : 2.5;
  S.paradise = goal > S.paradise ? Math.min(goal, S.paradise + speed * dt) : Math.max(goal, S.paradise - speed * dt);

  if (S.paradise < 0.5) {
    updateHell(t, dt, pos, lift);
    renderPass.scene = hell;
    renderer.toneMappingExposure = 1.0;
  } else {
    updateParadise(t, dt);
    renderPass.scene = para;
    bloom.strength = 0.22;
    renderer.toneMappingExposure = 0.45;
  }
  if (useBloom) composer.render(dt); else renderer.render(renderPass.scene, camera);
  adaptQuality(rawDt);

  const fl = Math.pow(Math.sin(Math.PI * S.paradise), 1.5);
  if (flash) flash.style.opacity = fl.toFixed(3);
  if (bless) bless.style.opacity = Math.max(0, Math.min(1, (S.paradise - 0.6) / 0.3)).toFixed(3);
}

resize();
window.Scene = { update };
const st = window.sceneState;
if (st) update(st.sn, st.st, false);
requestAnimationFrame(frame);
