import React, { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { CONTACT_INFO } from '../constants';
import { CategoryKey, Project } from '../types';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const Portfolio: React.FC = () => {
  const { t, portfolioItems } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');

  const categories: { key: CategoryKey; label: string }[] = [
    { key: 'all', label: t.portfolio.categories.all },
    { key: 'wedding', label: t.portfolio.categories.wedding },
    { key: 'capoeira', label: t.portfolio.categories.capoeira },
    { key: 'social', label: t.portfolio.categories.social },
    { key: 'portrait', label: t.portfolio.categories.portrait },
  ];

  const filteredItems = activeCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.categoryKey === activeCategory);

  return (
    <div className="pt-28 pb-20 min-h-screen bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title={t.portfolio.title} 
          subtitle={t.portfolio.subtitle}
        />

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
                ${activeCategory === cat.key 
                  ? 'bg-gold-500 text-dark-900' 
                  : 'bg-dark-800 text-gray-300 hover:bg-dark-700 hover:text-white border border-gray-700'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((project: Project) => (
            <div key={project.id} className="group bg-dark-800 rounded-lg overflow-hidden shadow-lg border border-gray-800 hover:border-gold-500/30 transition-all">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 py-2 bg-gold-500 text-dark-900 text-sm font-bold rounded-full">
                    {t.portfolio.viewDetails}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="text-xs font-bold text-gold-500 uppercase tracking-wider mb-2">
                  {project.categoryLabel}
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {/* CTA Bottom */}
        <div className="mt-20 text-center bg-dark-800 p-10 rounded-2xl border border-gray-800">
          <h3 className="text-2xl text-white font-serif font-bold mb-4">{t.portfolio.ctaTitle}</h3>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            {t.portfolio.ctaDesc}
          </p>
          <a 
            href={`https://wa.me/${CONTACT_INFO.whatsapp}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-full transition-all"
          >
            <MessageCircle className="mr-2" />
            {t.portfolio.ctaButton}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;