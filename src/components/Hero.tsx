import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Shield, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero = () => {
  const { language } = useLanguage();

  const content = {
    al: {
      title: 'Buzëqeshja Juaj,',
      titleHighlight: 'Prioriteti Ynë',
      subtitle: 'Kujdes profesional dentar me teknologji moderne dhe staf të kualifikuar në Tiranë',
      cta: 'Rezervo Takimin',
      features: [
        { icon: Sparkles, text: 'Teknologji Moderne' },
        { icon: Shield, text: 'Sigurim i Plotë' },
        { icon: Clock, text: 'Orare Fleksibël' },
      ],
    },
    en: {
      title: 'Your Smile,',
      titleHighlight: 'Our Priority',
      subtitle: 'Professional dental care with modern technology and qualified staff in Tirana',
      cta: 'Book Appointment',
      features: [
        { icon: Sparkles, text: 'Modern Technology' },
        { icon: Shield, text: 'Full Insurance' },
        { icon: Clock, text: 'Flexible Hours' },
      ],
    },
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-gradient-to-br from-dental-sky via-white to-blue-50 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="absolute top-20 right-10 w-72 h-72 bg-dental-blue/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-dental-light-blue/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md mb-6"
            >
              <Sparkles className="w-5 h-5 text-dental-blue" />
              <span className="text-sm font-medium text-gray-700">
                {language === 'al' ? 'Mirë se vini në klinikën tonë' : 'Welcome to our clinic'}
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              {content[language].title}
              <br />
              <span className="gradient-text">{content[language].titleHighlight}</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8">
              {content[language].subtitle}
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              {content[language].features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow-sm"
                >
                  <feature.icon className="w-5 h-5 text-dental-blue" />
                  <span className="text-sm font-medium text-gray-700">{feature.text}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToContact}
              className="bg-gradient-dental text-white px-8 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2 group"
            >
              <span>{content[language].cta}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full h-[500px] flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-dental rounded-3xl transform rotate-6 opacity-10"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-48 h-48 mx-auto mb-6 bg-gradient-dental rounded-full flex items-center justify-center shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-32 h-32 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/>
                      <path d="M8.5 8.5v.01"/>
                      <path d="M16 15.5c-.5 0-1.5-.5-2-1.5"/>
                      <path d="M15.5 8.5v.01"/>
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">
                    {language === 'al' ? 'Buzëqesh me Vetëbesim' : 'Smile with Confidence'}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'al' ? 'Shërbime dentare të klasit botëror' : 'World-class dental services'}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
