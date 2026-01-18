import { motion } from 'framer-motion';
import { Award, Users, Heart, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const About = () => {
  const { language } = useLanguage();

  const content = {
    al: {
      title: 'Pse Të Na Zgjedhni?',
      subtitle: 'Angazhimi ynë për ekselencën në kujdesin dentar',
      features: [
        {
          icon: Award,
          title: 'Eksperiencë Profesionale',
          description: 'Staf i kualifikuar me përvojë të gjatë në fushën e stomatologjisë.',
        },
        {
          icon: Users,
          title: 'Kujdes Individual',
          description: 'Çdo pacient trajtohet me vëmendje të veçantë dhe kujdes personal.',
        },
        {
          icon: Heart,
          title: 'Teknologji Moderne',
          description: 'Përdorim pajisje dhe teknika më të fundit për rezultate optimale.',
        },
        {
          icon: Star,
          title: 'Cilësi e Garantuar',
          description: 'Materiale të certifikuara dhe procedura të standardizuara ndërkombëtare.',
        },
      ],
      stats: [
        { value: '10+', label: 'Vite Përvojë' },
        { value: '5000+', label: 'Pacientë të Kënaqur' },
        { value: '15+', label: 'Specialistë' },
        { value: '99%', label: 'Kënaqësi' },
      ],
    },
    en: {
      title: 'Why Choose Us?',
      subtitle: 'Our commitment to excellence in dental care',
      features: [
        {
          icon: Award,
          title: 'Professional Experience',
          description: 'Qualified staff with extensive experience in dentistry.',
        },
        {
          icon: Users,
          title: 'Individual Care',
          description: 'Every patient is treated with special attention and personal care.',
        },
        {
          icon: Heart,
          title: 'Modern Technology',
          description: 'We use the latest equipment and techniques for optimal results.',
        },
        {
          icon: Star,
          title: 'Guaranteed Quality',
          description: 'Certified materials and international standardized procedures.',
        },
      ],
      stats: [
        { value: '10+', label: 'Years Experience' },
        { value: '5000+', label: 'Happy Patients' },
        { value: '15+', label: 'Specialists' },
        { value: '99%', label: 'Satisfaction' },
      ],
    },
  };

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-dental-sky via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {content[language].title}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {content[language].subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {content[language].features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-gradient-dental rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <feature.icon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {content[language].stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
