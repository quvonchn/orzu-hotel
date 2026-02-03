'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import styles from './Hero.module.css';

export default function Hero() {
    const { t } = useLanguage();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <section className={styles.hero}>
            {/* Background Image */}
            <div className={styles.heroBackground}>
                <Image
                    src="/lobby.png"
                    alt="Orzu Hotel"
                    fill
                    className={styles.heroImage}
                    priority
                />
            </div>

            {/* Gradient Overlay */}
            <div className={styles.gradientOverlay} />

            {/* Hero Content - Centered */}
            <div className={`${styles.heroContent} ${isVisible ? styles.visible : ''}`}>
                {/* Main Title Section */}
                <div className={styles.heroText}>
                    <span className={styles.heroBadge}>
                        <span className={styles.badgePulse}></span>
                        {t('heroLocation')}
                    </span>

                    <h1 className={styles.heroTitle}>
                        <span className={styles.titleLine}>{t('heroTitle1')}</span>
                        <span className={`${styles.heroTitleAccent} ${styles.titleLine}`}>
                            {t('heroTitle2')}
                        </span>
                    </h1>

                    <p className={styles.heroDescription}>
                        {t('heroDesc')}
                    </p>
                </div>

                {/* Centered Search Widget */}
                <div className={styles.searchWidget}>
                    <div className={styles.searchCard}>
                        <div className={styles.searchField}>
                            <label>{t('checkIn')}</label>
                            <input type="date" defaultValue="2026-01-15" />
                        </div>
                        <div className={styles.searchField}>
                            <label>{t('checkOut')}</label>
                            <input type="date" defaultValue="2026-01-16" />
                        </div>
                        <div className={styles.searchField}>
                            <label>{t('guests')}</label>
                            <select defaultValue="2">
                                <option value="1">1 {t('guest')}</option>
                                <option value="2">2 {t('guest')}</option>
                                <option value="3">3 {t('guest')}</option>
                                <option value="4">4+ {t('guest')}</option>
                            </select>
                        </div>
                        <button className={styles.searchBtn}>
                            {t('search')}
                            <span className={styles.searchIcon}>→</span>
                        </button>
                    </div>
                </div>

                {/* Stats Row */}
                <div className={styles.heroStats}>
                    <div className={styles.stat}>
                        <div className={styles.statNumber}>38+</div>
                        <div className={styles.statLabel}>{t('premiumRooms')}</div>
                    </div>
                    <div className={styles.statDivider}></div>
                    <div className={styles.stat}>
                        <div className={styles.statNumber}>4.9</div>
                        <div className={styles.statLabel}>{t('guestRating')}</div>
                    </div>
                    <div className={styles.statDivider}></div>
                    <div className={styles.stat}>
                        <div className={styles.statNumber}>24/7</div>
                        <div className={styles.statLabel}>{t('service')}</div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator - Only Desktop */}
            <div className={styles.scrollIndicator}>
                <div className={styles.scrollMouse}>
                    <div className={styles.scrollWheel} />
                </div>
            </div>
        </section>
    );
}
