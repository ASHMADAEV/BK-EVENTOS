import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language, Project, ServicePackage, NavLink } from './types';
import { TRANSLATIONS, getNavLinks, getServices, getPortfolioItems } from './translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: any; // O tipo aqui seria typeof TRANSLATIONS['pt'] mas para simplificar usamos any ou inferencia
  navLinks: NavLink[];
  services: ServicePackage[];
  portfolioItems: Project[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt');

  const value = {
    language,
    setLanguage,
    t: TRANSLATIONS[language],
    navLinks: getNavLinks(language),
    services: getServices(language),
    portfolioItems: getPortfolioItems(language),
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};