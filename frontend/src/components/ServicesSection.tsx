import { Stethoscope, Clock, Pill, IndianRupee, Activity, Thermometer } from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: 'General Medical Consultation',
    description:
      'Comprehensive consultations with experienced doctors for all general health concerns, diagnoses, and treatment plans.',
    color: 'teal',
  },
  {
    icon: Clock,
    title: '24-Hour Emergency Care',
    description:
      'Round-the-clock emergency medical services ensuring immediate attention whenever you need urgent care.',
    color: 'gold',
    badge: '24/7',
  },
  {
    icon: Pill,
    title: 'Pharmacy & Medicines',
    description:
      'Genuine, quality medicines available on-site at affordable prices. No need to travel elsewhere for prescriptions.',
    color: 'teal',
  },
  {
    icon: IndianRupee,
    title: 'Affordable Treatment',
    description:
      'Best-in-class medical treatment at minimum cost. We believe quality healthcare should be accessible to all.',
    color: 'gold',
  },
  {
    icon: Activity,
    title: 'Health Monitoring',
    description:
      'Regular health check-ups and monitoring services to keep track of your health and prevent complications.',
    color: 'teal',
  },
  {
    icon: Thermometer,
    title: 'Fever & Infection Care',
    description:
      'Prompt diagnosis and treatment for fevers, infections, and common illnesses with effective medications.',
    color: 'gold',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 bg-teal-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-teal-800/50 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-teal-800/50 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-gold-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Our Services
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5">
            Comprehensive Healthcare Services
          </h2>
          <div className="w-16 h-1 bg-gold-400 mx-auto rounded-full mb-6" />
          <p className="text-teal-200 text-lg max-w-2xl mx-auto">
            From routine consultations to emergency care, we provide a wide range of medical services
            to keep you and your family healthy.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            const isGold = service.color === 'gold';
            return (
              <div
                key={service.title}
                className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 hover:bg-white/15 hover:border-white/25 transition-all duration-200 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isGold ? 'bg-gold-400/20' : 'bg-teal-400/20'
                    }`}
                  >
                    <Icon
                      size={24}
                      className={isGold ? 'text-gold-400' : 'text-teal-300'}
                    />
                  </div>
                  {service.badge && (
                    <span className="bg-gold-400 text-teal-900 text-xs font-bold px-2.5 py-1 rounded-full">
                      {service.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-heading font-semibold text-white text-lg mb-3 leading-snug">
                  {service.title}
                </h3>
                <p className="text-teal-200 text-sm leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <p className="text-teal-200 mb-5 text-lg">
            Need medical assistance? We're available around the clock.
          </p>
          <a
            href="tel:07633021168"
            className="inline-flex items-center gap-3 bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg transition-all duration-200 hover:-translate-y-0.5"
          >
            Call Us: 076330 21168
          </a>
        </div>
      </div>
    </section>
  );
}
