'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher/LanguageSwitcher';
import styles from './Header.module.css';

export default function Header() {
    const { t, language } = useLanguage();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const servicesLabel = {
        uz: 'Xizmatlar',
        ru: 'Услуги',
        en: 'Services'
    };

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    return (
        <header className={styles.header}>
            <div className={styles.headerContent}>
                <Link href="/" className={styles.logo} onClick={closeMobileMenu}>
                    <div className={styles.logoIcon}>
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" />
                            <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <div className={styles.logoText}>
                        ORZU
                        <span>HOTEL</span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className={styles.nav}>
                    <Link href="/" className={styles.navLink}>{t('home')}</Link>
                    <Link href="/rooms" className={styles.navLink}>{t('rooms')}</Link>
                    <Link href="/services" className={styles.navLink}>{servicesLabel[language]}</Link>
                    <Link href="/gallery" className={styles.navLink}>{t('gallery')}</Link>
                    <Link href="/contact" className={styles.navLink}>{t('contact')}</Link>
                    <LanguageSwitcher />
                    <Link href="/booking" className={styles.bookBtn}>{t('booking')}</Link>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className={`${styles.mobileMenuBtn} ${mobileMenuOpen ? styles.menuOpen : ''}`}
                    onClick={toggleMobileMenu}
                    aria-label="Menu"
                    aria-expanded={mobileMenuOpen}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        {mobileMenuOpen ? (
                            <>
                                <line x1="6" y1="6" x2="18" y2="18" />
                                <line x1="6" y1="18" x2="18" y2="6" />
                            </>
                        ) : (
                            <>
                                <line x1="3" y1="12" x2="21" y2="12" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <line x1="3" y1="18" x2="21" y2="18" />
                            </>
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Navigation Overlay */}
            {mobileMenuOpen && (
                <div className={styles.mobileOverlay} onClick={closeMobileMenu} />
            )}

            {/* Mobile Navigation Menu */}
            <nav className={`${styles.mobileNav} ${mobileMenuOpen ? styles.mobileNavOpen : ''}`}>
                <Link href="/" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                    {t('home')}
                </Link>
                <Link href="/rooms" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                    {t('rooms')}
                </Link>
                <Link href="/services" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                    {servicesLabel[language]}
                </Link>
                <Link href="/gallery" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                    {t('gallery')}
                </Link>
                <Link href="/contact" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                    {t('contact')}
                </Link>
                <div className={styles.mobileNavFooter}>
                    <LanguageSwitcher />
                    <Link href="/booking" className={styles.mobileBookBtn} onClick={closeMobileMenu}>
                        {t('booking')}
                    </Link>
                </div>
            </nav>
        </header>
    );
}
