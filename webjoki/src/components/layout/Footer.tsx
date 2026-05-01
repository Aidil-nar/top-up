import React from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      {/* Top glow line */}
      <div className={styles.decoration} />

      <div className={`container ${styles.container}`}>
        <div className={styles.grid}>
          {/* Brand Col */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoIcon}>💎</span>
              <span className={styles.logoText}>Diamond<span className={styles.accent}>ML</span></span>
            </Link>
            <p className={styles.desc}>
              Platform top up diamond Mobile Legends terpercaya. Diamond instan 1–5 menit,
              100% legal & aman. Harga terjangkau dengan berbagai metode pembayaran lengkap.
            </p>
            <div className={styles.socials}>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIcon}
                aria-label="WhatsApp"
              >
                📱
              </a>
              <a href="#" className={styles.socialIcon} aria-label="Instagram">📸</a>
              <a href="#" className={styles.socialIcon} aria-label="Telegram">✈️</a>
              <a href="#" className={styles.socialIcon} aria-label="TikTok">🎵</a>
            </div>
          </div>

          {/* Navigation Col */}
          <div className={styles.linksCol}>
            <h4 className={styles.heading}>Menu</h4>
            <ul className={styles.linkList}>
              <li><Link href="/#hero"         className={styles.link}>Beranda</Link></li>
              <li><Link href="/#topup-form"   className={styles.link}>Top Up Diamond</Link></li>
              <li><Link href="/#topup-how"    className={styles.link}>Cara Top Up</Link></li>
              <li><Link href="/#testimonials" className={styles.link}>Testimoni</Link></li>
              <li><Link href="/#faq"          className={styles.link}>FAQ</Link></li>
            </ul>
          </div>

          {/* Products Col */}
          <div className={styles.linksCol}>
            <h4 className={styles.heading}>Produk</h4>
            <ul className={styles.linkList}>
              <li><Link href="/#topup-form" className={styles.link}>💎 Diamond MLBB</Link></li>
              <li><Link href="/#topup-form" className={styles.link}>💙 Weekly Diamond Pass</Link></li>
              <li><Link href="/#topup-form" className={styles.link}>🌙 Twilight Pass</Link></li>
            </ul>

            <h4 className={styles.heading} style={{ marginTop: '28px' }}>Bantuan</h4>
            <ul className={styles.linkList}>
              <li>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  📱 WhatsApp CS
                </a>
              </li>
            </ul>
          </div>

          {/* Payment Col */}
          <div className={styles.paymentCol}>
            <h4 className={styles.heading}>Pembayaran Aman</h4>
            <div className={styles.paymentGrid}>
              {['QRIS','DANA','GoPay','OVO','ShopeePay','BCA','BRI','BNI','Mandiri'].map((p) => (
                <span key={p} className={styles.payBadge}>{p}</span>
              ))}
            </div>
            <div className={styles.trustBadge}>
              <span>🔒</span>
              <span>Transaksi Terenkripsi & Aman</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} DiamondML. All rights reserved.
          </p>
          <p className={styles.disclaimer}>
            DiamondML tidak berafiliasi dengan Moonton. Mobile Legends: Bang Bang adalah merek dagang Moonton.
            Top up dilakukan melalui sistem resmi yang telah terverifikasi.
          </p>
        </div>
      </div>
    </footer>
  );
}
