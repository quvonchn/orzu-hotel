'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import styles from './Gallery.module.css';

export default function Gallery() {
    const { t, language } = useLanguage();
    const [activeCategory, setActiveCategory] = useState('all');

    const categories = [
        { id: 'all', name: t('all') },
        { id: 'rooms', name: t('rooms') },
        { id: 'hotel', name: t('hotel') },
        { id: 'food', name: t('food') },
    ];

    const images = [
        { id: 1, category: 'rooms', title: { uz: 'Premium xona', ru: 'Премиум номер', en: 'Premium Room' }, subtitle: { uz: 'Shahar manzarasi', ru: 'Вид на город', en: 'City View' }, src: '/double-room.png' },
        { id: 2, category: 'hotel', title: { uz: 'Lobby', ru: 'Лобби', en: 'Lobby' }, subtitle: { uz: 'Hashamatli qabulxona', ru: 'Роскошный приём', en: 'Luxurious Reception' }, src: '/lobby.png' },
        { id: 3, category: 'hotel', title: { uz: 'Mehmonxona binosi', ru: 'Здание отеля', en: 'Hotel Building' }, subtitle: { uz: 'Zamonaviy arxitektura', ru: 'Современная архитектура', en: 'Modern Architecture' }, src: '/facade.png' },
        { id: 4, category: 'food', title: { uz: 'Restoran', ru: 'Ресторан', en: 'Restaurant' }, subtitle: { uz: 'Mazali taomlar', ru: 'Вкусная еда', en: 'Delicious Food' }, src: '/restaurant.png' },
    ];

    const filteredImages = activeCategory === 'all'
        ? images
        : images.filter(img => img.category === activeCategory);

    return (
        <section className={styles.gallery} id="gallery">
            <div className={styles.sectionHeader}>
                <span className={styles.sectionSubtitle}>✨ {t('gallery')}</span>
                <h2 className={styles.sectionTitle}>{t('galleryTitle')}</h2>
                <p className={styles.sectionDescription}>{t('galleryDesc')}</p>
            </div>

            <div className={styles.tabs}>
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        className={`${styles.tab} ${activeCategory === cat.id ? styles.tabActive : ''}`}
                        onClick={() => setActiveCategory(cat.id)}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>

            <div className={styles.grid}>
                {filteredImages.map((image) => (
                    <div key={image.id} className={styles.imageCard}>
                        <Image
                            src={image.src}
                            alt={image.title[language]}
                            fill
                            className={styles.cardImage}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                        <div className={styles.imageOverlay}>
                            <div className={styles.imageTitle}>{image.title[language]}</div>
                            <div className={styles.imageSubtitle}>{image.subtitle[language]}</div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
