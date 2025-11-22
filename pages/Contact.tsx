import React, { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { CONTACT_INFO } from '../constants';
import { Mail, Phone, MapPin, Send, Smartphone } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    date: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `Olá, gostaria de um orçamento!
    
Nome: ${formData.name}
Email: ${formData.email}
Telefone: ${formData.phone}
Tipo de Evento: ${formData.eventType}
Data: ${formData.date}
Mensagem: ${formData.message}`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodedText}`;

    window.open(whatsappUrl, '_blank');

    setFormData({ name: '', email: '', phone: '', eventType: '', date: '', message: '' });
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title={t.contact.title} subtitle={t.contact.subtitle} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Info Side */}
          <div>
            <h3 className="text-2xl font-serif font-bold text-white mb-6">{t.contact.introTitle}</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              {t.contact.introDesc}
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-dark-800 rounded-lg flex items-center justify-center text-gold-500 flex-shrink-0">
                  <Smartphone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold">{t.contact.labels.whatsapp}</h4>
                  <p className="text-gray-400 text-sm mt-1">
                    <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} className="hover:text-gold-500 transition-colors">
                      {CONTACT_INFO.whatsapp}
                    </a>
                  </p>
                  <p className="text-gray-500 text-xs mt-1">09:00 - 18:00</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-dark-800 rounded-lg flex items-center justify-center text-gold-500 flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold">{t.contact.labels.email}</h4>
                  <p className="text-gray-400 text-sm mt-1">{CONTACT_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-dark-800 rounded-lg flex items-center justify-center text-gold-500 flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold">{t.contact.labels.location}</h4>
                  <p className="text-gray-400 text-sm mt-1">{t.contact.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-dark-800 p-8 rounded-2xl shadow-xl border border-gray-800">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">{t.contact.labels.name}</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-dark-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                    placeholder={t.contact.placeholders.name}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-400 mb-2">{t.contact.labels.phone}</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-dark-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                    placeholder={t.contact.placeholders.phone}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">{t.contact.labels.email}</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-dark-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                    placeholder={t.contact.placeholders.email}
                  />
                </div>
                <div>
                  <label htmlFor="eventType" className="block text-sm font-medium text-gray-400 mb-2">{t.contact.labels.eventType}</label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full bg-dark-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                  >
                    <option value="">{t.contact.labels.select}</option>
                    <option value="Casamento">{t.contact.eventTypes.wedding}</option>
                    <option value="Capoeira">{t.contact.eventTypes.capoeira}</option>
                    <option value="Social">{t.contact.eventTypes.social}</option>
                    <option value="Corporativo">{t.contact.eventTypes.corporate}</option>
                    <option value="Outro">{t.contact.eventTypes.other}</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-400 mb-2">{t.contact.labels.date}</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-dark-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">{t.contact.labels.message}</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-dark-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                  placeholder={t.contact.placeholders.message}
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gold-500 hover:bg-gold-600 text-dark-900 font-bold py-4 rounded-lg transition-all flex items-center justify-center space-x-2"
              >
                <span>{t.contact.labels.submit}</span>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;