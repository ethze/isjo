"use client";

import React, { useEffect, useRef, useState } from 'react';
import { IoArrowForward } from 'react-icons/io5';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Contact.module.scss';

gsap.registerPlugin(ScrollTrigger);

interface SocialLink {
  name: string;
  url: string;
}

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const socialLinks: SocialLink[] = [
    { name: 'Instagram', url: '#' },
    { name: 'Behance', url: '#' },
    { name: 'Dribbble', url: '#' },
    { name: 'Facebook', url: '#' }
  ];

  useEffect(() => {
    if (sectionRef.current) {
      // Animate hero title
      gsap.fromTo(
        `.${styles.heroTitle}`,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Animate contact info
      gsap.fromTo(
        `.${styles.contactInfo}`,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.3,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Animate form
      gsap.fromTo(
        `.${styles.contactForm}`,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Animate right section
      gsap.fromTo(
        `.${styles.contactRight}`,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          delay: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className={styles.contactSection} ref={sectionRef}>
      <div className={styles.contactContainer}>
        <div className={styles.contactLeft}>
          <div className={styles.heroTitle}>
            {/* <h1>CONTACT</h1> */}
          </div>

          <div className={styles.contactInfo}>
            <a href="survival1680@gmail.com" className={styles.email}>
              survival1680@gmail.com
            </a>
            <a href="tel:+84378583296" className={styles.phone}>
              (+62) 895-4029-44054
            </a>
          </div>

          <div className={styles.contactForm}>
            <p className={styles.formLabel}>Let us know how we can help.</p>
            
            <div className={styles.formWrapper}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <input
                    type="text"
                    name="name"
                    placeholder="NAME"
                    value={formData.name}
                    onChange={handleChange}
                    className={styles.formInput}
                  />
                </div>
                <div className={styles.formGroup}>
                  <input
                    type="email"
                    name="email"
                    placeholder="E-MAIL"
                    value={formData.email}
                    onChange={handleChange}
                    className={styles.formInput}
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <textarea
                  name="message"
                  placeholder="MESSAGE"
                  value={formData.message}
                  onChange={handleChange}
                  className={styles.formTextarea}
                  rows={6}
                />
              </div>

              <button onClick={handleSubmit} className={styles.submitButton}>
                <span>Send email</span>
                <IoArrowForward className={styles.arrowIcon} />
              </button>
            </div>
          </div>
        </div>

        <div className={styles.contactRight}>
          <div className={styles.locationInfo}>
            <span className={styles.coordinates}>35.6762° N, 139.6503° E</span>
          </div>

          <div className={styles.infoSection}>
            <h3 className={styles.sectionTitle}>Social media</h3>
            <p className={styles.sectionSubtitle}>(Follow us)</p>
            <ul className={styles.socialList}>
              {socialLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.url} className={styles.socialLink}>
                    / {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.infoSection}>
            <h3 className={styles.sectionTitle}>Adress</h3>
            <div className={styles.addressGroup}>
              {/* <p className={styles.addressLabel}>Visit us</p> */}
              <p className={styles.addressText}>
                24 De La Thanh Street, Dong Da<br />
                District, Hanoi City, Vietnam.
              </p>
            </div>
            {/* <div className={styles.addressGroup}> */}
            {/*   <p className={styles.addressLabel}>Office Hours</p> */}
            {/*   <p className={styles.addressText}> */}
            {/*     Sunday - Thursday<br /> */}
            {/*     9:00 AM - 5:00 PM */}
            {/*   </p> */}
            {/* </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

