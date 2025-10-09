"use client";

import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useControls } from "leva";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const devMode = false;

function Model() {
  const { scene } = useGLTF("/model.glb");

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.material = new THREE.MeshStandardMaterial({
          color: "#777",
          metalness: 1,
          roughness: 0.05,
          envMapIntensity: 2.2,
        });
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
  }, [scene]);

  return <primitive object={scene} />;
}

function CustomEnvironment() {
  const { scene, gl } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const rt = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = rt.texture;
    scene.background = new THREE.Color("#000");
    return () => {
      rt.dispose();
      pmremGenerator.dispose();
    };
  }, [gl, scene]);

  return null;
}

function Grid3D() {
  const gridRef = useRef<THREE.GridHelper | null>(null);

  useFrame(() => {
    if (gridRef.current) {
      gridRef.current.position.y = -2;
    }
  });

  return (
    <>
      <gridHelper
        ref={gridRef}
        args={[100, 100, "#111", "#171717"]}
        position={[0, -2, 0]}
      />
      <gridHelper
        args={[100, 100, "#111", "#171717"]}
        position={[0, -2, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      />
    </>
  );
}

function EnhancedLights() {
  return (
    <>
      <ambientLight intensity={0.45} color="#ffffff" />
      <hemisphereLight
        skyColor={"#dfe9ff"}
        groundColor={"#1b1b1b"}
        intensity={0.55}
      />
      <directionalLight
        position={[20, 25, 10]}
        intensity={2.5}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight position={[-15, 5, 5]} intensity={1.3} color="#ffffff" />
      <directionalLight position={[0, 10, -20]} intensity={1.4} color="#ffffff" />
      <pointLight
        position={[5, 3, 5]}
        intensity={2}
        distance={20}
        decay={2}
        color="#ffffff"
      />
      <pointLight
        position={[-5, -3, -5]}
        intensity={1.5}
        distance={15}
        decay={2}
        color="#88aaff"
      />
    </>
  );
}

function CameraController({
  onCameraUpdate,
  autoRotate,
  autoRotateSpeed,
  lockToScroll,
  lerpSpeed,
}: {
  onCameraUpdate: (pos: THREE.Vector3) => void;
  autoRotate: boolean;
  autoRotateSpeed: number;
  lockToScroll: boolean;
  lerpSpeed: number;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<any>();
  const scrollProgress = useRef(0);
  const isUpdatingFromLeva = useRef(false);
  const stRef = useRef<ScrollTrigger | null>(null);

  // Hanya buat dev mode
  const [{ x, y, z }, set] = devMode
    ? useControls("Camera Position", () => ({
        x: { value: camera.position.x, min: -10, max: 10, step: 0.01 },
        y: { value: camera.position.y, min: -10, max: 10, step: 0.01 },
        z: { value: camera.position.z, min: -10, max: 10, step: 0.01 },
      }))
    : [{ x: camera.position.x, y: camera.position.y, z: camera.position.z }, () => {}];

  const cameraWaypoints = [
    { x: 0, y: 0, z: 5 },
    { x: 2.5, y: 0.2, z: 0 },
    { x: 0.7, y: 0.18, z: -4.9 },
    { x: -4.62, y: 0.20, z: -1.7 },
    { x: -5.0, y: 0.13, z: 0.0 },
  ];

  useEffect(() => {
    const perSegmentVH = 700;
    const scrollDistance = (cameraWaypoints.length - 1) * perSegmentVH;

    const st = ScrollTrigger.create({
      trigger: "#page-wrapper",
      start: "top top",
      end: `+=${scrollDistance}vh`,
      scrub: 1.5,
      onUpdate: (self) => {
        scrollProgress.current = self.progress;
      },
    });

    stRef.current = st;
    setTimeout(() => ScrollTrigger.refresh(), 600);

    return () => {
      if (stRef.current) stRef.current.kill();
    };
  }, []);

  useFrame(() => {
    if (lockToScroll) {
      const numWaypoints = cameraWaypoints.length;
      const progress = scrollProgress.current;

      const totalSegments = numWaypoints - 1;
      const currentSegment = Math.min(
        Math.floor(progress * totalSegments),
        totalSegments - 1
      );
      const nextSegment = currentSegment + 1;
      const segmentProgress = progress * totalSegments - currentSegment;

      const current = cameraWaypoints[currentSegment];
      const next = cameraWaypoints[nextSegment];

      const targetX = current.x + (next.x - current.x) * segmentProgress;
      const targetY = current.y + (next.y - current.y) * segmentProgress;
      const targetZ = current.z + (next.z - current.z) * segmentProgress;

      camera.position.x += (targetX - camera.position.x) * lerpSpeed;
      camera.position.y += (targetY - camera.position.y) * lerpSpeed;
      camera.position.z += (targetZ - camera.position.z) * lerpSpeed;
    } else {
      if (devMode && !isUpdatingFromLeva.current) {
        camera.position.set(x, y, z);
      }
    }

    camera.lookAt(0, 0, 0);
    onCameraUpdate(camera.position.clone());
  });

  return (
    <OrbitControls
      ref={controlsRef}
      autoRotate={autoRotate}
      autoRotateSpeed={autoRotateSpeed}
      enablePan={!lockToScroll}
      enableRotate={!lockToScroll}
      enableZoom={!lockToScroll}
      enableDamping
      dampingFactor={0.05}
    />
  );
}

export default function ThreeCanvas() {
  const [cameraPos, setCameraPos] = useState({ x: 0, y: 0, z: 5 });

  // Hanya buat dev mode
  const rotationParams = devMode
    ? useControls("Rotation", {
        autoRotate: false,
        rotationSpeed: { value: 0.5, min: 0, max: 7 },
      })
    : { autoRotate: false, rotationSpeed: 0.5 };

  const cameraLockParams = devMode
    ? useControls("Camera Lock", {
        lockToScroll: { value: true, label: "Lock to Scroll" },
        lerpSpeed: { value: 0.08, min: 0.01, max: 0.3, step: 0.01, label: "Smoothness" },
      })
    : { lockToScroll: true, lerpSpeed: 0.08 };

  useEffect(() => {
    const onLoadRefresh = () => {
      setTimeout(() => ScrollTrigger.refresh(), 300);
    };
    window.addEventListener("load", onLoadRefresh);
    return () => window.removeEventListener("load", onLoadRefresh);
  }, []);

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <Canvas
          className="three-canvas"
          shadows
          camera={{ position: [0, 0, 5], fov: 60 }}
          gl={{
            toneMapping: THREE.ACESFilmicToneMapping,
            outputColorSpace: THREE.SRGBColorSpace,
            antialias: true,
          }}
        >
          <CustomEnvironment />
          <EnhancedLights />
          <Grid3D />

          <CameraController
            onCameraUpdate={(pos) =>
              setCameraPos({ x: pos.x, y: pos.y, z: pos.z })
            }
            autoRotate={rotationParams.autoRotate}
            autoRotateSpeed={rotationParams.rotationSpeed}
            lockToScroll={cameraLockParams.lockToScroll}
            lerpSpeed={cameraLockParams.lerpSpeed}
          />

          <Model />
        </Canvas>
      </div>

      {/* Debug info, hanya tampil kalau devMode = true */}
      {devMode && (
        <div
          style={{
            position: "fixed",
            display: "flex",
            flexDirection: "column",
            bottom: "20px",
            right: "20px",
            color: "#ff4700",
            padding: "15px 20px",
            borderRadius: "8px",
            fontFamily: "monospace",
            fontSize: "14px",
            zIndex: 1000,
            pointerEvents: "auto",
            background: "rgba(0,0,0,0.4)",
          }}
        >
          <div style={{ marginBottom: "5px", fontWeight: "bold", color: "#fff" }}>
            Camera Position:
          </div>
          <div>X: {cameraPos.x.toFixed(2)}</div>
          <div>Y: {cameraPos.y.toFixed(2)}</div>
          <div>Z: {cameraPos.z.toFixed(2)}</div>
        </div>
      )}
    </>
  );
}

