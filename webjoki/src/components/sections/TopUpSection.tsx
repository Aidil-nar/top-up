'use client';

import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { TOPUP_PACKAGES, TOPUP_PASSES, PAYMENT_METHODS } from '@/data/dummyData';
import { formatRupiah } from '@/types';
import DiamondPackCard from '@/components/ui/DiamondPackCard';
import PassCard from '@/components/ui/PassCard';
import styles from './TopUpSection.module.css';

type TabType = 'diamond' | 'passes';
type ValidationStatus = 'idle' | 'checking' | 'found' | 'not_found';

// ── Simulated MLBB username database ──
// In production this would call an actual API endpoint
const SAMPLE_USERNAMES = [
  'DarkSlayer⚔️', 'Luminare✨', 'ShadowKing', 'NightFury🔥', 'IceQueen❄️',
  'DragonBorn', 'PhoenixRise', 'ThunderBolt⚡', 'MysticWolf', 'StormBlade',
  'BladeRunner', 'CyberNinja', 'GhostReaper', 'SoulHunter', 'StarDust✦',
  'MoonWalker🌙', 'SunFire☀️', 'WindRider', 'EarthShaker', 'WaterLord',
  'CrimsonTide', 'GoldenEagle', 'SilverFox', 'DiamondHand💎', 'IronFist',
  'FlameWitch🔥', 'FrostMage❄️', 'LightBringer', 'VoidWalker', 'PixelHero',
];

const SAMPLE_RANKS = [
  'Mythical Glory', 'Mythical Immortal', 'Mythic', 'Legend', 'Epic',
  'Grandmaster', 'Master', 'Elite', 'Warrior',
];

// Generate a deterministic "username" from userId digits
function getSimulatedAccount(uid: string, sid: string) {
  const seed = parseInt(uid.slice(0, 6) || '0', 10);
  const name = SAMPLE_USERNAMES[seed % SAMPLE_USERNAMES.length];
  const rank = SAMPLE_RANKS[seed % SAMPLE_RANKS.length];
  const level = 20 + (seed % 61); // level 20–80
  return { username: name, rank, level, serverId: sid || '—' };
}

