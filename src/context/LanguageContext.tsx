'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'uz' | 'ru' | 'en';

interface Translations {
    [key: string]: {
        uz: string;
        ru: string;
        en: string;
    };
}

const translations: Translations = {
    // Header
    home: { uz: 'Bosh sahifa', ru: 'Главная', en: 'Home' },
    rooms: { uz: 'Xonalar', ru: 'Номера', en: 'Rooms' },
    gallery: { uz: 'Galereya', ru: 'Галерея', en: 'Gallery' },
    contact: { uz: 'Bog\'lanish', ru: 'Контакты', en: 'Contact' },
    booking: { uz: 'Bron qilish', ru: 'Забронировать', en: 'Book Now' },

    // Hero
    heroLocation: { uz: 'Toshkent, Yakkasaroy tumani', ru: 'Ташкент, Яккасарайский район', en: 'Tashkent, Yakkasaray District' },
    heroTitle1: { uz: 'Hashamatli dam olish', ru: 'Роскошный отдых', en: 'Luxury relaxation' },
    heroTitle2: { uz: 'tajribasini his eting', ru: 'почувствуйте разницу', en: 'experience the difference' },
    heroDesc: {
        uz: 'Orzu mehmonxonasi — bu nafaqat turar joy, balki unutilmas xotiralar makonidir. Zamonaviy qulayliklar va samimiy xizmat bilan sizni kutib olamiz.',
        ru: 'Отель Орзу — это не просто место для проживания, а место незабываемых впечатлений. Мы ждём вас с современными удобствами и радушным обслуживанием.',
        en: 'Orzu Hotel is not just a place to stay, but a place of unforgettable memories. We welcome you with modern amenities and heartfelt service.'
    },
    bookRoom: { uz: 'Xona band qilish', ru: 'Забронировать номер', en: 'Book a Room' },
    viewRooms: { uz: 'Xonalarni ko\'rish', ru: 'Посмотреть номера', en: 'View Rooms' },
    premiumRooms: { uz: 'Premium xonalar', ru: 'Премиум номера', en: 'Premium Rooms' },
    guestRating: { uz: 'Mehmonlar bahosi', ru: 'Рейтинг гостей', en: 'Guest Rating' },
    service: { uz: 'Xizmat', ru: 'Сервис', en: 'Service' },

    // Booking Widget
    checkIn: { uz: 'Kirish sanasi', ru: 'Дата заезда', en: 'Check-in' },
    checkOut: { uz: 'Chiqish sanasi', ru: 'Дата выезда', en: 'Check-out' },
    guests: { uz: 'Mehmonlar', ru: 'Гости', en: 'Guests' },
    guest: { uz: 'Mehmon', ru: 'Гость', en: 'Guest' },
    search: { uz: 'Qidirish', ru: 'Поиск', en: 'Search' },

    // Rooms
    roomsTitle: { uz: 'Hashamatli dam olish xonalari', ru: 'Роскошные номера для отдыха', en: 'Luxurious Relaxation Rooms' },
    roomsDesc: { uz: 'Har bir mehmonning ehtiyojlariga mos keladigan premium xonalar', ru: 'Премиальные номера для каждого гостя', en: 'Premium rooms for every guest\'s needs' },
    ourRooms: { uz: 'Xonalarimiz', ru: 'Наши номера', en: 'Our Rooms' },
    price: { uz: 'Narx', ru: 'Цена', en: 'Price' },
    perNight: { uz: 'so\'m/tun', ru: 'сум/ночь', en: 'UZS/night' },
    popular: { uz: 'Mashhur', ru: 'Популярный', en: 'Popular' },
    premium: { uz: 'Premium', ru: 'Премиум', en: 'Premium' },
    person: { uz: 'Kishi', ru: 'Чел.', en: 'Person' },

    // Gallery
    galleryTitle: { uz: 'Mehmonxonamizning go\'zalligi', ru: 'Красота нашего отеля', en: 'Beauty of Our Hotel' },
    galleryDesc: { uz: 'Premium xonalar, hashamatli lobbilar va zamonaviy qulayliklar', ru: 'Премиальные номера, роскошные лобби и современные удобства', en: 'Premium rooms, luxurious lobbies, and modern amenities' },
    all: { uz: 'Barchasi', ru: 'Все', en: 'All' },
    hotel: { uz: 'Mehmonxona', ru: 'Отель', en: 'Hotel' },
    food: { uz: 'Ovqatlar', ru: 'Еда', en: 'Food' },

    // Contact
    contactTitle: { uz: 'Biz bilan aloqaga chiqing', ru: 'Свяжитесь с нами', en: 'Get in Touch' },
    contactDesc: { uz: 'Savollaringiz bo\'lsa yoki bron qilmoqchi bo\'lsangiz, biz bilan bog\'laning', ru: 'Если у вас есть вопросы или вы хотите забронировать, свяжитесь с нами', en: 'If you have questions or want to book, contact us' },
    address: { uz: 'Manzil', ru: 'Адрес', en: 'Address' },
    phoneNumbers: { uz: 'Telefon raqamlar', ru: 'Телефоны', en: 'Phone Numbers' },
    email: { uz: 'Elektron pochta', ru: 'Эл. почта', en: 'Email' },
    workingHours: { uz: 'Ish vaqti', ru: 'Время работы', en: 'Working Hours' },
    alwaysAvailable: { uz: '24/7 - Har doim sizning xizmatingizda', ru: '24/7 - Всегда к вашим услугам', en: '24/7 - Always at your service' },

    // Booking Page
    bookingTitle: { uz: 'Xona band qiling', ru: 'Забронируйте номер', en: 'Book a Room' },
    bookingDesc: { uz: 'Qulay va tez bron qilish uchun quyidagi formani to\'ldiring', ru: 'Заполните форму для быстрого бронирования', en: 'Fill out the form for quick booking' },
    yourName: { uz: 'Ismingiz', ru: 'Ваше имя', en: 'Your Name' },
    fullName: { uz: 'To\'liq ismingiz', ru: 'Полное имя', en: 'Full name' },
    phoneNumber: { uz: 'Telefon raqam', ru: 'Номер телефона', en: 'Phone Number' },
    roomType: { uz: 'Xona turi', ru: 'Тип номера', en: 'Room Type' },
    guestCount: { uz: 'Mehmonlar soni', ru: 'Количество гостей', en: 'Number of Guests' },
    additionalNotes: { uz: 'Qo\'shimcha izoh', ru: 'Дополнительные примечания', en: 'Additional Notes' },
    specialRequests: { uz: 'Maxsus so\'rovlar yoki izohlar...', ru: 'Особые пожелания или комментарии...', en: 'Special requests or comments...' },
    quickConfirmation: { uz: 'Tezkor tasdiqlash', ru: 'Быстрое подтверждение', en: 'Quick Confirmation' },
    within24Hours: { uz: '24 soat ichida javob', ru: 'Ответ в течение 24 часов', en: 'Response within 24 hours' },
    easyPayment: { uz: 'Qulay to\'lov', ru: 'Удобная оплата', en: 'Easy Payment' },
    cashAndCard: { uz: 'Naqd va karta', ru: 'Наличные и карта', en: 'Cash and Card' },
    secure: { uz: 'Xavfsiz', ru: 'Безопасно', en: 'Secure' },
    dataProtection: { uz: 'Ma\'lumotlar himoyasi', ru: 'Защита данных', en: 'Data Protection' },

    // Footer
    quickLinks: { uz: 'Havolalar', ru: 'Ссылки', en: 'Links' },
    services: { uz: 'Xizmatlar', ru: 'Услуги', en: 'Services' },
    restaurant: { uz: 'Restoran', ru: 'Ресторан', en: 'Restaurant' },
    conferenceHall: { uz: 'Konferens-zal', ru: 'Конференц-зал', en: 'Conference Hall' },
    parking: { uz: 'Avtoturargoh', ru: 'Парковка', en: 'Parking' },
    transfer: { uz: 'Transfer', ru: 'Трансфер', en: 'Transfer' },
    allRightsReserved: { uz: 'Barcha huquqlar himoyalangan', ru: 'Все права защищены', en: 'All rights reserved' },
};

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguage] = useState<Language>('uz');

    useEffect(() => {
        const savedLang = localStorage.getItem('orzu-lang') as Language;
        if (savedLang && ['uz', 'ru', 'en'].includes(savedLang)) {
            setLanguage(savedLang);
        }
    }, []);

    const handleSetLanguage = (lang: Language) => {
        setLanguage(lang);
        localStorage.setItem('orzu-lang', lang);
    };

    const t = (key: string): string => {
        if (translations[key]) {
            return translations[key][language];
        }
        return key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
