"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./Cursor.module.scss";

export default function Crosshair() {
  const hRef = useRef<HTMLDivElement>(null);
  const vRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const coordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const moveHandler = (e: MouseEvent) => {
      if (hRef.current) gsap.to(hRef.current, { top: e.clientY, duration: 0.15 });
      if (vRef.current) gsap.to(vRef.current, { left: e.clientX, duration: 0.15 });
      if (centerRef.current)
        gsap.to(centerRef.current, {
          top: e.clientY,
          left: e.clientX,
          duration: 0.15,
        });
      if (coordRef.current) {
        gsap.to(coordRef.current, {
          top: e.clientY + 40,
          left: e.clientX,
          duration: 0.15,
        });
        coordRef.current.textContent = `X: ${e.clientX}px, Y: ${e.clientY}px`;
      }
    };

    const clickDown = () => {
      if (centerRef.current) {
        gsap.to(centerRef.current, { scale: 1.6, duration: 0.2 });
      }
    };
    const clickUp = () => {
      if (centerRef.current) {
        gsap.to(centerRef.current, { scale: 1, duration: 0.3 });
      }
    };

    // efek pas hover elemen tertentu
    const handleHoverIn = () => {
      if (centerRef.current) {
        gsap.to(centerRef.current, { scale: 2.7, duration: 0.25 });
      }
    };
    const handleHoverOut = () => {
      if (centerRef.current) {
        gsap.to(centerRef.current, { scale: 1, duration: 0.25 });
      }
    };

    // cari semua elemen dengan class "cursor-hover"
    const hoverTargets = document.querySelectorAll(".cursor-hover");
    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", handleHoverIn);
      el.addEventListener("mouseleave", handleHoverOut);
    });

    window.addEventListener("mousemove", moveHandler);
    window.addEventListener("mousedown", clickDown);
    window.addEventListener("mouseup", clickUp);

    // cleanup
    return () => {
      window.removeEventListener("mousemove", moveHandler);
      window.removeEventListener("mousedown", clickDown);
      window.removeEventListener("mouseup", clickUp);
      hoverTargets.forEach((el) => {
        el.removeEventListener("mouseenter", handleHoverIn);
        el.removeEventListener("mouseleave", handleHoverOut);
      });
    };
  }, []);

  return (
    <div className={styles.crosshair}>
      <div className={styles.lineH} ref={hRef}></div>
      <div className={styles.lineV} ref={vRef}></div>

      <div className={styles.center} ref={centerRef}>
        <div className={`${styles.corner} ${styles.tl}`}></div>
        <div className={`${styles.corner} ${styles.tr}`}></div>
        <div className={`${styles.corner} ${styles.bl}`}></div>
        <div className={`${styles.corner} ${styles.br}`}></div>
      </div>

      <span className={styles.coords} ref={coordRef}>
        X: 0px, Y: 0px
      </span>
    </div>
  );
}


