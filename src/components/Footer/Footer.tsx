'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import styles from './Footer.module.css';

export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer className={styles.footer}>
            <div className={styles.footerContent}>
                <div className={styles.footerBrand}>
                    <div className={styles.footerLogo}>
                        <div className={styles.footerLogoIcon}>
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" />
                                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <div className={styles.footerLogoText}>
                            ORZU
                            <span>HOTEL</span>
                        </div>
                    </div>
                    <p className={styles.footerDescription}>
                        {t('heroDesc')}
                    </p>
                    <div className={styles.socialLinks}>
                        <a href="#" className={styles.socialLink}>📱</a>
                        <a href="#" className={styles.socialLink}>💬</a>
                        <a href="#" className={styles.socialLink}>📸</a>
                        <a href="#" className={styles.socialLink}>📘</a>
                    </div>
                </div>

                <div className={styles.footerColumn}>
                    <h4>{t('quickLinks')}</h4>
                    <ul>
                        <li><Link href="/">→ {t('home')}</Link></li>
                        <li><Link href="/rooms">→ {t('rooms')}</Link></li>
                        <li><Link href="/gallery">→ {t('gallery')}</Link></li>
                        <li><Link href="/contact">→ {t('contact')}</Link></li>
                    </ul>
                </div>

                <div className={styles.footerColumn}>
                    <h4>{t('services')}</h4>
                    <ul>
                        <li><a href="#">→ {t('restaurant')}</a></li>
                        <li><a href="#">→ {t('conferenceHall')}</a></li>
                        <li><a href="#">→ {t('parking')}</a></li>
                        <li><a href="#">→ {t('transfer')}</a></li>
                    </ul>
                </div>

                <div className={styles.footerColumn}>
                    <h4>{t('contact')}</h4>
                    <div className={styles.contactItem}>
                        <span className={styles.contactIcon}>📍</span>
                        <span>Yakkasaroy, Toshkent</span>
                    </div>
                    <div className={styles.contactItem}>
                        <span className={styles.contactIcon}>📞</span>
                        <span>+998 71 123 45 67</span>
                    </div>
                    <div className={styles.contactItem}>
                        <span className={styles.contactIcon}>✉️</span>
                        <span>info@orzuhotel.com</span>
                    </div>
                </div>
            </div>

            <div className={styles.footerBottom}>
                <p>© 2026 Orzu Hotel. {t('allRightsReserved')} ✨</p>
            </div>
        </footer>
    );
}