export default function TopUpSection() {
  const [activeTab, setActiveTab] = useState<TabType>('diamond');
  const [selectedPackId, setSelectedPackId] = useState<string | null>(null);
  const [selectedPassId, setSelectedPassId] = useState<string | null>(null);
  const [userId, setUserId] = useState('');
  const [serverId, setServerId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [userIdFocused, setUserIdFocused] = useState(false);
  const [serverIdFocused, setServerIdFocused] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const fireworksCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fireworksAnimRef = useRef<number | null>(null);

  // ── Account validation states ──
  const [validationStatus, setValidationStatus] = useState<ValidationStatus>('idle');
  const [detectedAccount, setDetectedAccount] = useState<{
    username: string; rank: string; level: number; serverId: string;
  } | null>(null);
  const validationTimer = useRef<NodeJS.Timeout | null>(null);

  const selectedPack = useMemo(
    () => TOPUP_PACKAGES.find((p) => p.id === selectedPackId) ?? null,
    [selectedPackId]
  );
  const selectedPass = useMemo(
    () => TOPUP_PASSES.find((p) => p.id === selectedPassId) ?? null,
    [selectedPassId]
  );

  const selectedItem: { name: string; price: number } | null = useMemo(() => {
    if (activeTab === 'diamond' && selectedPack) {
      const total = selectedPack.diamond + selectedPack.bonusDiamond;
      return { name: `${total.toLocaleString('id-ID')} Diamond`, price: selectedPack.price };
    }
    if (activeTab === 'passes' && selectedPass) {
      return { name: selectedPass.name, price: selectedPass.price };
    }
    return null;
  }, [activeTab, selectedPack, selectedPass]);

  const selectedPaymentLabel = useMemo(() => {
    const found = PAYMENT_METHODS.find(m => m.value === paymentMethod);
    return found ? found : null;
  }, [paymentMethod]);

  // Group payment methods
  const groupedPayments = useMemo(() => {
    return PAYMENT_METHODS.reduce((acc, m) => {
      if (!acc[m.group]) acc[m.group] = [];
      acc[m.group].push(m);
      return acc;
    }, {} as Record<string, typeof PAYMENT_METHODS>);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem || !userId || !paymentMethod) return;
    setShowConfirmModal(true);
  };

  const handleConfirmOrder = () => {
    setShowConfirmModal(false);
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1800);
  };

  const handleReset = () => {
    setSubmitted(false);
    setSelectedPackId(null);
    setSelectedPassId(null);
    setUserId('');
    setServerId('');
    setPaymentMethod('');
    setQuantity(1);
    setShowConfirmModal(false);
    setValidationStatus('idle');
    setDetectedAccount(null);
    // Cleanup fireworks
    if (fireworksAnimRef.current) cancelAnimationFrame(fireworksAnimRef.current);
  };

  // ── Fireworks Effect ──
  useEffect(() => {
    if (!submitted) return;
    const canvas = fireworksCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    interface Particle {
      x: number; y: number; vx: number; vy: number;
      life: number; maxLife: number; color: string; size: number;
    }

    const particles: Particle[] = [];
    const colors = ['#F5C518','#93C5FD','#A855F7','#22C55E','#EF4444','#F97316','#EC4899','#60A5FA'];

    function burst(cx: number, cy: number) {
      const count = 30 + Math.random() * 20;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const speed = 2 + Math.random() * 4;
        particles.push({
          x: cx, y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 40 + Math.random() * 30,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 2 + Math.random() * 3,
        });
      }
    }

    let frame = 0;
    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      // Trigger bursts at intervals
      if (frame % 15 === 0 && frame < 120) {
        burst(
          canvas.width * (0.2 + Math.random() * 0.6),
          canvas.height * (0.2 + Math.random() * 0.5)
        );
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08; // gravity
        p.vx *= 0.98;
        p.life++;

        const alpha = 1 - p.life / p.maxLife;
        if (alpha <= 0) { particles.splice(i, 1); continue; }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (frame < 200 || particles.length > 0) {
        fireworksAnimRef.current = requestAnimationFrame(animate);
      }
    }

    // Initial bursts
    setTimeout(() => burst(canvas.width * 0.5, canvas.height * 0.3), 100);
    setTimeout(() => burst(canvas.width * 0.3, canvas.height * 0.4), 300);
    setTimeout(() => burst(canvas.width * 0.7, canvas.height * 0.35), 500);
    fireworksAnimRef.current = requestAnimationFrame(animate);

    return () => {
      if (fireworksAnimRef.current) cancelAnimationFrame(fireworksAnimRef.current);
    };
  }, [submitted]);

  // ── MLBB Account Validation (debounced) ──
  useEffect(() => {
    // Clear previous timer
    if (validationTimer.current) clearTimeout(validationTimer.current);

    // Reset if userId is too short
    if (userId.length < 5) {
      setValidationStatus('idle');
      setDetectedAccount(null);
      return;
    }

    // Start checking after debounce
    setValidationStatus('checking');
    setDetectedAccount(null);

    validationTimer.current = setTimeout(() => {
      // Simulate API call delay (1–2s)
      const isValidFormat = /^\d{5,12}$/.test(userId);
      if (isValidFormat) {
        const account = getSimulatedAccount(userId, serverId);
        setDetectedAccount(account);
        setValidationStatus('found');
      } else {
        setValidationStatus('not_found');
        setDetectedAccount(null);
      }
    }, 1200);

    return () => {
      if (validationTimer.current) clearTimeout(validationTimer.current);
    };
  }, [userId, serverId]);

  // Close modal on escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowPaymentModal(false);
    };
    if (showPaymentModal) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [showPaymentModal]);

  // Calculate which step is completed
  const isAccountVerified = validationStatus === 'found';
  const stepStatus = useMemo(() => {
    return {
      package: !!selectedItem,
      account: !!userId && isAccountVerified,
      payment: !!paymentMethod,
    };
  }, [selectedItem, userId, isAccountVerified, paymentMethod]);

  return (
    <section id="topup-form" className={styles.section}>
      <div className="container">
        {/* ── Tabs ── */}
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === 'diamond' ? styles.tabActive : ''}`}
            onClick={() => { setActiveTab('diamond'); setSelectedPassId(null); }}
            id="topup-tab-diamond"
          >
            💎 Diamond
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'passes' ? styles.tabActive : ''}`}
            onClick={() => { setActiveTab('passes'); setSelectedPackId(null); }}
            id="topup-tab-passes"
          >
            🎫 Passes
          </button>
        </div>

        <div className={styles.layout}>
          {/* ── LEFT: Package Grid ── */}
          <div className={styles.packagesCol}>
            {activeTab === 'diamond' && (
              <>
                <h2 className={styles.colTitle}>Pilih Paket Diamond</h2>
                <div className={styles.firstTopUpNote}>
                  <span>🎁</span>
                  <span>Bonus ekstra untuk <strong>First Top Up</strong> di akun baru!</span>
                </div>
                <div className={styles.packGrid}>
                  {TOPUP_PACKAGES.map((pack) => (
                    <DiamondPackCard
                      key={pack.id}
                      pack={pack}
                      isSelected={selectedPackId === pack.id}
                      onSelect={setSelectedPackId}
                    />
                  ))}
                </div>
              </>
            )}

            {activeTab === 'passes' && (
              <>
                <h2 className={styles.colTitle}>Pilih Pass</h2>
                <p className={styles.colSubtitle}>
                  Weekly Diamond Pass & Twilight Pass memberikan value terbaik untuk diamond kamu.
                </p>
                <div className={styles.passGrid}>
                  {TOPUP_PASSES.map((pass) => (
                    <PassCard
                      key={pass.id}
                      pass={pass}
                      isSelected={selectedPassId === pass.id}
                      onSelect={setSelectedPassId}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* ── RIGHT: Order Form (Sticky) ── */}
          <div className={styles.formCol}>
            <div className={styles.formCard}>
              {/* ── Card Header with Gradient Line ── */}
              <div className={styles.formHeader}>
                <div className={styles.formHeaderGlow} />
                <div className={styles.formHeaderContent}>
                  <div className={styles.formHeaderIcon}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className={styles.formTitle}>Detail Akun & Pembayaran</h3>
                    <p className={styles.formSubtitle}>Transaksi aman & terenkripsi</p>
                  </div>
                </div>
              </div>

              {/* ── Step Progress Indicator ── */}
              <div className={styles.stepProgress}>
                <div className={`${styles.stepDot} ${stepStatus.package ? styles.stepDone : ''}`}>
                  <span>{stepStatus.package ? '✓' : '1'}</span>
                </div>
                <div className={`${styles.stepLine} ${stepStatus.package ? styles.stepLineDone : ''}`} />
                <div className={`${styles.stepDot} ${stepStatus.account ? styles.stepDone : ''}`}>
                  <span>{stepStatus.account ? '✓' : '2'}</span>
                </div>
                <div className={`${styles.stepLine} ${stepStatus.account ? styles.stepLineDone : ''}`} />
                <div className={`${styles.stepDot} ${stepStatus.payment ? styles.stepDone : ''}`}>
                  <span>{stepStatus.payment ? '✓' : '3'}</span>
                </div>
              </div>
              <div className={styles.stepLabels}>
                <span className={stepStatus.package ? styles.stepLabelDone : ''}>Paket</span>
                <span className={stepStatus.account ? styles.stepLabelDone : ''}>Akun</span>
                <span className={stepStatus.payment ? styles.stepLabelDone : ''}>Bayar</span>
              </div>

              {submitted ? (
                <div className={styles.successBox}>
                  <canvas ref={fireworksCanvasRef} className={styles.fireworksCanvas} />
                  <div className={styles.successIcon}>
                    <div className={styles.successCircle}>
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </div>
                  </div>
                  <h4>🎉 Selamat, Pesanan Berhasil!</h4>
                  <p>Top Up <strong>{selectedItem?.name}</strong> ({quantity}x) sedang diproses.</p>
                  <p className={styles.successNote}>
                    Diamond akan masuk ke akun kamu dalam <strong>1–5 menit</strong>.
                  </p>
                  <div className={styles.successOrderId}>
                    Order ID: <strong>DML-{Date.now().toString(36).toUpperCase()}</strong>
                  </div>
                  <button className="btn btn-primary" onClick={handleReset}>
                    ⚡ Top Up Lagi
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form}>
                  {/* ── STEP 1: Selected Item Preview ── */}
                  <div className={styles.formSection}>
                    <div className={styles.sectionLabel}>
                      <span className={styles.sectionNumber}>1</span>
                      <span>Paket Dipilih</span>
                    </div>
                    <div className={`${styles.selectedPreview} ${!selectedItem ? styles.empty : ''}`}>
                      {selectedItem ? (
                        <>
                          <div className={styles.previewIcon}>💎</div>
                          <div className={styles.previewInfo}>
                            <span className={styles.previewName}>{selectedItem.name}</span>
                            <span className={styles.previewPrice}>{formatRupiah(selectedItem.price)}</span>
                          </div>
                          <div className={styles.previewBadge}>✓</div>
                        </>
                      ) : (
                        <div className={styles.emptyState}>
                          <span className={styles.emptyIcon}>👈</span>
                          <span className={styles.emptyText}>Pilih paket terlebih dahulu</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* ── STEP 2: User Account ── */}
                  <div className={styles.formSection}>
                    <div className={styles.sectionLabel}>
                      <span className={styles.sectionNumber}>2</span>
                      <span>Masukkan ID Akun</span>
                    </div>
                    <div className={styles.accountGrid}>
                      <div className={styles.inputGroup}>
                        <label className={styles.inputLabel} htmlFor="topup-user-id">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                            <circle cx="12" cy="7" r="4"/>
                          </svg>
                          User ID
                        </label>
                        <div className={`${styles.inputWrapper} ${userIdFocused ? styles.inputFocused : ''} ${userId ? styles.inputFilled : ''}`}>
                          <input
                            id="topup-user-id"
                            type="text"
                            className={styles.styledInput}
                            placeholder="123456789"
                            value={userId}
                            onChange={(e) => setUserId(e.target.value)}
                            onFocus={() => setUserIdFocused(true)}
                            onBlur={() => setUserIdFocused(false)}
                            required
                          />
                        </div>
                      </div>
                      <div className={styles.inputGroup}>
                        <label className={styles.inputLabel} htmlFor="topup-server-id">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
                            <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
                            <line x1="6" y1="6" x2="6.01" y2="6"/>
                            <line x1="6" y1="18" x2="6.01" y2="18"/>
                          </svg>
                          Server ID
                          <span className={styles.optionalBadge}>Opsional</span>
                        </label>
                        <div className={`${styles.inputWrapper} ${serverIdFocused ? styles.inputFocused : ''} ${serverId ? styles.inputFilled : ''}`}>
                          <input
                            id="topup-server-id"
                            type="text"
                            className={styles.styledInput}
                            placeholder="2345"
                            value={serverId}
                            onChange={(e) => setServerId(e.target.value)}
                            onFocus={() => setServerIdFocused(true)}
                            onBlur={() => setServerIdFocused(false)}
                          />
                        </div>
                      </div>
                    </div>
                    <div className={styles.idHint}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="12" y1="16" x2="12" y2="12"/>
                        <line x1="12" y1="8" x2="12.01" y2="8"/>
                      </svg>
                      <span>Cek User ID & Server ID di profil MLBB kamu</span>
                    </div>

                    {/* ── Account Verification Result ── */}
                    {validationStatus === 'checking' && (
                      <div className={styles.verifyCard}>
                        <div className={styles.verifyLoading}>
                          <div className={styles.verifySpinner} />
                          <span>Memeriksa akun MLBB...</span>
                        </div>
                      </div>
                    )}

                    {validationStatus === 'found' && detectedAccount && (
                      <div className={`${styles.verifyCard} ${styles.verifyFound}`}>
                        <div className={styles.verifyHeader}>
                          <div className={styles.verifyBadge}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12"/>
                            </svg>
                          </div>
                          <span className={styles.verifyLabel}>Akun Terverifikasi</span>
                        </div>
                        <div className={styles.verifyProfile}>
                          <div className={styles.verifyAvatar}>
                            {detectedAccount.username.charAt(0)}
                          </div>
                          <div className={styles.verifyInfo}>
                            <span className={styles.verifyUsername}>{detectedAccount.username}</span>
                            <div className={styles.verifyMeta}>
                              <span className={styles.verifyRank}>{detectedAccount.rank}</span>
                              <span className={styles.verifyLevel}>Lv. {detectedAccount.level}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {validationStatus === 'not_found' && (
                      <div className={`${styles.verifyCard} ${styles.verifyError}`}>
                        <div className={styles.verifyHeader}>
                          <div className={styles.verifyBadgeError}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="18" y1="6" x2="6" y2="18"/>
                              <line x1="6" y1="6" x2="18" y2="18"/>
                            </svg>
                          </div>
                          <span className={styles.verifyLabelError}>User ID tidak valid — cek kembali ID kamu</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* ── STEP 3: Payment Method (Click to open modal) ── */}
                  <div className={styles.formSection}>
                    <div className={styles.sectionLabel}>
                      <span className={styles.sectionNumber}>3</span>
                      <span>Metode Pembayaran</span>
                    </div>
                    <button
                      type="button"
                      className={`${styles.paymentTrigger} ${paymentMethod ? styles.paymentSelected : ''}`}
                      onClick={() => setShowPaymentModal(true)}
                      id="topup-payment-trigger"
                    >
                      {selectedPaymentLabel ? (
                        <div className={styles.paymentTriggerContent}>
                          <span className={styles.paymentTriggerIcon}>{selectedPaymentLabel.icon}</span>
                          <div className={styles.paymentTriggerInfo}>
                            <span className={styles.paymentTriggerName}>{selectedPaymentLabel.label}</span>
                            <span className={styles.paymentTriggerGroup}>{selectedPaymentLabel.group}</span>
                          </div>
                          <span className={styles.paymentTriggerCheck}>✓</span>
                        </div>
                      ) : (
                        <div className={styles.paymentTriggerContent}>
                          <span className={styles.paymentTriggerIcon}>💳</span>
                          <span className={styles.paymentTriggerPlaceholder}>Pilih Metode Pembayaran</span>
                          <svg className={styles.paymentTriggerArrow} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="6 9 12 15 18 9"/>
                          </svg>
                        </div>
                      )}
                    </button>
                  </div>

                  {/* ── STEP 4: Jumlah Pesanan ── */}
                  <div className={styles.formSection}>
                    <div className={styles.sectionLabel}>
                      <span className={styles.sectionNumber}>4</span>
                      <span>Jumlah Pesanan</span>
                    </div>
                    <div className={styles.quantityRow}>
                      <button
                        type="button"
                        className={styles.qtyBtn}
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        disabled={quantity <= 1}
                        aria-label="Kurangi"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                          <line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                      </button>
                      <div className={styles.qtyDisplay}>
                        <span className={styles.qtyNumber}>{quantity}</span>
                      </div>
                      <button
                        type="button"
                        className={styles.qtyBtn}
                        onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                        disabled={quantity >= 99}
                        aria-label="Tambah"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                          <line x1="12" y1="5" x2="12" y2="19"/>
                          <line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* ── Summary ── */}
                  {selectedItem && (
                    <div className={styles.summary}>
                      <div className={styles.summaryHeader}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                          <polyline points="14 2 14 8 20 8"/>
                          <line x1="16" y1="13" x2="8" y2="13"/>
                          <line x1="16" y1="17" x2="8" y2="17"/>
                        </svg>
                        <span>Ringkasan Order</span>
                      </div>
                      <div className={styles.summaryDivider} />
                      <div className={styles.summaryRow}>
                        <span>Paket</span>
                        <span className={styles.summaryValue}>{selectedItem.name}</span>
                      </div>
                      <div className={styles.summaryRow}>
                        <span>Jumlah</span>
                        <span className={styles.summaryValue}>{quantity}x</span>
                      </div>
                      {selectedPaymentLabel && (
                        <div className={styles.summaryRow}>
                          <span>Pembayaran</span>
                          <span className={styles.summaryValue}>{selectedPaymentLabel.icon} {selectedPaymentLabel.label}</span>
                        </div>
                      )}
                      <div className={styles.summaryDivider} />
                      <div className={`${styles.summaryRow} ${styles.summaryTotalRow}`}>
                        <span>Total Bayar</span>
                        <strong className={styles.summaryTotal}>{formatRupiah(selectedItem.price * quantity)}</strong>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className={`btn btn-primary ${styles.submitBtn}`}
                    disabled={!selectedItem || !userId || !paymentMethod || isSubmitting}
                    id="topup-submit-btn"
                  >
                    {isSubmitting ? (
                      <span className={styles.spinner} />
                    ) : (
                      <>⚡ Top Up Sekarang</>
                    )}
                  </button>

                  <div className={styles.secureNote}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                    <span>Transaksi aman & terenkripsi · Instant 1–5 menit</span>
                  </div>
                </form>
              )}
            </div>

            {/* Trust badges */}
            <div className={styles.trustBadges}>
              <div className={styles.trustItem}>
                <div className={styles.trustIcon}>⚡</div>
                <span>Instan 1–5 Menit</span>
              </div>
              <div className={styles.trustItem}>
                <div className={styles.trustIcon}>🔒</div>
                <span>100% Aman & Legal</span>
              </div>
              <div className={styles.trustItem}>
                <div className={styles.trustIcon}>🤝</div>
                <span>CS 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════ */}
      {/* ── PAYMENT METHOD MODAL ──              */}
      {/* ════════════════════════════════════════ */}
      {showPaymentModal && (
        <div className={styles.modalOverlay} onClick={() => setShowPaymentModal(false)}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            {/* Modal Header */}
            <div className={styles.modalHeader}>
              <div className={styles.modalHeaderLeft}>
                <div className={styles.modalIcon}>💳</div>
                <div>
                  <h3 className={styles.modalTitle}>Pilih Pembayaran</h3>
                  <p className={styles.modalSubtitle}>Pilih metode pembayaran yang kamu inginkan</p>
                </div>
              </div>
              <button
                className={styles.modalClose}
                onClick={() => setShowPaymentModal(false)}
                aria-label="Close"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className={styles.modalBody}>
              {Object.entries(groupedPayments).map(([group, methods]) => (
                <div key={group} className={styles.paymentGroup}>
                  <div className={styles.paymentGroupHeader}>
                    <span className={styles.paymentGroupName}>{group}</span>
                    <span className={styles.paymentGroupCount}>{methods.length} metode</span>
                  </div>
                  <div className={styles.paymentGroupGrid}>
                    {methods.map((m) => (
                      <button
                        key={m.value}
                        type="button"
                        className={`${styles.paymentOption} ${paymentMethod === m.value ? styles.paymentOptionActive : ''}`}
                        onClick={() => {
                          setPaymentMethod(m.value);
                          setShowPaymentModal(false);
                        }}
                        id={`payment-option-${m.value}`}
                      >
                        <span className={styles.paymentOptionIcon}>{m.icon}</span>
                        <span className={styles.paymentOptionLabel}>{m.label}</span>
                        {paymentMethod === m.value && (
                          <span className={styles.paymentOptionCheck}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12"/>
                            </svg>
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════ */}
      {/* ── CONFIRMATION MODAL ──                */}
      {/* ════════════════════════════════════════ */}
      {showConfirmModal && selectedItem && (
        <div className={styles.modalOverlay} onClick={() => setShowConfirmModal(false)}>
          <div className={`${styles.modalContent} ${styles.confirmModal}`} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div className={styles.modalHeaderLeft}>
                <div className={styles.modalIcon}>📋</div>
                <div>
                  <h3 className={styles.modalTitle}>Konfirmasi Pesanan</h3>
                  <p className={styles.modalSubtitle}>Pastikan detail pesanan kamu sudah benar</p>
                </div>
              </div>
              <button
                className={styles.modalClose}
                onClick={() => setShowConfirmModal(false)}
                aria-label="Close"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <div className={styles.modalBody}>
              {/* Order Detail Rows */}
              <div className={styles.confirmDetails}>
                <div className={styles.confirmRow}>
                  <span className={styles.confirmLabel}>💎 Paket</span>
                  <span className={styles.confirmValue}>{selectedItem.name}</span>
                </div>
                <div className={styles.confirmRow}>
                  <span className={styles.confirmLabel}>🔢 Jumlah</span>
                  <span className={styles.confirmValue}>{quantity}x</span>
                </div>
                <div className={styles.confirmRow}>
                  <span className={styles.confirmLabel}>👤 User ID</span>
                  <span className={styles.confirmValue}>{userId}{serverId ? ` (${serverId})` : ''}</span>
                </div>
                {detectedAccount && (
                  <div className={styles.confirmRow}>
                    <span className={styles.confirmLabel}>🎮 Username</span>
                    <span className={`${styles.confirmValue} ${styles.confirmUsername}`}>{detectedAccount.username}</span>
                  </div>
                )}
                {selectedPaymentLabel && (
                  <div className={styles.confirmRow}>
                    <span className={styles.confirmLabel}>💳 Pembayaran</span>
                    <span className={styles.confirmValue}>{selectedPaymentLabel.icon} {selectedPaymentLabel.label}</span>
                  </div>
                )}
                <div className={styles.confirmDivider} />
                <div className={`${styles.confirmRow} ${styles.confirmTotalRow}`}>
                  <span className={styles.confirmLabel}>Total Bayar</span>
                  <span className={styles.confirmTotal}>{formatRupiah(selectedItem.price * quantity)}</span>
                </div>
              </div>

              {/* Disclaimer */}
              <div className={styles.confirmDisclaimer}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="16" x2="12" y2="12"/>
                  <line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
                <span>Pastikan User ID dan Server ID sudah benar. Diamond yang sudah dikirim tidak bisa dikembalikan.</span>
              </div>

              {/* Action Buttons */}
              <div className={styles.confirmActions}>
                <button
                  type="button"
                  className={`btn btn-outline ${styles.confirmCancelBtn}`}
                  onClick={() => setShowConfirmModal(false)}
                >
                  Batal
                </button>
                <button
                  type="button"
                  className={`btn btn-primary ${styles.confirmSubmitBtn}`}
                  onClick={handleConfirmOrder}
                >
                  ✅ Konfirmasi & Bayar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
