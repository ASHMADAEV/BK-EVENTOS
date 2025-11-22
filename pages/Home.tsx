import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { useLanguage } from '../LanguageContext';

const Home: React.FC = () => {
  const { t, services, portfolioItems } = useLanguage();
  const featuredPortfolio = portfolioItems.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/bk capoeira.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/70 via-dark-900/50 to-dark-900" />
        </div>

        {/* Content */}
        <div className="relative z-10 px-4 text-center max-w-4xl mx-auto space-y-8 fade-in">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
            {t.hero.title} <span className="text-gold-500">{t.hero.titleHighlight}</span> {t.hero.titleEnd}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 font-light max-w-2xl mx-auto">
            {t.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 pt-8">
            <Link 
              to="/contato" 
              className="px-8 py-4 bg-gold-500 hover:bg-gold-600 text-dark-900 font-bold text-lg rounded-full transition-all transform hover:scale-105"
            >
              {t.hero.ctaMain}
            </Link>
            <Link 
              to="/portfolio" 
              className="px-8 py-4 border-2 border-white text-white font-bold text-lg rounded-full hover:bg-white hover:text-dark-900 transition-all"
            >
              {t.hero.ctaSec}
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title={t.home.servicesTitle} subtitle={t.home.servicesSubtitle} />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.slice(0, 3).map((service) => (
              <div key={service.id} className="bg-dark-800 p-8 rounded-lg border border-gray-800 hover:border-gold-500/50 transition-all group">
                <service.icon className="w-12 h-12 text-gold-500 mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-serif font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed mb-6">{service.description}</p>
                <Link to="/servicos" className="inline-flex items-center text-gold-400 hover:text-gold-300 font-medium">
                  {t.home.readMore} <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Portfolio */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div className="text-left">
              <span className="block text-gold-500 text-sm font-bold tracking-widest uppercase mb-2">{t.home.gallerySubtitle}</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">{t.home.galleryTitle}</h2>
            </div>
            <Link to="/portfolio" className="hidden md:flex items-center text-white hover:text-gold-500 transition-colors">
              {t.home.viewFullGallery} <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPortfolio.map((project) => (
              <div key={project.id} className="group relative overflow-hidden rounded-lg aspect-[4/3] cursor-pointer">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-dark-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-gold-500 text-sm font-bold uppercase mb-1">{project.categoryLabel}</span>
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
             <Link to="/portfolio" className="inline-flex items-center px-6 py-3 border border-gray-600 rounded-full text-white hover:bg-white hover:text-dark-900 transition-colors">
              {t.home.viewFullGallery}
            </Link>
          </div>
        </div>
      </section>

      {/* Stats / Trust Bar */}
      <section className="py-16 bg-gold-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-dark-900">
            <div>
              <div className="text-4xl font-serif font-bold mb-1">500+</div>
              <div className="text-sm font-semibold uppercase tracking-wide">{t.home.stats.events}</div>
            </div>
            <div>
              <div className="text-4xl font-serif font-bold mb-1">50+</div>
              <div className="text-sm font-semibold uppercase tracking-wide">{t.home.stats.weddings}</div>
            </div>
            <div>
              <div className="text-4xl font-serif font-bold mb-1">100%</div>
              <div className="text-sm font-semibold uppercase tracking-wide">{t.home.stats.clients}</div>
            </div>
            <div>
              <div className="text-4xl font-serif font-bold mb-1">4K</div>
              <div className="text-sm font-semibold uppercase tracking-wide">{t.home.stats.quality}</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;