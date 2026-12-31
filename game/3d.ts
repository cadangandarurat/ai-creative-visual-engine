import * as THREE from 'three';
const W = () => Math.min(innerWidth, 800);
const r = new THREE.WebGLRenderer({ antialias: true });
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(55, 4 / 3, 0.1, 100);
r.setSize(W(), W() * 0.75); document.getElementById('g')!.append(r.domElement);
addEventListener('resize', () => r.setSize(W(), W() * 0.75));
const mesh = (g: THREE.BufferGeometry, color: number) => { const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color })); scene.add(m); return m; };
mesh(new THREE.BoxGeometry(12, 0.2, 12), 0x24527a).position.y = -0.6;
const hero = mesh(new THREE.SphereGeometry(0.5), 0x4cc9f0), gem = mesh(new THREE.OctahedronGeometry(0.5), 0xffd166);
const sun = new THREE.DirectionalLight(0xffffff, 2); sun.position.set(4, 8, 3); scene.add(sun, new THREE.AmbientLight(0xffffff, 0.6));
let score = 0, x = 0, z = 0;
const label = () => (document.getElementById('s')!.textContent = `Kristal ${score}`);
const move = () => gem.position.set(Math.random() * 10 - 5, 0, Math.random() * 10 - 5);
const reset = () => { score = 0; hero.position.set(0, 0, 0); move(); label(); };
document.getElementById('reset')!.onclick = reset; reset();
document.querySelectorAll<HTMLButtonElement>('[data-x],[data-z]').forEach(b => {
  b.onpointerdown = () => { x = Number(b.dataset.x ?? 0); z = Number(b.dataset.z ?? 0); };
  b.onpointerup = b.onpointerleave = () => { x = z = 0; };
});
const key: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
addEventListener('keydown', e => { if (key[e.key]) [x, z] = key[e.key]; });
addEventListener('keyup', () => { x = z = 0; });
r.setAnimationLoop(() => {
  hero.position.x = THREE.MathUtils.clamp(hero.position.x + x * 0.08, -5.5, 5.5);
  hero.position.z = THREE.MathUtils.clamp(hero.position.z + z * 0.08, -5.5, 5.5);
  gem.rotation.y += 0.04;
  if (hero.position.distanceTo(gem.position) < 0.9) { score++; move(); label(); }
  cam.position.set(hero.position.x * 0.4, 7, hero.position.z + 8); cam.lookAt(hero.position);
  r.render(scene, cam);
});
