import React from 'react';
import { Instagram, Mail, Phone, MapPin, Facebook, Youtube } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';

const Footer: React.FC = () => {
  const { t, navLinks } = useLanguage();

  return (
    <footer className="bg-dark-900 border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img src="/logo.png" alt="BK FILMAGENS E EVENTOS" className="h-12 w-auto" />
              <h3 className="text-xl font-serif font-bold text-white">
                BK FILMAGENS <span className="text-gold-500">E EVENTOS</span>
              </h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              {t.footer.desc}
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/bk__imagensaerea?igsh=MWprbTJlZzduN2J3MA%3D%3D" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">{t.footer.linksTitle}</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:text-gold-500 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">{t.footer.contactTitle}</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-gold-500 mt-0.5" />
                <span>{t.contact.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-gold-500" />
                <span>{CONTACT_INFO.whatsapp.replace(/(\d{2})(\d{2})(\d{5})(\d{4})/, '+$1 ($2) $3-$4')}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-gold-500" />
                <span>{CONTACT_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} BK FILMAGENS AEREAS. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;