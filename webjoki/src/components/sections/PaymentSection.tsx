'use client';

import React from 'react';
import styles from './PaymentSection.module.css';

const PAYMENT_GROUPS = [
  {
    label: 'E-Wallet',
    color: '#93C5FD',
    glow: 'rgba(147,197,253,0.15)',
    icon: '📱',
    methods: [
      { name: 'QRIS',       logo: '⬛', color: '#1A1A1A', bg: '#fff',         desc: 'Scan & bayar instan' },
      { name: 'DANA',       logo: '💙', color: '#118EEA', bg: '#E8F4FD',      desc: 'Dompet digital' },
      { name: 'GoPay',      logo: '💚', color: '#00AED6', bg: '#E6F7FA',      desc: 'Gojek ecosystem' },
      { name: 'OVO',        logo: '💜', color: '#4C3494', bg: '#EDE9F7',      desc: 'Dompet digital' },
      { name: 'ShopeePay', logo: '🧡', color: '#EE4D2D', bg: '#FEF0EE',      desc: 'Shopee ecosystem' },
    ],
  },
  {
    label: 'Transfer Bank',
    color: '#F5C518',
    glow: 'rgba(245,197,24,0.15)',
    icon: '🏦',
    methods: [
      { name: 'BCA',     logo: '🔵', color: '#003F87', bg: '#E6EEF9', desc: 'Virtual Account' },
      { name: 'BRI',     logo: '🟦', color: '#00529C', bg: '#E6EFF8', desc: 'Virtual Account' },
      { name: 'BNI',     logo: '🟧', color: '#FF6600', bg: '#FFF0E6', desc: 'Virtual Account' },
      { name: 'Mandiri', logo: '🟡', color: '#003087', bg: '#FFF7E6', desc: 'Virtual Account' },
    ],
  },
];

export default function PaymentSection() {
  return (
    <section id="payment-methods" className={styles.section}>
      {/* Background decorations */}
      <div className={styles.bgBlob1} />
      <div className={styles.bgBlob2} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <div className="section-header">
          <span className="section-label">Pembayaran</span>
          <h2 className="section-title">9 Metode Pembayaran</h2>
          <p className="section-subtitle">
            Bayar dengan cara yang paling nyaman buatmu. Semua transaksi terenkripsi & aman.
          </p>
          <div className="glow-separator" />
        </div>

        {/* Payment Groups */}
        <div className={styles.groups}>
          {PAYMENT_GROUPS.map((group) => (
            <div key={group.label} className={styles.group}>
              {/* Group header */}
              <div className={styles.groupHeader} style={{ '--group-color': group.color } as React.CSSProperties}>
                <span className={styles.groupIcon}>{group.icon}</span>
                <h3 className={styles.groupLabel}>{group.label}</h3>
                <span className={styles.groupCount}>{group.methods.length} metode</span>
              </div>

              {/* Methods grid */}
              <div className={styles.methodGrid}>
                {group.methods.map((method) => (
                  <div
                    key={method.name}
                    className={styles.methodCard}
                    style={{ '--method-color': method.color, '--method-glow': group.glow } as React.CSSProperties}
                  >
                    <div className={styles.methodLogo}>
                      <span>{method.logo}</span>
                    </div>
                    <div className={styles.methodInfo}>
                      <span className={styles.methodName}>{method.name}</span>
                      <span className={styles.methodDesc}>{method.desc}</span>
                    </div>
                    <div className={styles.methodCheck}>✓</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom trust bar */}
        <div className={styles.trustBar}>
          <div className={styles.trustItem}>
            <span className={styles.trustIcon}>🔒</span>
            <div>
              <strong>Enkripsi SSL 256-bit</strong>
              <p>Semua transaksi terenkripsi penuh</p>
            </div>
          </div>
          <div className={styles.trustDivider} />
          <div className={styles.trustItem}>
            <span className={styles.trustIcon}>⚡</span>
            <div>
              <strong>Konfirmasi Otomatis</strong>
              <p>Pembayaran dikonfirmasi real-time</p>
            </div>
          </div>
          <div className={styles.trustDivider} />
          <div className={styles.trustItem}>
            <span className={styles.trustIcon}>🛡️</span>
            <div>
              <strong>Uang Kembali</strong>
              <p>Jika diamond tidak masuk dalam 15 menit</p>
            </div>
          </div>
          <div className={styles.trustDivider} />
          <div className={styles.trustItem}>
            <span className={styles.trustIcon}>📞</span>
            <div>
              <strong>CS 24/7</strong>
              <p>Siap membantu kapan saja</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
