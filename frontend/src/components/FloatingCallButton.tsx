import { Phone } from 'lucide-react';

export default function FloatingCallButton() {
  return (
    <a
      href="tel:07633021168"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-gold-500 hover:bg-gold-600 text-white px-5 py-3.5 rounded-full shadow-float hover:shadow-float-hover transition-all duration-200 hover:-translate-y-0.5 group"
      aria-label="Call Maa Durga Clinic"
    >
      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
        <Phone size={16} className="animate-pulse" />
      </div>
      <span className="font-bold text-sm hidden sm:inline">Call Now</span>
    </a>
  );
}
