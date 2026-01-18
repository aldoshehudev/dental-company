import { motion } from 'framer-motion';
import { Award, Users, Heart, Star, Clock, Shield } from 'lucide-react';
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
      ],
      stats: [
        { value: '10+', label: 'Years Experience' },
        { value: '5000+', label: 'Happy Patients' },
        { value: '15+', label: 'Specialists' },
        { value: '99%', label: 'Satisfaction' },
      ],
    },
  };

  const benefits = [
    { icon: Clock, text: language === 'al' ? 'Orare Fleksibël' : 'Flexible Hours' },
    { icon: Shield, text: language === 'al' ? 'Sigurim i Plotë' : 'Full Insurance' },
  ];

  return (
    <section id="about" className="py-24 bg-dental-mint">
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
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl">
            {content[language].subtitle}
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {/* Large Feature Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 bg-dental-lavender rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 relative group"
          >
            <div className="grid md:grid-cols-2 h-full">
              <div className="p-10 flex flex-col justify-center">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <Award className="w-8 h-8 text-dental-green" />
                </div>
                <h3 className="text-3xl font-bold text-black mb-4">
                  {content[language].features[0].title}
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {content[language].features[0].description}
                </p>
              </div>
              <div className="relative h-64 md:h-auto">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=80"
                  alt="Modern dental clinic"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </motion.div>

          {/* Feature Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-dental-cream rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-lg">
              <Users className="w-8 h-8 text-dental-green" />
            </div>
            <h3 className="text-2xl font-bold text-black mb-4">
              {content[language].features[1].title}
            </h3>
            <p className="text-gray-700 leading-relaxed">
              {content[language].features[1].description}
            </p>
          </motion.div>

          {/* Feature Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-dental-pink rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-lg">
              <Heart className="w-8 h-8 text-dental-green" />
            </div>
            <h3 className="text-2xl font-bold text-black mb-4">
              {content[language].features[2].title}
            </h3>
            <p className="text-gray-700 leading-relaxed">
              {content[language].features[2].description}
            </p>
          </motion.div>

          {/* Image Card with Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-2 bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 relative group"
          >
            <div className="relative h-96">
              <img
                src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=1200&auto=format&fit=crop&q=80"
                alt="Advanced dental equipment"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-3xl font-bold text-white mb-6">
                  {language === 'al' ? 'Teknologji Moderne' : 'Modern Technology'}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3">
                      <benefit.icon className="w-5 h-5 text-white" />
                      <span className="text-white font-medium">{benefit.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
