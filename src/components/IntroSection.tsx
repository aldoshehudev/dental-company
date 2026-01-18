import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const IntroSection = () => {
  const { language } = useLanguage();

  const content = {
    al: {
      title: 'Rreth Nesh',
      description:
        'Ne jemi një klinikë dentare moderne që ofron kujdes me cilësi të lartë për pacientët tanë. Me teknologji të avancuar dhe një ekip profesional, ne sigurojmë që çdo vizitë të jetë e rehatshme dhe efektive. Misioni ynë është të krijojmë buzëqeshje të shëndetshme dhe të bukura që zgjatin një jetë të tërë.',
    },
    en: {
      title: 'About Us',
      description:
        'We are a modern dental clinic offering high-quality care for our patients. With advanced technology and a professional team, we ensure every visit is comfortable and effective. Our mission is to create healthy, beautiful smiles that last a lifetime.',
    },
  };

  return (
    <section className="py-24 bg-dental-pastel-mint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-5 gap-8 items-center">
          {/* Image Section - 60% */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-3"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=600&fit=crop"
                alt="Modern dental clinic interior"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </motion.div>

          {/* Text Section - 40% */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-2 space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-black">
              {content[language].title}
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              {content[language].description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
