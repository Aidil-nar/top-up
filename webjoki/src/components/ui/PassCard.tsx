'use client';

import React from 'react';
import { TopUpPass } from '@/types';
import { formatRupiah } from '@/types';
import styles from './PassCard.module.css';

interface Props {
  pass: TopUpPass;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export default function PassCard({ pass, isSelected, onSelect }: Props) {
  return (
    <button
      className={`${styles.card} ${isSelected ? styles.selected : ''}`}
      style={{
        '--pass-color': pass.color,
        '--pass-glow': pass.glowColor,
      } as React.CSSProperties}
      onClick={() => onSelect(pass.id)}
      aria-pressed={isSelected}
      id={`topup-pass-${pass.id}`}
    >
      {/* Badge */}
      <span className={styles.badge} style={{ background: pass.color }}>
        {pass.badge}
      </span>

      {/* Header */}
      <div className={styles.header}>
        <span className={styles.icon}>{pass.icon}</span>
        <div className={styles.titleGroup}>
          <h3 className={styles.title}>{pass.name}</h3>
          <span className={styles.price}>{formatRupiah(pass.price)}</span>
        </div>
      </div>

      {/* Description */}
      <p className={styles.description}>{pass.description}</p>

      {/* Reward breakdown */}
      <div className={styles.rewards}>
        <div className={styles.rewardItem}>
          <span className={styles.rewardDot}>⚡</span>
          <span>{pass.immediateReward}</span>
        </div>
        <div className={styles.rewardItem}>
          <span className={styles.rewardDot}>📅</span>
          <span>{pass.dailyReward}</span>
        </div>
        <div className={styles.rewardTotal}>
          <span>🎁 Total:</span>
          <strong>{pass.totalReward}</strong>
        </div>
      </div>

      {isSelected && <div className={styles.checkmark}>✓ Dipilih</div>}
    </button>
  );
}
