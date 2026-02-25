import { Heart, Shield, Clock, Users } from 'lucide-react';

const highlights = [
  {
    icon: Heart,
    title: 'Compassionate Care',
    description: 'We treat every patient with warmth, dignity, and genuine concern for their wellbeing.',
  },
  {
    icon: Shield,
    title: 'Quality Treatment',
    description: 'Top-notch medical treatment and genuine medicines at the most affordable prices.',
  },
  {
    icon: Clock,
    title: 'Open 24 Hours',
    description: 'Round-the-clock availability ensures you get care whenever you need it most.',
  },
  {
    icon: Users,
    title: 'Friendly Staff',
    description: 'Our doctors and staff are known for their excellent behaviour and patient-first approach.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-warm-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">
            About Us
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-teal-900 mb-5">
            Your Trusted Healthcare Partner
          </h2>
          <div className="w-16 h-1 bg-gold-400 mx-auto rounded-full mb-6" />
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Maa Durga Clinic is a dedicated medical clinic located in the heart of Konge, Ranchi, Jharkhand.
            We are committed to providing the best medical treatment and genuine medicines at minimum cost —
            because quality healthcare should be accessible to everyone.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Description */}
          <div>
            <div className="bg-white rounded-2xl p-8 shadow-clinic border border-teal-50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-teal-200">
                  <img
                    src="/assets/generated/clinic-logo.dim_256x256.png"
                    alt="Maa Durga Clinic"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-teal-800 text-lg">Maa Durga Clinic</h3>
                  <p className="text-teal-600 text-sm">Ranchi, Jharkhand</p>
                </div>
              </div>

              <blockquote className="border-l-4 border-gold-400 pl-5 mb-6">
                <p className="text-gray-700 text-lg italic leading-relaxed font-medium">
                  "A best medical treatment & medicine at minimum cost."
                </p>
              </blockquote>

              <div className="space-y-4 text-gray-600">
                <p className="leading-relaxed">
                  Situated near Montfort School on Konge Jaypur Road, our clinic has been serving the local
                  community with dedication and care. We believe that every person deserves access to quality
                  healthcare regardless of their financial situation.
                </p>
                <p className="leading-relaxed">
                  Our clinic is open <strong className="text-teal-700">24 hours a day, 7 days a week</strong>,
                  ensuring that medical help is always available when you need it. We proudly serve the
                  <strong className="text-teal-700"> Konge area</strong> and surrounding regions of Ranchi.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="bg-teal-50 text-teal-700 px-3 py-1.5 rounded-full text-sm font-medium border border-teal-100">
                  ⭐ 5.0 Rating
                </span>
                <span className="bg-teal-50 text-teal-700 px-3 py-1.5 rounded-full text-sm font-medium border border-teal-100">
                  27+ Happy Patients
                </span>
                <span className="bg-gold-50 text-gold-700 px-3 py-1.5 rounded-full text-sm font-medium border border-gold-100">
                  Open 24/7
                </span>
              </div>
            </div>
          </div>

          {/* Right: Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-xl p-6 shadow-clinic border border-teal-50 hover:border-teal-200 hover:shadow-md transition-all duration-200 group"
                >
                  <div className="w-11 h-11 bg-teal-50 group-hover:bg-teal-100 rounded-xl flex items-center justify-center mb-4 transition-colors">
                    <Icon size={22} className="text-teal-600" />
                  </div>
                  <h4 className="font-heading font-semibold text-teal-800 mb-2">{item.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
