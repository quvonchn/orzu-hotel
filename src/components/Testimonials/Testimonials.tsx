'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import styles from './Testimonials.module.css';

const testimonials = [
    {
        name: 'Sardor Aliyev',
        role: { uz: 'Tadbirkor', ru: 'Предприниматель', en: 'Entrepreneur' },
        avatar: '👨‍💼',
        rating: 5,
        text: {
            uz: 'Orzu Hotel - bu Toshkentdagi eng yaxshi mehmonxona! Xizmat darajasi a\'lo, xonalar toza va qulay. Albatta yana kelaman.',
            ru: 'Orzu Hotel - лучший отель в Ташкенте! Уровень обслуживания отличный, номера чистые и комфортные. Обязательно вернусь.',
            en: 'Orzu Hotel is the best hotel in Tashkent! Service level is excellent, rooms are clean and comfortable. I will definitely come back.'
        }
    },
    {
        name: 'Maria Schmidt',
        role: { uz: 'Germaniyadan sayyoh', ru: 'Турист из Германии', en: 'Tourist from Germany' },
        avatar: '👩‍🦰',
        rating: 5,
        text: {
            uz: 'Ajoyib joylashuv va mehmon do\'stlik. Xodimlar juda samimiy va yordam berishga tayyor. Nonushta ham zo\'r edi!',
            ru: 'Отличное расположение и гостеприимство. Персонал очень дружелюбный и готов помочь. Завтрак тоже был отличным!',
            en: 'Great location and hospitality. Staff is very friendly and helpful. Breakfast was also excellent!'
        }
    },
    {
        name: 'Ahmad Karimov',
        role: { uz: 'Biznes sayohati', ru: 'Бизнес-поездка', en: 'Business Travel' },
        avatar: '👨‍💻',
        rating: 5,
        text: {
            uz: 'Biznes uchrashuv o\'tkazish uchun ideal joy. Konferensiya xonalari zamonaviy, WiFi tez. Tavsiya qilaman!',
            ru: 'Идеальное место для деловых встреч. Конференц-залы современные, WiFi быстрый. Рекомендую!',
            en: 'Perfect place for business meetings. Conference rooms are modern, WiFi is fast. Highly recommended!'
        }
    },
    {
        name: 'Gulnora To\'rayeva',
        role: { uz: 'Oilaviy sayohat', ru: 'Семейный отдых', en: 'Family Trip' },
        avatar: '👩‍👧‍👦',
        rating: 5,
        text: {
            uz: 'Oilam bilan dam oldik. Bolalar uchun ham qulay sharoitlar bor. Restoran taomlari mazali, xizmat tez.',
            ru: 'Отдыхали с семьёй. Есть удобства и для детей. Блюда в ресторане вкусные, обслуживание быстрое.',
            en: 'We relaxed with family. There are comfortable conditions for children too. Restaurant food is delicious, service is fast.'
        }
    }
];

export default function Testimonials() {
    const { language } = useLanguage();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const sectionTitle = {
        uz: 'Mehmonlarimiz fikrlari',
        ru: 'Отзывы наших гостей',
        en: 'Guest Reviews'
    };

    const sectionSubtitle = {
        uz: '5 yulduzli xizmat',
        ru: '5-звёздочный сервис',
        en: '5-Star Service'
    };

    useEffect(() => {
        const interval = setInterval(() => {
            handleNext();
        }, 5000);
        return () => clearInterval(interval);
    }, [currentIndex]);

    const handleNext = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        setTimeout(() => setIsAnimating(false), 500);
    };

    const handlePrev = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
        setTimeout(() => setIsAnimating(false), 500);
    };

    const currentTestimonial = testimonials[currentIndex];

    return (
        <section className={styles.section}>
            <div className={styles.backgroundGlow} />

            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.subtitle}>{sectionSubtitle[language]}</span>
                    <h2 className={styles.title}>{sectionTitle[language]}</h2>
                </div>

                <div className={styles.testimonialWrapper}>
                    <button className={styles.navBtn} onClick={handlePrev} aria-label="Previous">
                        <span>←</span>
                    </button>

                    <div className={`${styles.card} ${isAnimating ? styles.animating : ''}`}>
                        <div className={styles.quote}>"</div>

                        <div className={styles.stars}>
                            {[...Array(currentTestimonial.rating)].map((_, i) => (
                                <span key={i} className={styles.star}>⭐</span>
                            ))}
                        </div>

                        <p className={styles.text}>{currentTestimonial.text[language]}</p>

                        <div className={styles.author}>
                            <div className={styles.avatar}>{currentTestimonial.avatar}</div>
                            <div className={styles.authorInfo}>
                                <strong className={styles.name}>{currentTestimonial.name}</strong>
                                <span className={styles.role}>{currentTestimonial.role[language]}</span>
                            </div>
                        </div>
                    </div>

                    <button className={styles.navBtn} onClick={handleNext} aria-label="Next">
                        <span>→</span>
                    </button>
                </div>

                <div className={styles.dots}>
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            className={`${styles.dot} ${i === currentIndex ? styles.active : ''}`}
                            onClick={() => setCurrentIndex(i)}
                            aria-label={`Go to testimonial ${i + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
