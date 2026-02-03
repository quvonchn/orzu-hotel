'use client';

import { useLanguage } from '@/context/LanguageContext';
import styles from './WhyChooseUs.module.css';

const features = [
    {
        icon: '🌐',
        titleKey: 'freeWifi',
        title: { uz: 'Bepul WiFi', ru: 'Бесплатный WiFi', en: 'Free WiFi' },
        desc: { uz: 'Yuqori tezlikdagi internet', ru: 'Высокоскоростной интернет', en: 'High-speed internet' }
    },
    {
        icon: '🍽️',
        titleKey: 'roomService',
        title: { uz: '24/7 Xizmat', ru: '24/7 Сервис', en: '24/7 Service' },
        desc: { uz: 'Xona xizmati kecha-kunduz', ru: 'Обслуживание номеров круглосуточно', en: 'Room service around the clock' }
    },
    {
        icon: '🚗',
        titleKey: 'airportTransfer',
        title: { uz: 'Aeroport Transfer', ru: 'Трансфер из аэропорта', en: 'Airport Transfer' },
        desc: { uz: 'Bepul kutib olish', ru: 'Бесплатная встреча', en: 'Free pickup service' }
    },
    {
        icon: '🏊',
        titleKey: 'spa',
        title: { uz: 'Spa & Wellness', ru: 'Spa & Wellness', en: 'Spa & Wellness' },
        desc: { uz: 'Dam olish markazi', ru: 'Оздоровительный центр', en: 'Relaxation center' }
    },
    {
        icon: '🍳',
        titleKey: 'breakfast',
        title: { uz: 'Bepul Nonushta', ru: 'Бесплатный завтрак', en: 'Free Breakfast' },
        desc: { uz: 'Milliy va Yevropa taomlari', ru: 'Национальные и европейские блюда', en: 'National and European cuisine' }
    },
    {
        icon: '🔒',
        titleKey: 'security',
        title: { uz: 'Xavfsizlik', ru: 'Безопасность', en: 'Security' },
        desc: { uz: '24 soat qo\'riqlash', ru: 'Охрана 24 часа', en: '24-hour security' }
    }
];

export default function WhyChooseUs() {
    const { language } = useLanguage();

    const sectionTitle = {
        uz: 'Nega aynan biz?',
        ru: 'Почему именно мы?',
        en: 'Why Choose Us?'
    };

    const sectionSubtitle = {
        uz: 'Bizning afzalliklarimiz',
        ru: 'Наши преимущества',
        en: 'Our Advantages'
    };

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.subtitle}>{sectionSubtitle[language]}</span>
                    <h2 className={styles.title}>{sectionTitle[language]}</h2>
                </div>

                <div className={styles.grid}>
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={styles.card}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className={styles.iconWrapper}>
                                <span className={styles.icon}>{feature.icon}</span>
                                <div className={styles.iconGlow} />
                            </div>
                            <h3 className={styles.cardTitle}>{feature.title[language]}</h3>
                            <p className={styles.cardDesc}>{feature.desc[language]}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
