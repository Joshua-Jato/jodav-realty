import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhatsAppButton() {
  const phoneNumber = '2349039957815'; // 0903 995 7815 in international format
  const textMessage = 'Hello Jodav Realty, I am interested in your luxury real estate developments and would like to learn more.';
  const encodedText = encodeURIComponent(textMessage);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

  return (
    <motion.a
      id="floating-whatsapp-widget"
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full p-4 shadow-2xl flex items-center justify-center group-hover:scale-105 active:scale-95 cursor-pointer shadow-emerald-500/30"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
    >
      <div className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-20 group-hover:hidden" />
      <MessageCircle id="whatsapp-icon" className="h-6 w-6 stroke-[2.5]" />
      
      {/* Absolute Tooltip label on hover */}
      <span className="absolute right-14 bg-slate-900 border border-white/10 text-white text-xs py-1.5 px-3 rounded shadow-lg font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none mr-2">
        Chat with us on WhatsApp
      </span>
    </motion.a>
  );
}
