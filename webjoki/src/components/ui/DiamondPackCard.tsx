'use client';

import React from 'react';
import { TopUpPackage } from '@/types';
import { formatRupiah } from '@/types';
import styles from './DiamondPackCard.module.css';

interface Props {
  pack: TopUpPackage;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export default function DiamondPackCard({ pack, isSelected, onSelect }: Props) {
  const totalDiamond = pack.diamond + pack.bonusDiamond;

  return (
    <button
      className={`${styles.card} ${isSelected ? styles.selected : ''} ${pack.isPopular ? styles.popular : ''}`}
      onClick={() => onSelect(pack.id)}
      aria-pressed={isSelected}
      id={`topup-pack-${pack.id}`}
    >
      {pack.isPopular && (
        <span className={styles.popularBadge}>⭐ POPULER</span>
      )}

      {/* Diamond Icon */}
      <div className={styles.iconArea}>
        <span className={styles.gemIcon}>💎</span>
        {pack.bonusDiamond > 0 && (
          <span className={styles.bonusBadge}>+{pack.bonusDiamond}</span>
        )}
      </div>

      {/* Main Value */}
      <div className={styles.diamondValue}>
        <span className={styles.mainDiamond}>{pack.diamond.toLocaleString('id-ID')}</span>
        {pack.bonusDiamond > 0 && (
          <span className={styles.bonusLine}>
            +{pack.bonusDiamond} bonus = {totalDiamond.toLocaleString('id-ID')} total
          </span>
        )}
      </div>

      {/* First Top Up Bonus */}
      {pack.firstTopUpBonus > 0 && (
        <div className={styles.firstBonus}>
          <span className={styles.firstBonusIcon}>🎁</span>
          <span>+{pack.firstTopUpBonus} first top up</span>
        </div>
      )}

      {/* Price */}
      <div className={styles.price}>{formatRupiah(pack.price)}</div>

      {/* Checkmark when selected */}
      {isSelected && <div className={styles.checkmark}>✓</div>}
    </button>
  );
}
