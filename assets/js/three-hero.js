/* APM Cables — 3D hero cable + exploded-layer visualization.
   Loaded as a module only when #hero-canvas exists, reduced-motion is off,
   and WebGL is available (see the inline bootstrap in index.html). */
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const CABLE_LAYERS = [
  { name: "Copper Conductor", radius: 0.45, color: 0xd98b4a, metalness: 0.85, roughness: 0.25 },
  { name: "PVC Insulation", radius: 0.68, color: 0xdc2626, metalness: 0.05, roughness: 0.55 },
  { name: "Inner Sheath", radius: 0.86, color: 0x1f2937, metalness: 0.1, roughness: 0.6 },
  { name: "Outer Sheath", radius: 1.05, color: 0x111318, metalness: 0.15, roughness: 0.4 },
];

function buildCable(scene) {
  const group = new THREE.Group();
  const length = 6;

  CABLE_LAYERS.forEach((layer, i) => {
    const geometry = new THREE.CylinderGeometry(layer.radius, layer.radius, length, 48, 1, i === 0);
    const material = new THREE.MeshStandardMaterial({
      color: layer.color,
      metalness: layer.metalness,
      roughness: layer.roughness,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.z = Math.PI / 2;
    mesh.userData.baseLayerIndex = i;
    mesh.userData.explodeOffset = i * 0.9;
    group.add(mesh);
  });

  scene.add(group);
  return group;
}

export function initHero({ canvas, fallbackImg, section }) {
  if (!canvas || !window.WebGLRenderingContext) return;

  let gl;
  try {
    gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
  } catch (e) {
    gl = null;
  }
  if (!gl) {
    if (fallbackImg) fallbackImg.style.display = "block";
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(0, 0.6, 6.2);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  scene.add(new THREE.AmbientLight(0xffffff, 0.4));
  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(4, 5, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xdc2626, 0.6);
  rim.position.set(-5, -2, -3);
  scene.add(rim);

  const cable = buildCable(scene);
  cable.rotation.y = 0.4;

  const controls = new OrbitControls(camera, canvas);
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.minPolarAngle = Math.PI / 2 - 0.4;
  controls.maxPolarAngle = Math.PI / 2 + 0.4;
  controls.minAzimuthAngle = -0.6;
  controls.maxAzimuthAngle = 0.6;
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;

  let isVisible = true;
  let rafId = null;

  function resize() {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(clientWidth, clientHeight, false);
  }

  function tick() {
    if (!isVisible) return;
    controls.update();
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (rafId === null) {
      rafId = requestAnimationFrame(tick);
    }
  }
  function stop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  window.addEventListener("resize", resize);
  resize();

  if (section && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible) start();
          else stop();
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(section);
  }

  start();

  return { scene, camera, cable, renderer };
}

export function initExplodedView({ gsapInstance, ScrollTrigger, cable, triggerSelector }) {
  if (!cable || !gsapInstance || !ScrollTrigger) return;
  const meshes = cable.children;

  gsapInstance.timeline({
    scrollTrigger: {
      trigger: triggerSelector,
      start: "top 70%",
      end: "bottom 30%",
      scrub: true,
    },
  }).to(meshes.map((m) => m.position), {
    y: (i) => meshes[i].userData.explodeOffset,
    stagger: 0,
    ease: "none",
  });
}
