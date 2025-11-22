import React, { useState } from 'react';
import { searchHadithTopicsStream } from '../services/geminiService';
import { FavoriteItem } from '../types';
import { ChevronRightIcon, HeartIcon, DownloadIcon } from './icons';
import { useTranslation } from '../services/i18n';

interface SearchProps {
  currentUser: string | null;
  onAddToFavorites: (item: Omit<FavoriteItem, 'id' | 'savedAt'>) => void;
}

interface ParsedElement {
  type: 'heading' | 'section' | 'paragraph';
  title?: string;
  content: string;
}

const CollapsibleSection: React.FC<{ title: string; children: string; initialOpen?: boolean }> = ({ title, children, initialOpen = false }) => {
    const [isOpen, setIsOpen] = useState(initialOpen);

    const renderContent = (text: string) => {
        const bolded = text.replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900 dark:text-white font-bold">$1</strong>');
        const arabiced = bolded.replace(/`(.*?)`/g, 
            '<div class="my-6 p-5 bg-teal-50 dark:bg-gray-900 dark:bg-opacity-50 border-s-4 border-teal-500 rounded-lg shadow-inner">' +
            '<p class="text-2xl" style="font-family: \'Noto Naskh Arabic\', serif; line-height: 2.2;" dir="rtl">$1</p>' +
            '</div>'
        );
        return { __html: arabiced.replace(/\n/g, '<br />') };
    };

    return (
        <div className="mb-3 bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transition-all duration-300">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center text-start p-5 bg-gray-50 dark:bg-gray-700 dark:bg-opacity-60 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                aria-expanded={isOpen}
            >
                <span className="text-xl font-bold text-teal-700 dark:text-teal-400">{title}</span>
                <div className="p-2 rounded-full bg-teal-50 dark:bg-gray-800">
                    <ChevronRightIcon className={`w-6 h-6 text-teal-600 dark:text-teal-400 transition-transform duration-300 ${isOpen ? 'transform rotate-90' : ''}`} />
                </div>
            </button>
            <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-[5000px]' : 'max-h-0'}`}>
                 <div className="p-5 border-t border-gray-200 dark:border-gray-700">
                    <div
                        className="text-gray-800 dark:text-gray-300 max-w-none space-y-4"
                        style={{ fontFamily: "'Noto Naskh Arabic', serif", fontSize: '1.2rem', lineHeight: '2.2' }}
                        dangerouslySetInnerHTML={renderContent(children)}
                    />
                </div>
            </div>
        </div>
    );
};


