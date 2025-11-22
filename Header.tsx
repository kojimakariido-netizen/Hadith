import React, { useState, useRef, useEffect } from 'react';
import { Page } from '../types';
import { HomeIcon, BookOpenIcon, InfoIcon, SearchIcon, LibraryIcon, ClipboardListIcon, CheckCircleIcon, HeartIcon, LogInIcon, LogOutIcon, LayersIcon, LanguageIcon, KurdistanFlagIcon, UKFlagIcon, SAFlagIcon } from './icons';
import { useTranslation, Language } from '../services/i18n';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  currentUser: string | null;
  onLogout: () => void;
}

const LanguageSwitcher: React.FC = () => {
    const { language, changeLanguage } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    const languages: { code: Language; name: string; icon: React.ReactNode }[] = [
        { code: 'ku', name: 'کوردی', icon: <KurdistanFlagIcon className="w-5 h-5 rounded-sm" /> },
        { code: 'en', name: 'English', icon: <UKFlagIcon className="w-5 h-5 rounded-sm" /> },
        { code: 'ar', name: 'العربية', icon: <SAFlagIcon className="w-5 h-5 rounded-sm" /> },
    ];

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [wrapperRef]);
    
    const currentLang = languages.find(l => l.code === language);

    return (
        <div className="relative" ref={wrapperRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="Change language"
            >
                {currentLang?.icon}
                <LanguageIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>
            {isOpen && (
                <div className="absolute start-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50 animate-fade-in">
                    <div className="py-1">
                        {languages.map(lang => (
                            <button
                                key={lang.code}
                                onClick={() => {
                                    changeLanguage(lang.code);
                                    setIsOpen(false);
                                }}
                                className="w-full text-start flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                            >
                                {lang.icon}
                                <span>{lang.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage, currentUser, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useTranslation();

  const baseNavItems = [
    { page: Page.Home, label: t('nav_home'), icon: <HomeIcon className="w-5 h-5" /> },
    { page: Page.Learning, label: t('nav_learning'), icon: <BookOpenIcon className="w-5 h-5" /> },
    { page: Page.Classification, label: t('nav_classification'), icon: <InfoIcon className="w-5 h-5" /> },
    { page: Page.Verifier, label: t('nav_verifier'), icon: <CheckCircleIcon className="w-5 h-5" /> },
    { page: Page.Search, label: t('nav_search'), icon: <SearchIcon className="w-5 h-5" /> },
    { page: Page.Library, label: t('nav_library'), icon: <LibraryIcon className="w-5 h-5" /> },
    { page: Page.Request, label: t('nav_request'), icon: <ClipboardListIcon className="w-5 h-5" /> },
    { page: Page.More, label: t('nav_more'), icon: <LayersIcon className="w-5 h-5" /> },
  ];
  
  const NavButton: React.FC<{item: {page: Page, label: string, icon: React.ReactNode, action?: () => void}, isMobile?: boolean}> = ({ item, isMobile = false }) => (
      <button
        onClick={() => {
            if (item.action) {
              item.action();
            } else {
              setCurrentPage(item.page);
            }
            if(isMobile) setIsMenuOpen(false);
        }}
        className={`flex items-center w-full text-start px-4 py-2 text-md font-medium rounded-md transition-all duration-200 space-x-2 rtl:space-x-reverse ${
          currentPage === item.page
            ? 'bg-teal-600 text-white shadow-lg'
            : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-teal-600 dark:hover:text-teal-400'
        } ${isMobile ? 'my-1' : ''}`}
      >
        {item.icon}
        <span>{item.label}</span>
      </button>
  );

  const authNavItems = currentUser 
    ? [
        { page: Page.Favorites, label: t('nav_favorites'), icon: <HeartIcon className="w-5 h-5" />},
        { page: Page.Home, label: t('nav_logout'), icon: <LogOutIcon className="w-5 h-5" />, action: onLogout },
      ]
    : [
        { page: Page.Login, label: t('nav_login'), icon: <LogInIcon className="w-5 h-5" /> },
      ];

  const allNavItems = [...baseNavItems, ...authNavItems];

  return (
    <header className="bg-white bg-opacity-80 dark:bg-gray-800 dark:bg-opacity-80 backdrop-blur-sm shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
             <LanguageSwitcher />
            <h1 className="text-2xl font-bold text-teal-600 dark:text-teal-400">{t('app_title')}</h1>
          </div>
          <nav className="hidden lg:flex items-center space-x-1 rtl:space-x-reverse">
            {baseNavItems.map(item => <NavButton key={item.page} item={item} />)}
            <div className="border-s border-gray-300 dark:border-gray-600 h-8 mx-2"></div>
            {authNavItems.map(item => <NavButton key={item.page + item.label} item={item} />)}
          </nav>
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400 focus:outline-none"
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
              </svg>
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="lg:hidden pb-4">
            <nav className="flex flex-col space-y-1">
              {allNavItems.map(item => <NavButton key={item.page + item.label} item={item} isMobile={true} />)}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;