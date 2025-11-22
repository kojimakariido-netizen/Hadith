import React, { useState } from 'react';
import { BookOpenIcon, CheckCircleIcon, InfoIcon, LibraryIcon, UsersIcon, ChevronRightIcon } from './icons';
import { useTranslation } from '../services/i18n';

// Define a more generic type for content parts
interface ContentPart {
  type: 'h3' | 'p' | 'ul' | 'quote' | 'component';
  content?: string;
  items?: string[];
  componentName?: string;
}

interface LearningSectionData {
  title: string;
  icon: { name: string };
  colorClasses: {
    accent: string;
    bg: string;
    text: string;
    iconBg: string;
  };
  content: {
    [key: string]: ContentPart[];
  };
}

const AnimatedHadithExample: React.FC = () => {
    const sanad = [
        "الْإِمَامُ الْبُخَارِيُّ",
        "عَنْ الْحُمَيْدِيِّ عَبْدِ اللَّهِ بْنِ الزُّبَيْرِ",
        "عَنْ سُفْيَانَ الثَّوْرِيِّ",
        "عَنْ يَحْيَى بْنِ سَعِيدٍ الْأَنْصَارِيِّ",
        "عَنْ مُحَمَّدِ بْنِ إِبْرَاهِيمَ التَّيْمِيِّ",
        "عَنْ عَلْقَمَةَ بْنِ وَقَّاصٍ اللَّيْثِيِّ",
        "عَنْ عُمَرَ بْنِ الْخَطَّابِ -رَضِيَ اللَّهُ عَنْهُ-",
    ];
    const matn = "سَمِعْتُ رَسُولَ اللَّهِ ﷺ يَقُولُ: «إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى...»";
    const { t } = useTranslation();

    return (
        <div className="p-6 bg-gray-50 dark:bg-gray-900 dark:bg-opacity-50 rounded-xl shadow-inner my-6 overflow-hidden">
            <h4 className="text-xl font-bold text-center mb-6 text-gray-800 dark:text-gray-200">{t('learning_example_title')}</h4>
            <div className="space-y-4">
                <div>
                    <h5 className="font-bold text-lg mb-3 text-teal-700 dark:text-teal-400">{t('learning_example_sanad')}</h5>
                    <div className="flex flex-col items-center space-y-1">
                        {sanad.map((narrator, index) => (
                            <React.Fragment key={index}>
                                <div
                                    className="p-3 bg-white dark:bg-gray-700 rounded-lg shadow-md w-full md:w-3/4 text-center animate-fade-in-up"
                                    style={{ animationDelay: `${index * 150}ms`, opacity: 0 }}
                                >
                                    <p className="font-semibold text-gray-700 dark:text-gray-200">{narrator}</p>
                                </div>
                                {index < sanad.length - 1 && (
                                    <div className="h-6 w-1 bg-teal-300 dark:bg-teal-600 rounded-full animate-fade-in-up" style={{ animationDelay: `${index * 150 + 75}ms`, opacity: 0 }}></div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
                 <div className="mt-8">
                    <h5 className="font-bold text-lg mt-8 mb-3 text-teal-700 dark:text-teal-400">{t('learning_example_matn')}</h5>
                     <div className="p-5 bg-white dark:bg-gray-700 rounded-lg shadow-md animate-fade-in-scale text-center" style={{ animationDelay: `${sanad.length * 150}ms`, opacity: 0 }}>
                        <p className="text-xl leading-relaxed">{matn}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const components: { [key: string]: React.FC } = {
  AnimatedHadithExample,
};

const getIcon = (iconName: string, className: string): React.ReactNode => {
    switch (iconName) {
        case 'BookOpenIcon': return <BookOpenIcon className={className} />;
        case 'CheckCircleIcon': return <CheckCircleIcon className={className} />;
        case 'InfoIcon': return <InfoIcon className={className} />;
        case 'LibraryIcon': return <LibraryIcon className={className} />;
        case 'UsersIcon': return <UsersIcon className={className} />;
        default: return null;
    }
};

const renderContent = (content: { [key: string]: ContentPart[] }) => {
  return Object.values(content).flat().map((part, index) => {
    switch (part.type) {
      case 'h3':
        return <h3 key={index} className="text-xl font-bold mb-2" dangerouslySetInnerHTML={{ __html: part.content || '' }} />;
      case 'p':
        return <p key={index} dangerouslySetInnerHTML={{ __html: part.content || '' }} />;
      case 'ul':
        return (
          <ul key={index} className="list-disc list-inside space-y-2 ps-4 mt-2">
            {part.items?.map((item, i) => <li key={i} dangerouslySetInnerHTML={{ __html: item }} />)}
          </ul>
        );
      case 'quote':
          return <div key={index} className="p-3 bg-teal-100 dark:bg-teal-900 dark:bg-opacity-50 rounded-md my-2 text-center font-bold text-teal-800 dark:text-teal-300">{part.content}</div>;
      case 'component':
        const Component = part.componentName ? components[part.componentName] : null;
        return Component ? <Component key={index} /> : null;
      default:
        return null;
    }
  });
};

const CollapsibleSection: React.FC<{ section: LearningSectionData; index: number; isOpen: boolean; onToggle: () => void }> = ({ section, index, isOpen, onToggle }) => {
    return (
        <div 
            className="border dark:border-gray-700 rounded-xl shadow-md overflow-hidden transition-all duration-300 animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
        >
            <button
                onClick={onToggle}
                className={`w-full flex justify-between items-center text-start p-5 transition-colors duration-200 ${isOpen ? `${section.colorClasses.bg}` : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                aria-expanded={isOpen}
            >
                <div className="flex items-center">
                    <div className={`p-3 rounded-full me-4 ${isOpen ? section.colorClasses.iconBg : 'bg-gray-100 dark:bg-gray-700'}`}>
                        {getIcon(section.icon.name, `w-8 h-8 transition-colors ${isOpen ? section.colorClasses.text : 'text-gray-600 dark:text-gray-300'}`)}
                    </div>
                    <span className={`text-xl font-bold ${isOpen ? section.colorClasses.text : 'text-gray-800 dark:text-gray-200'}`}>{section.title}</span>
                </div>
                <ChevronRightIcon className={`w-6 h-6 text-gray-500 dark:text-gray-400 transition-transform duration-300 ${isOpen ? 'transform rotate-90' : ''}`} />
            </button>
            <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-[10000px]' : 'max-h-0'}`}>
                 <div className={`p-6 border-t ${section.colorClasses.accent} ${section.colorClasses.bg}`}>
                    <div className="text-gray-800 dark:text-gray-300 space-y-4 text-lg leading-relaxed">
                        {renderContent(section.content)}
                    </div>
                </div>
            </div>
        </div>
    );
};


const Learning: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const { t } = useTranslation();
    const learningSections = t('learning_sections');

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

  return (
    <div className="space-y-8">
      <div className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl text-center border-t-4 border-teal-500 animate-fade-in-up">
        <h1 className="text-3xl md:text-4xl font-bold text-teal-600 dark:text-teal-400 mb-4">
          {t('learning_title')}
        </h1>
        <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          {t('learning_subtitle')}
        </p>
      </div>

      <div className="space-y-4">
        {learningSections.map((section: any, index: number) => (
          <CollapsibleSection 
            key={index} 
            section={section} 
            index={index}
            isOpen={openIndex === index}
            onToggle={() => handleToggle(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Learning;