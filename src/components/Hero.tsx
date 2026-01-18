import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero = () => {
  const { language } = useLanguage();

  const content = {
    al: {
      title: 'Kujdes Dentar',
      titleHighlight: 'Pa Shqetësim',
      subtitle: 'Buzëqeshja juaj është prioriteti ynë',
      cta: 'Rezervo Takimin',
    },
    en: {
      title: 'Seamless',
      titleHighlight: 'Dental Care',
      subtitle: 'Your smile is our priority',
      cta: 'Book Appointment',
    },
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center overflow-hidden">
      {/* Full-screen background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1920&h=1080&fit=crop&crop=faces"
          alt="Happy patient with beautiful smile"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60"></div>
      </div>

      {/* Content overlay */}
      <div className="relative z-10 w-full h-full flex flex-col justify-end p-6 md:p-12 lg:p-16 max-w-7xl mx-auto">
        {/* Title and CTA at bottom left */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white mb-4 leading-none">
              {content[language].title}
              <br />
              {content[language].titleHighlight}
            </h1>
            <p className="text-2xl md:text-3xl text-white font-medium max-w-xl mt-6">
              {content[language].subtitle}
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContact}
            className="bg-white text-black px-12 py-5 rounded-full font-bold text-xl hover:bg-gray-100 transition-all flex items-center space-x-3 group shadow-2xl"
          >
            <span>{content[language].cta}</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        {/* 98% badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="absolute top-28 right-6 md:right-12 bg-dental-green text-white px-8 py-4 rounded-3xl shadow-2xl"
        >
          <p className="text-4xl font-bold">98%</p>
          <p className="text-base font-medium">{language === 'al' ? 'Kënaqësi' : 'Satisfaction'}</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
