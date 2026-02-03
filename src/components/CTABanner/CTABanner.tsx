'use client';

import { useLanguage } from '@/context/LanguageContext';
import styles from './CTABanner.module.css';

export default function CTABanner() {
    const { language } = useLanguage();

    const content = {
        uz: {
            title: 'Orzularingizni ro\'yobga chiqaring',
            subtitle: 'Bugun bron qiling',
            desc: 'Orzu Hotel da unutilmas dam olish tajribasini his eting. Maxsus takliflar va chegirmalar sizni kutmoqda!',
            btn: 'Hozir bron qilish',
            offer: 'Erta bron qilish - 15% chegirma'
        },
        ru: {
            title: 'Воплотите свои мечты',
            subtitle: 'Забронируйте сегодня',
            desc: 'Ощутите незабываемый отдых в Orzu Hotel. Специальные предложения и скидки ждут вас!',
            btn: 'Забронировать сейчас',
            offer: 'Раннее бронирование - скидка 15%'
        },
        en: {
            title: 'Make your dreams come true',
            subtitle: 'Book Today',
            desc: 'Experience an unforgettable vacation at Orzu Hotel. Special offers and discounts await you!',
            btn: 'Book Now',
            offer: 'Early booking - 15% discount'
        }
    };

    const { title, subtitle, desc, btn, offer } = content[language];

    return (
        <section className={styles.section}>
            <div className={styles.backgroundPattern} />
            <div className={styles.glowLeft} />
            <div className={styles.glowRight} />

            <div className={styles.container}>
                <div className={styles.badge}>
                    <span className={styles.badgeIcon}>🎁</span>
                    {offer}
                </div>

                <h2 className={styles.subtitle}>{subtitle}</h2>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.desc}>{desc}</p>

                <a href="/booking" className={styles.ctaBtn}>
                    <span className={styles.btnText}>{btn}</span>
                    <span className={styles.btnIcon}>→</span>
                    <div className={styles.btnShine} />
                </a>

                <div className={styles.trustBadges}>
                    <div className={styles.trustItem}>
                        <span>✓</span> Bepul bekor qilish
                    </div>
                    <div className={styles.trustItem}>
                        <span>✓</span> Eng yaxshi narx kafolati
                    </div>
                    <div className={styles.trustItem}>
                        <span>✓</span> Xavfsiz to'lov
                    </div>
                </div>
            </div>
        </section>
    );
}
