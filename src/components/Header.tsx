import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = {
    al: [
      { name: 'Ballina', id: 'hero' },
      { name: 'Shërbimet', id: 'services' },
      { name: 'Rreth Nesh', id: 'about' },
      { name: 'Kontakt', id: 'contact' },
    ],
    en: [
      { name: 'Home', id: 'hero' },
      { name: 'Services', id: 'services' },
      { name: 'About', id: 'about' },
      { name: 'Contact', id: 'contact' },
    ],
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/70 backdrop-blur-xl shadow-lg border-b border-white/20'
          : 'bg-white/10 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => scrollToSection('hero')}
          >
            <span className={`text-3xl font-bold transition-colors ${
              isScrolled ? 'text-black' : 'text-white'
            }`}>
              SmileCare
            </span>
          </motion.div>

          <nav className="hidden md:flex items-center space-x-8">
            {navItems[language].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`transition-colors font-medium text-base ${
                  isScrolled
                    ? 'text-black hover:text-dental-green'
                    : 'text-white hover:text-dental-light-green'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <div className={`flex rounded-full p-1 ${
              isScrolled ? 'bg-dental-mint' : 'bg-white/20 backdrop-blur-sm'
            }`}>
              <button
                onClick={() => setLanguage('al')}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                  language === 'al'
                    ? 'bg-dental-green text-white shadow-md'
                    : isScrolled
                      ? 'text-gray-700 hover:text-black'
                      : 'text-white hover:text-white/80'
                }`}
              >
                SQ
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                  language === 'en'
                    ? 'bg-dental-green text-white shadow-md'
                    : isScrolled
                      ? 'text-gray-700 hover:text-black'
                      : 'text-white hover:text-white/80'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 ${isScrolled ? 'text-black' : 'text-white'}`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-4 bg-white"
          >
            <nav className="flex flex-col space-y-2 mb-4">
              {navItems[language].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left px-4 py-3 text-black hover:bg-dental-mint rounded-xl transition-all font-semibold"
                >
                  {item.name}
                </button>
              ))}
            </nav>
            <div className="px-4">
              <div className="flex bg-dental-mint rounded-full p-1 w-full">
                <button
                  onClick={() => setLanguage('al')}
                  className={`flex-1 py-2 rounded-full text-sm font-bold transition-all ${
                    language === 'al'
                      ? 'bg-dental-green text-white shadow-md'
                      : 'text-gray-700'
                  }`}
                >
                  SQ
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`flex-1 py-2 rounded-full text-sm font-bold transition-all ${
                    language === 'en'
                      ? 'bg-dental-green text-white shadow-md'
                      : 'text-gray-700'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
