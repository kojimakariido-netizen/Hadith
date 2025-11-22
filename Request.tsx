import React, { useState } from 'react';
import { findHadithsByTopic } from '../services/geminiService';
import { TopicHadith } from '../types';
import { HadithStatus } from '../types';
import { useTranslation } from '../services/i18n';

const Request: React.FC = () => {
  const [topic, setTopic] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [results, setResults] = useState<TopicHadith[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation();

  const handleSearch = async () => {
    if (!topic.trim()) {
      setError(t('error_empty_field'));
      return;
    }

    setIsLoading(true);
    setError(null);
    setResults([]);

    try {
      const response = await findHadithsByTopic(topic);
      setResults(response);
    } catch (e: any) {
      setError(e.message || 'هەڵەیەکی چاوەڕواننەکراو ڕوویدا.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const getRulingColorClasses = (ruling: string) => {
    if (ruling.includes(HadithStatus.Sahih)) {
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
    }
    if (ruling.includes(HadithStatus.Hasan)) {
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
    }
    return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
  };

  return (
    <div className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-4xl mx-auto animate-fade-in-up border-t-4 border-teal-500">
      <h1 className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-4 text-center">
        {t('request_title')}
      </h1>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-6">
        {t('request_subtitle')}
      </p>

      <div className="space-y-4">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder={t('request_placeholder')}
          className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 transition"
          disabled={isLoading}
        />
        <button
          onClick={handleSearch}
          disabled={isLoading}
          className="w-full flex items-center justify-center px-6 py-3 bg-teal-600 text-white font-bold rounded-lg shadow-md hover:bg-teal-700 disabled:bg-teal-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ms-1 me-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {t('request_loading')}
            </>
          ) : (
            t('request_button')
          )}
        </button>
      </div>

      {error && (
        <div className="mt-6 p-4 bg-red-100 dark:bg-red-900 border-s-4 border-red-500 rounded-md">
          <p className="text-red-700 dark:text-red-200 font-semibold">{error}</p>
        </div>
      )}

      <div className="mt-8 space-y-6">
        {results.length > 0 && (
          <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-200">{t('request_results_title')}</h2>
        )}
        {results.map((hadith, index) => (
          <div 
            key={index} 
            className="p-6 bg-gray-50 dark:bg-gray-900 dark:bg-opacity-50 rounded-lg shadow-md border-s-4 border-teal-500 animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex justify-between items-start mb-4">
                <p className="text-xl font-bold text-gray-800 dark:text-gray-200 text-start leading-loose flex-1" dir="rtl">{hadith.arabic_text}</p>
                <span className={`ms-4 px-3 py-1 text-sm font-bold rounded-full whitespace-nowrap ${getRulingColorClasses(hadith.ruling)}`}>
                    {hadith.ruling}
                </span>
            </div>
             <hr className="my-4 border-gray-200 dark:border-gray-700"/>
            <div>
                 <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">{t('request_kurdish_translation_label')}</h4>
                 <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed text-start" dir="rtl">{hadith.kurdish_translation}</p>
            </div>
          </div>
        ))}
        {!isLoading && results.length === 0 && topic && !error && (
            <p className="text-center text-gray-600 dark:text-gray-400">{t('request_not_found')}</p>
        )}
      </div>
    </div>
  );
};

export default Request;