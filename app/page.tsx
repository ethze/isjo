"use client";
import ThreeCanvas from '@/components/ThreeCanvas';
import styles from "./page.module.scss";
import About from '@/components/About';
import Cinematic from '@/components/Cinematic';
import Project from '@/components/Project';
import Contact from '@/components/Contact';
import LoadingTerminal from '@/components/LoadingTerminal';

export default function Page() {
    return (
        <div id="page-wrapper" className={styles.container}>
                <LoadingTerminal />
            <ThreeCanvas />

            <div className={styles.content}>

                <div className={styles.heroSection}>

                    <div className={styles.topBar}>
                        <div className={styles.topLeft}>
                            <div className={styles.name}>IHSAN SETIAJI</div>
                            <div className={styles.timeWrapper}>
                                <span className={styles.liveDot}>VIDEO EDITOR</span>
                                <span className={styles.time}></span>
                                <span className={styles.timezone}>3D ARTIST</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.middleSection}>
                        <div className={styles.leftSide}>
                            <div className={styles.tag}>3D</div>
                            <div className={styles.tag}>DRONE</div>
                            <div className={styles.tag}>VIDEO EDITOR</div>
                            <div className={styles.tag}>VISUAL JOCKEY</div>
                        </div>
                    </div>

                    <div className={styles.bottomSection}>
                        <div className={styles.bottomLogo}>
                            <img
                                src="/setiaji-text-dot.png"
                                alt="Setiaji Logo"
                                className={styles.logoImage}
                            />
                        </div>

                    </div>

                </div>

                <About />
                <Project />
                {/* <Cinematic /> */}
                <Contact />

            </div>
        </div>
    );
}
