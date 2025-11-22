import React, { useState } from 'react';
import { translateKurdishToArabic, getHadithDetails, HadithDetails, translateArabic, getHadithSanad, getNarratorBiography } from '../services/geminiService';
import { FavoriteItem, HadithStatus, SanadResult } from '../types';
import { HeartIcon, UsersIcon, XCircleIcon } from './icons';
import { useTranslation } from '../services/i18n';

interface VerifierProps {
  currentUser: string | null;
  onAddToFavorites: (item: Omit<FavoriteItem, 'id' | 'savedAt'>) => void;
}

const Verifier: React.FC<VerifierProps> = ({ currentUser, onAddToFavorites }) => {
  const [hadithText, setHadithText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [details, setDetails] = useState<HadithDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [translatedText, setTranslatedText] = useState<string | null>(null);
  const [translatedContext, setTranslatedContext] = useState<string | null>(null);
  const [translatedFullText, setTranslatedFullText] = useState<string | null>(null);
  
  // Sanad and Bio States
  const [sanadResult, setSanadResult] = useState<SanadResult | null>(null);
  const [isSanadLoading, setIsSanadLoading] = useState(false);
  const [selectedBio, setSelectedBio] = useState<{ name: string, content: string | null, loading: boolean } | null>(null);

  const { t, language } = useTranslation();

  const handleVerify = async () => {
    if (!hadithText.trim()) {
      setError(t('error_empty_field'));
      return;
    }

    setIsLoading(true);
    setError(null);
    setDetails(null);
    setTranslatedText(null);
    setTranslatedContext(null);
    setTranslatedFullText(null);
    setSanadResult(null); // Reset Sanad on new verify

    try {
      const arabicText = await translateKurdishToArabic(hadithText);
      if (arabicText.includes("هەڵە")) {
          throw new Error(arabicText);
      }
      setTranslatedText(arabicText);
      
      const hadithDetails = await getHadithDetails(arabicText);
      
      if (hadithDetails.status.includes("لم يتم العثور عليه")) {
          hadithDetails.status = t('verifier_not_found_status');
          if (!hadithDetails.full_text) {
               hadithDetails.full_text = t('verifier_not_found_text');
          }
      } else {
        if (language !== 'ar') {
          const targetLang = language === 'ku' ? 'Kurdish (Sorani)' : 'English';
          const contextPromise = translateArabic(hadithDetails.context, targetLang, 'hadith_context');
          const fullTextPromise = hadithDetails.full_text ? translateArabic(hadithDetails.full_text, targetLang, 'hadith_text') : Promise.resolve("");
          
          const [translatedContextResult, translatedFullTextResult] = await Promise.all([contextPromise, fullTextPromise]);
          
          setTranslatedContext(translatedContextResult);
          if (translatedFullTextResult) {
            setTranslatedFullText(translatedFullTextResult);
          }
        } else {
            setTranslatedContext(hadithDetails.context);
            setTranslatedFullText(hadithDetails.full_text);
        }
      }
      
      setDetails(hadithDetails);

    } catch (e: any) {
      setError(e.message || t('error_generic'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetSanad = async () => {
    if (!details?.full_text) return;
    
    setIsSanadLoading(true);
    try {
        const result = await getHadithSanad(details.full_text);
        setSanadResult(result);
    } catch (e) {
        console.error(e);
        // Optional: Set a specific error for Sanad
    } finally {
        setIsSanadLoading(false);
    }
  };

  const handleShowBio = async (name: string) => {
      setSelectedBio({ name, content: null, loading: true });
      try {
          const langForApi = language === 'ku' ? 'Kurdish (Sorani)' : (language === 'ar' ? 'Arabic' : 'English');
          const bio = await getNarratorBiography(name, langForApi);
          setSelectedBio({ name, content: bio, loading: false });
      } catch (e) {
          setSelectedBio({ name, content: t('more_narrators_error'), loading: false });
      }
  };

  const renderMarkdown = (text: string) => {
    return text.split('\n').map((line, i) => {
        if (line.trim() === '') return null;
        if (line.startsWith('### ')) {
            return <h3 key={i} className="text-xl font-semibold text-gray-800 dark:text-gray-200 my-4 border-s-4 border-teal-500 ps-2">{line.substring(4)}</h3>;
        }
        const parts = line.split(/(\*\*.*?\*\*)/g).filter(Boolean);
        return (
            <p key={i} className="my-2 leading-relaxed">
                {parts.map((part, j) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                        return <strong key={j} className="font-bold text-gray-900 dark:text-white">{part.slice(2, -2)}</strong>;
                    }
                    return part;
                })}
            </p>
        );
    });
  };

  const getStatusColor = (statusText: string | null) => {
    if (!statusText) return 'text-gray-800 dark:text-gray-200';
    if (statusText.includes(HadithStatus.Sahih)) return 'text-green-600 dark:text-green-400';
    if (statusText.includes(HadithStatus.Hasan)) return 'text-yellow-600 dark:text-yellow-400';
    if (statusText.includes(HadithStatus.Daif)) return 'text-red-600 dark:text-red-400';
    if (statusText.includes(HadithStatus.Mawdu)) return 'text-purple-600 dark:text-purple-400';
    if (statusText.includes(t('verifier_not_found_status'))) return 'text-blue-600 dark:text-blue-400';
    return 'text-blue-600 dark:text-blue-400';
  };
  
  const handleSave = () => {
    if (details) {
      onAddToFavorites({
        type: 'verifier',
        title: `دڵنیابوونەوە: ${details.full_text.substring(0, 30)}...`,
        data: details
      });
    }
  };

  return (
    <div className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-4xl mx-auto animate-fade-in-up border-t-4 border-teal-500 relative">
      <h1 className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-4 text-center">
        {t('verifier_title')}
      </h1>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-6">
        {t('verifier_subtitle')}
      </p>

      <div className="space-y-4">
        <textarea
          value={hadithText}
          onChange={(e) => setHadithText(e.target.value)}
          placeholder={t('verifier_placeholder')}
          className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 transition"
          disabled={isLoading}
        />
        <button
          onClick={handleVerify}
          disabled={isLoading}
          className="w-full flex items-center justify-center px-6 py-3 bg-teal-600 text-white font-bold rounded-lg shadow-md hover:bg-teal-700 disabled:bg-teal-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ms-1 me-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {t('verifier_loading')}
            </>
          ) : (
            t('verifier_button')
          )}
        </button>
      </div>

      {error && (
        <div className="mt-6 p-4 bg-red-100 dark:bg-red-900 border-s-4 border-red-500 rounded-md">
          <p className="text-red-700 dark:text-red-200 font-semibold">{error}</p>
        </div>
      )}

      {translatedText && !error && (
        <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">{t('verifier_translated_arabic_label')}</h3>
            <p className="mt-2 text-lg text-gray-700 dark:text-gray-300 text-right" dir="rtl">{translatedText}</p>
        </div>
      )}

      {details && (
        <div className="mt-6 p-6 bg-blue-50 dark:bg-gray-900 dark:bg-opacity-50 rounded-lg relative">
           {currentUser && details.status !== t('verifier_not_found_status') && (
            <button onClick={handleSave} className="absolute top-4 end-4 p-2 bg-white dark:bg-gray-800 rounded-full shadow-md hover:bg-red-100 dark:hover:bg-red-900 transition-colors">
              <HeartIcon className="w-6 h-6 text-red-500" />
            </button>
          )}
          <div className="text-center">
            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">{t('verifier_result_heading')}</h3>
            <p className={`mt-2 text-2xl font-bold ${getStatusColor(details.status)}`}>{details.status}</p>
          </div>

          {(details.status !== t('verifier_not_found_status') && details.full_text) && (
            <div className="mt-6 text-start space-y-6 border-t pt-6 dark:border-gray-700">
                <div className="p-4 bg-gray-50 dark:bg-gray-700 dark:bg-opacity-50 rounded-lg shadow-sm">
                    <h4 className="font-bold text-lg text-teal-700 dark:text-teal-400 mb-2">{t('verifier_full_text_label')}</h4>
                    <p className="text-gray-600 dark:text-gray-300 leading-loose" dir="rtl">{details.full_text}</p>
                </div>
                 {translatedFullText && (
                  <div className="p-4 bg-gray-50 dark:bg-gray-700 dark:bg-opacity-50 rounded-lg shadow-sm">
                      <h4 className="font-bold text-lg text-teal-700 dark:text-teal-400 mb-2">{t('verifier_translation_label')}</h4>
                      <p className="text-gray-600 dark:text-gray-300 leading-loose" dir={language === 'en' ? 'ltr' : 'rtl'}>{translatedFullText}</p>
                  </div>
                )}
                 <div className="p-4 bg-gray-50 dark:bg-gray-700 dark:bg-opacity-50 rounded-lg shadow-sm">
                    <h4 className="font-bold text-lg text-teal-700 dark:text-teal-400 mb-2">{t('verifier_context_label')}</h4>
                    <p className="text-gray-600 dark:text-gray-300 leading-loose" dir={language === 'en' ? 'ltr' : 'rtl'}>{translatedContext || "..."}</p>
                </div>
                 <div className="p-4 bg-indigo-50 dark:bg-indigo-900 dark:bg-opacity-40 rounded-lg shadow-sm">
                    <h4 className="font-bold text-lg text-indigo-700 dark:text-indigo-400 mb-2">{t('verifier_sources_label')}</h4>
                    <p className="text-indigo-800 dark:text-indigo-200 leading-loose" dir="rtl">{details.sources}</p>
                </div>
                {details.narrator && (
                    <div className="mt-6 text-center pt-4 border-t dark:border-gray-700">
                        <h4 className="font-bold text-lg text-gray-700 dark:text-gray-300 mb-2">{t('verifier_narrator_label')}</h4>
                        <button 
                            onClick={() => handleShowBio(details.narrator)}
                            className="text-4xl font-bold text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 hover:underline transition-all" 
                            style={{ fontFamily: "'Noto Naskh Arabic', serif" }}
                        >
                            {details.narrator}
                        </button>
                    </div>
                )}
                
                {/* Sanad Section */}
                <div className="mt-6 pt-4 border-t dark:border-gray-700">
                    {!sanadResult && !isSanadLoading && (
                        <button 
                            onClick={handleGetSanad}
                            className="w-full py-3 flex items-center justify-center space-x-2 rtl:space-x-reverse bg-teal-50 dark:bg-teal-900 dark:bg-opacity-30 text-teal-700 dark:text-teal-300 rounded-lg hover:bg-teal-100 dark:hover:bg-teal-800 transition-colors font-bold"
                        >
                            <UsersIcon className="w-5 h-5" />
                            <span>{t('more_sanad_button')} (Sanad)</span>
                        </button>
                    )}
                    
                    {isSanadLoading && (
                        <div className="text-center py-4 text-gray-500">
                            <svg className="animate-spin h-6 w-6 mx-auto text-teal-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span className="mt-2 block">{t('more_sanad_loading')}</span>
                        </div>
                    )}

                    {sanadResult && sanadResult.sanad.length > 0 && (
                        <div className="mt-4 bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-inner">
                            <h4 className="font-bold text-lg mb-6 text-center text-teal-700 dark:text-teal-400">{t('more_sanad_sanad_label')}</h4>
                            <div className="flex flex-col items-center">
                                {sanadResult.sanad.map((narrator, index) => (
                                    <React.Fragment key={index}>
                                        <button 
                                            onClick={() => handleShowBio(narrator.arabic)}
                                            className="p-3 bg-white dark:bg-gray-700 rounded-lg shadow-md w-full md:w-3/4 text-center hover:bg-teal-50 dark:hover:bg-gray-600 transition-all transform hover:scale-105 animate-fade-in-up" 
                                            style={{ animationDelay: `${index * 100}ms` }}
                                        >
                                            <p className="font-bold text-lg text-gray-800 dark:text-gray-200">{narrator.kurdish}</p>
                                            <p className="text-md text-gray-500 dark:text-gray-400" dir="rtl">{narrator.arabic}</p>
                                        </button>
                                        {index < sanadResult.sanad.length - 1 && (
                                                <div className="h-8 w-1 bg-teal-300 dark:bg-teal-700 rounded-full animate-fade-in-up" style={{ animationDelay: `${index * 100 + 50}ms` }}></div>
                                        )}
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    )}
                     {sanadResult && sanadResult.sanad.length === 0 && (
                        <p className="text-center text-red-500 mt-4">{t('more_sanad_not_found')}</p>
                    )}
                </div>
            </div>
          )}

          {details.status === t('verifier_not_found_status') && (
              <p className="mt-4 text-center text-gray-600 dark:text-gray-400">{details.full_text}</p>
          )}
        </div>
      )}

      <div className="mt-8 text-sm text-center text-gray-500 dark:text-gray-400">
        <p>{t('verifier_note')}</p>
      </div>

      {/* Biography Modal */}
      {selectedBio && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4 animate-fade-in" onClick={() => setSelectedBio(null)}>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                <div className="p-6 sticky top-0 bg-white dark:bg-gray-800 z-10 border-b dark:border-gray-700 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-teal-600 dark:text-teal-400" dir="rtl">{selectedBio.name}</h2>
                    <button onClick={() => setSelectedBio(null)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"><XCircleIcon className="w-7 h-7 text-gray-600 dark:text-gray-400" /></button>
                </div>
                <div className="p-6 text-lg text-gray-700 dark:text-gray-300">
                    {selectedBio.loading && (
                        <div className="flex justify-center items-center py-8">
                             <svg className="animate-spin h-8 w-8 text-teal-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span className="ms-3">{t('more_narrators_loading')}</span>
                        </div>
                    )}
                    {selectedBio.content && (
                        <div dir={language === 'en' ? 'ltr' : 'rtl'}>
                            {renderMarkdown(selectedBio.content)}
                        </div>
                    )}
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Verifier;