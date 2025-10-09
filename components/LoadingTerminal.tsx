"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import styles from "./LoadingTerminal.module.scss";

export default function LoadingTerminal() {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const loadingRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const terminalLogs = [
      "Initializing renderer pipeline...",
      "Compiling shaders (vertex.glsl, fragment.glsl)...",
      "Establishing secure connection to CDN...",
      "Requesting core bundles (app_layout.js, three.min.js)...",
      "Fetching user configuration (GET /api/config)...",
      "Loading dynamic textures from /assets/textures/...",
      "Downloading font atlas...",
      "Loading WebGL extensions...",
      "Optimizing render targets...",
      "Parsing environment maps...",
      "Fetching HDR background (room_env_2k.hdr)...",
      "Requesting animation mixer data...",
      "Applying color correction LUT...",
      "Preloading post-processing passes...",
      "Downloading model geometry (main_scene.glb)...",
      "Fetching materials metadata...",
      "Loading vertex buffers...",
      "Decoding Draco-compressed meshes...",
      "Parsing PBR materials...",
      "Uploading textures to GPU...",
      "Compiling final render graph...",
      "Finalizing asset cache...",
      "Warming up physics engine...",
      "Setting up scene lighting...",
      "Ready: initializing render loop...",
      "Rendering first frame...",
      "System stable. Loading complete.",
    ];

    let i = 0;

    const pushNextLog = () => {
      if (i < terminalLogs.length) {
        setLogs((prev) => [...prev, terminalLogs[i]]);
        i++;

        // log muncul lebih cepat, sekitar 40–100ms
        const delay = Math.random() * 60 + 40;
        setTimeout(pushNextLog, delay);
      }
    };
    pushNextLog();

    // Progress bar animation - cepat tapi smooth
    const progInterval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(progInterval);

          // Delay dikit biar log terakhir sempat tampil
          setTimeout(() => {
            if (loadingRef.current) {
              gsap.to(loadingRef.current, {
                y: "-100%",
                duration: 1.1,
                ease: "power4.inOut",
              });
            }
          }, 500);

          return 100;
        }

        // makin cepat di akhir (efek "boost")
        const step = p < 70 ? Math.random() * 5 + 2 : Math.random() * 10 + 6;
        return Math.min(p + step, 100);
      });
    }, 50); // interval cepat tiap 50ms

    return () => clearInterval(progInterval);
  }, []);

  return (
    <div ref={loadingRef} className={styles.loadingContainer}>
      <div className={styles.terminal}>
        {logs.map((log, index) => (
          <div key={index} className={styles.line}>
            <span className={styles.arrow}>{">"}</span> {log}
          </div>
        ))}

        <div className={styles.progressLine}>
          Processing network requests {Math.floor(progress)}%
        </div>
        <div className={styles.progressBar}>
          <div
            className={styles.progress}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

