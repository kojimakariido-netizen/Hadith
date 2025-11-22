import React from 'react';
import { Page } from '../types';
import { BookOpenIcon, InfoIcon, SearchIcon, LibraryIcon, ClipboardListIcon, CheckCircleIcon, HeartIcon, LayersIcon } from './icons';
import { useTranslation } from '../services/i18n';

interface HomeProps {
  setCurrentPage: (page: Page) => void;
  currentUser: string | null;
}

const Home: React.FC<HomeProps> = ({ setCurrentPage, currentUser }) => {
  const { t } = useTranslation();
  
  const baseSections = [
    { page: Page.Learning, title: t('home_card_learning_title'), description: t('home_card_learning_desc'), icon: <BookOpenIcon className="w-12 h-12 text-teal-500" /> },
    { page: Page.Classification, title: t('home_card_classification_title'), description: t('home_card_classification_desc'), icon: <InfoIcon className="w-12 h-12 text-teal-500" /> },
    { page: Page.Verifier, title: t('home_card_verifier_title'), description: t('home_card_verifier_desc'), icon: <CheckCircleIcon className="w-12 h-12 text-teal-500" /> },
    { page: Page.Search, title: t('home_card_search_title'), description: t('home_card_search_desc'), icon: <SearchIcon className="w-12 h-12 text-teal-500" /> },
    { page: Page.Library, title: t('home_card_library_title'), description: t('home_card_library_desc'), icon: <LibraryIcon className="w-12 h-12 text-teal-500" /> },
    { page: Page.Request, title: t('home_card_request_title'), description: t('home_card_request_desc'), icon: <ClipboardListIcon className="w-12 h-12 text-teal-500" /> },
    { page: Page.More, title: t('home_card_more_title'), description: t('home_card_more_desc'), icon: <LayersIcon className="w-12 h-12 text-teal-500" /> },
  ];

  const favoriteSection = { 
    page: Page.Favorites, 
    title: t('home_card_favorites_title'), 
    description: t('home_card_favorites_desc'), 
    icon: <HeartIcon className="w-12 h-12 text-teal-500" isFilled={true} /> 
  };

  const sections = currentUser ? [...baseSections, favoriteSection] : baseSections;

  return (
    <div className="space-y-12 animate-fade-in-up">
      <div className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl text-center border-t-4 border-teal-500">
        <h1 className="text-4xl md:text-5xl font-bold text-teal-600 dark:text-teal-400 mb-4">
          {t('home_welcome')}
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          {t('home_subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sections.map((section) => (
          <button
            key={section.page}
            onClick={() => setCurrentPage(section.page)}
            className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg text-center card-hover transition-all duration-300 flex flex-col items-center justify-start space-y-4"
          >
            <div className="p-4 bg-teal-100 dark:bg-gray-700 rounded-full">
              {section.icon}
            </div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">{section.title}</h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">{section.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Home;