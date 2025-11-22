
import React, { useState, useEffect } from 'react';
import { explainAyahWithHadith, getNarratorBiography, getHadithSanad } from '../services/geminiService';
import { ExplainedHadith, Narrator, SanadResult, HadithStatus } from '../types';
import { XCircleIcon, ShieldCheckIcon, DatabaseIcon, PenToolIcon, BrainIcon, LockIcon, ChevronRightIcon, ArrowLeftIcon, UsersIcon, CheckCircleIcon, SearchIcon, BookOpenIcon } from './icons';
import { preservationContent } from '../services/preservationContent';
import { allNarrators } from '../services/narratorsData';
import { useTranslation } from '../services/i18n';

// #region Sub-components for each feature

// ==================================
// 1. Quran & Hadith Component
// ==================================
const QuranHadith: React.FC = () => {
    const [ayah, setAyah] = useState('');
    const [results, setResults] = useState<ExplainedHadith[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { t } = useTranslation();

    const handleSearch = async () => {
        if (!ayah.trim()) {
            setError(t('error_empty_field'));
            return;
        }
        setIsLoading(true);
        setError(null);
        setResults([]);
        try {
            const response = await explainAyahWithHadith(ayah);
            setResults(response);
        } catch (e: any) {
            setError(e.message || 'هەڵەیەکی چاوەڕواننەکراو ڕوویدا.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const getRulingColorClasses = (ruling: string) => {
        if (ruling.includes(HadithStatus.Sahih)) return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
        if (ruling.includes(HadithStatus.Hasan)) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    };

    return (
        <div className="animate-fade-in-up">
            <h2 className="text-2xl font-bold text-teal-600 dark:text-teal-400 mb-4 text-center">{t('more_quran_title')}</h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-6">{t('more_quran_subtitle')}</p>
            <div className="space-y-4">
                <textarea
                    value={ayah}
                    onChange={(e) => setAyah(e.target.value)}
                    placeholder={t('more_quran_placeholder')}
                    className="w-full h-24 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 transition"
                />
                <button onClick={handleSearch} disabled={isLoading} className="w-full flex items-center justify-center px-6 py-3 bg-teal-600 text-white font-bold rounded-lg shadow-md hover:bg-teal-700 disabled:bg-teal-400 transition-transform transform hover:scale-105">
                    {isLoading ? t('more_quran_loading') : t('more_quran_button')}
                </button>
            </div>
            {error && <p className="mt-4 text-red-500 text-center">{error}</p>}
            <div className="mt-8 space-y-6">
                 {results.map((item, index) => (
                    <div key={index} className="p-6 bg-gray-50 dark:bg-gray-900 dark:bg-opacity-50 rounded-lg shadow-md border-s-4 border-teal-500 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                        <div className="flex justify-between items-start mb-4">
                            <p className="text-xl font-bold text-gray-800 dark:text-gray-200 text-start leading-loose flex-1" dir="rtl">{item.hadith_arabic}</p>
                            <span className={`ms-4 px-3 py-1 text-sm font-bold rounded-full whitespace-nowrap ${getRulingColorClasses(item.ruling)}`}>{item.ruling}</span>
                        </div>
                        <hr className="my-4 border-gray-200 dark:border-gray-700"/>
                        <div className="space-y-4">
                            <div>
                                <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">{t('more_quran_kurdish_translation_label')}</h4>
                                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed text-start" dir="rtl">{item.hadith_kurdish}</p>
                            </div>
                            <div className="p-4 bg-teal-50 dark:bg-teal-900 dark:bg-opacity-40 rounded-lg">
                                 <h4 className="font-semibold text-teal-800 dark:text-teal-300 mb-2">{t('more_quran_relation_label')}</h4>
                                 <p className="text-lg text-teal-700 dark:text-teal-200 leading-relaxed text-start" dir="rtl">{item.explanation}</p>
                            </div>
                        </div>
                    </div>
                 ))}
                 {!isLoading && results.length === 0 && ayah && !error && (
                    <p className="text-center text-gray-600 dark:text-gray-400">{t('more_quran_not_found')}</p>
                 )}
            </div>
        </div>
    );
};

// ==================================
// 2. Narrators Component
// ==================================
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

const Narrators: React.FC = () => {
    const [selectedNarrator, setSelectedNarrator] = useState<Narrator | null>(null);
    const [biography, setBiography] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [showAll, setShowAll] = useState(false);
    const { t, language } = useTranslation();
    const narratorsList: Narrator[] = t('narrators_list');

    // New States for All Narrators View
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState<'all' | 'sahaba' | 'tabi' | 'imam'>('all');

    const handleSelect = async (narrator: Narrator) => {
        setSelectedNarrator(narrator);
        setIsLoading(true);
        setBiography(null);
        try {
            const langForApi = {
                ku: 'Kurdish (Sorani)',
                en: 'English',
                ar: 'Arabic'
            }[language];

            const bio = await getNarratorBiography(narrator.name, langForApi);
            setBiography(bio);
        } catch (error) {
            setBiography(t('more_narrators_error'));
        } finally {
            setIsLoading(false);
        }
    };

    // Filter Logic
    const filteredNarrators = allNarrators.filter(narrator => {
        const matchesSearch = narrator.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              narrator.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = filterCategory === 'all' || narrator.category === filterCategory;
        return matchesSearch && matchesCategory;
    });

    const BiographyModal: React.FC<{ narrator: Narrator, bio: string | null, loading: boolean, onClose: () => void }> = ({ narrator, bio, loading, onClose }) => (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4 animate-fade-in" onClick={onClose}>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                <div className="p-6 sticky top-0 bg-white dark:bg-gray-800 z-10 border-b dark:border-gray-700 flex justify-between items-center">
                    <h2 className="text-2xl lg:text-3xl font-bold text-teal-600 dark:text-teal-400">{narrator.title}</h2>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"><XCircleIcon className="w-7 h-7 text-gray-600 dark:text-gray-400" /></button>
                </div>
                <div className="p-6 text-lg text-gray-700 dark:text-gray-300">
                    {loading && <p className="text-center">{t('more_narrators_loading')}</p>}
                    {bio && <div>{renderMarkdown(bio)}</div>}
                </div>
            </div>
        </div>
    );

    if (showAll) {
        return (
            <div className="animate-fade-in-scale min-h-screen pb-20">
                <div className="flex items-center justify-between mb-6">
                    <button 
                        onClick={() => setShowAll(false)}
                        className="flex items-center space-x-2 rtl:space-x-reverse text-teal-600 dark:text-teal-400 font-bold hover:underline"
                    >
                        <ArrowLeftIcon className="w-5 h-5 rtl:rotate-180" />
                        <span>{t('more_preservation_back')}</span>
                    </button>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">{t('more_narrators_all_title')}</h2>
                </div>

                {/* Search and Filter Bar */}
                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-xl shadow-inner mb-8 space-y-4 md:space-y-0 md:flex md:items-center md:justify-between">
                    <div className="relative flex-1 md:max-w-md">
                        <SearchIcon className="absolute top-3 start-3 w-5 h-5 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder={t('more_narrators_search_placeholder')} 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full ps-10 pe-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-teal-500 dark:bg-gray-800 dark:text-white"
                        />
                    </div>
                    <div className="flex space-x-2 rtl:space-x-reverse overflow-x-auto pb-2 md:pb-0">
                        {[
                            { id: 'all', label: t('more_narrators_filter_all') },
                            { id: 'sahaba', label: t('more_narrators_filter_sahaba') },
                            { id: 'tabi', label: t('more_narrators_filter_tabi') },
                            { id: 'imam', label: t('more_narrators_filter_imam') },
                        ].map(filter => (
                            <button
                                key={filter.id}
                                onClick={() => setFilterCategory(filter.id as any)}
                                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                                    filterCategory === filter.id 
                                    ? 'bg-teal-600 text-white shadow-md' 
                                    : 'bg-white dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-500'
                                }`}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredNarrators.map((narrator, index) => (
                        <div
                            key={index}
                            className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-5 flex flex-col items-center text-center border-t-4 border-teal-500 animate-fade-in-up hover:shadow-xl transition-all"
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            <div className="w-16 h-16 rounded-full bg-teal-100 dark:bg-teal-900 text-teal-600 dark:text-teal-400 flex items-center justify-center text-2xl font-bold mb-3">
                                {narrator.title.charAt(0)}
                            </div>
                            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-1">{narrator.title}</h3>
                            <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full">{narrator.categoryLabel}</span>
                        </div>
                    ))}
                </div>

                {filteredNarrators.length === 0 && (
                    <div className="text-center py-20 text-gray-500 dark:text-gray-400">
                        <UsersIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                        <p className="text-xl">{t('more_narrators_no_results')}</p>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="animate-fade-in-up">
            <h2 className="text-2xl font-bold text-teal-600 dark:text-teal-400 mb-4 text-center">{t('more_narrators_title')}</h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-6">{t('more_narrators_subtitle')}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {narratorsList.map((narrator, index) => (
                    <button
                        key={index}
                        onClick={() => handleSelect(narrator)}
                        className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md hover:bg-teal-50 dark:hover:bg-gray-700 transition-all duration-200 text-center font-semibold text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700"
                    >
                        {narrator.title}
                    </button>
                ))}
            </div>
             <div className="mt-8 flex justify-center">
                <button 
                    onClick={() => setShowAll(true)}
                    className="flex items-center space-x-2 rtl:space-x-reverse px-8 py-3 bg-teal-600 text-white font-bold rounded-full shadow-lg hover:bg-teal-700 hover:scale-105 transition-all duration-300"
                >
                    <UsersIcon className="w-5 h-5" />
                    <span>{t('more_narrators_see_all')}</span>
                </button>
            </div>

            {selectedNarrator && (
                <BiographyModal 
                    narrator={selectedNarrator} 
                    bio={biography} 
                    loading={isLoading} 
                    onClose={() => setSelectedNarrator(null)} 
                />
            )}
        </div>
    );
};

// ==================================
// 3. Sanad Component
// ==================================
const Sanad: React.FC = () => {
    const [hadithText, setHadithText] = useState('');
    const [result, setResult] = useState<SanadResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { t } = useTranslation();

    const handleSearch = async () => {
        if (!hadithText.trim()) {
            setError(t('error_empty_field'));
            return;
        }
        setIsLoading(true);
        setError(null);
        setResult(null);
        try {
            const res = await getHadithSanad(hadithText);
            setResult(res);
        } catch (e: any) {
            setError(e.message || 'هەڵەیەکی چاوەڕواننەکراو ڕوویدا.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="animate-fade-in-up">
            <h2 className="text-2xl font-bold text-teal-600 dark:text-teal-400 mb-4 text-center">{t('more_sanad_title')}</h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-6">{t('more_sanad_subtitle')}</p>
            <div className="space-y-4">
                <textarea
                    value={hadithText}
                    onChange={(e) => setHadithText(e.target.value)}
                    placeholder={t('more_sanad_placeholder')}
                    className="w-full h-24 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 transition"
                />
                <button onClick={handleSearch} disabled={isLoading} className="w-full flex items-center justify-center px-6 py-3 bg-teal-600 text-white font-bold rounded-lg shadow-md hover:bg-teal-700 disabled:bg-teal-400 transition-transform transform hover:scale-105">
                    {isLoading ? t('more_sanad_loading') : t('more_sanad_button')}
                </button>
            </div>
            {error && <p className="mt-4 text-red-500 text-center">{error}</p>}
             {result && (
                <div className="mt-8 space-y-6 animate-fade-in">
                    {result.matn && (
                        <div className="p-4 bg-gray-100 dark:bg-gray-900 dark:bg-opacity-50 rounded-lg border-s-4 border-teal-500">
                             <h4 className="font-bold text-teal-700 dark:text-teal-400 mb-2">{t('more_sanad_matn_label')}</h4>
                             <p className="text-lg leading-loose text-gray-800 dark:text-gray-200" dir="rtl">{result.matn}</p>
                        </div>
                    )}
                    {result.sanad && result.sanad.length > 0 ? (
                        <div>
                            <h4 className="font-bold text-center text-teal-700 dark:text-teal-400 mb-6">{t('more_sanad_sanad_label')}</h4>
                            <div className="flex flex-col items-center">
                                {result.sanad.map((narrator, index) => (
                                    <React.Fragment key={index}>
                                        <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md w-full md:w-2/3 text-center border border-gray-200 dark:border-gray-700 animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
                                            <p className="font-bold text-lg text-gray-800 dark:text-gray-200">{narrator.kurdish}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1" dir="rtl">{narrator.arabic}</p>
                                        </div>
                                         {index < result.sanad.length - 1 && (
                                            <div className="h-8 w-1 bg-teal-300 dark:bg-teal-600 rounded-full animate-fade-in-up" style={{ animationDelay: `${index * 150 + 75}ms` }}></div>
                                        )}
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    ) : (
                        !isLoading && hadithText && !error && <p className="text-center text-gray-500">{t('more_sanad_not_found')}</p>
                    )}
                </div>
            )}
        </div>
    );
};

// ==================================
// 4. Preservation Component
// ==================================
const Preservation: React.FC = () => {
    const [selectedTopic, setSelectedTopic] = useState<any | null>(null);
    const { t, language } = useTranslation();
    const preservationTopics = preservationContent[language === 'ku' ? 'ku' : (language === 'ar' ? 'ar' : 'en')];

    const getIcon = (iconName: string) => {
        const className = "w-12 h-12";
        switch (iconName) {
            case 'ShieldCheckIcon': return <ShieldCheckIcon className={className} />;
            case 'DatabaseIcon': return <DatabaseIcon className={className} />;
            case 'PenToolIcon': return <PenToolIcon className={className} />;
            case 'BrainIcon': return <BrainIcon className={className} />;
            case 'LockIcon': return <LockIcon className={className} />;
            case 'CheckCircleIcon': return <CheckCircleIcon className={className} />;
            case 'UsersIcon': return <UsersIcon className={className} />;
            default: return <ShieldCheckIcon className={className} />;
        }
    };

    if (selectedTopic) {
        // Calculate navigation indices
        const currentIndex = preservationTopics.findIndex((t: any) => t.id === selectedTopic.id);
        const prevTopic = currentIndex > 0 ? preservationTopics[currentIndex - 1] : null;
        const nextTopic = currentIndex < preservationTopics.length - 1 ? preservationTopics[currentIndex + 1] : null;

        const handleNav = (topic: any) => {
            setSelectedTopic(topic);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };

        return (
            <div className="animate-fade-in-scale min-h-screen pb-20">
                {/* Top Bar */}
                <div className="flex items-center justify-between mb-6 sticky top-20 z-10 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md">
                    <button 
                        onClick={() => setSelectedTopic(null)}
                        className="flex items-center space-x-2 rtl:space-x-reverse text-teal-600 dark:text-teal-400 font-bold hover:bg-teal-50 dark:hover:bg-gray-700 px-3 py-1.5 rounded-lg transition"
                    >
                        <ArrowLeftIcon className="w-5 h-5 rtl:rotate-180" />
                        <span>{t('more_preservation_back')}</span>
                    </button>
                    <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 truncate max-w-xs sm:max-w-md">{selectedTopic.title}</h2>
                    <div className="w-8"></div> {/* Spacer for centering */}
                </div>

                {/* Content */}
                <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border-t-4 border-teal-500 animate-fade-in-up">
                   <div className={`flex items-center mb-6 p-4 rounded-xl ${selectedTopic.color}`}>
                        <div className={`p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm me-4 ${selectedTopic.accentColor}`}>
                             {getIcon(selectedTopic.icon)}
                        </div>
                        <h1 className={`text-2xl md:text-3xl font-bold ${selectedTopic.accentColor}`}>{selectedTopic.title}</h1>
                   </div>
                   
                   <p className="text-lg text-gray-700 dark:text-gray-300 leading-loose mb-8 font-medium">
                        {selectedTopic.details.intro}
                   </p>

                   <div className="space-y-8">
                        {selectedTopic.details.sections.map((section: any, idx: number) => (
                            <div key={idx} className="bg-gray-50 dark:bg-gray-700 dark:bg-opacity-40 p-6 rounded-xl">
                                <h3 className={`text-xl font-bold mb-3 ${selectedTopic.accentColor}`}>{section.heading}</h3>
                                <p className="text-gray-700 dark:text-gray-300 text-lg leading-loose text-justify">
                                    {section.text}
                                </p>
                            </div>
                        ))}
                   </div>

                   {/* Evidence Section */}
                    {selectedTopic.details.evidence && (
                        <div className="mt-8">
                             <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4 border-s-4 border-teal-500 ps-3">
                                {language === 'ku' ? 'بەڵگەکان' : (language === 'ar' ? 'الأدلة' : 'Evidence')}
                             </h3>
                             <div className="grid gap-4">
                                {selectedTopic.details.evidence.map((ev: any, idx: number) => (
                                    <div key={idx} className={`p-4 border-r-4 ${selectedTopic.borderColor} bg-white dark:bg-gray-800 shadow-sm rounded-lg`}>
                                        <p className="font-bold text-lg text-gray-800 dark:text-gray-200 mb-2" dir="rtl">
                                            {ev.text}
                                        </p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            {ev.source}
                                        </p>
                                    </div>
                                ))}
                             </div>
                        </div>
                    )}

                    <div className={`mt-8 p-4 rounded-lg text-center font-bold text-lg ${selectedTopic.color} ${selectedTopic.accentColor}`}>
                        {selectedTopic.details.conclusion}
                    </div>
                </div>

                {/* Navigation Footer - Simplified with only Icons */}
                <div className="mt-8 flex justify-between items-center px-4">
                    {prevTopic ? (
                         <button 
                            onClick={() => handleNav(prevTopic)}
                            className="p-3 rounded-full bg-white dark:bg-gray-700 shadow-lg hover:bg-teal-50 dark:hover:bg-gray-600 transition-all transform hover:scale-110 border border-gray-100 dark:border-gray-600"
                            title={prevTopic.title}
                         >
                            <ArrowLeftIcon className="w-6 h-6 rtl:rotate-180 text-teal-600 dark:text-teal-400" />
                         </button>
                    ) : <div></div>}

                    {nextTopic ? (
                         <button 
                            onClick={() => handleNav(nextTopic)}
                            className="p-3 rounded-full bg-white dark:bg-gray-700 shadow-lg hover:bg-teal-50 dark:hover:bg-gray-600 transition-all transform hover:scale-110 border border-gray-100 dark:border-gray-600"
                            title={nextTopic.title}
                         >
                             <ChevronRightIcon className="w-6 h-6 rtl:rotate-180 text-teal-600 dark:text-teal-400" />
                         </button>
                    ) : <div></div>}
                </div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in-up">
            <h2 className="text-2xl font-bold text-teal-600 dark:text-teal-400 mb-4 text-center">{t('more_preservation_title')}</h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-8">{t('more_preservation_subtitle')}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {preservationTopics.map((topic: any) => (
                    <div 
                        key={topic.id}
                        onClick={() => setSelectedTopic(topic)}
                        className={`group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-t-4 ${topic.borderColor} bg-white dark:bg-gray-800`}
                    >
                        <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${topic.color}`}></div>
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`p-3 rounded-full ${topic.color} ${topic.accentColor}`}>
                                    {getIcon(topic.icon)}
                                </div>
                                <ChevronRightIcon className={`w-6 h-6 text-gray-400 group-hover:text-teal-500 transition-colors rtl:rotate-180`} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">{topic.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm">{topic.summary}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// ==================================
// Main More Component
// ==================================
const More: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'quran' | 'narrators' | 'sanad' | 'preservation'>('quran');
    const { t } = useTranslation();

    return (
        <div className="p-4 md:p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-6xl mx-auto animate-fade-in-up border-t-4 border-teal-500">
            <h1 className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-6 text-center">{t('home_card_more_title')}</h1>
            
            <div className="flex flex-wrap justify-center gap-2 mb-8 border-b border-gray-200 dark:border-gray-700 pb-4">
                {[
                    { id: 'quran', label: t('more_tab_quran'), icon: <BookOpenIcon className="w-5 h-5"/> },
                    { id: 'narrators', label: t('more_tab_narrators'), icon: <UsersIcon className="w-5 h-5"/> },
                    { id: 'sanad', label: t('more_tab_sanad'), icon: <SearchIcon className="w-5 h-5"/> },
                    { id: 'preservation', label: t('more_tab_preservation'), icon: <ShieldCheckIcon className="w-5 h-5"/> },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 rounded-full transition-all duration-300 font-medium ${
                            activeTab === tab.id
                            ? 'bg-teal-600 text-white shadow-lg scale-105'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-teal-100 dark:hover:bg-gray-600'
                        }`}
                    >
                        {tab.icon}
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>

            <div className="min-h-[400px]">
                {activeTab === 'quran' && <QuranHadith />}
                {activeTab === 'narrators' && <Narrators />}
                {activeTab === 'sanad' && <Sanad />}
                {activeTab === 'preservation' && <Preservation />}
            </div>
        </div>
    );
};

export default More;
