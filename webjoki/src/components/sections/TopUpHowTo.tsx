'use client';

import React from 'react';
import styles from './TopUpHowTo.module.css';

const STEPS = [
  {
    num: '01',
    icon: '🔍',
    title: 'Masukkan User ID',
    desc: 'Buka profil MLBB kamu, salin User ID dan Server ID. Masukkan di form pembelian.',
  },
  {
    num: '02',
    icon: '💎',
    title: 'Pilih Paket Diamond',
    desc: 'Pilih nominal diamond atau pass yang kamu inginkan. Tersedia dari 11 sampai 5.532 diamond.',
  },
  {
    num: '03',
    icon: '💳',
    title: 'Pilih Pembayaran',
    desc: 'Bayar via QRIS, DANA, GoPay, OVO, ShopeePay, atau Transfer Bank.',
  },
  {
    num: '04',
    icon: '⚡',
    title: 'Diamond Masuk Instan',
    desc: 'Diamond otomatis masuk ke akun MLBB kamu dalam 1–5 menit setelah pembayaran dikonfirmasi.',
  },
];

export default function TopUpHowTo() {
  return (
    <section id="topup-how" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Cara Top Up</span>
          <h2 className="section-title">4 Langkah Mudah</h2>
          <p className="section-subtitle">
            Top up diamond MLBB semudah pesan makanan online. Proses cepat, aman, dan instan.
          </p>
          <div className="glow-separator" />
        </div>

        <div className={styles.steps}>
          {STEPS.map((step, idx) => (
            <div key={step.num} className={styles.step}>
              <div className={styles.stepNum}>{step.num}</div>
              <div className={styles.stepIcon}>{step.icon}</div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.desc}</p>
              {idx < STEPS.length - 1 && (
                <div className={styles.connector} aria-hidden="true">→</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
