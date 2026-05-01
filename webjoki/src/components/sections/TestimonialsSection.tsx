'use client';

import React from 'react';
import { TESTIMONIALS } from '@/data/dummyData';
import styles from './TestimonialsSection.module.css';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className={`section ${styles.section}`}>
      <div className={styles.bgAccent} />
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="section-header">
          <span className="section-label">Testimoni</span>
          <h2 className="section-title">Dipercaya Ribuan Player MLBB</h2>
          <p className="section-subtitle">
            Lebih dari 50.000 transaksi berhasil. Baca pengalaman nyata pelanggan kami.
          </p>
          <div className="glow-separator" />
        </div>

        <div className={styles.masonry}>
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className={styles.card}>
              {/* Header */}
              <div className={styles.header}>
                <div className={styles.avatar} style={{ background: t.gradient }}>
                  {t.avatar}
                </div>
                <div className={styles.userInfo}>
                  <span className={styles.username}>{t.name}</span>
                  <span className={styles.city}>📍 {t.city}</span>
                  <div className={styles.stars}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} style={{ opacity: i < t.rating ? 1 : 0.25 }}>★</span>
                    ))}
                  </div>
                </div>
                <div className={styles.packBadge}>
                  💎 {t.pack}
                </div>
              </div>

              {/* Comment bubble */}
              <div className={styles.bubbleContainer}>
                <div className={styles.bubble}>
                  {t.comment}
                  <div className={styles.timestamp}>{t.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <span className={styles.statNum}>50.000+</span>
            <span className={styles.statLbl}>Transaksi Berhasil</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>4.9/5</span>
            <span className={styles.statLbl}>Rating Rata-Rata</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>99.9%</span>
            <span className={styles.statLbl}>Sukses Rate</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>≤5 Menit</span>
            <span className={styles.statLbl}>Rata-Rata Waktu Proses</span>
          </div>
        </div>
      </div>
    </section>
  );
}
