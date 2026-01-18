import { motion } from 'framer-motion';
import { Sparkles, Shield, Activity, Smile, Zap, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Services = () => {
  const { language } = useLanguage();

  const services = {
    al: [
      {
        icon: Sparkles,
        title: 'Pastrimi i Dhëmbëve',
        description: 'Pastrimi profesional dhe profilaktika për të mbajtur dhëmbët tuaj të shëndetshëm dhe të pastër.',
        color: 'from-blue-500 to-cyan-500',
      },
      {
        icon: Shield,
        title: 'Mbushjet',
        description: 'Mbushje dentare me cilësi të lartë për të riparuar dhëmbët e dëmtuar nga kariesit.',
        color: 'from-cyan-500 to-teal-500',
      },
      {
        icon: Activity,
        title: 'Implantet',
        description: 'Implantet dentare moderne për të zëvendësuar dhëmbët e humbur në mënyrë permanente.',
        color: 'from-teal-500 to-green-500',
      },
      {
        icon: Smile,
        title: 'Ortodontia',
        description: 'Rregullimi i dhëmbëve dhe përmirësimi i buzëqeshjes me aparate moderne.',
        color: 'from-green-500 to-emerald-500',
      },
      {
        icon: Zap,
        title: 'Zbardhja',
        description: 'Zbardhja profesionale e dhëmbëve për një buzëqeshje më të ndritshme.',
        color: 'from-emerald-500 to-blue-500',
      },
      {
        icon: AlertCircle,
        title: 'Kujdesi Urgjent',
        description: 'Shërbime emergjente dentare 24/7 për çdo problem urgjent.',
        color: 'from-blue-600 to-cyan-600',
      },
    ],
    en: [
      {
        icon: Sparkles,
        title: 'Teeth Cleaning',
        description: 'Professional cleaning and prophylaxis to keep your teeth healthy and clean.',
        color: 'from-blue-500 to-cyan-500',
      },
      {
        icon: Shield,
        title: 'Fillings',
        description: 'High-quality dental fillings to repair teeth damaged by cavities.',
        color: 'from-cyan-500 to-teal-500',
      },
      {
        icon: Activity,
        title: 'Implants',
        description: 'Modern dental implants to permanently replace missing teeth.',
        color: 'from-teal-500 to-green-500',
      },
      {
        icon: Smile,
        title: 'Orthodontics',
        description: 'Teeth alignment and smile improvement with modern braces.',
        color: 'from-green-500 to-emerald-500',
      },
      {
        icon: Zap,
        title: 'Whitening',
        description: 'Professional teeth whitening for a brighter smile.',
        color: 'from-emerald-500 to-blue-500',
      },
      {
        icon: AlertCircle,
        title: 'Emergency Care',
        description: '24/7 emergency dental services for any urgent problem.',
        color: 'from-blue-600 to-cyan-600',
      },
    ],
  };

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {language === 'al' ? 'Shërbimet Tona' : 'Our Services'}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {language === 'al'
              ? 'Ofrojmë një gamë të gjerë shërbimesh dentare me teknologji më të avancuar'
              : 'We offer a wide range of dental services with the most advanced technology'}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services[language].map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-gradient-to-br from-white to-dental-sky p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>

              <div className="mt-6 flex items-center text-dental-blue font-semibold group-hover:translate-x-2 transition-transform duration-300">
                <span>{language === 'al' ? 'Mëso më shumë' : 'Learn more'}</span>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
