import { Phone, Star, MapPin, Clock } from 'lucide-react';

export default function HeroSection() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/clinic-hero.dim_1440x600.png"
          alt="Maa Durga Clinic"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-teal-900/85 via-teal-800/75 to-teal-700/60" />
      </div>

      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-gold-400/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-teal-400/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        {/* Rating Badge */}
        <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-2 mb-6">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} className="fill-gold-400 text-gold-400" />
            ))}
          </div>
          <span className="text-white font-bold text-sm">5.0</span>
          <span className="text-white/80 text-sm">· 27 Reviews</span>
        </div>

        {/* Clinic Name */}
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
          Maa Durga Clinic
        </h1>

        {/* Tagline */}
        <p className="text-lg sm:text-xl md:text-2xl text-teal-100 font-medium mb-3 max-w-2xl mx-auto">
          Best Medical Treatment & Medicine at Minimum Cost
        </p>
        <p className="text-base text-white/70 mb-10 max-w-xl mx-auto">
          Trusted healthcare for the Konge community — serving Ranchi, Jharkhand with compassion and care.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="tel:07633021168"
            className="flex items-center gap-3 bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
          >
            <Phone size={20} />
            Call Now: 076330 21168
          </a>
          <button
            onClick={() => handleScroll('#about')}
            className="flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-200"
          >
            Learn More
          </button>
        </div>

        {/* Info Pills */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white/90 text-sm">
            <Clock size={14} className="text-gold-400" />
            Open 24 Hours
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white/90 text-sm">
            <MapPin size={14} className="text-gold-400" />
            Konge, Ranchi, Jharkhand
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white/90 text-sm">
            <Star size={14} className="fill-gold-400 text-gold-400" />
            Medical Clinic
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
