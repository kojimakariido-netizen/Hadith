import React, { useState } from 'react';
import { CheckCircleIcon, XCircleIcon, LayersIcon } from './icons';
import { useTranslation } from '../services/i18n';

interface Detail {
    explanation: string;
    conditions?: string[];
    example?: {
        text: string;
        sanad?: string;
    };
    ruling: string;
}

interface HadithType {
    id: string;
    title: string;
    definition: string;
    icon: React.ReactNode;
    colorClasses: {
        border: string;
        bg: string;
        text: string;
    };
    details: Detail;
}


const SectionTitle: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
    <div className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl text-center border-t-4 border-teal-500 mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-teal-600 dark:text-teal-400 mb-4">
            {title}
        </h1>
        <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            {subtitle}
        </p>
    </div>
);

const DetailView: React.FC<{ type: HadithType }> = ({ type }) => {
    const { t } = useTranslation();
    return (
        <div className={`p-6 border-t ${type.colorClasses.border} ${type.colorClasses.bg}`}>
            <div className="space-y-6 text-lg text-gray-700 dark:text-gray-300 animate-slide-in-right">
               <div>
                    <h3 className={`text-xl font-semibold ${type.colorClasses.text} mb-2 border-s-4 ${type.colorClasses.border} ps-2`}>{t('classification_label_explanation')}</h3>
                    <p>{type.details.explanation}</p>
                </div>

                {type.details.conditions && type.details.conditions.length > 0 && (
                    <div>
                        <h3 className={`text-xl font-semibold ${type.colorClasses.text} mb-2 border-s-4 ${type.colorClasses.border} ps-2`}>{t('classification_label_conditions')}</h3>
                        <ul className="list-disc list-inside space-y-2 ps-4">
                            {type.details.conditions.map((condition, index) => <li key={index}>{condition}</li>)}
                        </ul>
                    </div>
                )}
                
                {type.details.example && (
                    <div>
                        <h3 className={`text-xl font-semibold ${type.colorClasses.text} mb-2 border-s-4 ${type.colorClasses.border} ps-2`}>{t('classification_label_example')}</h3>
                        <div className="p-4 bg-gray-100 dark:bg-gray-900 dark:bg-opacity-50 rounded-lg">
                            <p className="italic">{type.details.example.text}</p>
                            {type.details.example.sanad && <p className="mt-2 text-sm text-gray-500 dark:text-gray-400"><strong>{t('classification_label_sanad')}</strong> {type.details.example.sanad}</p>}
                        </div>
                    </div>
                )}

                <div>
                    <h3 className={`text-xl font-semibold ${type.colorClasses.text} mb-2 border-s-4 ${type.colorClasses.border} ps-2`}>{t('classification_label_ruling')}</h3>
                    <p className={`font-bold ${type.colorClasses.text}`}>{type.details.ruling}</p>
                </div>
            </div>
        </div>
    );
};

const getIcon = (iconName: string, className: string): React.ReactNode => {
    switch (iconName) {
        case 'LayersIcon': return <LayersIcon className={className} />;
        case 'CheckCircleIcon': return <CheckCircleIcon className={className} />;
        case 'XCircleIcon': return <XCircleIcon className={className} />;
        default: return null;
    }
}

const CategoryCard: React.FC<{ type: any; onClick: () => void; isSelected: boolean; }> = ({ type, onClick, isSelected }) => (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-all duration-300 border-s-4 ${type.colorClasses.border} ${isSelected ? 'ring-2 ring-offset-2 dark:ring-offset-gray-900 ' + type.colorClasses.border : ''}`}>
        <button onClick={onClick} className="p-6 text-start w-full card-hover">
            <div className="flex items-center mb-3">
                {getIcon(type.icon.name, `${type.icon.className}`)}
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mx-3">{type.title}</h3>
            </div>
            <p className="text-lg text-gray-700 dark:text-gray-300">{type.definition}</p>
        </button>
        <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isSelected ? 'max-h-[2000px]' : 'max-h-0'}`}>
            {isSelected && <DetailView type={type} />}
        </div>
    </div>
);


const Classification: React.FC = () => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const { t } = useTranslation();
    const classificationData = t('classification_sections');


    const handleSelect = (id: string) => {
        setSelectedId(selectedId === id ? null : id);
    };

    return (
      <div className="space-y-12 animate-fade-in-up">
          <SectionTitle 
              title={t('classification_title')} 
              subtitle={t('classification_subtitle')}
          />

          <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6 border-s-4 border-purple-500 ps-4">{classificationData.bySource.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {classificationData.bySource.types.map((type: any) => <CategoryCard key={type.id} type={type} onClick={() => handleSelect(type.id)} isSelected={selectedId === type.id} />)}
              </div>
          </div>
          
          <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6 border-s-4 border-green-500 ps-4">{classificationData.maqbul.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {classificationData.maqbul.types.map((type: any) => <CategoryCard key={type.id} type={type} onClick={() => handleSelect(type.id)} isSelected={selectedId === type.id} />)}
              </div>
          </div>
          
          <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6 border-s-4 border-red-500 ps-4">{classificationData.mardud.title}</h2>
              <div className="space-y-8">
                  {classificationData.mardud.sections.map((causeSection: any) => (
                      <div key={causeSection.cause}>
                          <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">{causeSection.cause}</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                              {causeSection.types.map((type: any) => <CategoryCard key={type.id} type={type} onClick={() => handleSelect(type.id)} isSelected={selectedId === type.id} />)}
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </div>
    );
};

export default Classification;