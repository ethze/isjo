"use client";

import styles from "./About.module.scss";
import Image from 'next/image';

export default function About() {
    return (
        <section className={styles.aboutSection}>
            <div className={styles.leftSide}>
                <Image
                    src="/ihz-grey.png"
                    alt="Profile"
                    className={styles.profileImage}
                    width={2000}
                    height={2000}
                />
            </div>

            <div className={styles.rightSide}>
                <div className={styles.aboutText}>
                    <p>
                        I am a passionate and enthusiastic Multimedia student at SMK Tunas Media, currently in my third year,
                        eager to explore and create within the world of digital creativity. I strive to develop work that is
                        both engaging and meaningful.
                    </p>
                    <p>
                        I have a solid foundation in 3D modeling, animation, and visual effects, especially using Blender.
                        I am experienced in projects such as animated bumpers, mapping, and VJ content, creating dynamic
                        and interactive visual experiences.
                    </p>
                    <p>
                        I am also expanding my skills in audio editing and music production using FL Studio. I enjoy exploring
                        other creative software such as After Effects, Premiere Pro, Adobe Flash, and DaVinci Resolve to broaden
                        my creative perspective and capabilities.
                    </p>
                    <p className={styles.contactLine}>
                        I am open to new challenges, collaborations, or learning opportunities. Feel free to{" "}
                        <a href="mailto:survival1680@gmail.com" className={styles.link}>
                            get in touch.
                        </a>
                    </p>
                </div>

                <div className={styles.bottomGrid}>
                    <div className={styles.section}>
                        <h3 className={styles.sectionNumber}>001</h3>
                        <div className={styles.sectionTitle}>Work Experience</div>
                        <ul className={styles.list}>
                            <li>
                                {/* <span>2024 – Now</span> */}
                                <strong>Freelancer at Arusta</strong>
                                <span>Arusta</span>
                            </li>
                            <li>
                                {/* <span>2022 – 2024</span> */}
                                <strong>3D Modeler</strong>
                                <span>Blu BCA × Trans Jakarta</span>
                            </li>
                            <li>
                                {/* <span>2020 – 2022</span> */}
                                <strong>Operator & Editor</strong>
                                <span>Graduation Uhamka</span>
                            </li>
                            <li>
                                {/* <span>2018 – 2020</span> */}
                                <strong>Editor – Bumper Wisuda</strong>
                                <span>TM NEWS (TMCS)</span>
                            </li>
                            <li>
                                {/* <span>since 2026</span> */}
                                <strong>Editor - Since 2026</strong>
                                <span>Shutt Shoot</span>
                            </li>
                            <li>
                                {/* <span>2018 – 2020</span> */}
                                <strong>Editor – Since 2026</strong>
                                <span>Lapak.corp</span>
                            </li>
                        </ul>
                    </div>

                    {/* <div className={styles.section}> */}
                    {/*     <h3 className={styles.sectionNumber}>002</h3> */}
                    {/*     <div className={styles.sectionTitle}>Awards & Recognitions</div> */}
                    {/*     <ul className={styles.list}> */}
                    {/*         <li> */}
                    {/*             <strong>Statera Rebrand</strong> */}
                    {/*             <span>SOTD – Awwwards</span> */}
                    {/*         </li> */}
                    {/*         <li> */}
                    {/*             <strong>Kōri Cold Brew Website</strong> */}
                    {/*             <span>SOTD – CSS Design Awards</span> */}
                    {/*         </li> */}
                    {/*         <li> */}
                    {/*             <strong>NOIR Studio®</strong> */}
                    {/*             <span>Mobile of the Day – FWA</span> */}
                    {/*         </li> */}
                    {/*         <li> */}
                    {/*             <strong>Asterix Dashboard</strong> */}
                    {/*             <span>SOTD – Awwwards</span> */}
                    {/*         </li> */}
                    {/*     </ul> */}
                    {/* </div> */}
                </div>
            </div>
        </section>
    );
}

