import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';

const Services: React.FC = () => {
  const { t, services } = useLanguage();

  return (
    <div className="pt-28 pb-20 min-h-screen bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title={t.services.title} 
          subtitle={t.services.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className={`flex flex-col md:flex-row gap-6 bg-dark-800 p-8 rounded-2xl border border-gray-800 hover:border-gold-500/50 transition-all
              ${index % 2 === 0 ? '' : ''}`}
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-dark-900 flex items-center justify-center border border-gold-500/30">
                  <service.icon className="w-8 h-8 text-gold-500" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-serif font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-gray-300">
                      <Check className="w-5 h-5 text-gold-500 mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link 
                  to="/contato"
                  className="text-sm font-bold text-white border-b-2 border-gold-500 pb-1 hover:text-gold-500 transition-colors"
                >
                  {t.services.ctaButton}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-24">
          <SectionTitle title={t.services.processTitle} subtitle={t.services.processSubtitle} centered={true} />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-gray-800 -z-10"></div>

            {[
              { step: '01', ...t.services.steps[1] },
              { step: '02', ...t.services.steps[2] },
              { step: '03', ...t.services.steps[3] },
              { step: '04', ...t.services.steps[4] },
            ].map((item) => (
              <div key={item.step} className="bg-dark-900 p-6 text-center">
                <div className="w-16 h-16 mx-auto bg-gold-500 text-dark-900 rounded-full flex items-center justify-center text-xl font-bold mb-6 shadow-lg shadow-gold-500/20">
                  {item.step}
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;