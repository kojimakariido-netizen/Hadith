import React from 'react';
import { Page } from '../types';
import { useTranslation } from '../services/i18n';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  const { t } = useTranslation();
  return (
    <footer className="bg-white dark:bg-gray-800 shadow-inner mt-12">
      <div className="container mx-auto px-4 py-6 text-center text-gray-600 dark:text-gray-400">
        <div className="flex justify-center items-center">
            <button onClick={() => setCurrentPage(Page.Contact)} className="text-teal-600 dark:text-teal-400 hover:underline font-bold">
            {t('footer_contact')}
            </button>
        </div>
        <p className="text-sm mt-2">
          &copy; {new Date().getFullYear()} {t('footer_copyright')}
        </p>
      </div>
    </footer>
  );
};

export default Footer;