const Search: React.FC<SearchProps> = ({ currentUser, onAddToFavorites }) => {
  const [query, setQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation();

  const handleSearch = async () => {
    if (!query.trim()) {
      setError(t('error_empty_field'));
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult('');

    try {
      const responseStream = await searchHadithTopicsStream(query);
      for await (const chunk of responseStream) {
        setResult((prevResult) => (prevResult || '') + chunk.text);
      }
    } catch (e: any) {
      setError(e.message || 'هەڵەیەکی چاوەڕواننەکراو ڕوویدا.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = () => {
    if (result) {
      onAddToFavorites({
        type: 'search',
        title: `پرسیار: ${query.substring(0, 40)}...`,
        data: result
      });
    }
  };

  const handleDownload = () => {
    if (!result) return;

    // Convert markdown-like syntax to basic HTML for Word
    let htmlContent = result
        .replace(/\n/g, '<br/>')
        .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
        .replace(/`(.*?)`/g, '<div style="background-color: #f0fdf4; padding: 10px; border-right: 4px solid #0d9488; margin: 10px 0; font-family: \'Noto Naskh Arabic\', serif; font-size: 18px;">$1</div>')
        .replace(/^##\s*(.*)/gm, '<h2 style="color: #0d9488; text-align: center;">$1</h2>')
        .replace(/^(\d+)\.\s*(.*)/gm, '<h3 style="color: #0f766e; margin-top: 20px;">$1. $2</h3>');

    const fullHtml = `
        <html dir="rtl">
        <head>
            <meta charset="UTF-8">
            <title>${query}</title>
            <style>
                body { font-family: 'Arial', 'Noto Naskh Arabic', sans-serif; direction: rtl; text-align: right; line-height: 1.6; }
            </style>
        </head>
        <body>
            <h1 style="text-align: center; color: #0f766e;">${query}</h1>
            <hr/>
            ${htmlContent}
            <br/><br/>
            <p style="text-align: center; color: gray; font-size: 12px;">وەرگیراوە لە ئەپڵیکەیشنی جیهانی حەدیس</p>
        </body>
        </html>
    `;

    const blob = new Blob(['\ufeff', fullHtml], {
        type: 'application/msword'
    });
    
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `وەڵامی_شەرعی_${new Date().getTime()}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const parseAndRenderResponse = (content: string) => {
    const lines = content.split('\n').filter(line => line.trim() !== '');
    const elements: ParsedElement[] = [];
    let currentSectionContent: string[] = [];
    let currentSectionTitle: string | null = null;

    const flushSection = () => {
        if (currentSectionTitle) {
            elements.push({ type: 'section', title: currentSectionTitle, content: currentSectionContent.join('\n') });
            currentSectionContent = [];
            currentSectionTitle = null;
        }
    };

    for (const line of lines) {
        const sectionMatch = line.match(/^(\d+)\.\s*(.*)/);
        const headingMatch = line.match(/^##\s*(.*)/);

        if (headingMatch) {
            flushSection();
            elements.push({ type: 'heading', content: headingMatch[1] });
        } else if (sectionMatch) {
            flushSection();
            currentSectionTitle = sectionMatch[2];
        } else {
            if (currentSectionTitle) {
                currentSectionContent.push(line);
            } else {
                 elements.push({ type: 'paragraph', content: line });
            }
        }
    }
    flushSection();

    return elements.map((el, index) => {
        if (el.type === 'heading') {
            return <h2 key={index} className="text-4xl font-bold text-teal-600 dark:text-teal-400 my-6 pb-2 text-center">{el.content}</h2>;
        }
        if (el.type === 'paragraph') {
            return <p key={index} className="my-2 leading-relaxed text-center text-lg px-4" dangerouslySetInnerHTML={{ __html: el.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />;
        }
        if (el.type === 'section' && el.title) {
            return <CollapsibleSection key={index} title={el.title} initialOpen={index === 0}>{el.content}</CollapsibleSection>;
        }
        return null;
    });
};


  return (
    <div className="p-4 sm:p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-5xl mx-auto animate-fade-in-up border-t-4 border-teal-500">
      <h1 className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-4 text-center">
        {t('search_title')}
      </h1>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-6">
        {t('search_subtitle')}
      </p>

      <div className="space-y-4">
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('search_placeholder')}
          className="w-full h-24 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 transition"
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
              {t('search_loading')}
            </>
          ) : (
            t('search_button')
          )}
        </button>
      </div>

      {error && (
        <div className="mt-6 p-4 bg-red-100 dark:bg-red-900 border-s-4 border-red-500 rounded-md">
          <p className="text-red-700 dark:text-red-200 font-semibold">{error}</p>
        </div>
      )}
      
      {result && (
        <div className="mt-8 text-start relative">
             <div className="absolute top-2 -end-2 z-10 flex space-x-2 rtl:space-x-reverse">
                {/* Download Button */}
                {!isLoading && (
                    <button 
                        onClick={handleDownload} 
                        title="دابەزاندن وەک Word" 
                        className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-md hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
                    >
                        <DownloadIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </button>
                )}
                
                {/* Favorite Button */}
                {currentUser && (
                    <button 
                        onClick={handleSave} 
                        title={t('search_save_favorite_title')} 
                        className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-md hover:bg-red-100 dark:hover:bg-red-900 transition-colors"
                    >
                        <HeartIcon className="w-6 h-6 text-red-500" />
                    </button>
                )}
            </div>
            <div className="bg-gray-100 dark:bg-gray-900 dark:bg-opacity-50 rounded-lg p-2 sm:p-4">
                {parseAndRenderResponse(result)}
            </div>
        </div>
      )}

      <div className="mt-8 text-sm text-center text-gray-500 dark:text-gray-400">
        <p>{t('search_note')}</p>
      </div>
    </div>
  );
};

export default Search;