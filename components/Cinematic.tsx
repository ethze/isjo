'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './Cinematic.module.scss';

export default function Cinematic() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playVideo = () => {
      video.play().catch(err => {
        console.error('Play error:', err);
        // Fallback: try play on user interaction
        document.addEventListener('touchstart', () => {
          video.play().catch(e => console.error('Retry play error:', e));
        }, { once: true });
      });
    };

    // Handle loaded
    video.addEventListener('loadeddata', () => {
      setIsLoaded(true);
      playVideo();
    });

    // Force load
    video.load();

    return () => {
      video.removeEventListener('loadeddata', playVideo);
    };
  }, []);

  return (
    <div className={styles.cinematic}>
      <video
        ref={videoRef}
        src="/cine3.mp4"
        className={styles.video}
        muted
        loop
        playsInline
        preload="auto"
        webkit-playsinline="true"
      />
      {!isLoaded && (
        <div className={styles.loading}>Loading video...</div>
      )}
    </div>
  );
}
