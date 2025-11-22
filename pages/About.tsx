import React from 'react';
import { Camera, Heart, Award } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <div className="pt-28 pb-20 min-h-screen bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Bio Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="relative">
            <div className="absolute -inset-4 bg-gold-500/20 rounded-lg blur-lg"></div>
            <img 
              src="https://picsum.photos/id/454/600/800" 
              alt="Fotógrafo Profissional" 
              className="relative w-full h-auto rounded-lg shadow-2xl grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
          <div>
            <span className="text-gold-500 font-bold tracking-widest text-sm uppercase mb-2 block">{t.about.tag}</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
              {t.about.title}
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              {t.about.p1}
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              {t.about.p2}
            </p>
            <div className="flex items-center space-x-4">
              <div className="h-px flex-1 bg-gray-800"></div>
              <span className="font-serif italic text-gold-500 text-xl">{t.about.team}</span>
              <div className="h-px flex-1 bg-gray-800"></div>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-dark-800 p-8 rounded-lg text-center border-t-4 border-gold-500">
            <Camera className="w-10 h-10 text-gold-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-3">{t.about.values.vision.title}</h3>
            <p className="text-gray-400 text-sm">
              {t.about.values.vision.desc}
            </p>
          </div>
          <div className="bg-dark-800 p-8 rounded-lg text-center border-t-4 border-gold-500">
            <Heart className="w-10 h-10 text-gold-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-3">{t.about.values.sensitivity.title}</h3>
            <p className="text-gray-400 text-sm">
               {t.about.values.sensitivity.desc}
            </p>
          </div>
          <div className="bg-dark-800 p-8 rounded-lg text-center border-t-4 border-gold-500">
            <Award className="w-10 h-10 text-gold-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-3">{t.about.values.excellence.title}</h3>
            <p className="text-gray-400 text-sm">
               {t.about.values.excellence.desc}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;