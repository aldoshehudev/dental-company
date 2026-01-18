import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const Gallery = () => {
  const { language } = useLanguage();

  const content = {
    al: {
      title: 'Transformime',
      titleHighlight: 'Buzëqeshje',
      beforeLabel: 'Para',
      afterLabel: 'Pas',
    },
    en: {
      title: 'Smile',
      titleHighlight: 'Transformations',
      beforeLabel: 'Before',
      afterLabel: 'After',
    },
  };

  const transformations = [
    {
      before: '/images/zbardhja-before.jpg',
      after: '/images/zbardhja-after.jpg',
      title: language === 'al' ? 'Zbardhja e Dhëmbëve' : 'Teeth Whitening',
    },
    {
      before: 'https://images.unsplash.com/photo-1609840114035-3c981a782dfe?auto=format&fit=crop&w=500&h=400&q=80',
      after: '/images/implantet-after.jpg',
      title: language === 'al' ? 'Implantet Dentare' : 'Dental Implants',
    },
    {
      before: '/images/ortodontia-after.jpg',
      after: '/images/ortodontia-service.jpg',
      title: language === 'al' ? 'Ortodontia' : 'Orthodontics',
    },
  ];

  const stats = [
    { number: '5000+', label: language === 'al' ? 'Pacientë' : 'Patients', bgColor: 'bg-dental-mint' },
    { number: '15+', label: language === 'al' ? 'Vite Përvojë' : 'Years Experience', bgColor: 'bg-dental-lavender' },
    { number: '98%', label: language === 'al' ? 'Kënaqësi' : 'Satisfaction', bgColor: 'bg-dental-cream' },
    { number: '24/7', label: language === 'al' ? 'Mbështetje' : 'Support', bgColor: 'bg-dental-pink' },
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">
            {content[language].title}
            <br />
            {content[language].titleHighlight}
          </h2>
        </motion.div>

        {/* Before/After Gallery */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {transformations.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 p-4">
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="relative rounded-2xl overflow-hidden">
                    <img
                      src={item.before}
                      alt="Before treatment"
                      className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="relative rounded-2xl overflow-hidden">
                    <img
                      src={item.after}
                      alt="After treatment"
                      className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-black px-2">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Statistics Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`${stat.bgColor} rounded-3xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300`}
            >
              <div className="text-5xl md:text-6xl font-bold text-black mb-3">
                {stat.number}
              </div>
              <div className="text-gray-700 font-semibold text-sm uppercase tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
