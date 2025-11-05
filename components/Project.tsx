"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Project.module.scss";
import Image from 'next/image';

const projects = [
  { id: 1, title: "GRADUATION SCHOOL", category: "VIDEO EDITING", media: "/project/out_1.mp4" },
  { id: 2, title: "DOCUMENTATION RAKER EVENT", category: "VISUAL JOCKEY", media: "/project/out_2.mp4" },
  { id: 3, title: "ASIGNMENT PROJECT ", category: "DOCUMENTATION", media: "/project/out_3.mp4" },
  { id: 4, title: "PROJECT ANIMATION", category: "3D ANIMATION", media: "/project/out_4.mp4" },
  { id: 5, title: "DRONE PROJECT", category: "DRONE", media: "/project/out_5.mp4" },
];

const categories = ["3D", "DRONE", "VIDEO EDITOR", "VISUAL JOCKEY"];

export default function Project() {
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const cardsRef = useRef<HTMLDivElement[]>([]);

  // Animasi muncul saat di viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeCategory]);

  // Force play video di mobile
  useEffect(() => {
    const videos = document.querySelectorAll<HTMLVideoElement>('video[data-autoplay="true"]');

    const tryPlayVideos = () => {
      videos.forEach((video) => {
        video.play().catch(() => {
          const playOnUserGesture = () => {
            video.play().catch(() => {});
            document.removeEventListener("touchstart", playOnUserGesture);
            document.removeEventListener("scroll", playOnUserGesture);
          };
          document.addEventListener("touchstart", playOnUserGesture);
          document.addEventListener("scroll", playOnUserGesture);
        });
      });
    };

    tryPlayVideos();
  }, []);

  const filteredProjects =
    activeCategory === "ALL"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className={styles.projectSection}>
      <div className={styles.projectHeader}>
        <h1 className={styles.projectTitle}>PROJECTS</h1>
      </div>

      <div className={styles.filterContainer}>
        <button
          className={`${styles.filterBtn} ${
            activeCategory === "ALL" ? styles.active : ""
          }`}
          onClick={() => setActiveCategory("ALL")}
        >
          ALL
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={`${styles.filterBtn} ${
              activeCategory === category ? styles.active : ""
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className={styles.projectGrid}>
        {filteredProjects.map((p, i) => (
          <div
            key={p.id}
            className={styles.projectCard}
            ref={(el) => {
              if (el) cardsRef.current[i] = el;
            }}
          >
            <div className={styles.projectImage}>
              {p.media.endsWith(".mp4") || p.media.endsWith(".webm") ? (
                <video
                  ref={(el) => {
                    if (el) {
                      el.muted = true;
                      el.playsInline = true;
                      el.autoplay = true;
                      el.setAttribute("data-autoplay", "true");
                    }
                  }}
                  src={p.media}
                  loop
                  muted
                  playsInline
                  className={styles.video}
                />
              ) : (
                <Image src={p.media} alt={p.title} width={400} height={300} />
              )}
            </div>
            <div className={styles.projectInfo}>
              <h3 className={styles.projectName}>{p.title}</h3>
              <p className={styles.projectCategory}>{p.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

