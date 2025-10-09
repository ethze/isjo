'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './LoadingTerminal.module.scss';

// Dynamic import for ScrambleTextPlugin
let ScrambleTextPlugin: typeof import('gsap/ScrambleTextPlugin').ScrambleTextPlugin | undefined;
if (typeof window !== 'undefined') {
  import('gsap/ScrambleTextPlugin').then((module) => {
    ScrambleTextPlugin = module.ScrambleTextPlugin;
    gsap.registerPlugin(ScrambleTextPlugin);
  });
}

interface LoadingTerminalProps {
  onComplete?: () => void;
}

const LoadingTerminal: React.FC<LoadingTerminalProps> = ({ onComplete }) => {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Wait for plugin to load
    const checkPlugin = setInterval(() => {
      if (ScrambleTextPlugin) {
        setIsReady(true);
        clearInterval(checkPlugin);
      }
    }, 50);

    return () => clearInterval(checkPlugin);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    const specialChars = '▪';
    
    // Store original texts
    const originalTexts: { [key: number]: string } = {};
    const scrambleSpans = document.querySelectorAll(
      `.${styles['terminal-line']} span[data-scramble="true"]`
    );
    
    scrambleSpans.forEach((span, index) => {
      const originalText = span.textContent || '';
      originalTexts[index] = originalText;
      span.setAttribute('data-original-text', originalText);
      span.textContent = '';
    });

    // Set initial state
    gsap.set(`.${styles['terminal-line']}`, { opacity: 0 });

    // Progress bar update function
    const updateProgress = (percent: number) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transition = 'none';
        progressBarRef.current.style.width = `${percent}%`;
      }
    };

    // Terminal animation
    const animateTerminal = () => {
      updateProgress(0);

      const tl = gsap.timeline({
        onComplete: () => {
          // Fade out preloader
          gsap.to(preloaderRef.current, {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
              if (onComplete) onComplete();
            },
          });
        },
      });

      const totalDuration = 6;

      // Get all lines and sort by position
      const allLines = Array.from(
        document.querySelectorAll(`.${styles['terminal-line']}`)
      ) as HTMLElement[];
      
      allLines.sort((a, b) => {
        const aTop = parseInt(a.style.top || '0');
        const bTop = parseInt(b.style.top || '0');
        return aTop - bTop;
      });

      // Text reveal timeline
      const textRevealTl = gsap.timeline();

      allLines.forEach((line, lineIndex) => {
        const baseOpacity = lineIndex % 2 === 0 ? 1 : 0.7;
        const timePoint = (lineIndex / allLines.length) * (totalDuration * 0.8);

        textRevealTl.to(
          line,
          {
            opacity: baseOpacity,
            duration: 0.3,
          },
          timePoint
        );

        const lineScrambleSpans = line.querySelectorAll('span[data-scramble="true"]');

        lineScrambleSpans.forEach((span) => {
          const originalText =
            span.getAttribute('data-original-text') || span.textContent || '';

          textRevealTl.to(
            span,
            {
              duration: 0.8,
              scrambleText: {
                text: originalText,
                chars: specialChars,
                revealDelay: 0,
                speed: 0.3,
              },
              ease: 'none',
            },
            timePoint + 0.1
          );
        });
      });

      tl.add(textRevealTl, 0);

      // Add periodic scramble effects throughout the animation
      for (let i = 0; i < 3; i++) {
        const randomTime = 1 + i * 1.5;
        
        tl.to({}, {
          duration: 0.01,
          onStart: () => {
            const glitchTl = gsap.timeline();
            const allScrambleSpans = document.querySelectorAll(
              'span[data-scramble="true"]'
            );
            const randomSpans = [];

            const numToGlitch = 3 + Math.floor(Math.random() * 3);
            for (let j = 0; j < numToGlitch; j++) {
              const randomIndex = Math.floor(
                Math.random() * allScrambleSpans.length
              );
              randomSpans.push(allScrambleSpans[randomIndex]);
            }

            randomSpans.forEach((span) => {
              const text =
                span.textContent || span.getAttribute('data-original-text') || '';

              glitchTl.to(
                span,
                {
                  duration: 0.2,
                  scrambleText: {
                    text: text,
                    chars: specialChars,
                    revealDelay: 0,
                    speed: 0.1,
                  },
                  ease: 'none',
                  repeat: 1,
                },
                Math.random() * 0.5
              );
            });
          }
        }, randomTime);
      }

      // Disappear effect
      const disappearTl = gsap.timeline();
      disappearTl.to(allLines, {
        opacity: 0,
        duration: 0.2,
        stagger: 0.1,
        ease: 'power1.in',
      });

      tl.add(disappearTl, totalDuration - 1);

      // Progress bar sync
      tl.eventCallback('onUpdate', () => {
        const progress = Math.min(99, tl.progress() * 100);
        updateProgress(progress);
      });

      tl.call(() => {
        updateProgress(100);
      }, [], totalDuration - 0.5);

      return tl;
    };

    // Start animation
    const animation = animateTerminal();

    return () => {
      animation.kill();
    };
  }, [onComplete, isReady]);

  return (
    <div ref={preloaderRef} className={styles.preloader}>
      <div className={styles['terminal-preloader']}>
        <div className={styles['border-top']}>
          <span>Dimensional Gateway</span>
          <span>Traversal Initiated</span>
        </div>

        <div className={styles['terminal-container']}>
          {/* Terminal lines */}
          <div className={styles['terminal-line']} style={{ top: '0px' }}>
            <span className={styles.faded} data-scramble="true">
              Dimensional Coordinates: Alpha/Omega/Prime
            </span>
            <span className={styles.highlight} data-scramble="true">
              Coordinates Locked
            </span>
          </div>

          <div className={styles['terminal-line']} style={{ top: '30px' }}>
            <span className={styles.faded} data-scramble="true">
              Initiate Quantum Calibration
            </span>
            <span className={styles.highlight} data-scramble="true">
              Singularity Detected
            </span>
          </div>

          <div className={styles['terminal-line']} style={{ top: '60px' }}>
            <span className={styles.highlight} data-scramble="true">
              Beginning Tesseract Unfolding
            </span>
          </div>

          <div className={styles['terminal-line']} style={{ top: '90px' }}>
            <span className={styles.highlight} data-scramble="true">
              Hyperdimensional Matrices Aligned
            </span>
          </div>

          {/* Progress bar */}
          <div className={styles['progress-line']}>
            <span className={styles['progress-label']}>Traversing</span>
            <div className={styles['progress-container']}>
              <div ref={progressBarRef} className={styles['progress-bar']} />
            </div>
            <span className={styles.highlight} style={{ marginLeft: '10px' }} data-scramble="true">
              Dimensional Shift
            </span>
          </div>

          <div className={styles['terminal-line']} style={{ top: '165px' }}>
            <span className={styles.highlight} data-scramble="true">
              Quantum Entanglement Stabilized
            </span>
          </div>

          <div className={styles['terminal-line']} style={{ top: '195px' }}>
            <span className={styles.highlight} data-scramble="true">
              Cosmic Strings Vibrating in Harmony
            </span>
          </div>

          <div className={styles['terminal-line']} style={{ top: '225px' }}>
            <span className={styles.highlight} data-scramble="true">
              Wormhole Aperture Expanding
            </span>
          </div>

          <div className={styles['terminal-line']} style={{ top: '255px' }}>
            <span className={styles.highlight} data-scramble="true">
              Dimensional Gateway Stabilizing
            </span>
          </div>

          <div className={styles['terminal-line']} style={{ top: '285px' }}>
            <span className={styles.highlight} data-scramble="true">
              Reality Parameters Reconfigured
            </span>
          </div>

          {/* Faded background lines */}
          <div className={styles['terminal-line']} style={{ top: '15px' }}>
            <span className={styles.faded} data-scramble="true">
              Quantum Fluctuation Nominal
            </span>
          </div>

          <div className={styles['terminal-line']} style={{ top: '45px' }}>
            <span className={styles.faded} data-scramble="true">
              Initiating Spacetime Fold
            </span>
          </div>

          <div className={styles['terminal-line']} style={{ top: '75px' }}>
            <span className={styles.faded} data-scramble="true">
              Scanning Parallel Realities
            </span>
          </div>

          <div className={styles['terminal-line']} style={{ top: '105px' }}>
            <span className={styles.faded} data-scramble="true">
              Analyzing Dark Matter Density
            </span>
          </div>

          <div className={styles['terminal-line']} style={{ top: '180px' }}>
            <span className={styles.faded} data-scramble="true">
              Processing Gravitational Waves
            </span>
          </div>

          <div className={styles['terminal-line']} style={{ top: '210px' }}>
            <span className={styles.faded} data-scramble="true">
              Calibrating Temporal Displacement
            </span>
          </div>

          <div className={styles['terminal-line']} style={{ top: '240px' }}>
            <span className={styles.faded} data-scramble="true">
              Evaluating Dimensional Resonance
            </span>
          </div>

          <div className={styles['terminal-line']} style={{ top: '270px' }}>
            <span className={styles.faded} data-scramble="true">
              Stabilizing Quantum Foam
            </span>
          </div>
        </div>

        <div className={styles['border-bottom']}>
          <span>Traversal Sequence Complete</span>
          <span>Dimensional Gateway Open</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingTerminal;
