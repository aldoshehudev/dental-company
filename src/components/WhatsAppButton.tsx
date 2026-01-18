import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  const whatsappNumber = '+355691234567';
  const message = 'Hello! I would like to book an appointment.';

  const handleClick = () => {
    const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');
    const url = 'https://wa.me/' + cleanNumber + '?text=' + encodeURIComponent(message);
    window.open(url, '_blank');
  };

  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleClick}
      className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 rounded-full shadow-lg flex items-center justify-center z-50 hover:bg-green-600 transition-colors"
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white" />
    </motion.button>
  );
};

export default WhatsAppButton;
