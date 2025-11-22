import React, { useState } from 'react';
import { Book } from '../types';
import { DownloadIcon } from './icons';
import { useTranslation } from '../services/i18n';

const Library: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'kurdish' | 'arabic'>('kurdish');
  const { t } = useTranslation();

  const kurdishBooks: { title: string; books: Book[] }[] = [
    {
      title: t('library_bukhari_title'),
      books: [
        { title: t('library_volume_1'), link: "https://drive.google.com/file/d/0B-LqfgYldo0bRFlyMldpU1U0a2s/view?resourcekey=0-lEgqoEJq3pwW88hyBxtcag" },
        { title: t('library_volume_2'), link: "https://drive.google.com/file/d/0B-LqfgYldo0bV2NqY19QMU1XSnM/view?resourcekey=0-wQ0E1i8y7_It9Sl3iq_2HA" },
        { title: t('library_volume_3'), link: "https://drive.google.com/file/d/0B-LqfgYldo0bdEtHMlFqcVVTZDA/view?resourcekey=0-q4dCnMYcoTwh3iLJM4Ov-A" },
      ],
    },
    {
      title: t('library_muslim_title'),
      books: [
         { title: t('library_volume_1'), link: "https://drive.google.com/file/d/1ctWElZWLmfynC6fSgHmEusw6XYMuW9m6/view" },
         { title: t('library_volume_2'), link: "https://drive.google.com/file/d/1pGhXrUwd1Jh9f2gdis9l8WygB2eSnik_/view" },
      ]
    }
  ];

  const arabicBooks: Book[] = [
      { title: "صحيح البخاري", link: "https://www.noor-book.com/book/internal_download/0024220b224151744158584c4f344d31/4/صحيح-البخاري" },
      { title: "صحيح مسلم", link: "https://www.noor-book.com/book/internal_download/0024220b224151744158584c4f344d31/5/صحيح-مسلم" },
      { title: "سنن أبي داود", link: "https://www.noor-book.com/book/internal_download/0024220b224151744158584c4f344d31/9/سنن-أبي-داود" },
      { title: "جامع الترمذي", link: "https://www.noor-book.com/book/internal_download/0024220b224151744158584c4f344d31/10/جامع-الترمذي" },
      { title: "سنن النسائي", link: "https://www.noor-book.com/book/internal_download/e54e4444535352636f2f314d3d/1/سنن-النسائي" },
      { title: "سنن ابن ماجه", link: "https://www.noor-book.com/book/internal_download/0024220b224151744158584c4f344d31/11/سنن-ابن-ماجه" },
      { title: "موطأ الإمام مالك", link: "https://www.noor-book.com/book/internal_download/384758656157644d65696d4d3d/1/موطأ-الإمام-مالك" },
  ];

  return (
    <div className="p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg animate-fade-in-up">
      <h1 className="text-3xl md:text-4xl font-bold text-teal-600 dark:text-teal-400 mb-6 border-s-4 border-teal-500 ps-4">
        {t('library_title')}
      </h1>

      <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
        <button
          onClick={() => setActiveTab('kurdish')}
          className={`px-6 py-3 font-semibold text-lg transition-colors duration-200 ${
            activeTab === 'kurdish' 
            ? 'border-b-2 border-teal-500 text-teal-600 dark:text-teal-400' 
            : 'text-gray-500 hover:text-teal-500'
          }`}
        >
          {t('library_kurdish_tab')}
        </button>
        <button
          onClick={() => setActiveTab('arabic')}
          className={`px-6 py-3 font-semibold text-lg transition-colors duration-200 ${
            activeTab === 'arabic' 
            ? 'border-b-2 border-teal-500 text-teal-600 dark:text-teal-400' 
            : 'text-gray-500 hover:text-teal-500'
          }`}
        >
          {t('library_arabic_tab')}
        </button>
      </div>

      <div>
        {activeTab === 'kurdish' && (
          <div className="space-y-6">
            {kurdishBooks.map((collection, index) => (
              <div key={index}>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-3">{collection.title}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {collection.books.map((book, bookIndex) => (
                    <a key={bookIndex} href={book.link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-teal-100 dark:hover:bg-gray-600 transition-colors duration-200 shadow-sm card-hover">
                      <span className="font-semibold text-gray-700 dark:text-gray-200">{book.title}</span>
                      <DownloadIcon className="w-6 h-6 text-teal-600 dark:text-teal-400"/>
                    </a>
                  ))}
                </div>
              </div>
            ))}
             <div className="mt-8 p-4 bg-yellow-100 dark:bg-yellow-900 border-s-4 border-yellow-500 rounded-md">
                <p className="text-yellow-800 dark:text-yellow-200 font-semibold">{t('library_note')}</p>
            </div>
          </div>
        )}

        {activeTab === 'arabic' && (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
             {arabicBooks.map((book, index) => (
               <a key={index} href={book.link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-teal-100 dark:hover:bg-gray-600 transition-colors duration-200 shadow-sm card-hover">
                 <span className="font-semibold text-gray-700 dark:text-gray-200">{book.title}</span>
                 <DownloadIcon className="w-6 h-6 text-teal-600 dark:text-teal-400"/>
               </a>
             ))}
           </div>
        )}
      </div>
    </div>
  );
};

export default Library;