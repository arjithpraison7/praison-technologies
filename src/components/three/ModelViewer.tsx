"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

export type ViewerPart = {
  key: string;
  geometry: THREE.BufferGeometry;
  color: string;
  opacity?: number;
};

type Props = {
  parts: ViewerPart[];
  /** Change this to re-frame the camera (e.g. new preset); other updates keep the view. */
  fitKey?: string;
  className?: string;
  autoRotate?: boolean;
};

/** Small three.js viewer for Z-up millimetre models (OpenSCAD / CAD convention). */
export default function ModelViewer({ parts, fitKey, className, autoRotate }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const ctx = useRef<{
    scene: THREE.Scene;
    group: THREE.Group;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    renderer: THREE.WebGLRenderer;
    grid: THREE.GridHelper;
    lastFit?: string;
  } | null>(null);

  // one-time setup
  useEffect(() => {
    const el = host.current!;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.5, 5000);
    camera.up.set(0, 0, 1);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x223344, 1.6));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(1, -1.5, 2);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x8899ff, 0.8);
    rim.position.set(-2, 2, 1);
    scene.add(rim);

    const grid = new THREE.GridHelper(400, 40, 0x2b3040, 0x1a1e29);
    grid.rotation.x = Math.PI / 2;
    scene.add(grid);

    const group = new THREE.Group();
    scene.add(group);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.autoRotateSpeed = 1.2;

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let frame = 0;
    const loop = () => {
      controls.update();
      renderer.render(scene, camera);
      frame = requestAnimationFrame(loop);
    };
    loop();

    ctx.current = { scene, group, camera, controls, renderer, grid };
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
      el.removeChild(renderer.domElement);
      ctx.current = null;
    };
  }, []);

  useEffect(() => {
    if (ctx.current) ctx.current.controls.autoRotate = !!autoRotate;
  }, [autoRotate]);

  // parts -> meshes
  useEffect(() => {
    const c = ctx.current;
    if (!c) return;
    for (const child of [...c.group.children]) {
      const mesh = child as THREE.Mesh;
      (mesh.material as THREE.Material).dispose();
      c.group.remove(mesh);
    }
    for (const p of parts) {
      const mat = new THREE.MeshStandardMaterial({
        color: p.color,
        roughness: 0.55,
        metalness: 0.05,
        flatShading: true,
        transparent: (p.opacity ?? 1) < 1,
        opacity: p.opacity ?? 1,
        side: THREE.DoubleSide,
      });
      c.group.add(new THREE.Mesh(p.geometry, mat));
    }

    const fit = fitKey ?? "default";
    if (parts.length && c.lastFit !== fit) {
      c.lastFit = fit;
      const box = new THREE.Box3().setFromObject(c.group);
      const size = box.getSize(new THREE.Vector3());
      const centre = box.getCenter(new THREE.Vector3());
      const radius = Math.max(size.length() / 2, 5);
      const dist = radius / Math.sin(THREE.MathUtils.degToRad(c.camera.fov / 2)) * 1.05;
      const dir = new THREE.Vector3(0.9, -1.4, 1.0).normalize();
      c.camera.position.copy(centre).addScaledVector(dir, dist);
      c.camera.near = dist / 100;
      c.camera.far = dist * 20;
      c.camera.updateProjectionMatrix();
      c.controls.target.copy(centre);
      c.grid.position.set(centre.x, centre.y, box.min.z - 0.01);
    }
  }, [parts, fitKey]);

  return <div ref={host} className={className} />;
}

/** Manifold-style mesh (flat Float32 positions + Uint32 triangle indices) -> BufferGeometry. */
export function geometryFrom(vertProperties: Float32Array, numProp: number, triVerts: Uint32Array) {
  const g = new THREE.BufferGeometry();
  let pos = vertProperties;
  if (numProp !== 3) {
    pos = new Float32Array((vertProperties.length / numProp) * 3);
    for (let i = 0, j = 0; i < vertProperties.length; i += numProp, j += 3) {
      pos[j] = vertProperties[i];
      pos[j + 1] = vertProperties[i + 1];
      pos[j + 2] = vertProperties[i + 2];
    }
  }
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setIndex(new THREE.BufferAttribute(triVerts, 1));
  g.computeVertexNormals();
  return g;
}
