/* src/three/components/Scene3D.jsx */
import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/**
 * Props:
 * - route: Array of {x,y,z} or THREE.Vector3 (normalized to [0..1] CatmullRom)
 * - bg: scene background color (hex)  default 0x0a0f16
 * - grid: show grid helper          default true
 * - speed: units per second along curve (scaled) default 0.04 (fraction/second)
 * - modelUrl: GLB url               default "/RedCar.glb"
 * - facingFixDeg: rotate Y after load (GLBs often face -Z) default 180
 * - scale: model scale              default 0.65
 */
export default function Scene3D({
  route = [],
  bg = 0x0a0f16,
  grid = true,
  speed = 0.04,
  modelUrl = "/RedCar.glb",
  facingFixDeg = 180,
  scale = 0.65,
}) {
  const hostRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    if (!hostRef.current) return;

    // ------- renderer / scene / camera -------
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(hostRef.current.clientWidth, hostRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    hostRef.current.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(bg);

    const camera = new THREE.PerspectiveCamera(
      45,
      hostRef.current.clientWidth / hostRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(12, 10.5, 16);
    camera.lookAt(0, 0, 0);

    // ------- lights -------
    const hemi = new THREE.HemisphereLight(0x9db8ff, 0x101420, 0.7);
    scene.add(hemi);

    const dir = new THREE.DirectionalLight(0xffffff, 0.8);
    dir.position.set(8, 12, 6);
    dir.castShadow = true;
    dir.shadow.mapSize.set(1024, 1024);
    scene.add(dir);

    // ------- ground & grid (blueprint style) -------
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 80),
      new THREE.MeshStandardMaterial({
        color: 0x0b1220,
        roughness: 1,
        metalness: 0,
      })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    if (grid) {
      const gh = new THREE.GridHelper(80, 80, 0x335577, 0x223344);
      gh.position.y = 0.001;
      scene.add(gh);
    }

    // ------- curve from route -------
    const normPts = (route && route.length
      ? route
      : [
          new THREE.Vector3(-10, 0, 0),
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(10, 0, 0),
        ]
    ).map((p) =>
      p.isVector3 ? p.clone() : new THREE.Vector3(p.x ?? 0, p.y ?? 0, p.z ?? 0)
    );

    const curve = new THREE.CatmullRomCurve3(normPts, false, "catmullrom", 0.12);

    // optional: draw the curve line (thin)
    const curveGeo = new THREE.BufferGeometry().setFromPoints(
      curve.getPoints(200)
    );
    const curveMat = new THREE.LineBasicMaterial({ color: 0x7cc7ff });
    const curveLine = new THREE.Line(curveGeo, curveMat);
    curveLine.position.y = 0.02;
    scene.add(curveLine);

    // ------- load car (or box fallback) -------
    const carGroup = new THREE.Group();
    scene.add(carGroup);

    let carObject;

    const putCar = (obj) => {
      obj.traverse((n) => {
        if (n.isMesh) {
          n.castShadow = true;
          n.receiveShadow = true;
        }
      });
      obj.scale.setScalar(scale);
      obj.rotation.y = THREE.MathUtils.degToRad(facingFixDeg);
      carGroup.add(obj);
      carObject = obj;
    };

    const loader = new GLTFLoader();
    loader.load(
      modelUrl,
      (gltf) => putCar(gltf.scene || gltf.scenes?.[0]),
      undefined,
      () => {
        // fallback box if GLB missing
        const fallback = new THREE.Mesh(
          new THREE.BoxGeometry(1.6, 0.6, 0.9),
          new THREE.MeshStandardMaterial({
            color: 0xff3333,
            metalness: 0.2,
            roughness: 0.6,
          })
        );
        putCar(fallback);
      }
    );

    const tmpPos = new THREE.Vector3();
    const tmpTan = new THREE.Vector3();

    // ------- resize -------
    const onResize = () => {
      if (!hostRef.current) return;
      const w = hostRef.current.clientWidth;
      const h = hostRef.current.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(hostRef.current);

    // ------- animate -------
    const clock = new THREE.Clock();

    const tick = () => {
      const t = clock.getElapsedTime();
      const u = (t * speed) % 1; // 0..1 loop

      curve.getPointAt(u, tmpPos);
      curve.getTangentAt(u, tmpTan);

      if (carObject) {
        carObject.position.set(tmpPos.x, tmpPos.y + 0.02, tmpPos.z);
        const lookTarget = tmpPos.clone().add(tmpTan);
        carObject.lookAt(lookTarget);
      }

      renderer.render(scene, camera);
      rafRef.current = requestAnimationFrame(tick);
    };
    tick();

    // ------- cleanup -------
    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      renderer.dispose();
      // dispose geometries/materials
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose?.();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose?.());
          else obj.material.dispose?.();
        }
      });
      hostRef.current?.removeChild(renderer.domElement);
    };
  }, [bg, grid, modelUrl, speed, facingFixDeg, scale, JSON.stringify(route)]);

  return (
    <div
      ref={hostRef}
      style={{ position: "absolute", inset: 0 }}
      aria-label="3D scene"
    />
  );
}