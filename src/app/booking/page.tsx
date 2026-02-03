'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { useLanguage } from '@/context/LanguageContext';
import styles from './booking.module.css';

export default function BookingPage() {
    const { t } = useLanguage();

    return (
        <>
            <Header />
            <main style={{ paddingTop: '80px' }}>
                <section className={styles.booking}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionSubtitle}>✨ {t('booking')}</span>
                        <h2 className={styles.sectionTitle}>{t('bookingTitle')}</h2>
                        <p className={styles.sectionDescription}>{t('bookingDesc')}</p>
                    </div>

                    <div className={styles.bookingForm}>
                        <div className={styles.formCard}>
                            <div className={styles.formGrid}>
                                <div className={styles.formGroup}>
                                    <label>{t('yourName')}</label>
                                    <input type="text" placeholder={t('fullName')} />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>{t('phoneNumber')}</label>
                                    <input type="tel" placeholder="+998 90 123 45 67" />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>{t('checkIn')}</label>
                                    <input type="date" defaultValue="2026-01-14" />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>{t('checkOut')}</label>
                                    <input type="date" defaultValue="2026-01-15" />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>{t('roomType')}</label>
                                    <select defaultValue="double">
                                        <option value="single">Single Room - 350,000 so&apos;m</option>
                                        <option value="double">Double Room - 450,000 so&apos;m</option>
                                        <option value="triple">Triple Room - 550,000 so&apos;m</option>
                                        <option value="family">Family Room - 700,000 so&apos;m</option>
                                    </select>
                                </div>
                                <div className={styles.formGroup}>
                                    <label>{t('guestCount')}</label>
                                    <select defaultValue="2">
                                        <option value="1">1 {t('guest')}</option>
                                        <option value="2">2 {t('guest')}</option>
                                        <option value="3">3 {t('guest')}</option>
                                        <option value="4">4+ {t('guest')}</option>
                                    </select>
                                </div>
                                <div className={`${styles.formGroup} ${styles.formGroupFull}`}>
                                    <label>{t('additionalNotes')}</label>
                                    <textarea placeholder={t('specialRequests')}></textarea>
                                </div>
                            </div>
                            <button className={styles.submitBtn}>{t('booking')}</button>
                        </div>
                    </div>

                    <div className={styles.features}>
                        <div className={styles.featureCard}>
                            <div className={styles.featureIcon}>✅</div>
                            <div className={styles.featureTitle}>{t('quickConfirmation')}</div>
                            <div className={styles.featureText}>{t('within24Hours')}</div>
                        </div>
                        <div className={styles.featureCard}>
                            <div className={styles.featureIcon}>💳</div>
                            <div className={styles.featureTitle}>{t('easyPayment')}</div>
                            <div className={styles.featureText}>{t('cashAndCard')}</div>
                        </div>
                        <div className={styles.featureCard}>
                            <div className={styles.featureIcon}>🔒</div>
                            <div className={styles.featureTitle}>{t('secure')}</div>
                            <div className={styles.featureText}>{t('dataProtection')}</div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
