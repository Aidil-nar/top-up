'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './TopUpHero.module.css';

export default function TopUpHero() {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = particlesRef.current;
    if (!container) return;

    // Generate floating diamond particles
    for (let i = 0; i < 20; i++) {
      const el = document.createElement('span');
      el.textContent = '💎';
      el.className = styles.particle;
      el.style.cssText = `
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        font-size: ${0.6 + Math.random() * 1.2}rem;
        animation-delay: ${Math.random() * 6}s;
        animation-duration: ${5 + Math.random() * 5}s;
        opacity: ${0.1 + Math.random() * 0.25};
      `;
      container.appendChild(el);
    }

    return () => {
      if (container) container.innerHTML = '';
    };
  }, []);

  return (
    <section className={styles.hero}>
      {/* BG Image */}
      <div className={styles.bgWrapper}>
        <Image
          src="/banner-dsbb.png"
          alt=""
          fill
          className={styles.bgImage}
          priority
          sizes="100vw"
          quality={85}
        />
        <div className={styles.bgOverlay} />
      </div>

      {/* Animated grid */}
      <div className={styles.bgGrid} />

      {/* Floating particles */}
      <div ref={particlesRef} className={styles.particles} aria-hidden="true" />

      {/* Glow orbs */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />

      {/* Content */}
      <div className={`container ${styles.content}`}>
        <div className={styles.tag}>
          <span className={styles.tagDot} />
          💎 Top Up Diamond MLBB Terpercaya & Instan
        </div>

        <h1 className={styles.headline}>
          TOP UP <span className="gradient-text">DIAMOND</span>
          <br />
          <span className={styles.sub}>MLBB INSTAN & MURAH</span>
        </h1>

        <p className={styles.description}>
          Diamond masuk dalam <strong>1–5 menit</strong>. Harga resmi, 100% legal & aman.
          Tersedia Weekly Diamond Pass, Twilight Pass, dan bonus First Top Up!
        </p>

        {/* Benefit chips */}
        <div className={styles.chips}>
          <span className={styles.chip}><span>⚡</span> Instan 1–5 Menit</span>
          <span className={styles.chip}><span>🔒</span> 100% Aman & Legal</span>
          <span className={styles.chip}><span>💳</span> QRIS / E-Wallet / Bank</span>
          <span className={styles.chip}><span>🎁</span> Bonus First Top Up</span>
        </div>

        {/* CTA */}
        <div className={styles.ctas}>
          <a href="#topup-form" className="btn btn-primary">
            <span>💎</span> Top Up Sekarang
          </a>
          <a href="#topup-how" className="btn btn-outline">
            Cara Top Up
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14m0 0l-7-7m7 7l7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        {/* Stats row */}
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statVal}>50.000+</span>
            <span className={styles.statLbl}>Top Up Berhasil</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statVal}>99.9%</span>
            <span className={styles.statLbl}>Sukses Rate</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statVal}>≤5 Menit</span>
            <span className={styles.statLbl}>Rata-Rata Waktu</span>
          </div>
        </div>
      </div>
    </section>
  );
}
