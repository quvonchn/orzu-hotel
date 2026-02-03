'use client';

import { useLanguage } from '@/context/LanguageContext';
import styles from './Contact.module.css';

export default function Contact() {
    const { t } = useLanguage();

    return (
        <section className={styles.contact} id="contact">
            <div className={styles.sectionHeader}>
                <span className={styles.sectionSubtitle}>✨ {t('contact')}</span>
                <h2 className={styles.sectionTitle}>{t('contactTitle')}</h2>
                <p className={styles.sectionDescription}>{t('contactDesc')}</p>
            </div>

            <div className={styles.content}>
                <div className={styles.contactInfo}>
                    <div className={styles.infoCard}>
                        <div className={styles.infoIcon}>📍</div>
                        <div className={styles.infoContent}>
                            <h4>{t('address')}</h4>
                            <p>Toshkent shahri, Yakkasaroy tumani, <br />Shota Rustaveli ko&apos;chasi 15-uy</p>
                        </div>
                    </div>

                    <div className={styles.infoCard}>
                        <div className={styles.infoIcon}>📞</div>
                        <div className={styles.infoContent}>
                            <h4>{t('phoneNumbers')}</h4>
                            <p>
                                <a href="tel:+998711234567">+998 71 123 45 67</a><br />
                                <a href="tel:+998901234567">+998 90 123 45 67</a>
                            </p>
                        </div>
                    </div>

                    <div className={styles.infoCard}>
                        <div className={styles.infoIcon}>✉️</div>
                        <div className={styles.infoContent}>
                            <h4>{t('email')}</h4>
                            <p>
                                <a href="mailto:info@orzuhotel.com">info@orzuhotel.com</a><br />
                                <a href="mailto:booking@orzuhotel.com">booking@orzuhotel.com</a>
                            </p>
                        </div>
                    </div>

                    <div className={styles.infoCard}>
                        <div className={styles.infoIcon}>🕐</div>
                        <div className={styles.infoContent}>
                            <h4>{t('workingHours')}</h4>
                            <p>{t('alwaysAvailable')}</p>
                            <div className={styles.socialLinks}>
                                <a href="#" className={styles.socialLink}>📱</a>
                                <a href="#" className={styles.socialLink}>💬</a>
                                <a href="#" className={styles.socialLink}>📸</a>
                                <a href="#" className={styles.socialLink}>📘</a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.mapContainer}>
                    <div className={styles.mapPlaceholder}>
                        <span>🗺️</span>
                        <span>Google Maps</span>
                        <p>Yakkasaroy, Toshkent</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
