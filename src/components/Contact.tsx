import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Contact = () => {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const content = {
    al: {
      title: 'Na Kontaktoni',
      subtitle: 'Jemi këtu për të ndihmuar. Na kontaktoni për çdo pyetje ose për të rezervuar një takim.',
      namePlaceholder: 'Emri Juaj',
      emailPlaceholder: 'Email Juaj',
      phonePlaceholder: 'Telefoni Juaj',
      messagePlaceholder: 'Mesazhi Juaj',
      submit: 'Dërgo Mesazh',
      sending: 'Duke dërguar...',
      success: 'Mesazhi u dërgua me sukses!',
      error: 'Gabim në dërgim. Ju lutem provoni përsëri.',
      info: [
        { icon: Mail, label: 'Email', value: 'dental.clinic@example.com' },
        { icon: Phone, label: 'Telefon', value: '+355 69 XXX XXXX' },
        { icon: MapPin, label: 'Adresa', value: 'Tiranë, Shqipëri' },
      ],
    },
    en: {
      title: 'Contact Us',
      subtitle: 'We are here to help. Contact us for any questions or to book an appointment.',
      namePlaceholder: 'Your Name',
      emailPlaceholder: 'Your Email',
      phonePlaceholder: 'Your Phone',
      messagePlaceholder: 'Your Message',
      submit: 'Send Message',
      sending: 'Sending...',
      success: 'Message sent successfully!',
      error: 'Error sending. Please try again.',
      info: [
        { icon: Mail, label: 'Email', value: 'dental.clinic@example.com' },
        { icon: Phone, label: 'Phone', value: '+355 69 XXX XXXX' },
        { icon: MapPin, label: 'Address', value: 'Tirana, Albania' },
      ],
    },
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'YOUR_WEB3FORMS_ACCESS_KEY_HERE',
          ...formData,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 bg-dental-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">
            {language === 'al' ? 'Një Mënyrë e Thjeshtë' : 'A Simple Way'}
            <br />
            {language === 'al' ? 'për Kujdesin Dentar' : 'to Save on Dental Care'}
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl">
            {content[language].subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {content[language].info.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-dental-green rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-black mb-1">{item.label}</h3>
                    <p className="text-gray-600 text-sm">{item.value}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Working Hours Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-dental-lavender rounded-3xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-bold text-black mb-4">
                {language === 'al' ? 'Orari i Punës' : 'Working Hours'}
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between text-black">
                  <span className="font-medium">{language === 'al' ? 'E Hënë - E Premte' : 'Mon - Fri'}</span>
                  <span className="font-bold">09:00 - 20:00</span>
                </div>
                <div className="flex justify-between text-black">
                  <span className="font-medium">{language === 'al' ? 'E Shtunë' : 'Saturday'}</span>
                  <span className="font-bold">09:00 - 15:00</span>
                </div>
                <div className="flex justify-between text-black">
                  <span className="font-medium">{language === 'al' ? 'E Diel' : 'Sunday'}</span>
                  <span className="font-bold">{language === 'al' ? 'Mbyllur' : 'Closed'}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 bg-white rounded-3xl p-8 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-black mb-6">
              {language === 'al' ? 'Rezervo Takimin Tënd' : 'Book Your Appointment'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={content[language].namePlaceholder}
                  required
                  className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-dental-green focus:outline-none transition-all text-black placeholder-gray-400"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={content[language].emailPlaceholder}
                  required
                  className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-dental-green focus:outline-none transition-all text-black placeholder-gray-400"
                />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={content[language].phonePlaceholder}
                  className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-dental-green focus:outline-none transition-all text-black placeholder-gray-400"
                />
              </div>

              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={content[language].messagePlaceholder}
                  required
                  rows={5}
                  className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-dental-green focus:outline-none transition-all resize-none text-black placeholder-gray-400"
                />
              </div>

              {status === 'success' && (
                <div className="flex items-center space-x-2 text-dental-green bg-dental-mint p-4 rounded-2xl">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">{content[language].success}</span>
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-4 rounded-2xl">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-medium">{content[language].error}</span>
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-black text-white px-8 py-5 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>
                  {status === 'loading'
                    ? content[language].sending
                    : content[language].submit}
                </span>
                <Send className="w-5 h-5" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
