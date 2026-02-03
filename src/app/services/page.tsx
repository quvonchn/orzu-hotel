'use client';

import { useState } from 'react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { useLanguage } from '@/context/LanguageContext';
import styles from './services.module.css';

export default function ServicesPage() {
    const { t, language } = useLanguage();
    const [activeTab, setActiveTab] = useState<'taxi' | 'restaurant' | 'conference'>('taxi');
    const [taxiForm, setTaxiForm] = useState({
        type: 'airport',
        pickupLocation: '',
        dropoffLocation: '',
        guestName: '',
        phone: '',
        date: '',
        time: '',
        passengers: 1,
        notes: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitResult, setSubmitResult] = useState<{ success: boolean; message: string } | null>(null);

    const services = [
        { id: 'taxi', icon: '🚕', label: { uz: 'Taksi/Transfer', ru: 'Такси/Трансфер', en: 'Taxi/Transfer' } },
        { id: 'restaurant', icon: '🍽️', label: { uz: 'Restoran', ru: 'Ресторан', en: 'Restaurant' } },
        { id: 'conference', icon: '🏢', label: { uz: 'Konferens-zal', ru: 'Конференц-зал', en: 'Conference Hall' } }
    ];

    const taxiPrices = [
        { type: 'airport', label: { uz: 'Aeroport ↔ Mehmonxona', ru: 'Аэропорт ↔ Отель', en: 'Airport ↔ Hotel' }, price: '150,000' },
        { type: 'city', label: { uz: 'Shahar ichida', ru: 'По городу', en: 'Within City' }, price: '50,000' },
        { type: 'custom', label: { uz: 'Maxsus yo\'nalish', ru: 'Кастомный маршрут', en: 'Custom Route' }, price: '5,000/km' }
    ];

    const handleTaxiSubmit = async () => {
        setIsSubmitting(true);
        setSubmitResult(null);

        try {
            const response = await fetch('/api/taxi', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(taxiForm)
            });

            const data = await response.json();

            if (data.success) {
                setSubmitResult({
                    success: true,
                    message: language === 'uz' ? 'Buyurtma qabul qilindi!' :
                        language === 'ru' ? 'Заказ принят!' : 'Order accepted!'
                });
                setTaxiForm({
                    type: 'airport',
                    pickupLocation: '',
                    dropoffLocation: '',
                    guestName: '',
                    phone: '',
                    date: '',
                    time: '',
                    passengers: 1,
                    notes: ''
                });
            } else {
                setSubmitResult({ success: false, message: data.error });
            }
        } catch {
            setSubmitResult({
                success: false,
                message: language === 'uz' ? 'Xatolik yuz berdi' :
                    language === 'ru' ? 'Произошла ошибка' : 'An error occurred'
            });
        }

        setIsSubmitting(false);
    };

    return (
        <>
            <Header />
            <main className={styles.main}>
                <section className={styles.hero}>
                    <div className={styles.heroContent}>
                        <span className={styles.heroSubtitle}>✨ {language === 'uz' ? 'Xizmatlar' : language === 'ru' ? 'Услуги' : 'Services'}</span>
                        <h1 className={styles.heroTitle}>
                            {language === 'uz' ? 'Premium xizmatlar' : language === 'ru' ? 'Премиум услуги' : 'Premium Services'}
                        </h1>
                        <p className={styles.heroDesc}>
                            {language === 'uz' ? 'Sizning qulayligingiz uchun barcha xizmatlar' :
                                language === 'ru' ? 'Все услуги для вашего комфорта' :
                                    'All services for your comfort'}
                        </p>
                    </div>
                </section>

                <section className={styles.services}>
                    <div className={styles.tabs}>
                        {services.map(service => (
                            <button
                                key={service.id}
                                className={`${styles.tab} ${activeTab === service.id ? styles.tabActive : ''}`}
                                onClick={() => setActiveTab(service.id as 'taxi' | 'restaurant' | 'conference')}
                            >
                                <span className={styles.tabIcon}>{service.icon}</span>
                                {service.label[language]}
                            </button>
                        ))}
                    </div>

                    <div className={styles.content}>
                        {activeTab === 'taxi' && (
                            <div className={styles.taxiSection}>
                                <div className={styles.priceCards}>
                                    {taxiPrices.map(item => (
                                        <div
                                            key={item.type}
                                            className={`${styles.priceCard} ${taxiForm.type === item.type ? styles.priceCardActive : ''}`}
                                            onClick={() => setTaxiForm(prev => ({ ...prev, type: item.type }))}
                                        >
                                            <div className={styles.priceLabel}>{item.label[language]}</div>
                                            <div className={styles.priceValue}>{item.price} so'm</div>
                                            {taxiForm.type === item.type && <div className={styles.priceCheck}>✓</div>}
                                        </div>
                                    ))}
                                </div>

                                <div className={styles.bookingForm}>
                                    <h3>{language === 'uz' ? 'Transfer band qilish' : language === 'ru' ? 'Заказать трансфер' : 'Book Transfer'}</h3>

                                    <div className={styles.formGrid}>
                                        <div className={styles.formGroup}>
                                            <label>{language === 'uz' ? 'Ismingiz' : language === 'ru' ? 'Ваше имя' : 'Your Name'}</label>
                                            <input
                                                type="text"
                                                value={taxiForm.guestName}
                                                onChange={e => setTaxiForm(prev => ({ ...prev, guestName: e.target.value }))}
                                                placeholder={language === 'uz' ? 'To\'liq ism' : language === 'ru' ? 'Полное имя' : 'Full name'}
                                            />
                                        </div>
                                        <div className={styles.formGroup}>
                                            <label>{language === 'uz' ? 'Telefon' : language === 'ru' ? 'Телефон' : 'Phone'}</label>
                                            <input
                                                type="tel"
                                                value={taxiForm.phone}
                                                onChange={e => setTaxiForm(prev => ({ ...prev, phone: e.target.value }))}
                                                placeholder="+998 90 123 45 67"
                                            />
                                        </div>
                                        <div className={styles.formGroup}>
                                            <label>{language === 'uz' ? 'Qayerdan' : language === 'ru' ? 'Откуда' : 'From'}</label>
                                            <input
                                                type="text"
                                                value={taxiForm.pickupLocation}
                                                onChange={e => setTaxiForm(prev => ({ ...prev, pickupLocation: e.target.value }))}
                                                placeholder={language === 'uz' ? 'Manzil' : language === 'ru' ? 'Адрес' : 'Address'}
                                            />
                                        </div>
                                        <div className={styles.formGroup}>
                                            <label>{language === 'uz' ? 'Qayerga' : language === 'ru' ? 'Куда' : 'To'}</label>
                                            <input
                                                type="text"
                                                value={taxiForm.dropoffLocation}
                                                onChange={e => setTaxiForm(prev => ({ ...prev, dropoffLocation: e.target.value }))}
                                                placeholder={language === 'uz' ? 'Manzil' : language === 'ru' ? 'Адрес' : 'Address'}
                                            />
                                        </div>
                                        <div className={styles.formGroup}>
                                            <label>{language === 'uz' ? 'Sana' : language === 'ru' ? 'Дата' : 'Date'}</label>
                                            <input
                                                type="date"
                                                value={taxiForm.date}
                                                onChange={e => setTaxiForm(prev => ({ ...prev, date: e.target.value }))}
                                            />
                                        </div>
                                        <div className={styles.formGroup}>
                                            <label>{language === 'uz' ? 'Vaqt' : language === 'ru' ? 'Время' : 'Time'}</label>
                                            <input
                                                type="time"
                                                value={taxiForm.time}
                                                onChange={e => setTaxiForm(prev => ({ ...prev, time: e.target.value }))}
                                            />
                                        </div>
                                    </div>

                                    {submitResult && (
                                        <div className={`${styles.result} ${submitResult.success ? styles.resultSuccess : styles.resultError}`}>
                                            {submitResult.message}
                                        </div>
                                    )}

                                    <button
                                        className={styles.submitBtn}
                                        onClick={handleTaxiSubmit}
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? '...' : (language === 'uz' ? 'Buyurtma berish' : language === 'ru' ? 'Заказать' : 'Book Now')}
                                    </button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'restaurant' && (
                            <div className={styles.restaurantSection}>
                                <div className={styles.restaurantContent}>
                                    <div className={styles.restaurantInfo}>
                                        <h3>{language === 'uz' ? 'Bizning restoran' : language === 'ru' ? 'Наш ресторан' : 'Our Restaurant'}</h3>
                                        <p>
                                            {language === 'uz'
                                                ? 'O\'zbek va yevropa taomlari, nonushtadan kechki ovqatgacha.'
                                                : language === 'ru'
                                                    ? 'Узбекская и европейская кухня, от завтрака до ужина.'
                                                    : 'Uzbek and European cuisine, from breakfast to dinner.'}
                                        </p>
                                        <div className={styles.restaurantFeatures}>
                                            <div className={styles.feature}>
                                                <span>🍳</span>
                                                <div>
                                                    <strong>{language === 'uz' ? 'Nonushta' : language === 'ru' ? 'Завтрак' : 'Breakfast'}</strong>
                                                    <span>07:00 - 10:00</span>
                                                </div>
                                            </div>
                                            <div className={styles.feature}>
                                                <span>🍝</span>
                                                <div>
                                                    <strong>{language === 'uz' ? 'Tushlik' : language === 'ru' ? 'Обед' : 'Lunch'}</strong>
                                                    <span>12:00 - 15:00</span>
                                                </div>
                                            </div>
                                            <div className={styles.feature}>
                                                <span>🍷</span>
                                                <div>
                                                    <strong>{language === 'uz' ? 'Kechki ovqat' : language === 'ru' ? 'Ужин' : 'Dinner'}</strong>
                                                    <span>18:00 - 22:00</span>
                                                </div>
                                            </div>
                                        </div>
                                        <a href="https://wa.me/998711234567" className={styles.waBtn}>
                                            📞 {language === 'uz' ? 'Stol band qilish' : language === 'ru' ? 'Забронировать стол' : 'Book a Table'}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'conference' && (
                            <div className={styles.conferenceSection}>
                                <div className={styles.conferenceContent}>
                                    <h3>{language === 'uz' ? 'Konferens-zal' : language === 'ru' ? 'Конференц-зал' : 'Conference Hall'}</h3>
                                    <p>
                                        {language === 'uz'
                                            ? '100 kishilik zamonaviy konferens-zal, barcha jihozlar bilan.'
                                            : language === 'ru'
                                                ? 'Современный конференц-зал на 100 человек со всем оборудованием.'
                                                : 'Modern conference hall for 100 people with all equipment.'}
                                    </p>
                                    <div className={styles.conferenceFeatures}>
                                        <div className={styles.confFeature}>📺 Projektor</div>
                                        <div className={styles.confFeature}>🎤 Mikrofon</div>
                                        <div className={styles.confFeature}>💻 Wi-Fi</div>
                                        <div className={styles.confFeature}>☕ Coffee break</div>
                                    </div>
                                    <div className={styles.conferencePrice}>
                                        <span>{language === 'uz' ? 'Narx' : language === 'ru' ? 'Цена' : 'Price'}:</span>
                                        <strong>500,000 so'm / {language === 'uz' ? 'soat' : language === 'ru' ? 'час' : 'hour'}</strong>
                                    </div>
                                    <a href="https://wa.me/998711234567" className={styles.waBtn}>
                                        📞 {language === 'uz' ? 'Band qilish' : language === 'ru' ? 'Забронировать' : 'Book Now'}
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
