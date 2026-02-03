'use client';

import { useLanguage } from '@/context/LanguageContext';
import styles from './LanguageSwitcher.module.css';

const languages = [
    { code: 'uz', label: 'UZ', flag: '🇺🇿' },
    { code: 'ru', label: 'RU', flag: '🇷🇺' },
    { code: 'en', label: 'EN', flag: '🇬🇧' },
] as const;

export default function LanguageSwitcher() {
    const { language, setLanguage } = useLanguage();

    return (
        <div className={styles.switcher}>
            {languages.map((lang) => (
                <button
                    key={lang.code}
                    className={`${styles.langBtn} ${language === lang.code ? styles.active : ''}`}
                    onClick={() => setLanguage(lang.code)}
                    title={lang.label}
                >
                    <span className={styles.flag}>{lang.flag}</span>
                    <span className={styles.label}>{lang.label}</span>
                </button>
            ))}
        </div>
    );
}
