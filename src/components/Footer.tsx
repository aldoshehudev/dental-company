import { useLanguage } from '../contexts/LanguageContext';
import { Heart } from 'lucide-react';

const Footer = () => {
  const { language } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <span className="text-2xl font-bold">
              {language === 'al' ? 'Klinika Dentare' : 'Dental Clinic'}
            </span>
          </div>
          <p className="text-gray-400 mb-4">
            {language === 'al'
              ? 'Kujdesi profesional për buzëqeshjen tuaj'
              : 'Professional care for your smile'}
          </p>
          <div className="flex items-center justify-center space-x-1 text-sm text-gray-400">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span>in Tirana</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
