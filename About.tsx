import React from 'react';
import { FacebookIcon, InstagramIcon, TikTokIcon } from './icons';
import { useTranslation } from '../services/i18n';

const Contact: React.FC = () => {
    const { t } = useTranslation();

    const socialLinks = [
        { name: t('contact_facebook'), href: 'https://www.facebook.com/alarmions', icon: <FacebookIcon className="w-8 h-8"/> },
        { name: t('contact_instagram'), href: 'https://www.instagram.com/kozhin_5766', icon: <InstagramIcon className="w-8 h-8"/> },
        { name: t('contact_tiktok'), href: 'https://www.tiktok.com/@alarminos', icon: <TikTokIcon className="w-8 h-8"/> },
    ];

    return (
        <div className="animate-fade-in-up">
            <div className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-8 text-center border-b pb-4 dark:border-gray-700">
                    {t('contact_title')}
                </h1>
                <div className="flex flex-wrap justify-center gap-8">
                    {socialLinks.map((link) => (
                        <a 
                            key={link.name} 
                            href={link.href} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex flex-col items-center space-y-2 text-gray-600 dark:text-gray-300 hover:text-teal-500 dark:hover:text-teal-400 transition-transform duration-300 transform hover:scale-110"
                        >
                            <div className="p-5 bg-gray-100 dark:bg-gray-700 rounded-full">
                                {link.icon}
                            </div>
                            <span className="font-semibold text-lg">{link.name}</span>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Contact;