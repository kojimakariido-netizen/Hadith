import React, { useState } from 'react';
import { FavoriteItem } from '../types';
import { HadithDetails } from '../services/geminiService';
import { ChevronRightIcon, XCircleIcon } from './icons';
import { useTranslation } from '../services/i18n';

interface FavoritesProps {
  favorites: FavoriteItem[];
  onRemoveFavorite: (id: string) => void;
}

const Favorites: React.FC<FavoritesProps> = ({ favorites, onRemoveFavorite }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { t } = useTranslation();

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const renderFavoriteContent = (item: FavoriteItem) => {
    if (item.type === 'verifier') {
      const details = item.data as HadithDetails;
      return (
        <div className="space-y-4 text-start">
          <div><strong>{t('favorites_label_status')}</strong> <span className="text-teal-600 dark:text-teal-400">{details.status}</span></div>
          <div><strong>{t('favorites_label_full_text')}</strong><p className="leading-relaxed">{details.full_text}</p></div>
          <div><strong>{t('favorites_label_context')}</strong> <p className="leading-relaxed">{details.context}</p></div>
          <div><strong>{t('favorites_label_sources')}</strong> <p className="leading-relaxed">{details.sources}</p></div>
          <div><strong>{t('favorites_label_narrator')}</strong> <p className="font-bold text-lg">{details.narrator}</p></div>
        </div>
      );
    }
    if (item.type === 'search') {
      const content = item.data as string;
      return <div className="leading-loose whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/`(.*?)`/g, '<p class="my-2 p-2 bg-gray-200 dark:bg-gray-700 rounded">$1</p>').replace(/\n/g, '<br/>') }} />;
    }
    return null;
  };

  return (
    <div className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-4xl mx-auto animate-fade-in-up border-t-4 border-teal-500">
      <h1 className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-6 text-center">
        {t('favorites_title')}
      </h1>
      {favorites.length === 0 ? (
        <p className="text-center text-gray-600 dark:text-gray-400">{t('favorites_empty')}</p>
      ) : (
        <div className="space-y-4">
          {favorites.sort((a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime()).map(item => (
            <div key={item.id} className="border dark:border-gray-700 rounded-lg overflow-hidden">
              <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700 dark:bg-opacity-50 cursor-pointer" onClick={() => toggleExpand(item.id)}>
                <div className="flex items-center">
                  <ChevronRightIcon className={`w-5 h-5 transition-transform duration-300 ${expandedId === item.id ? 'rotate-90' : ''}`} />
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 ms-3">{item.title}</h2>
                </div>
                <button onClick={(e) => { e.stopPropagation(); onRemoveFavorite(item.id); }} className="p-1 rounded-full hover:bg-red-100 dark:hover:bg-red-900">
                  <XCircleIcon className="w-6 h-6 text-red-500" />
                </button>
              </div>
              {expandedId === item.id && (
                <div className="p-4 bg-white dark:bg-gray-800 animate-fade-in">
                  {renderFavoriteContent(item)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;