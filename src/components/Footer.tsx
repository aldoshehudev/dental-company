import { useLanguage } from '../contexts/LanguageContext';
import { Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  const { language } = useLanguage();

  const contactInfo = [
    { icon: Phone, text: '+355 69 XXX XXXX' },
    { icon: Mail, text: 'dental.clinic@example.com' },
    { icon: MapPin, text: language === 'al' ? 'Tiranë, Shqipëri' : 'Tirana, Albania' },
  ];

  const socialLinks = [
    { icon: Instagram, label: 'Instagram' },
    { icon: Facebook, label: 'Facebook' },
  ];

  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-dental-green rounded-2xl flex items-center justify-center">
                <span className="text-white text-xl font-bold">D</span>
              </div>
              <span className="text-2xl font-bold">
                {language === 'al' ? 'Dental' : 'Dental'}
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              {language === 'al'
                ? 'Kujdesi profesional për buzëqeshjen tuaj me teknologji moderne dhe staf të kualifikuar.'
                : 'Professional care for your smile with modern technology and qualified staff.'}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 uppercase tracking-wider">
              {language === 'al' ? 'Kontakt' : 'Contact'}
            </h3>
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors">
                  <item.icon className="w-5 h-5 text-dental-green flex-shrink-0" />
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 uppercase tracking-wider">
              {language === 'al' ? 'Na Ndiqni' : 'Follow Us'}
            </h3>
            <div className="flex space-x-4">
              {socialLinks.map((item, index) => (
                <button
                  key={index}
                  className="w-12 h-12 bg-white/10 hover:bg-dental-green rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label={item.label}
                >
                  <item.icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 {language === 'al' ? 'Klinika Dentare' : 'Dental Clinic'}. {language === 'al' ? 'Të gjitha të drejtat e rezervuara.' : 'All rights reserved.'}
            </p>
            <p className="text-gray-400 text-sm">
              {language === 'al' ? 'Krijuar në Tiranë' : 'Made in Tirana'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
