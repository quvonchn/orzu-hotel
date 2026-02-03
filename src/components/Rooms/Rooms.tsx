'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import styles from './Rooms.module.css';

export default function Rooms() {
    const { t, language } = useLanguage();
    const [currentIndex, setCurrentIndex] = useState(0);
    const sliderRef = useRef<HTMLDivElement>(null);

    const rooms = [
        {
            id: 1,
            type: { uz: 'Single Room', ru: 'Одноместный', en: 'Single Room' },
            image: '/double-room.png',
            amenities: [`1 ${t('person')}`, 'Wi-Fi', 'TV'],
            priceLocal: '350,000',
            badge: null,
        },
        {
            id: 2,
            type: { uz: 'Double Room', ru: 'Двухместный', en: 'Double Room' },
            image: '/double-room.png',
            amenities: [`2 ${t('person')}`, 'Wi-Fi', 'TV'],
            priceLocal: '450,000',
            badge: t('popular'),
        },
        {
            id: 3,
            type: { uz: 'Triple Room', ru: 'Трёхместный', en: 'Triple Room' },
            image: '/double-room.png',
            amenities: [`3 ${t('person')}`, 'Wi-Fi', 'TV'],
            priceLocal: '550,000',
            badge: null,
        },
        {
            id: 4,
            type: { uz: 'Family Room', ru: 'Семейный', en: 'Family Room' },
            image: '/double-room.png',
            amenities: [`4+ ${t('person')}`, 'Wi-Fi', 'TV', 'Mini Bar'],
            priceLocal: '700,000',
            badge: t('premium'),
        },
    ];

    const scrollToCard = (index: number) => {
        if (sliderRef.current) {
            const cardWidth = sliderRef.current.scrollWidth / rooms.length;
            sliderRef.current.scrollTo({
                left: cardWidth * index,
                behavior: 'smooth'
            });
            setCurrentIndex(index);
        }
    };

    const handleScroll = () => {
        if (sliderRef.current) {
            const cardWidth = sliderRef.current.scrollWidth / rooms.length;
            const newIndex = Math.round(sliderRef.current.scrollLeft / cardWidth);
            setCurrentIndex(newIndex);
        }
    };

    const nextSlide = () => {
        const next = currentIndex < rooms.length - 1 ? currentIndex + 1 : 0;
        scrollToCard(next);
    };

    const prevSlide = () => {
        const prev = currentIndex > 0 ? currentIndex - 1 : rooms.length - 1;
        scrollToCard(prev);
    };

    return (
        <section className={styles.rooms} id="rooms">
            <div className={styles.sectionHeader}>
                <span className={styles.sectionSubtitle}>{t('ourRooms')}</span>
                <h2 className={styles.sectionTitle}>{t('roomsTitle')}</h2>
                <p className={styles.sectionDescription}>{t('roomsDesc')}</p>
            </div>

            {/* Slider Container */}
            <div className={styles.sliderContainer}>
                {/* Navigation Arrows - Desktop */}
                <button
                    className={`${styles.sliderArrow} ${styles.prevArrow}`}
                    onClick={prevSlide}
                    aria-label="Previous"
                >
                    ←
                </button>

                {/* Slider Track */}
                <div
                    className={styles.sliderTrack}
                    ref={sliderRef}
                    onScroll={handleScroll}
                >
                    {rooms.map((room) => (
                        <div key={room.id} className={styles.roomCard}>
                            <div className={styles.roomImage}>
                                <Image
                                    src={room.image}
                                    alt={room.type[language]}
                                    fill
                                    className={styles.roomImg}
                                    sizes="(max-width: 768px) 85vw, 350px"
                                />
                                {room.badge && <span className={styles.roomBadge}>{room.badge}</span>}
                            </div>
                            <div className={styles.roomContent}>
                                <h3 className={styles.roomType}>{room.type[language]}</h3>
                                <div className={styles.roomAmenities}>
                                    {room.amenities.map((amenity, index) => (
                                        <span key={index} className={styles.roomAmenity}>
                                            {amenity}
                                        </span>
                                    ))}
                                </div>
                                <div className={styles.roomPricing}>
                                    <div className={styles.priceGroup}>
                                        <span className={styles.priceLabel}>{t('price')}</span>
                                        <span className={styles.price}>
                                            {room.priceLocal} <span className={styles.pricePer}>{t('perNight')}</span>
                                        </span>
                                    </div>
                                    <button className={styles.roomBtn}>{t('booking')}</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Navigation Arrows - Desktop */}
                <button
                    className={`${styles.sliderArrow} ${styles.nextArrow}`}
                    onClick={nextSlide}
                    aria-label="Next"
                >
                    →
                </button>
            </div>

            {/* Progress Indicator */}
            <div className={styles.sliderProgress}>
                <span className={styles.progressText}>
                    {currentIndex + 1} / {rooms.length}
                </span>
                <div className={styles.progressDots}>
                    {rooms.map((_, index) => (
                        <button
                            key={index}
                            className={`${styles.progressDot} ${index === currentIndex ? styles.activeDot : ''}`}
                            onClick={() => scrollToCard(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
